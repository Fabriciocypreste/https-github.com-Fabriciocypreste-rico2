import { GoogleGenAI, GenerateContentResponse, Type, Modality, Chat, Content } from "@google/genai";

// FIX: All type definitions are now consolidated and exported from this file.

export type Theme = 'light' | 'dark';

// FIX: Added User type definition
export interface User {
    id: string;
    email: string;
}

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
    GoogleSearchAssistant = 'google-search-assistant',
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
    SoundStudio = 'sound-studio',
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
    EbookGenerator = 'ebook-generator',
    CreativeStudio = 'creative-studio',
    FanProfile = 'fan-profile',
    PaidTrafficService = 'paid-traffic-service',
    MasterPromptGenerator = 'master-prompt-generator',
    SiteGenerator = 'site-generator',
    Youtubers = 'youtubers',
    Influencers = 'influencers',
    Agencies = 'agencies',
    Freelancers = 'freelancers',
    // FIX: Added missing page routes to the enum
    Editor = 'editor',
    Admin = 'admin',
    MyContent = 'my-content',
    User = 'user',
    Login = 'login'
}

export interface Testimonial {
    id?: number | string;
    quote: string;
    author: string;
    title: string;
    avatar: string;
}

export interface PricingPlan {
    id?: string;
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
    id: string;
    type: 'image' | 'video';
    src: string;
    title: string;
    text: string;
}

export interface StudioTool {
    id?: string;
    page: string;
    icon: string;
    title: string;
    shortTitle: string;
    description: string;
    category: string;
    imageUrl: string;
    color: string;
}

export interface FaqItem {
    id?: number | string;
    question: string;
    answer: string;
}

export interface ChatMessage {
    role: 'user' | 'model';
    parts: { text: string }[];
    imageUrl?: string;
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

export interface DesignElement {
    id: string;
    design_id: string;
    type: 'text' | 'shape' | 'image';
    x: number;
    y: number;
    width: number;
    height: number | 'auto';
    zIndex: number;
    rotation: number;
    content?: string;
    src?: string;
    color?: string;
    font_size?: number;
    fontFamily?: string;
    textAlign?: 'left' | 'center' | 'right';
    background_color?: string;
    borderRadius?: number;
}

export interface GameConcept {
    name: string;
    objective: string;
    rules: string;
    components: string;
    backstory: string;
    visual_prompt: string;
    gameType: string;
    imageUrl?: string;
}

export interface CalendarPost {
    id: number;
    scheduled_at: string; // YYYY-MM-DD
    time: string; // HH:MM
    platform: string;
    content: string;
    contentType?: 'post'; // FIX: Add optional property for type safety in MyContentPage
}

export interface BrandKit {
    logo: string | null;
    colors: string[];
    primaryFont: string;
    secondaryFont: string;
    brand_images: string[];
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
    color?: string;
}

export interface SearchSource {
    title: string;
    uri: string;
}

export interface AISearchResult {
    text: string;
    sources: SearchSource[];
}

export interface SeoAnalysisResult {
    caption_analysis: string;
    keyword_suggestions: string[];
    optimized_hashtags: string;
    best_practices: string[];
}

export interface BriefingData {
    project_info: {
        profession: string;
        project_name: string;
        brand_name: string;
        slogan: string;
        description: string;
        story: string;
        audience: string;
        tone_of_voice: string;
    };
    visual_identity: {
        logo_url: string;
        logo_description: string;
        office_description: string;
        favicon_url: string;
        brand_images: string[];
        color_palette: string[];
        typography: string;
        style: string;
        reference_sites: string[];
        illustration_style: string;
        referenceImage?: {
            base64: string;
            mimeType: string;
        } | null;
    };
    site_objectives: {
        main_goal: string;
        primary_actions: string[];
        integrations: string[];
    };
    site_structure: {
        sections: string[];
    };
    content_and_copy: {
        generate_texts_with_ai: boolean;
        seo_keywords: string[];
        primary_language: string;
        cta_examples: string[];
    };
    functionalities: {
        forms: boolean;
        blog: boolean;
        chatbot: boolean;
        responsive: boolean;
        seo_optimized: boolean;
        user_login: boolean;
        custom_features: string[];
    };
    contact_and_socials: {
        phone: string;
        email: string;
        address: string;
        whatsapp: string;
        instagram: string;
        facebook: string;
        linkedin: string;
        twitter: string;
        tiktok: string;
    };
    notes: {
        dont_include: string;
        extra_instructions: string;
    };
    seo: {
        meta_title: string;
        meta_description: string;
    };
}

// E-book Generator Types
export interface EbookChapterBlueprint {
  id: number;
  title: string;
  contentPrompt: string;
  imagePrompt: string;
}

export interface EbookBlueprint {
  title: string;
  coverImagePrompt: string;
  chapters: EbookChapterBlueprint[];
}

export interface EbookChapter extends EbookChapterBlueprint {
  content: string; // HTML content
  imageUrls: string[];
}

export interface Ebook {
  title: string;
  coverImageUrl: string;
  chapters: EbookChapter[];
  blueprint: EbookBlueprint; // Store original prompts for regeneration
}

export interface ImageUpload {
    base64: string;
    mimeType: string;
}

export interface BriefingSuggestion {
    slogan?: string;
    description?: string;
    audience?: string;
    tone_of_voice?: string;
    main_goal?: string;
    primary_actions?: string[];
    sections?: string[];
    seo_keywords?: string[];
}

// FIX: Added types for saved user content
export interface SavedItem {
    id: string;
    project_name: string;
    html_content: string;
    updated_at: string; // ISO string
}

export interface SavedLandingPage extends SavedItem {
    briefing_data: BriefingData;
    contentType?: 'page';
}

export interface SavedDesign extends SavedItem {
    design_type: string;
    contentType?: 'design';
}