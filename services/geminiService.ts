import { GoogleGenAI, GenerateContentResponse, Type, Modality, Chat } from "@google/genai";
// FIX: Changed import to a relative path.
import { PostSuggestion, GoogleAdVariation, StorybookPage, DesignElement, GameConcept } from "../types";

const API_KEY = process.env.API_KEY;

// Keep track of the client instance
let ai: GoogleGenAI | null = null;
let chat: Chat | null = null;

/**
 * Lazily initializes and returns the GoogleGenAI client.
 * Throws an error if the API key is not available, preventing the app from crashing on load
 * and allowing individual components to handle the error gracefully.
 */
const getAiClient = (): GoogleGenAI => {
    if (ai) {
        return ai;
    }
    if (!API_KEY) {
        console.error("A variável de ambiente API_KEY não está definida. A funcionalidade de IA está desativada.");
        throw new Error("A chave API da Publixy AI não está configurada. Por favor, configure a variável de ambiente API_KEY na sua plataforma de hospedagem para usar as funcionalidades de IA.");
    }
    ai = new GoogleGenAI({ apiKey: API_KEY });
    return ai;
};


// Helper to safely parse JSON from AI response
const safeJsonParse = (jsonString: string) => {
    try {
        // Sometimes the AI wraps the JSON in markdown backticks, remove them.
        const cleanedString = jsonString.replace(/^```json\s*|```\s*$/g, '');
        return JSON.parse(cleanedString);
    } catch (e) {
        console.error("Falha ao analisar a resposta da IA da Publixy como JSON", e);
        console.error("String JSON inválida:", jsonString);
        throw new Error("A resposta da IA não estava no formato JSON esperado.");
    }
};

const createMultipartContent = (prompt: string, image?: { base64: string, mimeType: string }) => {
    if (!image || !image.base64 || !image.mimeType) {
        return prompt;
    }
    return {
        parts: [
            { inlineData: { data: image.base64, mimeType: image.mimeType } },
            { text: prompt }
        ]
    };
};

export const generateMetaAds = async (formData: { [key: string]: string }, image?: { base64: string, mimeType: string }): Promise<any> => {
    const gemini = getAiClient();
    const systemInstruction = `Você é um estratega de marketing digital especialista em anúncios de alta conversão para Meta (Facebook e Instagram). Baseado nos detalhes da campanha, gere um JSON com um array de 3 variações de anúncios distintas. Cada variação deve ter 'headline', 'primary_text', e 'image_prompt' (um prompt descritivo para uma IA gerar uma imagem cativante). ${image ? 'Use a imagem fornecida como inspiração visual para os image_prompts.' : ''}`;
    const userPrompt = `Detalhes da Campanha: Objetivo: ${formData.objective}, Link: ${formData.link}, Orçamento: ${formData.budget}, Público: ${formData.audience}, Tom: ${formData.toneOfVoice}, CTA: ${formData.cta}`;
    const contents = createMultipartContent(userPrompt, image);

    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
        config: {
            systemInstruction: systemInstruction,
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        headline: { type: Type.STRING },
                        primary_text: { type: Type.STRING },
                        image_prompt: { type: Type.STRING }
                    },
                    required: ["headline", "primary_text", "image_prompt"]
                }
            }
        }
    });

    return safeJsonParse(response.text);
};

export const generateGoogleAds = async (formData: { [key: string]: string }, image?: { base64: string, mimeType: string }): Promise<GoogleAdVariation[]> => {
    const gemini = getAiClient();
    const systemInstruction = `Você é um especialista em Google Ads focado em campanhas de pesquisa de alta performance. Com base nos detalhes fornecidos ${image ? 'e inspirado pela imagem de referência' : ''}, gere um JSON com um array de 3 variações de anúncios distintas. Cada variação deve conter um array 'headlines' com 4 títulos (máximo 30 caracteres cada) e um array 'descriptions' com 2 descrições (máximo 90 caracteres cada). Os textos devem ser curtos, diretos e conter as palavras-chave.`;
    const userPrompt = `Detalhes da Campanha: Nome do Negócio: ${formData.businessName}, Descrição: ${formData.description}, Palavras-chave: ${formData.keywords}, URL Final: ${formData.url}, Tom de Voz: ${formData.toneOfVoice}`;
    const contents = createMultipartContent(userPrompt, image);

    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
        config: {
            systemInstruction: systemInstruction,
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        headlines: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING, description: "Máximo 30 caracteres." }
                        },
                        descriptions: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING, description: "Máximo 90 caracteres." }
                        }
                    },
                    required: ["headlines", "descriptions"]
                }
            }
        }
    });

    return safeJsonParse(response.text);
};

const generateImageDescription = async (imageBase64: string, mimeType: string): Promise<string> => {
    const gemini = getAiClient();
    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: {
            parts: [
                { inlineData: { data: imageBase64, mimeType: mimeType } },
                { text: "Descreva esta imagem em detalhes para que uma IA de geração de imagem possa recriá-la. Foque nos elementos visuais, estilo, cores e composição." }
            ]
        }
    });
    return response.text;
};

const addLogoToImage = async (baseImage: { base64: string; mimeType: string }, logoImage: { base64: string; mimeType: string }): Promise<string> => {
    const gemini = getAiClient();
    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
            parts: [
                { inlineData: { data: baseImage.base64, mimeType: baseImage.mimeType } },
                { inlineData: { data: logoImage.base64, mimeType: logoImage.mimeType } },
                { text: "Incorpore a segunda imagem (o logotipo) discretamente num canto da primeira imagem, de forma natural e integrada ao estilo da imagem principal." },
            ],
        },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });

    for (const part of response.candidates?.[0]?.content.parts ?? []) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:image/png;base64,${base64ImageBytes}`;
        }
    }

    const textResponse = response.text || "A API não retornou uma imagem com o logotipo.";
    throw new Error(textResponse);
};

export const generateImage = async (prompt: string, aspectRatio: string = '1:1', image?: { base64: string; mimeType: string }, logo?: { base64: string; mimeType: string }, styleSuffix?: string | null): Promise<string> => {
    const gemini = getAiClient();
    let finalPrompt = prompt;

    if (image) {
        const description = await generateImageDescription(image.base64, image.mimeType);
        finalPrompt = `Crie uma nova imagem. Use a seguinte descrição como base: "${description}". Incorpore também estas instruções adicionais: "${prompt}".`;
    }

    if (styleSuffix !== null) {
        const suffix = styleSuffix || ', estilo fotografia comercial, alta qualidade, focado no produto, iluminação de estúdio';
        finalPrompt += suffix;
    }
    
    const response = await gemini.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: finalPrompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio: aspectRatio,
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;

        if (logo) {
            const baseImage = { base64: base64ImageBytes, mimeType: 'image/jpeg' };
            return await addLogoToImage(baseImage, logo);
        }

        return `data:image/jpeg;base64,${base64ImageBytes}`;
    }
    throw new Error("Nenhuma imagem foi gerada.");
};

export const editImage = async (prompt: string, base64ImageData: string, mimeType: string = 'image/png'): Promise<string> => {
    const gemini = getAiClient();
    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
            parts: [
                {
                    inlineData: {
                        data: base64ImageData,
                        mimeType: mimeType,
                    },
                },
                { text: prompt },
            ],
        },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });
    
    for (const part of response.candidates?.[0]?.content.parts ?? []) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:image/png;base64,${base64ImageBytes}`;
        }
    }
    
    const textResponse = response.text || "A API não retornou uma imagem editada.";
    throw new Error(textResponse);
};


export const getChatResponse = async (history: { role: 'user' | 'model', parts: { text: string }[] }[], newMessage: string): Promise<string> => {
    const gemini = getAiClient();
    if(!chat){
        chat = gemini.chats.create({
            model: 'gemini-2.5-flash',
            history: history,
            config: {
                systemInstruction: 'Você é a Lixy, uma assistente robô amigável e especialista da Publixy, uma plataforma de marketing digital. Seja prestativa, concisa e use um tom profissional, mas com um toque de personalidade de IA.',
            }
        });
    }

    const response: GenerateContentResponse = await chat.sendMessage({ message: newMessage });
    return response.text;
};

export const generateTextSuggestion = async (prompt: string): Promise<string> => {
    const gemini = getAiClient();
    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            systemInstruction: "Você é um assistente de IA criativo, especializado em gerar texto conciso e de alta qualidade para preencher campos de formulário. A sua resposta deve ser direta, contendo apenas o texto sugerido, sem aspas ou explicações adicionais.",
        }
    });

    return response.text.replace(/^"|"$/g, '').trim();
};

export const generateMagicText = async (prompt: string, contentType: string): Promise<string> => {
    const gemini = getAiClient();
    const systemInstruction = `Você é um assistente de escrita criativo e versátil. Sua tarefa é gerar o seguinte tipo de conteúdo: '${contentType}'. Baseie-se no prompt do usuário. Seja conciso, criativo e direto ao ponto.`;
    
    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            systemInstruction: systemInstruction,
        }
    });

    return response.text;
};

export const generateLandingPageContent = async (formData: { [key: string]: string }, image?: { base64: string, mimeType: string }): Promise<any> => {
    const gemini = getAiClient();
    const prompt = `
    Baseado nas seguintes informações, crie o conteúdo para uma landing page.
    ${image ? 'Use a imagem fornecida como referência visual e descreva-a se for relevante no conteúdo.' : ''}
    Nome do Negócio: ${formData.businessName}
    Descrição: ${formData.description}
    Título Principal (H1): ${formData.headline}
    Subtítulo: ${formData.subheadline}
    Texto do Botão (CTA): ${formData.ctaButton}
    Título da Seção do Problema: ${formData.problemTitle}
    Título da Seção da Solução: ${formData.solutionTitle}
    Benefício Principal: ${formData.benefit1}
    Depoimento de Cliente: ${formData.testimonial}

    Gere uma estrutura HTML para a landing page. Use classes do Tailwind CSS com um tema escuro e profissional, similar ao da Publixy.
    A estrutura deve ter uma seção de cabeçalho (hero), uma seção de problema/solução, uma seção de benefícios e uma seção de prova social com o depoimento.
    Inclua imagens de placeholder de https://picsum.photos.
    `;
    
    const contents = createMultipartContent(prompt, image);

    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents
    });

    return response.text.replace(/```html|```/g, '').trim();
}

export const generateVideo = async (prompt: string, image?: { base64: string; mimeType: string }): Promise<any> => {
    const gemini = getAiClient();
    const finalPrompt = prompt + ', vídeo comercial, cinematográfico, alta resolução';

    const videoConfig: any = {
      model: 'veo-2.0-generate-001',
      prompt: finalPrompt,
      config: {
        numberOfVideos: 1
      }
    };

    if (image) {
        videoConfig.image = {
            imageBytes: image.base64,
            mimeType: image.mimeType
        };
    }

    let operation = await gemini.models.generateVideos(videoConfig);

    return operation;
};

export const checkVideoStatus = async (operation: any): Promise<any> => {
    const gemini = getAiClient();
    const updatedOperation = await gemini.operations.getVideosOperation({ operation: operation });
    return updatedOperation;
};

export const generatePostSuggestions = async (subject: string, numberOfPosts: number, image?: { base64: string, mimeType: string }): Promise<PostSuggestion[]> => {
    const gemini = getAiClient();
    const systemInstruction = "Você é um especialista em marketing de conteúdo para redes sociais. Sua tarefa é criar sugestões de posts envolventes. Retorne a resposta em formato JSON, seguindo o schema fornecido.";
    const userPrompt = `Assunto: ${subject}. Crie ${numberOfPosts} sugestões de posts. ${image ? 'Baseie as sugestões na imagem fornecida.' : ''}`;
    const contents = createMultipartContent(userPrompt, image);

    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
        config: {
            systemInstruction: systemInstruction,
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        content: { type: Type.STRING },
                        hashtags: { type: Type.STRING }
                    },
                    required: ["title", "content", "hashtags"]
                }
            }
        }
    });

    return safeJsonParse(response.text);
};

export const generateVoiceoverScript = async (text: string, voiceStyle: string): Promise<string> => {
    const gemini = getAiClient();
    const prompt = `Gere um guião de locução profissional e natural a partir do seguinte texto. O tom de voz deve ser ${voiceStyle}. O guião deve ser bem pontuado e pronto para ser lido por um locutor.\n\nTexto original: "${text}"`;
    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    return response.text;
};

export const generateMusicDescription = async (mood: string, genre: string, instruments: string): Promise<string> => {
    const gemini = getAiClient();
    const prompt = `Crie uma descrição detalhada para uma IA gerar uma faixa de música. A descrição deve incluir o ambiente, o género, os instrumentos, o ritmo e o sentimento geral. Gênero: ${genre}. Sentimento: ${mood}. Instrumentos: ${instruments}. A música deve ser adequada para um vídeo de marketing.`;
    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    return response.text;
};

export const generateLogoImage = async (formData: { [key: string]: string }, image?: { base64: string, mimeType: string }): Promise<string> => {
    const gemini = getAiClient();
    const basePrompt = `Crie uma logomarca para uma empresa. Nome da empresa: "${formData.companyName}". Ramo: ${formData.industry}. Estilo: ${formData.style}. A cor primária deve ser ${formData.primaryColor}. Ícone: ${formData.icon}. A logomarca deve ser limpa, moderna e memorável. Fundo branco. Estilo vetorial.`;

    let finalPrompt = basePrompt;
    if (image) {
        const description = await generateImageDescription(image.base64, image.mimeType);
        finalPrompt = `Crie uma nova logomarca. Use a seguinte imagem como inspiração visual principal: [descrição da imagem: ${description}]. Adicionalmente, siga estas instruções: ${basePrompt}.`;
    }

    const response = await gemini.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: finalPrompt,
        config: { numberOfImages: 1, outputMimeType: 'image/jpeg', aspectRatio: '1:1' },
    });
    if (response.generatedImages && response.generatedImages.length > 0) {
        return `data:image/jpeg;base64,${response.generatedImages[0].image.imageBytes}`;
    }
    throw new Error("Nenhuma imagem de logomarca foi gerada.");
};

export const generateMockupImage = async (scenePrompt: string, designImage: { base64: string, mimeType: string }, referenceImage?: { base64: string, mimeType: string }): Promise<string> => {
    const gemini = getAiClient();
    let mockupBasePrompt = `${scenePrompt}. A área principal do produto (como a frente de uma t-shirt ou caneca) deve estar em destaque e ser de cor neutra (branca ou cinza claro) para facilitar a aplicação de um design. Fotografia de produto, iluminação de estúdio.`;
    
    if (referenceImage) {
        const description = await generateImageDescription(referenceImage.base64, referenceImage.mimeType);
        mockupBasePrompt = `Crie uma nova imagem de mockup. Use a seguinte descrição da cena como inspiração: "${description}". Incorpore também estas instruções adicionais: "${mockupBasePrompt}".`;
    }

    const baseImageResponse = await gemini.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: mockupBasePrompt,
        config: { numberOfImages: 1, outputMimeType: 'image/jpeg', aspectRatio: '1:1' },
    });

    if (!baseImageResponse.generatedImages || baseImageResponse.generatedImages.length === 0) {
        throw new Error("Falha ao gerar a imagem base do mockup.");
    }

    const baseImage = {
        base64: baseImageResponse.generatedImages[0].image.imageBytes,
        mimeType: 'image/jpeg'
    };

    const editPrompt = "Aplique a segunda imagem (o design) na superfície principal do produto na primeira imagem (o mockup). O design deve parecer natural, seguindo as curvas e a textura do produto.";
    
    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
            parts: [
                { inlineData: { data: baseImage.base64, mimeType: baseImage.mimeType } },
                { inlineData: { data: designImage.base64, mimeType: designImage.mimeType } },
                { text: editPrompt },
            ],
        },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });

    for (const part of response.candidates?.[0]?.content.parts ?? []) {
        if (part.inlineData) {
            return `data:image/png;base64,${part.inlineData.data}`;
        }
    }
    
    throw new Error(response.text || "A API não retornou uma imagem de mockup editada.");
};

export const generateVirtualTryOn = async (
    personImage: { base64: string; mimeType: string },
    clothingImage: { base64: string; mimeType: string }
): Promise<string> => {
    const gemini = getAiClient();
    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
            parts: [
                { inlineData: { data: personImage.base64, mimeType: personImage.mimeType } },
                { inlineData: { data: clothingImage.base64, mimeType: clothingImage.mimeType } },
                { text: "Vista a pessoa da primeira imagem com a roupa da segunda imagem. O ajuste deve ser realista, seguindo o corpo da pessoa. Mantenha o fundo original da primeira imagem." },
            ],
        },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });

    for (const part of response.candidates?.[0]?.content.parts ?? []) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:image/png;base64,${base64ImageBytes}`;
        }
    }

    const textResponse = response.text || "A API não retornou uma imagem com a roupa vestida.";
    throw new Error(textResponse);
};

export const generateStorybookPages = async (prompt: string): Promise<StorybookPage[]> => {
    const gemini = getAiClient();
    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            systemInstruction: "Você é um autor de livros infantis. Crie uma história curta dividida em 5 páginas. Para cada página, forneça um 'page_text' (o texto da história para aquela página) e um 'image_prompt' (uma descrição detalhada para uma IA gerar uma ilustração no estilo de livro infantil). Retorne um array de objetos JSON.",
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        page_text: { type: Type.STRING },
                        image_prompt: { type: Type.STRING }
                    },
                    required: ["page_text", "image_prompt"]
                }
            }
        }
    });

    return safeJsonParse(response.text);
};

export const generateGameConcept = async (formData: { [key: string]: string }): Promise<GameConcept> => {
    const gemini = getAiClient();
    const systemInstruction = `Você é um criador de jogos infantis criativo e detalhista. Sua tarefa é criar um conceito de jogo completo e divertido com base nas informações do usuário. Retorne a resposta em formato JSON.`;
    const userPrompt = `Crie um ${formData.gameType} com o tema: "${formData.theme}". Para a faixa etária de ${formData.ageGroup} anos. Para ${formData.players} jogadores. O jogo deve ser fácil de entender e divertido.`;

    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userPrompt,
        config: {
            systemInstruction: systemInstruction,
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING, description: "Um nome criativo para o jogo." },
                    objective: { type: Type.STRING, description: "O objetivo principal do jogo, em uma frase." },
                    rules: { type: Type.STRING, description: "Uma lista de 3 a 5 regras simples, separadas por quebra de linha." },
                    components: { type: Type.STRING, description: "Uma lista dos componentes necessários para jogar (ex: 1 tabuleiro, 4 peões, 1 dado), separada por quebra de linha." },
                    backstory: { type: Type.STRING, description: "Uma pequena história de fundo (1-2 frases) que introduz o tema do jogo." },
                    visual_prompt: { type: Type.STRING, description: "Um prompt para uma IA gerar uma imagem que represente o jogo (um personagem ou o tabuleiro)." },
                    gameType: { type: Type.STRING }
                },
                required: ["name", "objective", "rules", "components", "backstory", "visual_prompt", "gameType"]
            }
        }
    });

    return safeJsonParse(response.text);
};

export const generateFormExample = async (prompt: string, schema: any): Promise<any> => {
    const gemini = getAiClient();
    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            systemInstruction: "Você é um assistente de IA criativo que preenche formulários com exemplos de alta qualidade. Retorne a resposta em formato JSON seguindo o schema fornecido.",
            responseMimeType: "application/json",
            responseSchema: schema
        }
    });

    return safeJsonParse(response.text);
};

export const generateEmailSignatureHtml = async (formData: { [key: string]: string }): Promise<string> => {
    const gemini = getAiClient();
    const prompt = `
    Crie uma assinatura de e-mail em HTML profissional e limpa, usando tabelas para compatibilidade.
    Não inclua <!DOCTYPE html>, <html>, <head> ou <body> tags. Apenas o HTML da assinatura.
    Use cores sutis e fontes comuns (Arial, Helvetica). Os ícones de redes sociais devem ser links de texto simples (ex: 'LinkedIn' em vez de um ícone de imagem).

    Use os seguintes dados:
    - Nome: ${formData.name}
    - Cargo: ${formData.title}
    - Empresa: ${formData.company}
    - Telefone: ${formData.phone}
    - E-mail: ${formData.email}
    - Website: ${formData.website}
    - Endereço: ${formData.address}
    - Link LinkedIn: ${formData.linkedin}
    - Link Instagram: ${formData.instagram}
    - Logótipo URL (se fornecido, use-o com um tamanho máximo de 150x50px): ${formData.logoUrl}
    - Cor Principal (para nomes ou detalhes): ${formData.primaryColor}
    `;

    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });

    // Clean up markdown code block fences if they exist
    return response.text.replace(/```html|```/g, '').trim();
};

export const generateContract = async (formData: { [key: string]: string }): Promise<string> => {
    const gemini = getAiClient();
    const systemInstruction = `Você é um assistente especializado em criar documentos legais. Sua tarefa é gerar um rascunho de um contrato de prestação de serviços com base nas informações fornecidas. O contrato deve ser claro, profissional e incluir cláusulas padrão como objeto, obrigações das partes, preço, prazo e foro. ATENÇÃO: Este é um rascunho e deve ser revisado por um profissional legal.`;
    
    const userPrompt = `
    Tipo de Contrato: ${formData.contractType}
    Contratante (Parte A): ${formData.partyA}
    Contratado (Parte B): ${formData.partyB}
    Objeto do Contrato: ${formData.scope}
    Prazo: ${formData.term}
    Valor e Forma de Pagamento: ${formData.payment}
    Observações Adicionais: ${formData.notes}
    `;

    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userPrompt,
        config: {
            systemInstruction: systemInstruction,
        }
    });

    return response.text;
};

export const generateLayoutSuggestion = async (prompt: string): Promise<DesignElement[]> => {
    const gemini = getAiClient();
    const systemInstruction = `Você é um designer de UI/UX especialista. Sua tarefa é criar um layout para uma tela de 1080x1080 pixels com base no prompt do usuário. Retorne um array de objetos JSON que representam os elementos de design. Os elementos devem estar posicionados dentro dos limites da tela. Use zIndex para a ordem das camadas.`;
    const userPrompt = `Crie um layout para: "${prompt}". A tela tem 1080px de largura e 1080px de altura.`;
    
    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userPrompt,
        config: {
            systemInstruction: systemInstruction,
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        type: { type: Type.STRING, enum: ['text', 'shape', 'image'] },
                        x: { type: Type.NUMBER },
                        y: { type: Type.NUMBER },
                        width: { type: Type.NUMBER },
                        height: { type: Type.NUMBER },
                        zIndex: { type: Type.NUMBER },
                        rotation: { type: Type.NUMBER, description: "Rotação em graus. Padrão: 0." },
                        content: { type: Type.STRING, description: "Conteúdo para elementos de texto." },
                        src: { type: Type.STRING, description: "URL da imagem. Use placeholders de picsum.photos." },
                        color: { type: Type.STRING, description: "Cor do texto em hexadecimal." },
                        font_size: { type: Type.NUMBER },
                        fontFamily: { type: Type.STRING, description: "Ex: 'Inter', 'Roboto'" },
                        textAlign: { type: Type.STRING, enum: ['left', 'center', 'right'] },
                        background_color: { type: Type.STRING, description: "Cor de fundo em hexadecimal para formas." },
                        borderRadius: { type: Type.NUMBER }
                    },
                    required: ["type", "x", "y", "width", "height", "zIndex"]
                }
            }
        }
    });

    const parsedResponse = safeJsonParse(response.text);
    // Add unique IDs to each element
    return parsedResponse.map((el: any) => ({
        ...el,
        id: `el-${Date.now()}-${Math.random()}`,
        design_id: 'ai-generated'
    }));
};

export const generateFlyerVariations = async (formData: { [key: string]: string }): Promise<any[]> => {
    const gemini = getAiClient();
    const systemInstruction = `Você é um designer gráfico e copywriter especialista em criar materiais para eventos. Com base no tema fornecido, gere um array JSON com 3 variações distintas para um flyer de festa. Cada variação deve ter sugestões para 'eventName', 'attractions', e um 'style' visual descritivo e criativo. Mantenha os campos 'date' e 'location' inalterados.`;
    const userPrompt = `Tema da Festa: ${formData.theme}, Data: ${formData.date}, Local: ${formData.location}`;

    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userPrompt,
        config: {
            systemInstruction: systemInstruction,
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        eventName: { type: Type.STRING },
                        attractions: { type: Type.STRING },
                        style: { type: Type.STRING }
                    },
                    required: ["eventName", "attractions", "style"]
                }
            }
        }
    });

    return safeJsonParse(response.text);
};

export const generateInvitationVariations = async (formData: { [key: string]: string }): Promise<any[]> => {
    const gemini = getAiClient();
    const systemInstruction = `Você é um designer de convites e copywriter. Baseado no tipo de evento, gere um array JSON com 3 variações de texto e estilo distintas para um convite. Varie os campos 'eventName', 'host', e 'style'. Mantenha os outros campos inalterados.`;
    const userPrompt = `Tipo de Evento: ${formData.eventType}, Data: ${formData.date}, Hora: ${formData.time}, Local: ${formData.location}`;

    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userPrompt,
        config: {
            systemInstruction: systemInstruction,
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        eventName: { type: Type.STRING },
                        host: { type: Type.STRING },
                        style: { type: Type.STRING }
                    },
                    required: ["eventName", "host", "style"]
                }
            }
        }
    });

    return safeJsonParse(response.text);
};

export const generateBannerVariations = async (formData: { [key: string]: string }): Promise<any[]> => {
    const gemini = getAiClient();
    const systemInstruction = `Você é um especialista em marketing e design. Baseado na oferta, gere um array JSON com 3 variações de texto e estilo para uma faixa promocional. Varie os campos 'headline', 'offer', e 'style'. Mantenha o nome da marca.`;
    const userPrompt = `Marca: ${formData.brandName}, Oferta Original: ${formData.offer}`;

    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userPrompt,
        config: {
            systemInstruction: systemInstruction,
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        headline: { type: Type.STRING },
                        offer: { type: Type.STRING },
                        style: { type: Type.STRING }
                    },
                    required: ["headline", "offer", "style"]
                }
            }
        }
    });

    return safeJsonParse(response.text);
};

export const generateSocialPostVariations = async (formData: { [key: string]: string }): Promise<any[]> => {
    const gemini = getAiClient();
    const systemInstruction = `Você é um social media manager e designer. Baseado no texto principal, gere um array JSON com 3 variações criativas para uma arte de rede social. Varie o 'mainText', o 'cta', e o 'backgroundPrompt' (que descreve o fundo da imagem). Mantenha o nome da marca.`;
    const userPrompt = `Marca: ${formData.brandName}, Texto Principal Original: ${formData.mainText}`;

    const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userPrompt,
        config: {
            systemInstruction: systemInstruction,
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        mainText: { type: Type.STRING },
                        cta: { type: Type.STRING },
                        backgroundPrompt: { type: Type.STRING }
                    },
                    required: ["mainText", "cta", "backgroundPrompt"]
                }
            }
        }
    });

    return safeJsonParse(response.text);
};