// FIX: Refactor to use Firebase v8 compat library to resolve import/export errors.
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

import { 
    Banner, 
    StudioTool, 
    Testimonial, 
    PricingPlan, 
    FaqItem, 
    DesignElement, 
    CalendarPost, 
    BrandKit 
} from '../types';

// Alias types from firebase namespace
// FIX: The User type is available on the top-level firebase namespace with the compat library.
type User = firebase.User;
type IdTokenResult = firebase.auth.IdTokenResult;

// Your web app's Firebase configuration
// FIX: Replaced placeholder strings with syntactically valid mock credentials
// to resolve the "auth/invalid-api-key" error that was crashing the app on startup.
const firebaseConfig = {
    apiKey: "AIzaSyC123AbcDef456GhiJkl789MnoPqrs-tuv",
    authDomain: "publixy-mock.firebaseapp.com",
    projectId: "publixy-mock",
    storageBucket: "publixy-mock.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef1234567890abcdef"
};


// Initialize Firebase
const app = !firebase.apps.length ? firebase.initializeApp(firebaseConfig) : firebase.app();
const auth = firebase.auth(app);
const db = firebase.firestore(app);

// FIX: Explicitly set auth persistence to 'none' (in-memory) to prevent
// "operation-not-supported-in-this-environment" errors in environments
// where web storage is unavailable or restricted.
auth.setPersistence(firebase.auth.Auth.Persistence.NONE)
  .catch((error) => {
    console.error("Error setting Firebase auth persistence:", error);
  });

// --- AUTH FUNCTIONS ---

export const onAuthChange = (callback: (user: User | null) => void) => {
    return auth.onAuthStateChanged(callback);
};

export const checkIsAdmin = async (user: User): Promise<boolean> => {
    try {
        await user.reload();
        const idTokenResult: IdTokenResult = await user.getIdTokenResult(true);
        return !!idTokenResult.claims.admin;
    } catch (error) {
        console.error("Error checking admin status:", error);
        return false;
    }
};

export const signOut = (): Promise<void> => {
    return auth.signOut();
};

export const signUpWithEmail = (email: string, password: string): Promise<any> => {
    return auth.createUserWithEmailAndPassword(email, password);
};

export const signInWithEmail = (email: string, password: string): Promise<any> => {
    return auth.signInWithEmailAndPassword(email, password);
};

const googleProvider = new firebase.auth.GoogleAuthProvider();
export const signInWithGoogle = (): Promise<any> => {
    return auth.signInWithPopup(googleProvider);
};

const facebookProvider = new firebase.auth.FacebookAuthProvider();
export const signInWithFacebook = (): Promise<any> => {
    return auth.signInWithPopup(facebookProvider);
};

export const signInAdmin = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
        const userCredential = await auth.signInWithEmailAndPassword(email, password);
        const isAdmin = await checkIsAdmin(userCredential.user!);
        if (isAdmin) {
            return { success: true };
        } else {
            await auth.signOut();
            return { success: false, error: "Este utilizador não tem permissões de administrador." };
        }
    } catch (error: any) {
        console.error("Admin sign-in error:", error);
        return { success: false, error: "E-mail ou senha de administrador inválidos." };
    }
};

// --- FIRESTORE HELPERS ---

const getCollectionData = async <T extends {id?: string | number}>(collectionName: string): Promise<T[]> => {
    const querySnapshot = await db.collection(collectionName).get();
    return querySnapshot.docs.map(d => ({ ...d.data(), id: d.id } as T));
};

const upsertDocument = async <T extends { id?: string | number }>(collectionName: string, data: T): Promise<void> => {
    if (data.id) {
        const docRef = db.collection(collectionName).doc(String(data.id));
        const dataToUpdate = { ...data };
        delete dataToUpdate.id;
        await docRef.set(dataToUpdate, { merge: true });
    } else {
        const dataToCreate = { ...data };
        delete dataToCreate.id;
        await db.collection(collectionName).add(dataToCreate);
    }
};

const deleteDocument = (collectionName: string, id: string | number): Promise<void> => {
    return db.collection(collectionName).doc(String(id)).delete();
};

// --- SPECIFIC FIRESTORE FUNCTIONS ---

// Banners
export const getBanners = () => getCollectionData<Banner>('banners');
export const upsertBanner = (banner: Banner) => upsertDocument('banners', banner);
export const deleteBanner = (id: string | number) => deleteDocument('banners', id);

// Studio Tools
export const getStudioTools = () => getCollectionData<StudioTool>('studioTools');
export const upsertStudioTool = (tool: StudioTool) => upsertDocument('studioTools', tool);
export const deleteStudioTool = (id: string | number) => deleteDocument('studioTools', id);

// Testimonials
export const getTestimonials = () => getCollectionData<Testimonial>('testimonials');
export const upsertTestimonial = (testimonial: Testimonial) => upsertDocument('testimonials', testimonial);
export const deleteTestimonial = (id: string | number) => deleteDocument('testimonials', id);

// Pricing Plans
export const getPricingPlans = () => getCollectionData<PricingPlan>('pricingPlans');
export const upsertPricingPlan = (plan: PricingPlan) => upsertDocument('pricingPlans', plan);
export const deletePricingPlan = (id: string | number) => deleteDocument('pricingPlans', id);

// FAQs
export const getFaqs = () => getCollectionData<FaqItem>('faqs');
export const upsertFaq = (faq: FaqItem) => upsertDocument('faqs', faq);
export const deleteFaq = (id: string | number) => deleteDocument('faqs', id);

// Editor / Design Elements
export const saveDesignElements = async (designId: string, elements: DesignElement[]) => {
    const designDocRef = db.collection('designs').doc(designId);
    await designDocRef.set({ elements });
};

export const loadDesignElements = async (designId: string): Promise<DesignElement[]> => {
    const designDocRef = db.collection('designs').doc(designId);
    const docSnap = await designDocRef.get();
    if (docSnap.exists) {
        return (docSnap.data() as any).elements || [];
    }
    return [];
};

export const deleteDesignElement = async (designId: string, elementId: string): Promise<void> => {
    const designDocRef = db.collection('designs').doc(designId);
    const docSnap = await designDocRef.get();
    if (docSnap.exists) {
        const elements = ((docSnap.data() as any).elements || []) as DesignElement[];
        const updatedElements = elements.filter(el => el.id !== elementId);
        await designDocRef.set({ elements: updatedElements });
    }
};

// Calendar Posts
export const fetchCalendarPosts = async (month: number, year: number): Promise<CalendarPost[]> => {
    const startDate = `${year}-${String(month + 1).padStart(2, '0')}-01`;
    const nextMonth = month === 11 ? 1 : month + 2;
    const nextYear = month === 11 ? year + 1 : year;
    const endDate = `${nextYear}-${String(nextMonth).padStart(2, '0')}-01`;

    const q = db.collection('calendarPosts')
        .where('scheduled_at', '>=', startDate)
        .where('scheduled_at', '<', endDate);
    
    const querySnapshot = await q.get();
    // FIX: Explicitly map fields to resolve incorrect type inference by TypeScript.
    return querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
            id: doc.id,
            scheduled_at: data.scheduled_at,
            time: data.time,
            platform: data.platform,
            content: data.content,
        } as CalendarPost;
    });
};

export const fetchAllCalendarPosts = () => getCollectionData<CalendarPost>('calendarPosts');

export const saveCalendarPost = (post: Omit<CalendarPost, 'id'>) => {
    return db.collection('calendarPosts').add(post);
};

export const deleteCalendarPost = (id: string | number) => {
    return deleteDocument('calendarPosts', id);
};

// Brand Kit
export const getBrandKit = async (userId: string): Promise<BrandKit | null> => {
    const docRef = db.collection('brandKits').doc(userId);
    const docSnap = await docRef.get();
    return docSnap.exists ? docSnap.data() as BrandKit : null;
};

export const upsertBrandKit = (userId: string, kit: BrandKit): Promise<void> => {
    const docRef = db.collection('brandKits').doc(userId);
    return docRef.set(kit, { merge: true });
};