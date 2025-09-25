import { Type } from "@google/genai";

export interface AdVariation {
    headline: string;
    primary_text: string;
    image_prompt: string;
    // FIX: Add optional imageUrl property to store the generated image URL for ad variations.
    imageUrl?: string;
}

export interface GoogleAdVariation {
    headlines: string[];
    descriptions: string[];
}

export interface ChatMessage {
    role: 'user' | 'model';
    parts: { text: string }[];
}

export interface Testimonial {
    id?: number;
    quote: string;
    author: string;
    title: string;
    avatar: string;
}

export interface PricingPlan {
    id?: number;
    name: string;
    description: string;
    price: string;
    period: string;
    features: string[];
    isPopular: boolean;
    ctaLink: string;
}

export interface PostSuggestion {
    title: string;
    content: string;
    hashtags: string;
}

export enum Page {
    Home = 'home',
    MetaAdsGenerator = 'meta-ads-generator',
    VideoGenerator = 'video-generator',
    LandingPage = 'landing-page',
    PaidTrafficService = 'paid-traffic-service',
    Youtubers = 'youtubers',
    Influencers = 'influencers',
    Agencies = 'agencies',
    Freelancers = 'freelancers',
    Affiliates = 'affiliates',
    Editor = 'editor',
    FAQ = 'faq',
    AboutUs = 'about-us',
    Contact = 'contact',
    Community = 'community',
    PrivacyPolicy = 'privacy-policy',
    TermsOfService = 'terms-of-service',
    SocialMediaScheduling = 'social-media-scheduling',
    ImageGenerator = 'image-generator',
    AIImageEditor = 'ai-image-editor',
    BackgroundRemover = 'background-remover',
    PhotoEnhancer = 'photo-enhancer',
    ObjectRemover = 'object-remover',
    ImageTranslator = 'image-translator',
    PostSuggestionGenerator = 'post-suggestion-generator',
    SocialPostGenerator = 'social-post-generator',
    GoogleAdsGenerator = 'google-ads-generator',
    MenuGenerator = 'menu-generator',
    InvitationGenerator = 'invitation-generator',
    VideoToVideoGenerator = 'video-to-video-generator',
    AIVoiceoverGenerator = 'ai-voiceover-generator',
    AIMusicGenerator = 'ai-music-generator',
    MascotGenerator = 'mascot-generator',
    CoverPhotoGenerator = 'cover-photo-generator',
    AvatarGenerator = 'avatar-generator',
    User = 'user',
    Login = 'login',
    Admin = 'admin',
    AdminLogin = 'admin-login',
    PartyFlyerGenerator = 'party-flyer-generator',
    LogoGenerator = 'logo-generator',
    BusinessCardGenerator = 'business-card-generator',
    DigitalCardGenerator = 'digital-card-generator',
    MockupGenerator = 'mockup-generator',
    StorybookGenerator = 'storybook-generator',
    
    // Novas Ferramentas
    EmailSignatureGenerator = 'email-signature-generator',
    BadgeAndUniformGenerator = 'badge-and-uniform-generator',
    PlannerGenerator = 'planner-generator',
    NotepadAndEnvelopeGenerator = 'notepad-and-envelope-generator',
    SignageGenerator = 'signage-generator',
    PromotionalBannerGenerator = 'promotional-banner-generator',
    BackdropGenerator = 'backdrop-generator',
    POSDisplayGenerator = 'pos-display-generator',
    WebsiteBannerGenerator = 'website-banner-generator',
    PresentationSlideGenerator = 'presentation-slide-generator',
    SouvenirGenerator = 'souvenir-generator',
    TShirtDesignGenerator = 'tshirt-design-generator',
    BookCoverGenerator = 'book-cover-generator',
    ContractGenerator = 'contract-generator',
    VirtualTryOn = 'virtual-try-on',
    AnimatedGifGenerator = 'animated-gif-generator',
    GenerativeFill = 'generative-fill',
    InteriorDesigner = 'interior-designer',
    MagicTextEditor = 'magic-text-editor',

    // Itens de papelaria corporativa
    LetterheadGenerator = 'letterhead-generator',
    CorporateFolderGenerator = 'corporate-folder-generator',
    StickerLabelGenerator = 'sticker-label-generator',
    PersonalizedPenGenerator = 'personalized-pen-generator',
}

export interface StudioTool {
    id?: number;
    page: Page;
    icon: string;
    title: string;
    shortTitle: string;
    description: string;
    category: string;
    imageUrl: string;
    color?: string;
}

export interface DesignElement {
    id: string;
    design_id: string;
    type: 'text' | 'button' | 'shape' | 'image';
    x: number;
    y: number;
    width: number;
    height: number;
    content?: string;
    src?: string;
    color?: string;
    font_size?: number;
    background_color?: string;
}

export interface Banner {
    // FIX: Changed id type to allow strings from static data and dynamic generation.
    id?: number | string;
    type: 'image' | 'video';
    src: string;
    title: string;
    text: string;
}

export interface CalendarPost {
    // FIX: Allow id to be a string, as Firestore document IDs are strings.
    id?: number | string;
    scheduled_at: string; // YYYY-MM-DD
    time: string; // HH:MM
    platform: string;
    content: string;
}

export interface BrandKit {
    logo: string | null;
    colors: string[];
    primaryFont: string;
    secondaryFont: string;
}

export interface StorybookPage {
  page_text: string;
  image_prompt: string;
  imageUrl?: string;
  isGenerating?: boolean;
}

export interface FaqItem {
    id?: number;
    question: string;
    answer: string;
}