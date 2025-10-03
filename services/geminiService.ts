import { GoogleGenAI, Type, Modality, Content } from "@google/genai";
import { supabase } from './supabaseService';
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
} from '../types';

// This is defined in components/ImageBrandingOptions.tsx but needed here.
export interface ImageUpload {
    base64: string;
    mimeType: string;
}

// This seems to be missing from types.ts, defining it based on usage in BriefingForm.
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

export const getChatResponse = async (history: ChatMessage[], newMessage: string): Promise<{ text: string, imageUrl?: string }> => {
    const lowerMessage = newMessage.toLowerCase();
    const isImageRequest = ['gere uma imagem', 'crie uma imagem', 'desenhe', 'ilustre'].some(keyword => lowerMessage.includes(keyword));

    if (isImageRequest) {
        const imagePrompt = `Para um chat de assistente, crie uma imagem baseada no seguinte pedido: ${newMessage}`;
        const imageUrl = await generateImage(imagePrompt, '1:1');
        return { text: 'Aqui está a imagem que pediu!', imageUrl };
    }

    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        history: history.map(m => ({ role: m.role, parts: m.parts })),
    });
    const response = await chat.sendMessage({ message: newMessage });
    return { text: response.text };
};

export const generateImage = async (
    prompt: string,
    aspectRatio: '1:1' | '16:9' | '9:16' | '4:3' | '3:4',
    referenceImage?: ImageUpload,
    logoImage?: ImageUpload,
    additionalStyle?: string | null
): Promise<string> => {
    let fullPrompt = prompt;
    if (additionalStyle) {
        fullPrompt += additionalStyle;
    }
    // Note: generateImages API is simpler and doesn't take structured multimodal input
    // The reference/logo prompts are handled by text.

    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: fullPrompt,
        config: {
            numberOfImages: 1,
            aspectRatio: aspectRatio,
        }
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;
        return `data:image/png;base64,${base64ImageBytes}`;
    }
    throw new Error('Não foi possível gerar a imagem.');
};

export const editImage = async (prompt: string, imageBase64: string, mimeType: string = 'image/jpeg'): Promise<string> => {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                { inlineData: { data: imageBase64, mimeType: mimeType } },
                { text: prompt },
            ],
        },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    }
    throw new Error("A edição da imagem não retornou uma nova imagem.");
};

export const generateFormExample = async (prompt: string, schema: any): Promise<any> => {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: schema,
        },
    });
    return safeJsonParse(response.text);
};

export const generateTextSuggestion = async (prompt: string): Promise<string> => {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
    });
    return response.text.trim();
};

export const generateMetaAds = async (data: any, referenceImage?: ImageUpload): Promise<AdVariation[]> => {
    const prompt = `Gere 3 variações de criativos de anúncio para Meta (Facebook/Instagram) com os seguintes detalhes:
    - Objetivo: ${data.objective}
    - Público-Alvo: ${data.audience}
    - Tom de Voz: ${data.toneOfVoice}
    - Call to Action (CTA): ${data.cta}
    Para cada variação, forneça: 'headline', 'primary_text', e 'image_prompt'. A resposta DEVE ser um array JSON.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.ARRAY, items: { type: Type.OBJECT, properties: { headline: { type: Type.STRING }, primary_text: { type: Type.STRING }, image_prompt: { type: Type.STRING } } }
            }
        }
    });
    return safeJsonParse<AdVariation[]>(response.text);
};

export const generateGoogleAds = async (data: any, referenceImage?: ImageUpload): Promise<GoogleAdVariation[]> => {
    const prompt = `Gere 3 variações de anúncios de pesquisa para Google Ads com base nos detalhes:
    - Nome do Negócio: ${data.businessName}
    - Descrição: ${data.description}
    - Palavras-chave: ${data.keywords}
    - Tom de Voz: ${data.toneOfVoice}
    - URL Final: ${data.url}
    Para cada variação, forneça um array 'headlines' com 3 títulos e um array 'descriptions' com 2 descrições. A resposta DEVE ser um array JSON de 3 objetos.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.ARRAY, items: { type: Type.OBJECT, properties: { headlines: { type: Type.ARRAY, items: { type: Type.STRING } }, descriptions: { type: Type.ARRAY, items: { type: Type.STRING } } } }
            }
        }
    });
    return safeJsonParse<GoogleAdVariation[]>(response.text);
};

export const generatePostSuggestions = async (subject: string, numberOfPosts: number, referenceImage?: ImageUpload): Promise<PostSuggestion[]> => {
    const prompt = `Gere ${numberOfPosts} sugestões de posts para redes sociais sobre o tema: "${subject}". Para cada sugestão, forneça 'title', 'content', e 'hashtags'. A resposta DEVE ser um array JSON.`;
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash', contents: prompt, config: {
            responseMimeType: 'application/json',
            responseSchema: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { title: { type: Type.STRING }, content: { type: Type.STRING }, hashtags: { type: Type.STRING } } } }
        }
    });
    return safeJsonParse<PostSuggestion[]>(response.text);
};

export const generateSocialPostVariations = async (data: any): Promise<any[]> => {
    const prompt = `Gere 3 variações criativas para um post de rede social com base em:
    - Texto Principal: ${data.mainText}
    - CTA: ${data.cta}
    - Marca: ${data.brandName}
    - Ideia de Fundo: ${data.backgroundPrompt}
    Para cada variação, sugira um novo 'mainText', 'cta', e 'backgroundPrompt'. A resposta deve ser um array JSON.`;
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash', contents: prompt, config: {
            responseMimeType: 'application/json',
            responseSchema: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { mainText: { type: Type.STRING }, cta: { type: Type.STRING }, backgroundPrompt: { type: Type.STRING } } } }
        }
    });
    return safeJsonParse<any[]>(response.text);
};

export const optimizeSocialPostSEO = async (postContent: string): Promise<SeoAnalysisResult> => {
    const prompt = `Analise o seguinte conteúdo de post para redes sociais e forneça uma otimização de SEO. Conteúdo: "${postContent}".
    Forneça: 'caption_analysis', 'keyword_suggestions' (array de strings), 'optimized_hashtags', 'best_practices' (array de strings). A resposta DEVE ser um objeto JSON.`;
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash', contents: prompt, config: {
            responseMimeType: 'application/json',
            responseSchema: { type: Type.OBJECT, properties: { caption_analysis: { type: Type.STRING }, keyword_suggestions: { type: Type.ARRAY, items: { type: Type.STRING } }, optimized_hashtags: { type: Type.STRING }, best_practices: { type: Type.ARRAY, items: { type: Type.STRING } } } }
        }
    });
    return safeJsonParse<SeoAnalysisResult>(response.text);
};

export const generateVideo = async (prompt: string, image?: ImageUpload): Promise<any> => {
    let operation = await ai.models.generateVideos({
        model: 'veo-2.0-generate-001',
        prompt: prompt,
        image: image ? { imageBytes: image.base64, mimeType: image.mimeType } : undefined,
        config: { numberOfVideos: 1 }
    });
    return operation;
};

export const checkVideoStatus = async (operation: any): Promise<any> => {
    return await ai.operations.getVideosOperation({ operation: operation });
};

export const regenerateSectionLayout = async (currentHtml: string): Promise<string> => {
    const prompt = `Analise este trecho de código HTML de uma seção de site e gere uma variação de layout diferente, mas com o mesmo conteúdo e propósito. Mantenha as classes do Tailwind CSS e a estrutura semântica.
    HTML Atual: \`\`\`html\n${currentHtml}\n\`\`\`
    Retorne apenas o novo código HTML para a tag <section>.`;
    const response = await generateTextSuggestion(prompt);
    // Clean up markdown
    return response.replace(/^```html\s*|```\s*$/g, '').trim();
};

export const generateStorybookPages = async (prompt: string): Promise<StorybookPage[]> => {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash', contents: prompt, config: {
            responseMimeType: 'application/json',
            responseSchema: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { page_text: { type: Type.STRING }, image_prompt: { type: Type.STRING } } } }
        }
    });
    return safeJsonParse<StorybookPage[]>(response.text);
};

export const generateLogoImage = async (formData: any, referenceImage?: ImageUpload): Promise<string> => {
    const prompt = `Crie um logótipo vetorial, minimalista e moderno para a empresa "${formData.companyName}" do ramo de ${formData.industry}.
    Estilo: ${formData.style}.
    Cor principal: ${formData.primaryColor}.
    Ícone: ${formData.icon}.
    O logótipo deve ter um fundo branco para fácil recorte.`;
    return await generateImage(prompt, '1:1', referenceImage);
};

export const generateMockupImage = async (prompt: string, logoImage: ImageUpload, referenceImage?: ImageUpload): Promise<string> => {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                { inlineData: { data: logoImage.base64, mimeType: logoImage.mimeType } },
                { text: `Aplique esta imagem como um logótipo/design no seguinte mockup: ${prompt}` },
            ],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });
    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    }
    throw new Error("Não foi possível gerar o mockup.");
};

export const generateEmailSignatureHtml = async (data: any): Promise<string> => {
    const prompt = `Gere o código HTML para uma assinatura de e-mail profissional e compatível com a maioria dos clientes de e-mail, usando tabelas para layout. Use os seguintes dados:
    ${JSON.stringify(data, null, 2)}
    Retorne apenas o código HTML.`;
    return await generateTextSuggestion(prompt);
};

export const generateInvitationVariations = async (data: any): Promise<any[]> => {
    const prompt = `Gere 3 variações criativas para um convite com os seguintes dados: ${JSON.stringify(data)}. Para cada variação, sugira um novo 'eventName', 'host' e 'style'. Retorne um array JSON.`;
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash', contents: prompt, config: {
            responseMimeType: 'application/json',
            responseSchema: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { eventName: { type: Type.STRING }, host: { type: Type.STRING }, style: { type: Type.STRING } } } }
        }
    });
    return safeJsonParse<any[]>(response.text);
};

export const generateFlyerVariations = async (data: any): Promise<any[]> => {
    const prompt = `Gere 3 variações criativas para um flyer de festa com os dados: ${JSON.stringify(data)}. Para cada variação, sugira um novo 'eventName', 'attractions' e 'style'. Retorne um array JSON.`;
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash', contents: prompt, config: {
            responseMimeType: 'application/json',
            responseSchema: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { eventName: { type: Type.STRING }, attractions: { type: Type.STRING }, style: { type: Type.STRING } } } }
        }
    });
    return safeJsonParse<any[]>(response.text);
};

export const generateBannerVariations = async (data: any): Promise<any[]> => {
    const prompt = `Gere 3 variações criativas para uma faixa promocional com os dados: ${JSON.stringify(data)}. Para cada variação, sugira um novo 'headline', 'offer' e 'style'. Retorne um array JSON.`;
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash', contents: prompt, config: {
            responseMimeType: 'application/json',
            responseSchema: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { headline: { type: Type.STRING }, offer: { type: Type.STRING }, style: { type: Type.STRING } } } }
        }
    });
    return safeJsonParse<any[]>(response.text);
};

export const generateContract = async (data: any): Promise<string> => {
    const prompt = `Gere um rascunho de um contrato de ${data.contractType} entre ${data.partyA} e ${data.partyB}. Escopo: ${data.scope}. Prazo: ${data.term}. Pagamento: ${data.payment}. Observações: ${data.notes}. Inclua cláusulas padrão de confidencialidade, rescisão e foro. O texto deve ser formal e claro.`;
    return await generateTextSuggestion(prompt);
};

export const performAiSearch = async (prompt: string): Promise<AISearchResult> => {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            tools: [{ googleSearch: {} }],
        },
    });
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
        title: chunk.web?.title || '',
        uri: chunk.web?.uri || '',
    })) || [];
    return { text: response.text, sources: sources };
};

export const generateVirtualTryOn = async (personImage: ImageUpload, clothingImage: ImageUpload): Promise<string> => {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image', // Placeholder, needs a specific model for this task
        contents: {
            parts: [
                { inlineData: { data: personImage.base64, mimeType: personImage.mimeType } },
                { inlineData: { data: clothingImage.base64, mimeType: clothingImage.mimeType } },
                { text: "Vista a pessoa da primeira imagem com a roupa da segunda imagem de forma realista." },
            ],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });
    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    }
    throw new Error("Não foi possível gerar a pré-visualização.");
};

export const generateGameConcept = async (data: any): Promise<GameConcept> => {
    const prompt = `Crie um conceito completo para um ${data.gameType} infantil com o tema "${data.theme}", para ${data.players} jogadores na faixa etária de ${data.ageGroup} anos. Forneça 'name', 'objective', 'rules', 'components', 'backstory', e 'visual_prompt' para uma ilustração. A resposta DEVE ser um objeto JSON.`;
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash', contents: prompt, config: {
            responseMimeType: 'application/json',
            responseSchema: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, objective: { type: Type.STRING }, rules: { type: Type.STRING }, components: { type: Type.STRING }, backstory: { type: Type.STRING }, visual_prompt: { type: Type.STRING }, gameType: { type: Type.STRING } } }
        }
    });
    return safeJsonParse<GameConcept>(response.text);
};

export const generateVoiceoverScript = async (text: string, voiceStyle: string): Promise<string> => {
    const prompt = `Atue como um locutor profissional. Grave a seguinte narração com um tom ${voiceStyle}: "${text}". Por agora, retorne apenas o texto do guião formatado.`;
    return await generateTextSuggestion(prompt);
};

export const generateMusicDescription = async (mood: string, genre: string, instruments: string): Promise<string> => {
    const prompt = `Descreva uma faixa de música instrumental com o seguinte mood: ${mood}, gênero: ${genre}, e instrumentos principais: ${instruments}. A descrição deve ser evocativa e detalhada.`;
    return await generateTextSuggestion(prompt);
};

export const generateEbookBlueprint = async (prompt: string): Promise<EbookBlueprint> => {
    const masterPrompt = `${prompt}

"Você é o Arquiteto de Conteúdo. Com base na ideia acima, gere a estrutura JSON completa para um e-book profissional de 3-5 capítulos. O tom deve ser didático e conciso. Os prompts de conteúdo (contentPrompt) devem ser detalhados o suficiente para que uma segunda chamada de IA gere texto de alta qualidade (aproximadamente 2000 palavras por capítulo), formatado com Markdown (### para subtítulos, itálico). Os prompts de imagem devem focar em ilustrações conceituais minimalistas, 3D ou isométricas, adequadas para um contexto corporativo/educacional."`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: masterPrompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    title: { 
                        type: Type.STRING,
                        description: "O título conciso e atraente do e-book, com no máximo 15 palavras."
                    },
                    coverImagePrompt: { 
                        type: Type.STRING,
                        description: "Um prompt detalhado para gerar a imagem da capa do e-book."
                    },
                    chapters: {
                        type: Type.ARRAY,
                        description: "Uma lista de 3 a 5 capítulos para o e-book.",
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                id: { 
                                    type: Type.INTEGER,
                                    description: "O número sequencial do capítulo, começando em 1."
                                },
                                title: { 
                                    type: Type.STRING,
                                    description: "O título do capítulo, com no máximo 15 palavras."
                                },
                                contentPrompt: { 
                                    type: Type.STRING,
                                    description: "Um prompt detalhado para a IA escrever o conteúdo deste capítulo, com cerca de 2000 palavras, usando Markdown para formatação."
                                },
                                imagePrompt: { 
                                    type: Type.STRING,
                                    description: "Um prompt detalhado para gerar uma ilustração para este capítulo."
                                }
                            },
                            required: ["id", "title", "contentPrompt", "imagePrompt"]
                        }
                    }
                },
                required: ["title", "coverImagePrompt", "chapters"]
            }
        }
    });
    return safeJsonParse<EbookBlueprint>(response.text);
};


export const generateLandingPageCode = async (briefing: BriefingData): Promise<string> => {
    const prompt = `Aja como um desenvolvedor front-end especialista. Com base no seguinte briefing detalhado, gere o código HTML completo para uma landing page de página única. O arquivo deve ser autônomo, usando Tailwind CSS via CDN, e responsivo.
    Briefing:
    ${JSON.stringify(briefing, null, 2)}
    
    Requisitos:
    - Use HTML5 semântico.
    - Use Tailwind CSS via CDN no <head>.
    - Inclua o Google Fonts para a tipografia especificada.
    - O código deve ser completo, de <!DOCTYPE html> a </html>.
    - Substitua imagens por placeholders do unsplash ou similar, com base nas descrições.
    - O design deve seguir estritamente o estilo visual descrito no briefing.
    - Retorne APENAS o código HTML completo.`;
    
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
    });
    
    let htmlContent = response.text.replace(/^```html\s*|```\s*$/g, '').trim();

    // Inject Font Awesome for icons
    if (!htmlContent.includes('font-awesome')) {
         htmlContent = htmlContent.replace('</head>', '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"></head>');
    }

    // Inject the editor script
    htmlContent = htmlContent.replace('</body>', `${editorScript}</body>`);
    
    return htmlContent;
};

export async function saveLandingPage(project_name: string, html_content: string, briefing_data: BriefingData): Promise<{ id: string } | null> {
    const mockUserId = 'e27b8e8f-eb89-4b95-9b09-35b8a6a3b2ab';

    if (!supabase) {
        console.warn("Supabase client not available. Skipping database save.");
        return null;
    }

    const { data, error } = await supabase
        .from('landing_pages')
        .upsert({
            user_id: mockUserId,
            project_name,
            html_content,
            briefing_data,
            updated_at: new Date().toISOString(),
        }, { onConflict: 'user_id,project_name' })
        .select('id')
        .single();

    if (error) {
        console.error("Error saving landing page to Supabase:", error);
        throw new Error(`Falha ao salvar a landing page no banco de dados: ${error.message}`);
    }

    console.log("Landing page saved successfully:", data);
    return data;
}


export const generateBriefingSuggestions = async (profession: string, brandName: string): Promise<BriefingSuggestion> => {
    const prompt = `Gere sugestões para um briefing de landing page para um(a) ${profession} com o nome da marca "${brandName}". Forneça sugestões para 'slogan', 'description', 'audience', 'tone_of_voice', 'main_goal', 'primary_actions' (array), 'sections' (array), e 'seo_keywords' (array). A resposta DEVE ser um objeto JSON.`;
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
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
            }
        }
    });
    return safeJsonParse<BriefingSuggestion>(response.text);
};

const editorScript = `
<script id="publixy-editor-script">
(function() {
    let selectedElementForInspector = null;
    let currentEditableTextElement = null;

    // --- Communication with Parent ---
    function postToParent(message) { window.parent.postMessage(message, '*'); }

    // --- Element Inspector Logic ---
    function selectElementForInspector(el) {
        if (selectedElementForInspector) {
            selectedElementForInspector.classList.remove('selected-element');
        }
        if (el) {
            el.classList.add('selected-element');
        }
        selectedElementForInspector = el;
    }

    function inspectAndSend(el) {
        if (!el || el.id === 'inline-text-toolbar' || el.closest('#inline-text-toolbar')) {
            if (selectedElementForInspector) {
                 selectedElementForInspector.classList.remove('selected-element');
            }
            selectedElementForInspector = null;
            postToParent({ type: 'elementDeselected' });
            return;
        }
        if (!el.id) { el.id = 'editor-el-' + Date.now() + Math.random().toString(36).substr(2, 9); }
        
        const computed = getComputedStyle(el);
        const props = {};
        
        if (el.tagName === 'IMG') { props.src = el.src; }
        
        const hasTextNode = Array.from(el.childNodes).some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim().length > 0);
        if (hasTextNode && !el.querySelector('img, svg, i, div, p, h1, h2, h3, h4, h5, h6, span, a, button, ul, li')) {
             props.textContent = el.textContent;
             props.color = computed.color;
        } else if (['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'A', 'BUTTON', 'SPAN', 'LI'].includes(el.tagName)) {
             props.color = computed.color;
        }
        
        if (computed.backgroundColor && computed.backgroundColor !== 'rgba(0, 0, 0, 0)') {
            props.backgroundColor = computed.backgroundColor;
        }
        
        postToParent({ type: 'elementSelected', payload: { id: el.id, tag: el.tagName.toLowerCase(), props: props } });
    }
    
    function makeEditable(e) {
        const target = e.target;
        
        // Prevent making entire sections or body editable
        if(['BODY', 'SECTION', 'NAV', 'FOOTER', 'HTML'].includes(target.tagName)) return;
        
        const isText = window.getComputedStyle(target).getPropertyValue('user-select') !== 'none' && target.children.length === 0;

        if (isText && target.textContent.trim()) {
             if (currentEditableTextElement && currentEditableTextElement !== target) {
                currentEditableTextElement.removeAttribute('contenteditable');
             }
             target.setAttribute('contenteditable', 'true');
             target.focus();
             currentEditableTextElement = target;
        } else if (currentEditableTextElement && !currentEditableTextElement.contains(target)) {
            currentEditableTextElement.removeAttribute('contenteditable');
            currentEditableTextElement = null;
        }
    }
    
    // --- Combined Event Handling & Inline Editor ---
    function setupEditor() {
        const toolbarHtml = \`
            <div id="inline-text-toolbar">
              <button data-command="bold" title="Negrito"><i class="fas fa-bold"></i></button>
              <button data-command="italic" title="Itálico"><i class="fas fa-italic"></i></button>
              <button data-command="underline" title="Sublinhado"><i class="fas fa-underline"></i></button>
            </div>
        \`;
        
        const editorCss = \`
            .selected-element { outline: 2px solid #8b5cf6 !important; outline-offset: 2px; }
            *[contenteditable]:focus { outline: 1px dashed #a78bfa !important; outline-offset: 1px; }
            #inline-text-toolbar { position: absolute; display: none; background-color: #1A202C; color: white; border-radius: 6px; padding: 4px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); z-index: 10000; display: flex; align-items: center; gap: 4px; border: 1px solid #4A5568; }
            #inline-text-toolbar button { background: transparent; border: none; color: #A0AEC0; width: 30px; height: 30px; border-radius: 4px; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 14px; }
            #inline-text-toolbar button:hover { background-color: #4A5568; color: white; }
        \`;

        const style = document.createElement('style');
        style.textContent = editorCss;
        document.head.appendChild(style);
        document.body.insertAdjacentHTML('beforeend', toolbarHtml);
        const toolbar = document.getElementById('inline-text-toolbar');

        document.body.addEventListener('click', (e) => {
            const target = e.target;
            if (toolbar.contains(target)) {
                e.preventDefault();
                e.stopPropagation();
                return;
            }
            selectElementForInspector(target);
            inspectAndSend(target);
        }, true);
        
        document.body.addEventListener('dblclick', makeEditable, true);

        document.addEventListener('selectionchange', () => {
            const selection = window.getSelection();
            if (!toolbar || selection.isCollapsed || !currentEditableTextElement || !currentEditableTextElement.contains(selection.anchorNode)) {
                toolbar.style.display = 'none';
                return;
            }
            const range = selection.getRangeAt(0);
            const rect = range.getBoundingClientRect();
            toolbar.style.display = 'flex';
            toolbar.style.left = \`\${rect.left + window.scrollX + rect.width / 2 - toolbar.offsetWidth / 2}px\`;
            toolbar.style.top = \`\${rect.top + window.scrollY - toolbar.offsetHeight - 8}px\`;
        });
        
        toolbar.addEventListener('mousedown', e => e.preventDefault());
        toolbar.addEventListener('click', (e) => {
            const command = e.target.closest('button')?.dataset.command;
            if(command) document.execCommand(command, false, null);
            if (currentEditableTextElement) currentEditableTextElement.focus();
        });
    }

    // --- Listener for updates from Parent ---
    window.addEventListener('message', (event) => {
        const { type, payload } = event.data;
        if (type === 'updateElementProp') {
            const { id, prop, value } = payload;
            const el = document.getElementById(id);
            if (el) {
                if (prop === 'src' && el.tagName === 'IMG') { el.src = value; }
                else if (prop === 'textContent') { el.textContent = value; }
                else { el.style[prop] = value; }
            }
        }
    });

    // --- Expose functions to be called from Parent ---
    window.publixyEditor = {
        scanAndSendSections: () => {
            const sections = Array.from(document.querySelectorAll('section[id]'))
                .map(section => ({ id: section.id, name: section.getAttribute('aria-label') || section.id.replace(/-/g, ' ').replace(/_/g, ' ') }));
            postToParent({ type: 'sectionsList', payload: sections });
        },
        scrollToSection: (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }),
        exportHtml: () => {
             const clone = document.documentElement.cloneNode(true);
             clone.querySelector('#publixy-editor-script')?.remove();
             clone.querySelector('#inline-text-toolbar')?.remove();
             clone.querySelectorAll('.selected-element').forEach(el => el.classList.remove('selected-element'));
             clone.querySelectorAll('[contenteditable]').forEach(el => el.removeAttribute('contenteditable'));
             // Basic doctype and head cleanup
             const html = '<!DOCTYPE html>\\n' + clone.outerHTML;
             postToParent({ type: 'exportReady', payload: html });
        },
        getSiteColors: () => { 
            const colors = [];
            const styleSheets = Array.from(document.styleSheets);
            styleSheets.forEach(sheet => {
                try {
                    Array.from(sheet.cssRules).forEach(rule => {
                        if (rule.selectorText === ':root' && rule.style) {
                            for (let i = 0; i < rule.style.length; i++) {
                                const prop = rule.style[i];
                                if (prop.startsWith('--')) {
                                    colors.push({ name: prop, value: rule.style.getPropertyValue(prop).trim() });
                                }
                            }
                        }
                    });
                } catch(e) {}
            });
            postToParent({ type: 'siteColors', payload: colors });
        },
        scanAndSendImages: () => {
            const images = Array.from(document.querySelectorAll('img'))
                .map((img, i) => {
                    if (!img.id) img.id = \`img-\${i}\`;
                    return { id: img.id, src: img.src, label: img.alt || \`Imagem \${i + 1}\` };
                });
            postToParent({ type: 'siteImagesList', payload: images });
        },
        updateImage: (id, newSrc) => { const el = document.getElementById(id); if (el && el.tagName === 'IMG') el.src = newSrc; },
        updateCssVariable: (name, value) => { document.documentElement.style.setProperty(name, value); },
        updateMapUrl: (url) => { const iframe = document.querySelector('iframe[src*="google.com/maps"]'); if(iframe) iframe.src = url; }
    }

    // --- Main Setup Function ---
    window.setupEditablePage = () => {
        window.publixyEditor.scanAndSendSections();
        window.publixyEditor.getSiteColors();
        window.publixyEditor.scanAndSendImages();
        setupEditor();
        postToParent({ type: 'iframeReady' });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', window.setupEditablePage);
    } else {
        window.setupEditablePage();
    }
})();
</script>
`;