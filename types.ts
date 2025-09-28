export interface Testimonial {
    id?: number | string;
    quote: string;
    author: string;
    title: string;
    avatar: string;
}

export interface PricingPlan {
    id?: number | string;
    name: string;
    description: string;
    price: string;
    period: string;
    features: string[];
    isPopular: boolean;
    ctaLink: string;
    availability: string;
    ctaText: string;
}

export interface Banner {
    id?: number | string;
    type: 'image' | 'video';
    src: string;
    title: string;
    text: string;
}

export type Theme = 'light' | 'dark';

export enum Page {
    Home = 'home',
    Community = 'community',
    Affiliates = 'affiliates',
    AboutUs = 'about-us',
    FAQ = 'faq',
    Contact = 'contact',
    TermsOfService = 'terms-of-service',
    PrivacyPolicy = 'privacy-policy',
    MetaAdsGenerator = 'meta-ads-generator',
    GoogleAdsGenerator = 'google-ads-generator',
    SocialPostGenerator = 'social-post-generator',
    PostSuggestionGenerator = 'post-suggestion-generator',
    SocialMediaScheduling = 'social-media-scheduling',
    CoverPhotoGenerator = 'cover-photo-generator',
    AvatarGenerator = 'avatar-generator',
    MagicTextEditor = 'magic-text-editor',
    ImageGenerator = 'image-generator',
    VideoGenerator = 'video-generator',
    AnimatedGifGenerator = 'animated-gif-generator',
    VideoToVideoGenerator = 'video-to-video-generator',
    AIImageEditor = 'ai-image-editor',
    GenerativeFill = 'generative-fill',
    BackgroundRemover = 'background-remover',
    PhotoEnhancer = 'photo-enhancer',
    ObjectRemover = 'object-remover',
    ImageTranslator = 'image-translator',
    AIVoiceoverGenerator = 'ai-voiceover-generator',
    AIMusicGenerator = 'ai-music-generator',
    LogoGenerator = 'logo-generator',
    MascotGenerator = 'mascot-generator',
    BusinessCardGenerator = 'business-card-generator',
    DigitalCardGenerator = 'digital-card-generator',
    EmailSignatureGenerator = 'email-signature-generator',
    LandingPage = 'landing-page-generator',
    WebsiteBannerGenerator = 'website-banner-generator',
    InvitationGenerator = 'invitation-generator',
    PartyFlyerGenerator = 'party-flyer-generator',
    MenuGenerator = 'menu-generator',
    PromotionalBannerGenerator = 'promotional-banner-generator',
    BackdropGenerator = 'backdrop-generator',
    POSDisplayGenerator = 'pos-display-generator',
    SignageGenerator = 'signage-generator',
    SouvenirGenerator = 'souvenir-generator',
    MockupGenerator = 'mockup-generator',
    VirtualTryOn = 'virtual-try-on',
    TShirtDesignGenerator = 't-shirt-design-generator',
    BookCoverGenerator = 'book-cover-generator',
    PresentationSlideGenerator = 'presentation-slide-generator',
    InteriorDesigner = 'interior-designer',
    LetterheadGenerator = 'letterhead-generator',
    CorporateFolderGenerator = 'corporate-folder-generator',
    StickerLabelGenerator = 'sticker-label-generator',
    PlannerGenerator = 'planner-generator',
    NotepadAndEnvelopeGenerator = 'notepad-and-envelope-generator',
    BadgeAndUniformGenerator = 'badge-and-uniform-generator',
    PersonalizedPenGenerator = 'personalized-pen-generator',
    StorybookGenerator = 'storybook-generator',
    ColoringBookGenerator = 'coloring-book-generator',
    GameGenerator = 'game-generator',
    ContractGenerator = 'contract-generator',
    CreativeStudio = 'creative-studio',
    Editor = 'editor',
    MyContent = 'my-content',
    User = 'user',
// FIX: Add 'FanProfile' to the Page enum to resolve the error in App.tsx.
    FanProfile = 'fan-profile',
    PaidTrafficService = 'paid-traffic-service',
    Youtubers = 'youtubers',
    Influencers = 'influencers',
    Agencies = 'agencies',
    Freelancers = 'freelancers',
}

export interface StudioTool {
    id?: number | string;
    page: Page | string;
    icon: string;
    title: string;
    shortTitle: string;
    description: string;
    category: string;
    imageUrl: string;
    color?: string;
}

export interface FaqItem {
    id?: number | string;
    question: string;
    answer: string;
}

export interface AdVariation {
    headline: string;
    primary_text: string;
    image_prompt: string;
    imageUrl?: string;
}

export interface GoogleAdVariation {
    headlines: string[];
    descriptions: string[];
}

export interface PostSuggestion {
    title: string;
    content: string;
    hashtags: string;
}

export interface StorybookPage {
    page_text: string;
    image_prompt: string;
    imageUrl?: string;
    isGenerating?: boolean;
}

export interface GameConcept {
    name: string;
    objective: string;
    rules: string;
    components: string;
    backstory: string;
    visual_prompt: string;
    imageUrl?: string;
    gameType: string;
}

export interface DesignElement {
    id: string;
    design_id: string;
    type: 'text' | 'shape' | 'image';
    x: number;
    y: number;
    width: number;
    height: number | 'auto';
    zIndex: number;
    rotation?: number;
    content?: string;
    src?: string;
    color?: string;
    font_size?: number;
    fontFamily?: string;
    textAlign?: 'left' | 'center' | 'right';
    background_color?: string;
    borderRadius?: number;
}

export interface ChatMessage {
    role: 'user' | 'model';
    parts: { text: string }[];
}

export interface CalendarPost {
    id: number | string;
    scheduled_at: string; // YYYY-MM-DD
    time: string; // HH:mm
    platform: string;
    content: string;
}

export interface BrandKit {
    logo: string | null;
    colors: string[];
    primaryFont: string;
    secondaryFont: string;
}

export interface AIToolRecommendation {
    name: string;
    icon: string;
    description: string;
}

export interface UseCase {
    title: string;
    description: string;
}

export interface Profession {
    name: string;
    slug: string;
    icon: string;
    description: string;
    tools: AIToolRecommendation[];
    useCases: UseCase[];
}