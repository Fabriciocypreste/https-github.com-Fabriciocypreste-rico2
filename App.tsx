import React, { useState, useEffect } from 'react';
// FIX: Update Firebase User type import to use the compat version.
import firebase from 'firebase/compat/app';
import { onAuthChange, checkIsAdmin } from './services/firebaseService';
import { Page } from './types';
import * as constants from './constants';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import HeroSection from './components/HeroSection';
import HomePage from './pages/HomePage';
import MetaAdsGeneratorPage from './pages/MetaAdsGeneratorPage';
import GoogleAdsGeneratorPage from './pages/GoogleAdsGeneratorPage';
import SocialPostGeneratorPage from './pages/SocialPostGeneratorPage';
import PostSuggestionGeneratorPage from './pages/PostSuggestionGeneratorPage';
import SocialMediaSchedulingPage from './pages/ContentCalendarPage';
import CoverPhotoGeneratorPage from './pages/CoverPhotoGeneratorPage';
import AvatarGeneratorPage from './pages/AvatarGeneratorPage';
import MagicTextEditorPage from './pages/MagicTextEditorPage';
import CreativeStudioPage from './pages/CreativeStudioPage';
import VideoGeneratorPage from './pages/VideoGeneratorPage';
import AnimatedGifGeneratorPage from './pages/AnimatedGifGeneratorPage';
import VideoToVideoGeneratorPage from './pages/VideoToVideoGeneratorPage';
import AIImageEditorTool from './pages/creative-tools/AIImageEditorTool';
import GenerativeFillTool from './pages/creative-tools/GenerativeFillTool';
import BackgroundRemoverTool from './pages/creative-tools/BackgroundRemoverTool';
import PhotoEnhancerTool from './pages/creative-tools/PhotoEnhancerTool';
import ObjectRemoverTool from './pages/creative-tools/ObjectRemoverTool';
import ImageTranslatorTool from './pages/creative-tools/ImageTranslatorTool';
import AIVoiceoverGeneratorPage from './pages/AIVoiceoverGeneratorPage';
import AIMusicGeneratorPage from './pages/AIMusicGeneratorPage';
import LogoGeneratorPage from './pages/LogoGeneratorPage';
import MascotGeneratorPage from './pages/MascotGeneratorPage';
import BusinessCardGeneratorPage from './pages/BusinessCardGeneratorPage';
import DigitalCardGeneratorPage from './pages/DigitalCardGeneratorPage';
import EmailSignatureGeneratorPage from './pages/EmailSignatureGeneratorPage';
import LandingPageGenerator from './pages/LandingPageGenerator';
import WebsiteBannerGeneratorPage from './pages/WebsiteBannerGeneratorPage';
import InvitationGeneratorPage from './pages/InvitationGeneratorPage';
import PartyFlyerGeneratorPage from './pages/PartyFlyerGeneratorPage';
import MenuGeneratorPage from './pages/MenuGeneratorPage';
import PromotionalBannerGeneratorPage from './pages/PromotionalBannerGeneratorPage';
import BackdropGeneratorPage from './pages/BackdropGeneratorPage';
import POSDisplayGeneratorPage from './pages/POSDisplayGeneratorPage';
import SignageGeneratorPage from './pages/SignageGeneratorPage';
import SouvenirGeneratorPage from './pages/SouvenirGeneratorPage';
import MockupGeneratorPage from './pages/MockupGeneratorPage';
import VirtualTryOnPage from './pages/VirtualTryOnPage';
import TShirtDesignGeneratorPage from './pages/TShirtDesignGeneratorPage';
import BookCoverGeneratorPage from './pages/BookCoverGeneratorPage';
import PresentationSlideGeneratorPage from './pages/PresentationSlideGeneratorPage';
import InteriorDesignerPage from './pages/InteriorDesignerPage';
import LetterheadGeneratorPage from './pages/LetterheadGeneratorPage';
import CorporateFolderGeneratorPage from './pages/CorporateFolderGeneratorPage';
import StickerLabelGeneratorPage from './pages/StickerLabelGeneratorPage';
import PlannerGeneratorPage from './pages/PlannerGeneratorPage';
import NotepadAndEnvelopeGeneratorPage from './pages/NotepadAndEnvelopeGeneratorPage';
import BadgeAndUniformGeneratorPage from './pages/BadgeAndUniformGeneratorPage';
import PersonalizedPenGeneratorPage from './pages/PersonalizedPenGeneratorPage';
import StorybookGeneratorPage from './pages/StorybookGeneratorPage';
import ContractGeneratorPage from './pages/ContractGeneratorPage';
import EditorPage from './pages/EditorPage';
import MyContentPage from './pages/MyContentPage';
import UserPage from './pages/UserPage';
import PaidTrafficServicePage from './pages/PaidTrafficServicePage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AboutUsPage from './pages/AboutUsPage';
import AffiliatesPage from './pages/AffiliatesPage';
import CommunityPage from './pages/CommunityPage';
import ContactPage from './pages/ContactPage';
import FAQPage from './pages/FAQPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import GoogleTranslateLoader from './components/GoogleTranslateLoader';
import ProfessionPage from './pages/ProfessionPage';

export type Theme = 'light' | 'dark';
// FIX: The User type is available on the top-level firebase namespace with the compat library.
type User = firebase.User;

const App: React.FC = () => {
    const [theme, setTheme] = useState<Theme>('dark');
    const [currentPage, setCurrentPage] = useState<string>(Page.Home);
    const [user, setUser] = useState<User | null>(null);
    const [isAdmin, setIsAdmin] = useState<boolean>(false);
    const [authLoading, setAuthLoading] = useState<boolean>(true);
    
    useEffect(() => {
        const storedTheme = localStorage.getItem('theme') as Theme | null;
        if (storedTheme) {
            setTheme(storedTheme);
        } else {
            const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
            setTheme(prefersDark ? 'dark' : 'light');
        }
    }, []);

    useEffect(() => {
        document.documentElement.className = theme;
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        const unsubscribe = onAuthChange(async (user) => {
            setUser(user);
            if (user) {
                const isAdminUser = await checkIsAdmin(user);
                setIsAdmin(isAdminUser);
            } else {
                setIsAdmin(false);
            }
            setAuthLoading(false);
        });
        return () => unsubscribe();
    }, []);
    
    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash.replace('#', '');
            if (hash.startsWith('profession/')) {
                setCurrentPage(hash);
            } else if (Object.values(Page).includes(hash as Page)) {
                setCurrentPage(hash);
            } else if (hash === '') {
                 setCurrentPage(Page.Home);
            }
        };
        window.addEventListener('hashchange', handleHashChange);
        handleHashChange(); // Check on initial load
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };
    
    const handleNavigate = (page: string) => {
        window.location.hash = page;
        // The hashchange listener will call setCurrentPage
    };

    const renderPage = () => {
        if (authLoading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
        
        if (currentPage.startsWith('profession/')) {
            const slug = currentPage.split('/')[1];
            return <ProfessionPage slug={slug} />;
        }

        if (currentPage === Page.AdminPage) {
            return isAdmin ? <AdminPage /> : <AdminLoginPage onAdminLogin={() => handleNavigate(Page.AdminPage)} />;
        }
        if (currentPage === Page.LoginPage && user) {
             handleNavigate(Page.User); // Redirect if logged in
             return null;
        }

        const pageContent = {
            banners: constants.BANNERS,
            studioTools: constants.studioTools,
            testimonials: constants.testimonials,
            pricingPlans: constants.pricingPlans,
        };

        switch (currentPage) {
            case Page.Home: return <HomePage onNavigate={handleNavigate} content={pageContent} />;
            case Page.MetaAdsGenerator: return <MetaAdsGeneratorPage />;
            case Page.GoogleAdsGenerator: return <GoogleAdsGeneratorPage />;
            case Page.SocialPostGenerator: return <SocialPostGeneratorPage />;
            case Page.PostSuggestionGenerator: return <PostSuggestionGeneratorPage />;
            case Page.SocialMediaScheduling: return <SocialMediaSchedulingPage />;
            case Page.CoverPhotoGenerator: return <CoverPhotoGeneratorPage />;
            case Page.AvatarGenerator: return <AvatarGeneratorPage />;
            case Page.MagicTextEditor: return <MagicTextEditorPage />;
            case Page.CreativeStudio: return <CreativeStudioPage />;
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
            case Page.ContractGenerator: return <ContractGeneratorPage />;
            case Page.Editor: return <EditorPage />;
            case Page.MyContent: return <MyContentPage onNavigate={handleNavigate}/>;
            case Page.User: return user ? <UserPage user={user} onNavigate={handleNavigate} /> : <LoginPage onNavigate={handleNavigate}/>;
            case Page.PaidTrafficService: return <PaidTrafficServicePage />;
            case Page.LoginPage: return <LoginPage onNavigate={handleNavigate}/>;
            case Page.AboutUs: return <AboutUsPage />;
            case Page.Affiliates: return <AffiliatesPage onNavigate={handleNavigate} />;
            case Page.Community: return <CommunityPage onNavigate={handleNavigate} />;
            case Page.Contact: return <ContactPage />;
            case Page.FAQ: return <FAQPage faqs={constants.FAQ_DATA} />;
            case Page.PrivacyPolicy: return <PrivacyPolicyPage />;
            case Page.TermsOfService: return <TermsOfServicePage />;
            default: return <HomePage onNavigate={handleNavigate} content={pageContent} />;
        }
    };

    const isHomePage = currentPage === Page.Home;

    return (
        <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] min-h-screen">
            <GoogleTranslateLoader />
            <Header onNavigate={handleNavigate} theme={theme} toggleTheme={toggleTheme} />
            <main className={`pt-20 ${isHomePage ? '' : 'container mx-auto px-4 sm:px-6 lg:px-8 py-8'}`}>
                {isHomePage && <HeroSection />}
                {renderPage()}
            </main>
            {!isHomePage && <Footer onNavigate={handleNavigate} />}
            <ChatWidget />
        </div>
    );
};

export default App;