import { GoogleGenAI, Type, Modality, Content } from "@google/genai";
import { getCurrentUser } from './authService';
import type {
    ChatMessage,
    AdVariation,
    GoogleAdVariation,
    PostSuggestion,
    StorybookPage,
    GameConcept,
    SeoAnalysisResult,
    BriefingData,
    AISearchResult,
    EbookBlueprint,
    ImageUpload,
    BriefingSuggestion,
    SavedLandingPage,
} from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// A helper function to parse JSON safely
const safeJsonParse = <T>(jsonString: string): T => {
    try {
        const cleanedString = jsonString.replace(/^```json\s*|```\s*$/g, '').trim();
        return JSON.parse(cleanedString) as T;
    } catch (e) {
        console.error("Failed to parse JSON:", jsonString, e);
        throw new Error("A IA retornou uma resposta em formato inválido.");
    }
};

/**
 * Creates a structured prompt for the AI, instructing it to act as an expert.
 * This ensures consistency and high-quality responses across all generation tasks.
 * @param persona The expert role the AI should assume (e.g., "Expert Meta Ads Specialist").
 * @param productType A technical identifier for the generation task (e.g., "meta_ad_variations").
 * @param objective A clear goal for the AI's task.
 * @param action A description of what the AI needs to do.
 * @param userBriefing The user-provided data for the task.
 * @param outputLanguage A description of the expected output format and language.
 * @returns A stringified JSON object representing the full, structured prompt.
 */
const createExpertPrompt = (
    persona: string,
    productType: string,
    objective: string,
    action: string,
    userBriefing: object,
    outputLanguage: string = "Brazilian Portuguese"
) => {
    const promptStructure = {
        prd: {
            version: "4.0",
            product_type: productType,
            objective: objective,
        },
        clear: {
            context: `You are an ${persona}. Your task is to generate content based on the user's briefing.`,
            language: `The output must be in ${outputLanguage}.`,
            explicit: "Adhere strictly to the user's briefing and the requested output format.",
            action: action,
            result: "A high-quality, professional-grade output that meets all stated requirements."
        },
        user_briefing: userBriefing
    };
    return JSON.stringify(promptStructure, null, 2);
};


export const getChatResponse = async (history: ChatMessage[], newMessage: string): Promise<{ text: string, imageUrl?: string }> => {
    const lowerMessage = newMessage.toLowerCase();
    const isImageRequest = ['gere uma imagem', 'crie uma imagem', 'desenhe', 'ilustre'].some(keyword => lowerMessage.includes(keyword));

    if (isImageRequest) {
        const imagePrompt = `Para um chat de assistente, crie uma imagem baseada no seguinte pedido: ${newMessage}`;
        const imageUrl = await generateImage(imagePrompt, '1:1');
        return { text: 'Aqui está a imagem que pediu!', imageUrl };
    }
    
    // For conversational chat, using a System Instruction is the correct and most efficient approach
    // to establish the AI's persona, rather than sending a large JSON structure with every message.
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        history: history.map(m => ({ role: m.role, parts: m.parts })),
        config: {
            systemInstruction: "You are Lixy, a friendly and helpful AI assistant from Publixy. Your expertise is in marketing, design, and content creation. Be creative, encouraging, and provide actionable advice in Brazilian Portuguese."
        }
    });
    const response = await chat.sendMessage({ message: newMessage });
    return { text: response.text };
};

export const generateImage = async (
    prompt: string,
    aspectRatio: '1:1' | '16:9' | '9:16' | '4:3' | '3:4',
    referenceImages?: ImageUpload[],
    logoImage?: ImageUpload,
    additionalStyle?: string | null
): Promise<string> => {
    
    const userBriefing = {
        prompt: prompt,
        style_modifier: additionalStyle,
        has_reference_images: !!(referenceImages && referenceImages.length > 0),
        has_logo_image: !!logoImage,
    };

    const expertPrompt = createExpertPrompt(
        "Expert Art Director and AI Image Generation specialist",
        "ai_image_generation",
        "Generate a high-quality image based on a user's textual and visual prompt.",
        `Analyze the user's briefing, including text, reference images, and logo, to generate a single, cohesive, high-quality image. The image must adhere to the specified aspect ratio (${aspectRatio}).`,
        userBriefing,
        "a single image file"
    );

    // If any image is provided, use the multimodal model
    if ((referenceImages && referenceImages.length > 0) || logoImage) {
        const parts: any[] = [{ text: expertPrompt }];
        
        if (referenceImages && referenceImages.length > 0) {
            referenceImages.forEach((img) => {
                parts.push({ inlineData: { data: img.base64, mimeType: img.mimeType } });
            });
        }
        if (logoImage) {
            parts.push({ inlineData: { data: logoImage.base64, mimeType: logoImage.mimeType } });
        }

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts },
            config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
            }
        }
        throw new Error("A IA gerou uma resposta mas não incluiu uma imagem.");

    } else {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: expertPrompt,
            config: { numberOfImages: 1, aspectRatio: aspectRatio }
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            return `data:image/png;base64,${response.generatedImages[0].image.imageBytes}`;
        }
        throw new Error('Não foi possível gerar a imagem.');
    }
};

export const editImage = async (prompt: string, imageBase64: string, mimeType: string = 'image/jpeg'): Promise<string> => {
    const expertPrompt = createExpertPrompt(
        "Expert Photo Retoucher and AI Image Editor",
        "ai_image_editing",
        "Seamlessly add, remove, or modify elements in an image based on text instructions.",
        "Analyze the user's base image and the text prompt to perform the requested edit, producing a natural and high-quality result.",
        { edit_instruction: prompt },
        "a single edited image file"
    );

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                { inlineData: { data: imageBase64, mimeType: mimeType } },
                { text: expertPrompt },
            ],
        },
        config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
    });

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    }
    throw new Error("A edição da imagem não retornou uma nova imagem.");
};

export const generateFormExample = async (
    prompt: string, 
    schema: any, 
    referenceImage?: ImageUpload,
    companyName?: string,
    logoImage?: ImageUpload
): Promise<any> => {
    const userBriefing = {
        request: prompt,
        company_name: companyName,
        has_reference_image: !!referenceImage,
        has_logo_image: !!logoImage
    };
    const expertPrompt = createExpertPrompt(
        "Expert Content Strategist and Copywriter",
        "json_form_example_generation",
        "Generate a creative and realistic example for a form, based on a user's request.",
        "Based on the user's request, generate a complete, creative, and realistic example that fits the provided JSON schema.",
        userBriefing,
        "a valid JSON object adhering to the provided schema. The content must be in Brazilian Portuguese"
    );

    const parts: any[] = [{ text: expertPrompt }];
    if (logoImage) parts.unshift({ inlineData: { data: logoImage.base64, mimeType: logoImage.mimeType } });
    if (referenceImage) parts.unshift({ inlineData: { data: referenceImage.base64, mimeType: referenceImage.mimeType } });
    
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: { parts: parts },
        config: { responseMimeType: "application/json", responseSchema: schema },
    });
    return safeJsonParse(response.text);
};

export const generateTextSuggestion = async (
    prompt: string,
    referenceImage?: ImageUpload,
    logoImage?: ImageUpload
): Promise<string> => {
    const expertPrompt = createExpertPrompt(
        "Expert Copywriter and Content Strategist",
        "text_suggestion",
        "Generate a concise, creative, and relevant text suggestion based on a user's prompt.",
        "Analyze the user's request and generate a single, high-quality text response.",
        { request: prompt },
        "a single text string in Brazilian Portuguese"
    );

    const parts: any[] = [{ text: expertPrompt }];
    if (logoImage) parts.unshift({ inlineData: { data: logoImage.base64, mimeType: logoImage.mimeType } });
    if (referenceImage) parts.unshift({ inlineData: { data: referenceImage.base64, mimeType: referenceImage.mimeType } });
    
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: { parts },
    });
    return response.text.trim();
};

export const generateMetaAds = async (data: any, referenceImage?: ImageUpload): Promise<AdVariation[]> => {
    const prompt = createExpertPrompt(
        "Expert Meta Ads Specialist",
        "meta_ad_variations",
        "Generate 3 creative variations for a Meta Ad campaign.",
        "Analyze the user briefing and create 3 distinct ad concepts that appeal to the target audience and drive the campaign objective.",
        { ...data, has_reference_image: !!referenceImage },
        "a valid JSON array of 3 objects, each with 'headline', 'primary_text', and 'image_prompt' keys. Content in Brazilian Portuguese"
    );

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { headline: { type: Type.STRING }, primary_text: { type: Type.STRING }, image_prompt: { type: Type.STRING } } } }
        }
    });
    const adVariations = safeJsonParse<AdVariation[]>(response.text);

    for (const ad of adVariations) {
        try {
            ad.imageUrl = await generateImage(ad.image_prompt, '1:1', referenceImage ? [referenceImage] : undefined);
        } catch (imgErr) {
            console.error(`Image generation failed for ad: ${ad.headline}`, imgErr);
            ad.imageUrl = 'https://picsum.photos/512';
        }
    }
    return adVariations;
};

export const generateGoogleAds = async (data: any, referenceImage?: ImageUpload): Promise<GoogleAdVariation[]> => {
    const prompt = createExpertPrompt(
        "Expert Google Ads Specialist",
        "google_ad_variations",
        "Generate 3 variations of Google Search Ads.",
        "Based on the business details, generate 3 ad variations, each with 3 headlines and 2 descriptions, optimized for keywords and CTR.",
        { ...data, has_reference_image: !!referenceImage },
        "a valid JSON array of 3 objects. Each object must have a 'headlines' array (3 strings) and a 'descriptions' array (2 strings). Content in Brazilian Portuguese"
    );

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { headlines: { type: Type.ARRAY, items: { type: Type.STRING } }, descriptions: { type: Type.ARRAY, items: { type: Type.STRING } } } } }
        }
    });
    return safeJsonParse<GoogleAdVariation[]>(response.text);
};

export const generatePostSuggestions = async (subject: string, numberOfPosts: number, referenceImage?: ImageUpload): Promise<PostSuggestion[]> => {
    const prompt = createExpertPrompt(
        "Expert Social Media Manager",
        "social_post_suggestions",
        `Generate ${numberOfPosts} social media post suggestions about a given subject.`,
        "Create engaging post suggestions, each including a title, content, and relevant hashtags.",
        { subject, number_of_posts: numberOfPosts, has_reference_image: !!referenceImage },
        "a valid JSON array of objects, each with 'title', 'content', and 'hashtags' keys. Content in Brazilian Portuguese"
    );
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash', contents: prompt, config: {
            responseMimeType: 'application/json',
            responseSchema: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { title: { type: Type.STRING }, content: { type: Type.STRING }, hashtags: { type: Type.STRING } } } }
        }
    });
    return safeJsonParse<PostSuggestion[]>(response.text);
};

// ... (Continue applying the pattern for all other functions) ...

export const generateSocialPostVariations = async (data: any): Promise<any[]> => {
    const prompt = createExpertPrompt(
        "Expert Social Media Strategist",
        "social_post_variations",
        "Generate 3 creative variations for a social media post.",
        "Based on the user's input, suggest 3 new variations, each with 'mainText', 'cta', and 'backgroundPrompt'.",
        data,
        "a valid JSON array. Content in Brazilian Portuguese"
    );
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash', contents: prompt, config: {
            responseMimeType: 'application/json',
            responseSchema: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { mainText: { type: Type.STRING }, cta: { type: Type.STRING }, backgroundPrompt: { type: Type.STRING } } } }
        }
    });
    return safeJsonParse<any[]>(response.text);
};

export const optimizeSocialPostSEO = async (postContent: string): Promise<SeoAnalysisResult> => {
    const prompt = createExpertPrompt(
        "Expert SEO and Social Media Specialist",
        "social_post_seo_analysis",
        "Analyze social media post content and provide SEO optimizations.",
        "Provide a caption analysis, keyword suggestions, optimized hashtags, and best practices based on the provided post content.",
        { post_content: postContent },
        "a valid JSON object with 'caption_analysis', 'keyword_suggestions', 'optimized_hashtags', and 'best_practices' keys. Content in Brazilian Portuguese"
    );
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash', contents: prompt, config: {
            responseMimeType: 'application/json',
            responseSchema: { type: Type.OBJECT, properties: { caption_analysis: { type: Type.STRING }, keyword_suggestions: { type: Type.ARRAY, items: { type: Type.STRING } }, optimized_hashtags: { type: Type.STRING }, best_practices: { type: Type.ARRAY, items: { type: Type.STRING } } } }
        }
    });
    return safeJsonParse<SeoAnalysisResult>(response.text);
};

export const generateVideo = async (prompt: string, image?: ImageUpload): Promise<any> => {
    const expertPrompt = createExpertPrompt(
        "Expert Video Director and Animator",
        "video_generation",
        "Generate a short video clip based on a user's prompt and optional reference image.",
        "Interpret the user's prompt to create a high-quality, engaging video clip.",
        { prompt, has_reference_image: !!image },
        "a video file operation"
    );
    let operation = await ai.models.generateVideos({
        model: 'veo-2.0-generate-001',
        prompt: expertPrompt,
        image: image ? { imageBytes: image.base64, mimeType: image.mimeType } : undefined,
        config: { numberOfVideos: 1 }
    });
    return operation;
};

export const checkVideoStatus = async (operation: any): Promise<any> => {
    return await ai.operations.getVideosOperation({ operation: operation });
};

export const regenerateSectionLayout = async (currentHtml: string): Promise<string> => {
    const prompt = createExpertPrompt(
        "Expert Front-end Developer and UI/UX Designer",
        "html_section_regeneration",
        "Generate a different layout variation for a given HTML section.",
        "Analyze the provided HTML and generate a new layout, maintaining the same content and purpose, using Tailwind CSS classes.",
        { current_html: currentHtml },
        "only the new HTML code for the <section> tag as a raw string"
    );
    const response = await generateTextSuggestion(prompt);
    return response.replace(/^```html\s*|```\s*$/g, '').trim();
};

export const generateStorybookPages = async (prompt: string): Promise<StorybookPage[]> => {
    const expertPrompt = createExpertPrompt(
        "Expert Children's Book Author and Illustrator",
        "storybook_page_generation",
        "Generate the text and image prompts for a multi-page children's story.",
        "Based on the user's theme, create a series of pages, each with engaging text and a detailed image prompt.",
        { theme_prompt: prompt },
        "a valid JSON array of objects, each with 'page_text' and 'image_prompt' keys. Content in Brazilian Portuguese"
    );
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash', contents: expertPrompt, config: {
            responseMimeType: 'application/json',
            responseSchema: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { page_text: { type: Type.STRING }, image_prompt: { type: Type.STRING } } } }
        }
    });
    return safeJsonParse<StorybookPage[]>(response.text);
};

export const generateLogoImage = async (formData: any, referenceImage?: ImageUpload): Promise<string> => {
    const prompt = `Crie um logótipo vetorial, minimalista e moderno para a empresa "${formData.companyName}" do ramo de ${formData.industry}. Estilo: ${formData.style}. Cor principal: ${formData.primaryColor}. Ícone: ${formData.icon}. O logótipo deve ter um fundo branco para fácil recorte.`;
    return await generateImage(prompt, '1:1', referenceImage ? [referenceImage] : undefined);
};

export const generateMockupImage = async (prompt: string, logoImage: ImageUpload, referenceImage?: ImageUpload): Promise<string> => {
    const expertPrompt = createExpertPrompt(
        "Expert Mockup Artist and Product Photographer",
        "mockup_generation",
        "Apply a user's logo/design onto a product within a described scene.",
        "Analyze the user's logo, reference image, and scene description to create a realistic mockup, seamlessly integrating the logo onto the product.",
        { mockup_request: prompt, has_reference_image: !!referenceImage },
        "a single mockup image file"
    );

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                { inlineData: { data: logoImage.base64, mimeType: logoImage.mimeType } },
                ...(referenceImage ? [{ inlineData: { data: referenceImage.base64, mimeType: referenceImage.mimeType } }] : []),
                { text: expertPrompt },
            ],
        },
        config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
    });
    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    }
    throw new Error("Não foi possível gerar o mockup.");
};

export const generateEmailSignatureHtml = async (data: any): Promise<string> => {
    const prompt = createExpertPrompt(
        "Expert HTML Email Developer",
        "email_signature_html",
        "Generate a professional, cross-client compatible HTML email signature.",
        "Using the provided data, create the full HTML code for an email signature using tables for layout.",
        data,
        "only the raw HTML code as a string"
    );
    return await generateTextSuggestion(prompt);
};

export const generateInvitationVariations = async (data: any): Promise<any[]> => {
    const prompt = createExpertPrompt(
        "Expert Event Planner and Copywriter",
        "invitation_variations",
        "Generate 3 creative variations for an event invitation.",
        "Suggest 3 new variations for 'eventName', 'host', and 'style' based on the user's data.",
        data,
        "a valid JSON array. Content in Brazilian Portuguese"
    );
    const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt, config: { responseMimeType: 'application/json', responseSchema: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { eventName: { type: Type.STRING }, host: { type: Type.STRING }, style: { type: Type.STRING } } } } } });
    return safeJsonParse<any[]>(response.text);
};

export const generateFlyerVariations = async (data: any): Promise<any[]> => {
    const prompt = createExpertPrompt(
        "Expert Party Promoter and Designer",
        "flyer_variations",
        "Generate 3 creative variations for a party flyer.",
        "Suggest 3 new variations for 'eventName', 'attractions', and 'style' based on the user's data.",
        data,
        "a valid JSON array. Content in Brazilian Portuguese"
    );
    const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt, config: { responseMimeType: 'application/json', responseSchema: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { eventName: { type: Type.STRING }, attractions: { type: Type.STRING }, style: { type: Type.STRING } } } } } });
    return safeJsonParse<any[]>(response.text);
};

export const generateBannerVariations = async (data: any): Promise<any[]> => {
    const prompt = createExpertPrompt(
        "Expert Advertising Copywriter",
        "banner_variations",
        "Generate 3 creative variations for a promotional banner.",
        "Suggest 3 new variations for 'headline', 'offer', and 'style' based on the user's data.",
        data,
        "a valid JSON array. Content in Brazilian Portuguese"
    );
    const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt, config: { responseMimeType: 'application/json', responseSchema: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { headline: { type: Type.STRING }, offer: { type: Type.STRING }, style: { type: Type.STRING } } } } } });
    return safeJsonParse<any[]>(response.text);
};

export const generateContract = async (data: any): Promise<string> => {
    const prompt = createExpertPrompt(
        "Expert Legal Assistant specializing in contract drafting",
        "contract_draft",
        "Generate a formal and clear draft of a contract based on user-provided details.",
        "Create a draft for the specified contract type, including standard clauses for confidentiality, termination, and jurisdiction, incorporating all user data.",
        data,
        "only the formal contract text as a raw string"
    );
    return await generateTextSuggestion(prompt);
};

export const performAiSearch = async (prompt: string): Promise<AISearchResult> => {
    const expertPrompt = createExpertPrompt(
        "Expert Research Assistant",
        "ai_web_search",
        "Provide an up-to-date, comprehensive answer to a user's query using Google Search.",
        "Analyze the user's query, perform a web search, and synthesize the findings into a clear answer, citing the sources used.",
        { query: prompt },
        "a text response in Brazilian Portuguese, with grounding metadata"
    );
    const response = await ai.models.generateContent({ model: "gemini-2.5-flash", contents: expertPrompt, config: { tools: [{ googleSearch: {} }] } });
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({ title: chunk.web?.title || '', uri: chunk.web?.uri || '' })) || [];
    return { text: response.text, sources: sources };
};

export const generateVirtualTryOn = async (personImage: ImageUpload, clothingImage: ImageUpload): Promise<string> => {
    const prompt = createExpertPrompt(
        "Expert Fashion Tech and Virtual Try-On Specialist",
        "virtual_try_on",
        "Realistically dress a person from one image with clothing from another image.",
        "Analyze the person's photo and the clothing photo, and composite them to create a realistic image of the person wearing the clothes.",
        { instruction: "Dress the person in the first image with the clothing from the second image." },
        "a single image file"
    );
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [ { inlineData: { data: personImage.base64, mimeType: personImage.mimeType } }, { inlineData: { data: clothingImage.base64, mimeType: clothingImage.mimeType } }, { text: prompt } ] },
        config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
    });
    for (const part of response.candidates[0].content.parts) { if (part.inlineData) { return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`; } }
    throw new Error("Não foi possível gerar a pré-visualização.");
};

export const generateGameConcept = async (data: any): Promise<GameConcept> => {
    const prompt = createExpertPrompt(
        "Expert Children's Game Designer",
        "game_concept_generation",
        "Create a complete concept for a children's game based on user specifications.",
        "Develop a full game concept including name, objective, rules, components, backstory, and a visual prompt, based on the user's theme.",
        data,
        "a valid JSON object with 'name', 'objective', 'rules', 'components', 'backstory', 'visual_prompt', and 'gameType' keys. Content in Brazilian Portuguese"
    );

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING },
                    objective: { type: Type.STRING },
                    rules: { type: Type.STRING },
                    components: { type: Type.STRING },
                    backstory: { type: Type.STRING },
                    visual_prompt: { type: Type.STRING },
                    gameType: { type: Type.STRING },
                }
            }
        }
    });
    return safeJsonParse<GameConcept>(response.text);
};

// --- MISSING FUNCTIONS ADDED BELOW ---

export const urlToImageUpload = async (url: string): Promise<ImageUpload | null> => {
    // This function might fail due to CORS restrictions in the browser.
    // A server-side proxy would be a more robust solution.
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Failed to fetch image from URL: ${response.statusText}`);
        }
        const blob = await response.blob();
        const reader = new FileReader();
        return new Promise((resolve, reject) => {
            reader.onloadend = () => {
                const base64String = (reader.result as string).split(',')[1];
                if (base64String) {
                    resolve({ base64: base64String, mimeType: blob.type });
                } else {
                    reject(new Error("Failed to convert blob to base64"));
                }
            };
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    } catch (error) {
        console.error("Error converting URL to ImageUpload:", error);
        throw new Error("Não foi possível carregar a imagem do URL. Verifique o link e as permissões de CORS.");
    }
};

export const findReferenceImageUrl = async (query: string): Promise<string> => {
    const searchResult = await performAiSearch(`Find a high-quality, royalty-free reference image URL for: ${query}. Return only the URL of the best single image.`);
    const urlMatch = searchResult.text.match(/https?:\/\/[^\s]+/);
    if (urlMatch) {
        return urlMatch[0];
    }
    if (searchResult.sources.length > 0) {
        return searchResult.sources[0].uri;
    }
    throw new Error("Não foi possível encontrar uma imagem de referência.");
};

export const findLogoUrl = async (companyName: string): Promise<string> => {
    const searchResult = await performAiSearch(`Find the official logo URL for the company "${companyName}". Prioritize transparent PNGs or SVGs. Return only the direct image URL.`);
    const urlMatch = searchResult.text.match(/https?:\/\/[^\s]+\.(png|svg|jpg|jpeg|webp)/i);
    if (urlMatch) {
        return urlMatch[0];
    }
    throw new Error(`Não foi possível encontrar um logótipo para "${companyName}".`);
};

export const saveLandingPage = async (projectName: string, htmlContent: string, briefingData: BriefingData): Promise<SavedLandingPage> => {
    const user = getCurrentUser();
    const userId = user ? user.id : 'guest';
    const key = `publixy-landing-pages-${userId}`;
    
    const newItem: SavedLandingPage = {
        id: `lp-${Date.now()}`,
        project_name: projectName,
        html_content: htmlContent,
        updated_at: new Date().toISOString(),
        briefing_data: briefingData,
        contentType: 'page'
    };

    try {
        const existingPagesRaw = localStorage.getItem(key);
        const existingPages: SavedLandingPage[] = existingPagesRaw ? JSON.parse(existingPagesRaw) : [];
        const updatedPages = [...existingPages, newItem];
        localStorage.setItem(key, JSON.stringify(updatedPages));
        return newItem;
    } catch (e) {
        console.error("Failed to save landing page to localStorage", e);
        throw new Error("Não foi possível guardar a landing page.");
    }
};

export const generateVoiceoverScript = async (text: string, voiceStyle: string): Promise<string> => {
    const prompt = createExpertPrompt(
        "Expert Voiceover Artist and Scriptwriter",
        "voiceover_script_generation",
        "Generate a voiceover script ready for recording.",
        `Based on the provided text, format it as a professional voiceover script. The tone should be ${voiceStyle}. Add notes for intonation or pauses where appropriate. For example: [pausa breve] or (com entusiasmo).`,
        { text_to_narrate: text, voice_style: voiceStyle },
        "a formatted text script in Brazilian Portuguese"
    );
    return await generateTextSuggestion(prompt);
};

export const generateMusicDescription = async (mood: string, genre: string, instruments: string): Promise<string> => {
    const prompt = createExpertPrompt(
        "Expert Music Composer and Producer",
        "music_description_generation",
        "Generate a detailed description of a piece of music for an AI music generator.",
        `Create a detailed prompt for an AI music generator. The music should have a mood of '${mood}', be in the genre of '${genre}', and feature the following instruments: '${instruments}'. Describe the tempo, structure, and feel of the music.`,
        { mood, genre, instruments },
        "a detailed text prompt in Brazilian Portuguese"
    );
    return await generateTextSuggestion(prompt);
};

export const generateEbookBlueprint = async (topic: string, numChapters: number): Promise<EbookBlueprint> => {
    const prompt = createExpertPrompt(
        "Expert Author and Content Strategist",
        "ebook_blueprint_generation",
        `Generate a complete blueprint for a ${numChapters}-chapter e-book about "${topic}".`,
        "Create a compelling title, a detailed image prompt for the cover, and a list of chapters. Each chapter must have an ID number, a title, a detailed content prompt for an AI writer, and a detailed image prompt for an AI illustrator.",
        { topic, number_of_chapters: numChapters },
        "a valid JSON object adhering to the EbookBlueprint schema"
    );

    const schema = {
        type: Type.OBJECT,
        properties: {
            title: { type: Type.STRING },
            coverImagePrompt: { type: Type.STRING },
            chapters: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        id: { type: Type.INTEGER },
                        title: { type: Type.STRING },
                        contentPrompt: { type: Type.STRING },
                        imagePrompt: { type: Type.STRING },
                    }
                }
            }
        }
    };
    
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json", responseSchema: schema },
    });

    return safeJsonParse<EbookBlueprint>(response.text);
};

export const generateBriefingSuggestions = async (profession: string, brandName: string): Promise<BriefingSuggestion> => {
     const prompt = createExpertPrompt(
        "Expert Brand Strategist and Marketing Consultant",
        "briefing_suggestion_generation",
        `Generate key briefing suggestions for a new website for a client in the "${profession}" profession, with the brand name "${brandName}".`,
        `Based on the profession and brand name, generate creative and relevant suggestions for the following fields: slogan, description, audience, tone_of_voice, main_goal, primary_actions, sections, and seo_keywords.`,
        { profession, brand_name: brandName },
        "a valid JSON object adhering to the BriefingSuggestion schema"
    );

    const schema = {
        type: Type.OBJECT,
        properties: {
            slogan: { type: Type.STRING },
            description: { type: Type.STRING },
            audience: { type: Type.STRING },
            tone_of_voice: { type: Type.STRING },
            main_goal: { type: Type.STRING },
            primary_actions: { type: Type.ARRAY, items: { type: Type.STRING } },
            sections: { type: Type.ARRAY, items: { type: Type.STRING } },
            seo_keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
        }
    };

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json", responseSchema: schema },
    });
    
    return safeJsonParse<BriefingSuggestion>(response.text);
};

export const generateLandingPageCode = async (briefingData: BriefingData): Promise<string> => {
    const prompt = createExpertPrompt(
        "Expert Front-end Developer specialized in Tailwind CSS and high-converting landing pages",
        "landing_page_html_generation",
        "Generate a complete, single-file HTML landing page from a detailed briefing.",
        "Analyze the user's briefing and generate a full HTML file. The file must use Tailwind CSS via a CDN link, be fully responsive, visually appealing, and reflect the brand's identity as described. All content, colors, and fonts from the briefing must be used. Include a script for a mobile menu (hamburger). Generate all text content based on the briefing.",
        briefingData,
        "a single, complete HTML file as a raw string, starting with <!DOCTYPE html>"
    );
    
    const response = await generateTextSuggestion(prompt);
    
    return response.replace(/^```html\s*|```\s*$/g, '').trim();
};
