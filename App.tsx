import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Page, Theme } from './types';
import * as constants from './constants';
// FIX: Update to import the new Header component from the components directory.
import Header from './components/Header';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import GoogleTranslateLoader from './components/GoogleTranslateLoader';
import BottomNavBar from './components/BottomNavBar';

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
const FanProfilePage = lazy(() => import('./pages/FanProfilePage'));
const VirtualTryOnPage = lazy(() => import('./pages/VirtualTryOnPage'));
const MockupGeneratorPage = lazy(() => import('./pages/MockupGeneratorPage'));

const App: React.FC = () => {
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
            case Page.ImageGenerator: return <CreativeStudioPage />;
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
            case Page.FanProfile: return <FanProfilePage />;
            case Page.PaidTrafficService: return <PaidTrafficServicePage />;
            case Page.Youtubers: return <ProfessionalsPage type="Youtubers" />;
            case Page.Influencers: return <ProfessionalsPage type="Influencers" />;
            case Page.Agencies: return <ProfessionalsPage type="Agencies" />;
            case Page.Freelancers: return <ProfessionalsPage type="Freelancers" />;
            default: return <HomePage onNavigate={handleNavigate} content={siteContent} />;
        }
    };

    return (
        <div className="relative min-h-screen w-full overflow-x-hidden">
            {/* Gradient background for dark mode */}
            <div className="fixed inset-0 -z-10 bg-gradient-to-br from-[#1C163A] via-[#0D0924] to-[#110D2D] hidden dark:block"></div>
            
            {/* Animated Blobs for dark mode */}
            <div className="fixed -top-40 -left-40 w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl animate-blob -z-10 hidden dark:block"></div>
            <div className="fixed -bottom-40 -right-40 w-96 h-96 bg-fuchsia-500/20 rounded-full filter blur-3xl animate-blob animation-delay-2000 -z-10 hidden dark:block"></div>

            <GoogleTranslateLoader />
            <Header onNavigate={handleNavigate} theme={theme} toggleTheme={toggleTheme} />
            <main className={`main-content ${currentPage !== Page.Home ? 'pt-20' : ''}`}>
                <Suspense fallback={<div>Carregando página...</div>}>
                    {renderPage()}
                </Suspense>
            </main>
            <Footer onNavigate={handleNavigate} />
            <ChatWidget />
            <BottomNavBar onNavigate={handleNavigate} currentPage={currentPage} />
        </div>
    );
};

// FIX: Add default export to resolve the error in index.tsx.
export default App;