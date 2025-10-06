import { User } from '../types';

// Mock user database
const MOCK_USER = {
    id: '1',
    email: 'fabriciocypreste@gmail.com',
    password: '230178',
};
const AUTH_KEY = 'publixy_auth_user';

const migrateGuestContent = (user: User) => {
    const contentKeys = ['publixy-calendar-posts', 'publixy-landing-pages', 'publixy-designs'];
    
    contentKeys.forEach(key => {
        const guestKey = `${key}-guest`;
        const userKey = `${key}-${user.id}`;
        
        try {
            const guestContentRaw = localStorage.getItem(guestKey);
            if (guestContentRaw) {
                const guestContent = JSON.parse(guestContentRaw);
                
                if (Array.isArray(guestContent) && guestContent.length > 0) {
                    const userContentRaw = localStorage.getItem(userKey);
                    const userContent = userContentRaw ? JSON.parse(userContentRaw) : [];

                    // Merge content, preventing duplicates by 'id' if it exists
                    const userContentIds = new Set(userContent.map((item: any) => item.id).filter(Boolean));
                    const newGuestContent = guestContent.filter((item: any) => !item.id || !userContentIds.has(item.id));
                    
                    const mergedContent = [...newGuestContent, ...userContent];
                    
                    localStorage.setItem(userKey, JSON.stringify(mergedContent));
                    localStorage.removeItem(guestKey);
                }
            }
        } catch (e) {
            console.error(`Failed to migrate guest content for key ${key}:`, e);
        }
    });
};


export const loginUser = (email: string, password: string): { user: User | null; error: { message: string } | null } => {
    if (email.toLowerCase() === MOCK_USER.email && password === MOCK_USER.password) {
        const user: User = { id: MOCK_USER.id, email: MOCK_USER.email };
        try {
            // Migrate guest content before setting the auth key
            migrateGuestContent(user);

            localStorage.setItem(AUTH_KEY, JSON.stringify(user));
            // Disparar um evento de storage para que outros separadores ou componentes (como o App.tsx) possam reagir.
            window.dispatchEvent(new Event('storage'));
            return { user, error: null };
        } catch (e) {
            console.error("Failed to save user to localStorage", e);
            return { user: null, error: { message: 'Não foi possível iniciar a sessão. Verifique as permissões do seu navegador.' } };
        }
    }
    return { user: null, error: { message: 'E-mail ou senha inválidos.' } };
};

export const logoutUser = (): void => {
    try {
        localStorage.removeItem(AUTH_KEY);
        // Disparar um evento de storage para notificar sobre o logout.
        window.dispatchEvent(new Event('storage'));
    } catch (e) {
        console.error("Failed to remove user from localStorage", e);
    }
};

export const getCurrentUser = (): User | null => {
    try {
        const userJson = localStorage.getItem(AUTH_KEY);
        if (userJson) {
            return JSON.parse(userJson) as User;
        }
        return null;
    } catch (e) {
        console.error("Failed to get user from localStorage", e);
        return null;
    }
};