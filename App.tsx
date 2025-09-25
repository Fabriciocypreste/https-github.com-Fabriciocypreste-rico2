import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import HomePage from './pages/HomePage';
import MetaAdsGeneratorPage from './pages/MetaAdsGeneratorPage';
import VideoGeneratorPage from './pages/VideoGeneratorPage';
import LandingPageGenerator from './pages/LandingPageGenerator';
import PaidTrafficServicePage from './pages/PaidTrafficServicePage';
import ProfessionalsPage from './pages/ProfessionalsPage';
import AffiliatesPage from './pages/AffiliatesPage';
import EditorPage from './pages/EditorPage';
import SocialMediaSchedulingPage from './pages/ContentCalendarPage';
import { Page, StudioTool, PricingPlan, Testimonial, Banner, FaqItem } from './types';
import * as staticContent from './constants';
import ImageGeneratorTool from './pages/creative-tools/ImageGeneratorTool';
import AIImageEditorTool from './pages/creative-tools/AIImageEditorTool';
import BackgroundRemoverTool from './pages/creative-tools/BackgroundRemoverTool';
import PhotoEnhancerTool from './pages/creative-tools/PhotoEnhancerTool';
import ObjectRemoverTool from './pages/creative-tools/ObjectRemoverTool';
import ImageTranslatorTool from './pages/creative-tools/ImageTranslatorTool';
import PostSuggestionGeneratorPage from './pages/PostSuggestionGeneratorPage';
import SocialPostGeneratorPage from './pages/SocialPostGeneratorPage';
import GoogleAdsGeneratorPage from './pages/GoogleAdsGeneratorPage';
import MenuGeneratorPage from './pages/MenuGeneratorPage';
import InvitationGeneratorPage from './pages/InvitationGeneratorPage';
import VideoToVideoGeneratorPage from './pages/VideoToVideoGeneratorPage';
import AIVoiceoverGeneratorPage from './pages/AIVoiceoverGeneratorPage';
import AIMusicGeneratorPage from './pages/AIMusicGeneratorPage';
import MascotGeneratorPage from './pages/MascotGeneratorPage';
import CoverPhotoGeneratorPage from './pages/CoverPhotoGeneratorPage';
import AvatarGeneratorPage from './pages/AvatarGeneratorPage';
import FAQPage from './pages/FAQPage';
import PartyFlyerGeneratorPage from './pages/PartyFlyerGeneratorPage';
import LogoGeneratorPage from './pages/LogoGeneratorPage';
import BusinessCardGeneratorPage from './pages/BusinessCardGeneratorPage';
import DigitalCardGeneratorPage from './pages/DigitalCardGeneratorPage';
import MockupGeneratorPage from './pages/MockupGeneratorPage';
import StorybookGeneratorPage from './pages/StorybookGeneratorPage';
import EmailSignatureGeneratorPage from './pages/EmailSignatureGeneratorPage';
import BadgeAndUniformGeneratorPage from './pages/BadgeAndUniformGeneratorPage';
import PlannerGeneratorPage from './pages/PlannerGeneratorPage';
import NotepadAndEnvelopeGeneratorPage from './pages/NotepadAndEnvelopeGeneratorPage';
import SignageGeneratorPage from './pages/SignageGeneratorPage';
import PromotionalBannerGeneratorPage from './pages/PromotionalBannerGeneratorPage';
import BackdropGeneratorPage from './pages/BackdropGeneratorPage';
import POSDisplayGeneratorPage from './pages/POSDisplayGeneratorPage';
import WebsiteBannerGeneratorPage from './pages/WebsiteBannerGeneratorPage';
import PresentationSlideGeneratorPage from './pages/PresentationSlideGeneratorPage';
import SouvenirGeneratorPage from './pages/SouvenirGeneratorPage';
import TShirtDesignGeneratorPage from './pages/TShirtDesignGeneratorPage';
import BookCoverGeneratorPage from './pages/BookCoverGeneratorPage';
import LetterheadGeneratorPage from './pages/LetterheadGeneratorPage';
import CorporateFolderGeneratorPage from './pages/CorporateFolderGeneratorPage';
import StickerLabelGeneratorPage from './pages/StickerLabelGeneratorPage';
import PersonalizedPenGeneratorPage from './pages/PersonalizedPenGeneratorPage';
import AboutUsPage from './pages/AboutUsPage';
import ContactPage from './pages/ContactPage';
import CommunityPage from './pages/CommunityPage';
import ContractGeneratorPage from './pages/ContractGeneratorPage';
import GoogleTranslateLoader from './components/GoogleTranslateLoader';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import HeroSection from './components/HeroSection';
import LoadingWorkspacePage from './components/LoadingWorkspacePage';
import VirtualTryOnPage from './pages/VirtualTryOnPage';
import AnimatedGifGeneratorPage from './pages/AnimatedGifGeneratorPage';
import GenerativeFillTool from './pages/creative-tools/GenerativeFillTool';
import InteriorDesignerPage from './pages/InteriorDesignerPage';
import MagicTextEditorPage from './pages/MagicTextEditorPage';

export type Theme = 'light' | 'dark';

interface SiteContent {
    banners: Banner[];
    studioTools: StudioTool[];
    testimonials: Testimonial[];
    pricingPlans: PricingPlan[];
    faqs: FaqItem[];
}

const App: React.FC = () => {
    const [isWorkspaceLoading, setIsWorkspaceLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState<string>(() => {
        const hash = window.location.hash.substring(1);
        const userPages = [Page.User, Page.Login, Page.Admin, Page.AdminLogin];
        if (hash && Object.values(Page).includes(hash as Page) && !userPages.includes(hash as Page)) {
            return hash;
        }
        return Page.Home;
    });
    const [theme, setTheme] = useState<Theme>('dark');
    const [siteContent, setSiteContent] = useState<SiteContent>({
        banners: staticContent.BANNERS,
        studioTools: staticContent.studioTools,
        testimonials: staticContent.testimonials,
        pricingPlans: staticContent.pricingPlans,
        faqs: staticContent.FAQ_DATA
    });

    const handleNavigate = useCallback((page: string) => {
        setCurrentPage(page);
        window.location.hash = page;
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') as Theme;
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
        setTheme(initialTheme);
        if (initialTheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }

        const workspaceTimer = setTimeout(() => {
            setIsWorkspaceLoading(false);
        }, 4500);
        
        return () => {
            clearTimeout(workspaceTimer);
        };
    }, []);
    
    const toggleTheme = useCallback(() => {
        setTheme(prevTheme => {
            const newTheme = prevTheme === 'light' ? 'dark' : 'light';
            localStorage.setItem('theme', newTheme);
            if (newTheme === 'dark') {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
            return newTheme;
        });
    }, []);
    
    const renderPage = () => {
        switch (currentPage) {
            case Page.Home: return <HomePage onNavigate={handleNavigate} content={siteContent} />;
            case Page.MetaAdsGenerator: return <MetaAdsGeneratorPage />;
            case Page.VideoGenerator: return <VideoGeneratorPage />;
            case Page.LandingPage: return <LandingPageGenerator />;
            case Page.PaidTrafficService: return <PaidTrafficServicePage />;
            case Page.Youtubers: return <ProfessionalsPage type="Youtubers" />;
            case Page.Influencers: return <ProfessionalsPage type="Influencers" />;
            case Page.Agencies: return <ProfessionalsPage type="Agencies" />;
            case Page.Freelancers: return <ProfessionalsPage type="Freelancers" />;
            case Page.Affiliates: return <AffiliatesPage onNavigate={handleNavigate} />;
            case Page.Editor: return <EditorPage />;
            case Page.SocialMediaScheduling: return <SocialMediaSchedulingPage />;
            case Page.ImageGenerator: return <ImageGeneratorTool />;
            case Page.AIImageEditor: return <AIImageEditorTool />;
            case Page.BackgroundRemover: return <BackgroundRemoverTool />;
            case Page.PhotoEnhancer: return <PhotoEnhancerTool />;
            case Page.ObjectRemover: return <ObjectRemoverTool />;
            case Page.ImageTranslator: return <ImageTranslatorTool />;
            case Page.GenerativeFill: return <GenerativeFillTool />;
            case Page.PostSuggestionGenerator: return <PostSuggestionGeneratorPage />;
            case Page.SocialPostGenerator: return <SocialPostGeneratorPage />;
            case Page.GoogleAdsGenerator: return <GoogleAdsGeneratorPage />;
            case Page.MenuGenerator: return <MenuGeneratorPage />;
            case Page.InvitationGenerator: return <InvitationGeneratorPage />;
            case Page.VideoToVideoGenerator: return <VideoToVideoGeneratorPage />;
            case Page.AIVoiceoverGenerator: return <AIVoiceoverGeneratorPage />;
            case Page.AIMusicGenerator: return <AIMusicGeneratorPage />;
            case Page.MascotGenerator: return <MascotGeneratorPage />;
            case Page.CoverPhotoGenerator: return <CoverPhotoGeneratorPage />;
            case Page.AvatarGenerator: return <AvatarGeneratorPage />;
            case Page.FAQ: return <FAQPage faqs={siteContent.faqs} />;
            case Page.PartyFlyerGenerator: return <PartyFlyerGeneratorPage />;
            case Page.LogoGenerator: return <LogoGeneratorPage />;
            case Page.BusinessCardGenerator: return <BusinessCardGeneratorPage />;
            case Page.DigitalCardGenerator: return <DigitalCardGeneratorPage />;
            case Page.MockupGenerator: return <MockupGeneratorPage />;
            case Page.StorybookGenerator: return <StorybookGeneratorPage />;
            case Page.EmailSignatureGenerator: return <EmailSignatureGeneratorPage />;
            case Page.BadgeAndUniformGenerator: return <BadgeAndUniformGeneratorPage />;
            case Page.PlannerGenerator: return <PlannerGeneratorPage />;
            case Page.NotepadAndEnvelopeGenerator: return <NotepadAndEnvelopeGeneratorPage />;
            case Page.SignageGenerator: return <SignageGeneratorPage />;
            case Page.PromotionalBannerGenerator: return <PromotionalBannerGeneratorPage />;
            case Page.BackdropGenerator: return <BackdropGeneratorPage />;
            case Page.POSDisplayGenerator: return <POSDisplayGeneratorPage />;
            case Page.WebsiteBannerGenerator: return <WebsiteBannerGeneratorPage />;
            case Page.PresentationSlideGenerator: return <PresentationSlideGeneratorPage />;
            case Page.SouvenirGenerator: return <SouvenirGeneratorPage />;
            case Page.TShirtDesignGenerator: return <TShirtDesignGeneratorPage />;
            case Page.BookCoverGenerator: return <BookCoverGeneratorPage />;
            case Page.LetterheadGenerator: return <LetterheadGeneratorPage />;
            case Page.CorporateFolderGenerator: return <CorporateFolderGeneratorPage />;
            case Page.StickerLabelGenerator: return <StickerLabelGeneratorPage />;
            case Page.PersonalizedPenGenerator: return <PersonalizedPenGeneratorPage />;
            case Page.AboutUs: return <AboutUsPage />;
            case Page.Contact: return <ContactPage />;
            case Page.Community: return <CommunityPage onNavigate={handleNavigate} />;
            case Page.ContractGenerator: return <ContractGeneratorPage />;
            case Page.PrivacyPolicy: return <PrivacyPolicyPage />;
            case Page.TermsOfService: return <TermsOfServicePage />;
            case Page.VirtualTryOn: return <VirtualTryOnPage />;
            case Page.AnimatedGifGenerator: return <AnimatedGifGeneratorPage />;
            case Page.InteriorDesigner: return <InteriorDesignerPage />;
            case Page.MagicTextEditor: return <MagicTextEditorPage />;
            default: return <HomePage onNavigate={handleNavigate} content={siteContent} />;
        }
    };

    if (isWorkspaceLoading) {
        return <LoadingWorkspacePage />;
    }

    return (
        <div className="flex flex-col min-h-screen">
            <GoogleTranslateLoader />
            <Header onNavigate={handleNavigate} theme={theme} toggleTheme={toggleTheme} />
            <main className="flex-grow pt-20 animate-fadeIn">
                {currentPage === Page.Home ? (
                    <>
                        <HeroSection />
                        <HomePage onNavigate={handleNavigate} content={siteContent} />
                    </>
                ) : (
                    <div className="container mx-auto py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
                        {renderPage()}
                    </div>
                )}
            </main>
            <ChatWidget />
            <Footer onNavigate={handleNavigate} />
        </div>
    );
};

export default App;