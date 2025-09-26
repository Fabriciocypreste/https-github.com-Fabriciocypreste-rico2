import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
// FIX: Update Firebase User type import to use the compat version.
import firebase from 'firebase/compat/app';
import { onAuthChange, checkIsAdmin } from './services/firebaseService';
import { Page } from './types';
import * as constants from './constants';
// FIX: Update to import the new Header component from the root directory.
import Header from './Header';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import GoogleTranslateLoader from './components/GoogleTranslateLoader';

// Lazy load all pages for code-splitting and performance optimization
const HomePage = lazy(() => import('./pages/HomePage'));
const MetaAdsGeneratorPage = lazy(() => import('./pages/MetaAdsGeneratorPage'));
const GoogleAdsGeneratorPage = lazy(() => import('./pages/GoogleAdsGeneratorPage'));
const SocialPostGeneratorPage = lazy(() => import('./pages/SocialPostGeneratorPage'));
const PostSuggestionGeneratorPage = lazy(() => import('./pages/PostSuggestionGeneratorPage'));
const SocialMediaSchedulingPage = lazy(() => import('./pages/ContentCalendarPage'));
const CoverPhotoGeneratorPage = lazy(() => import('./pages/CoverPhotoGeneratorPage'));
const AvatarGeneratorPage = lazy(() => import('./pages/AvatarGeneratorPage'));
const MagicTextEditorPage = lazy(() => import('./pages/MagicTextEditorPage'));
const CreativeStudioPage = lazy(() => import('./pages/CreativeStudioPage'));
const VideoGeneratorPage = lazy(() => import('./pages/VideoGeneratorPage'));
const AnimatedGifGeneratorPage = lazy(() => import('./pages/AnimatedGifGeneratorPage'));
const VideoToVideoGeneratorPage = lazy(() => import('./pages/VideoToVideoGeneratorPage'));
const AIImageEditorTool = lazy(() => import('./pages/creative-tools/AIImageEditorTool'));
const GenerativeFillTool = lazy(() => import('./pages/creative-tools/GenerativeFillTool'));
const BackgroundRemoverTool = lazy(() => import('./pages/creative-tools/BackgroundRemoverTool'));
const PhotoEnhancerTool = lazy(() => import('./pages/creative-tools/PhotoEnhancerTool'));
const ObjectRemoverTool = lazy(() => import('./pages/creative-tools/ObjectRemoverTool'));
const ImageTranslatorTool = lazy(() => import('./pages/creative-tools/ImageTranslatorTool'));
const AIVoiceoverGeneratorPage = lazy(() => import('./pages/AIVoiceoverGeneratorPage'));
const AIMusicGeneratorPage = lazy(() => import('./pages/AIMusicGeneratorPage'));
const LogoGeneratorPage = lazy(() => import('./pages/LogoGeneratorPage'));
const MascotGeneratorPage = lazy(() => import('./pages/MascotGeneratorPage'));
const BusinessCardGeneratorPage = lazy(() => import('./pages/BusinessCardGeneratorPage'));
const DigitalCardGeneratorPage = lazy(() => import('./pages/DigitalCardGeneratorPage'));
const EmailSignatureGeneratorPage = lazy(() => import('./pages/EmailSignatureGeneratorPage'));
const LandingPageGenerator = lazy(() => import('./pages/LandingPageGenerator'));
const WebsiteBannerGeneratorPage = lazy(() => import('./pages/WebsiteBannerGeneratorPage'));
const InvitationGeneratorPage = lazy(() => import('./pages/InvitationGeneratorPage'));
const PartyFlyerGeneratorPage = lazy(() => import('./pages/PartyFlyerGeneratorPage'));
const MenuGeneratorPage = lazy(() => import('./pages/MenuGeneratorPage'));
// FIX: Completed truncated import statement.
const PromotionalBannerGeneratorPage = lazy(() => import('./pages/PromotionalBannerGeneratorPage'));
const AboutUsPage = lazy(() => import('./pages/AboutUsPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage'));
const AffiliatesPage = lazy(() => import('./pages/AffiliatesPage'));
const BackdropGeneratorPage = lazy(() => import('./pages/BackdropGeneratorPage'));
const BadgeAndUniformGeneratorPage = lazy(() => import('./pages/BadgeAndUniformGeneratorPage'));
const BookCoverGeneratorPage = lazy(() => import('./pages/BookCoverGeneratorPage'));
const ColoringBookGeneratorPage = lazy(() => import('./pages/ColoringBookGeneratorPage'));
const CommunityPage = lazy(() => import('./pages/CommunityPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const ContractGeneratorPage = lazy(() => import('./pages/ContractGeneratorPage'));
const CorporateFolderGeneratorPage = lazy(() => import('./pages/CorporateFolderGeneratorPage'));
const EditorPage = lazy(() => import('./pages/EditorPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const GameGeneratorPage = lazy(() => import('./pages/GameGeneratorPage'));
const InteriorDesignerPage = lazy(() => import('./pages/InteriorDesignerPage'));
const LetterheadGeneratorPage = lazy(() => import('./pages/LetterheadGeneratorPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const MyContentPage = lazy(() => import('./pages/MyContentPage'));
const NotepadAndEnvelopeGeneratorPage = lazy(() => import('./pages/NotepadAndEnvelopeGeneratorPage'));
const PaidTrafficServicePage = lazy(() => import('./pages/PaidTrafficServicePage'));
const PersonalizedPenGeneratorPage = lazy(() => import('./pages/PersonalizedPenGeneratorPage'));
const PlannerGeneratorPage = lazy(() => import('./pages/PlannerGeneratorPage'));
const POSDisplayGeneratorPage = lazy(() => import('./pages/POSDisplayGeneratorPage'));
const PresentationSlideGeneratorPage = lazy(() => import('./pages/PresentationSlideGeneratorPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const ProfessionalsPage = lazy(() => import('./pages/ProfessionalsPage'));
const ProfessionPage = lazy(() => import('./pages/ProfessionPage'));
const SignageGeneratorPage = lazy(() => import('./pages/SignageGeneratorPage'));
const SouvenirGeneratorPage = lazy(() => import('./pages/SouvenirGeneratorPage'));
const StickerLabelGeneratorPage = lazy(() => import('./pages/StickerLabelGeneratorPage'));
const StorybookGeneratorPage = lazy(() => import('./pages/StorybookGeneratorPage'));
const TermsOfServicePage = lazy(() => import('./pages/TermsOfServicePage'));
const TShirtDesignGeneratorPage = lazy(() => import('./pages/TShirtDesignGeneratorPage'));
const UserPage = lazy(() => import('./pages/UserPage'));
const VirtualTryOnPage = lazy(() => import('./pages/VirtualTryOnPage'));
const MockupGeneratorPage = lazy(() => import('./pages/MockupGeneratorPage'));


// FIX: Export the Theme type for use in other components like Header.
export type Theme = 'light' | 'dark';

const App: React.FC = () => {
    const [user, setUser] = useState<firebase.User | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);
    const [theme, setTheme] = useState<Theme>('dark');

    const [currentPage, setCurrentPage] = useState<string>(() => {
        const hash = window.location.hash.replace('#', '');
        return Object.values(Page).includes(hash as Page) ? hash : Page.Home;
    });

    useEffect(() => {
        document.documentElement.className = theme;
    }, [theme]);
    
    const toggleTheme = useCallback(() => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    }, []);

    useEffect(() => {
        const unsubscribe = onAuthChange(async (firebaseUser) => {
            setUser(firebaseUser);
            if (firebaseUser) {
                const adminStatus = await checkIsAdmin(firebaseUser);
                setIsAdmin(adminStatus);
            } else {
                setIsAdmin(false);
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const handleNavigate = useCallback((page: string) => {
        window.scrollTo(0, 0);
        setCurrentPage(page);
        window.location.hash = page;
    }, []);

    useEffect(() => {
        const handlePopState = () => {
            const hash = window.location.hash.replace('#', '');
            const page = Object.values(Page).includes(hash as Page) ? hash : (hash.startsWith('profession/') ? hash : Page.Home);
            setCurrentPage(page);
        };
        window.addEventListener('popstate', handlePopState);
        handlePopState();
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    const renderPage = () => {
        if (currentPage.startsWith('profession/')) {
            const slug = currentPage.split('/')[1];
            return <ProfessionPage slug={slug} />;
        }

        const siteContent = {
            banners: constants.BANNERS,
            studioTools: constants.studioTools,
            testimonials: constants.testimonials,
            pricingPlans: constants.pricingPlans,
        };

        const pageEnumKey = Object.keys(Page).find(key => Page[key as keyof typeof Page] === currentPage);

        switch (currentPage) {
            case Page.Home: return <HomePage onNavigate={handleNavigate} content={siteContent} />;
            case Page.Community: return <CommunityPage onNavigate={handleNavigate} />;
            case Page.Affiliates: return <AffiliatesPage onNavigate={handleNavigate} />;
            case Page.AboutUs: return <AboutUsPage />;
            case Page.FAQ: return <FAQPage faqs={constants.FAQ_DATA} />;
            case Page.Contact: return <ContactPage />;
            case Page.TermsOfService: return <TermsOfServicePage />;
            case Page.PrivacyPolicy: return <PrivacyPolicyPage />;
            case Page.MetaAdsGenerator: return <MetaAdsGeneratorPage />;
            case Page.GoogleAdsGenerator: return <GoogleAdsGeneratorPage />;
            case Page.SocialPostGenerator: return <SocialPostGeneratorPage />;
            case Page.PostSuggestionGenerator: return <PostSuggestionGeneratorPage />;
            case Page.SocialMediaScheduling: return <SocialMediaSchedulingPage />;
            case Page.CoverPhotoGenerator: return <CoverPhotoGeneratorPage />;
            case Page.AvatarGenerator: return <AvatarGeneratorPage />;
            case Page.MagicTextEditor: return <MagicTextEditorPage />;
            case Page.VideoGenerator: return <VideoGeneratorPage />;
            case Page.AnimatedGifGenerator: return <AnimatedGifGeneratorPage />;
            case Page.VideoToVideoGenerator: return <VideoToVideoGeneratorPage />;
            case Page.AIImageEditor: return <AIImageEditorTool />;
            case Page.GenerativeFill: return <GenerativeFillTool />;
            case Page.BackgroundRemover: return <BackgroundRemoverTool />;
            case Page.PhotoEnhancer: return <PhotoEnhancerTool />;
            case Page.ObjectRemover: return <ObjectRemoverTool />;
            case Page.ImageTranslator: return <ImageTranslatorTool />;
            case Page.AIVoiceoverGenerator: return <AIVoiceoverGeneratorPage />;
            case Page.AIMusicGenerator: return <AIMusicGeneratorPage />;
            case Page.LogoGenerator: return <LogoGeneratorPage />;
            case Page.MascotGenerator: return <MascotGeneratorPage />;
            case Page.BusinessCardGenerator: return <BusinessCardGeneratorPage />;
            case Page.DigitalCardGenerator: return <DigitalCardGeneratorPage />;
            case Page.EmailSignatureGenerator: return <EmailSignatureGeneratorPage />;
            case Page.LandingPage: return <LandingPageGenerator />;
            case Page.WebsiteBannerGenerator: return <WebsiteBannerGeneratorPage />;
            case Page.InvitationGenerator: return <InvitationGeneratorPage />;
            case Page.PartyFlyerGenerator: return <PartyFlyerGeneratorPage />;
            case Page.MenuGenerator: return <MenuGeneratorPage />;
            case Page.PromotionalBannerGenerator: return <PromotionalBannerGeneratorPage />;
            case Page.BackdropGenerator: return <BackdropGeneratorPage />;
            case Page.POSDisplayGenerator: return <POSDisplayGeneratorPage />;
            case Page.SignageGenerator: return <SignageGeneratorPage />;
            case Page.SouvenirGenerator: return <SouvenirGeneratorPage />;
            case Page.MockupGenerator: return <MockupGeneratorPage />;
            case Page.VirtualTryOn: return <VirtualTryOnPage />;
            case Page.TShirtDesignGenerator: return <TShirtDesignGeneratorPage />;
            case Page.BookCoverGenerator: return <BookCoverGeneratorPage />;
            case Page.PresentationSlideGenerator: return <PresentationSlideGeneratorPage />;
            case Page.InteriorDesigner: return <InteriorDesignerPage />;
            case Page.LetterheadGenerator: return <LetterheadGeneratorPage />;
            case Page.CorporateFolderGenerator: return <CorporateFolderGeneratorPage />;
            case Page.StickerLabelGenerator: return <StickerLabelGeneratorPage />;
            case Page.PlannerGenerator: return <PlannerGeneratorPage />;
            case Page.NotepadAndEnvelopeGenerator: return <NotepadAndEnvelopeGeneratorPage />;
            case Page.BadgeAndUniformGenerator: return <BadgeAndUniformGeneratorPage />;
            case Page.PersonalizedPenGenerator: return <PersonalizedPenGeneratorPage />;
            case Page.StorybookGenerator: return <StorybookGeneratorPage />;
            case Page.ColoringBookGenerator: return <ColoringBookGeneratorPage />;
            case Page.GameGenerator: return <GameGeneratorPage />;
            case Page.ContractGenerator: return <ContractGeneratorPage />;
            case Page.CreativeStudio: return <CreativeStudioPage />;
            case Page.Editor: return <EditorPage />;
            case Page.MyContent: return <MyContentPage onNavigate={handleNavigate} />;
            case Page.User: return <UserPage user={user} onNavigate={handleNavigate} />;
            case Page.PaidTrafficService: return <PaidTrafficServicePage />;
            case Page.LoginPage: return <LoginPage onNavigate={handleNavigate} />;
            case Page.AdminPage: return isAdmin ? <AdminPage /> : <AdminLoginPage onAdminLogin={() => handleNavigate(Page.AdminPage)} />;
            case Page.AdminLoginPage: return <AdminLoginPage onAdminLogin={() => handleNavigate(Page.AdminPage)} />;
            case Page.Youtubers: return <ProfessionalsPage type="Youtubers" />;
            case Page.Influencers: return <ProfessionalsPage type="Influencers" />;
            case Page.Agencies: return <ProfessionalsPage type="Agencies" />;
            case Page.Freelancers: return <ProfessionalsPage type="Freelancers" />;
            default: return <HomePage onNavigate={handleNavigate} content={siteContent} />;
        }
    };

    if (loading) {
        return <div>Carregando...</div>;
    }

    return (
        <>
            <GoogleTranslateLoader />
            <Header onNavigate={handleNavigate} theme={theme} toggleTheme={toggleTheme} />
            <main className="main-content pt-20">
                <Suspense fallback={<div>Carregando página...</div>}>
                    {renderPage()}
                </Suspense>
            </main>
            <Footer onNavigate={handleNavigate} />
            {user && !isAdmin && <ChatWidget />}
        </>
    );
};

// FIX: Add default export to resolve the error in index.tsx.
export default App;