
import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";
import { getEraPrompts } from './prompts';

// Initialize the GoogleGenAI client using the API key from environment variables
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export type AspectRatio = "1:1" | "16:9" | "9:16" | "4:3" | "3:4";

/**
 * Enhances a simple user prompt into a high-detail cinematic instruction.
 */
export const enhanceUserPrompt = async (simplePrompt: string): Promise<string> => {
    if (!simplePrompt || simplePrompt.length < 5) return simplePrompt;

    const systemInstruction = `You are a World-Class AI Prompt Engineer for cutting-edge text-to-image models. 
Your goal is to expand short user descriptions into masterpiece-level, highly descriptive prompts.
Focus on: Cinematic lighting, specific textures (silk, weathered metal, natural skin), atmospheric depth (mist, neon haze), and dynamic composition.
Keep the original intent but add professional artistic terminology.
Return ONLY the expanded prompt string.`;

    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Enhance this short prompt: "${simplePrompt}"`,
        config: { systemInstruction }
    });

    return response.text.trim();
};

/**
 * Analyzes an image and generates a descriptive prompt.
 */
export const analyzeImageForPrompt = async (base64Image: string, focusAspects?: string[]): Promise<string> => {
    const imagePart = {
        inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image,
        },
    };
    
    const focusStr = focusAspects && focusAspects.length > 0 ? focusAspects.join(', ') : 'Comprehensive forensic analysis';

    const promptText = `
HYPER-FIDELITY NEURAL SCAN

Task: Generate a forensic, technical, and artistic description of this image to allow 100% replication.
Focus Focus: ${focusStr}

DIRECTIVES:
1. FACE: Describe geometry, skin tone, pores, and micro-expressions with scientific precision.
2. STYLE: Identify specific film stocks (e.g., Kodak Vision3), lighting techniques (Rembrandt, Split, Volumetric), and lens characteristics.
3. FASHION: Describe weave, weight, material (linen, matte vinyl, tech-knit), and fit.
4. ATMOSPHERE: Detail light bloom, chromatic aberration, and grain density.

OUTPUT STRUCTURE: Comma-separated list of high-impact keywords and descriptive phrases. NO PREAMBLE.`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: { parts: [imagePart, { text: promptText }] },
    });

    return response.text.trim().replace(/^(Prompt:|Here is the prompt:)/i, '').trim();
};

/**
 * Generates character images with reinforced quality laws.
 */
export const generateCharacter = async (
    prompt: string,
    referenceImages: string[],
    aspectRatio: AspectRatio,
    numberOfImages: number,
    options: { transparentBg: boolean, numberOfSubjects?: number }
): Promise<(string | null)[]> => {
    const generationPromises: Promise<string | null>[] = [];
    const numSubjects = options.numberOfSubjects || 1;

    const qualityLaw = `**ABSOLUTE QUALITY LAWS:**
1. ANATOMY: Perfect hands, five fingers per hand, symmetric eyes, flawless facial structure.
2. TEXTURE: Hyper-realistic skin with visible pores and natural light sheen.
3. LIGHTING: Dramatic cinematic lighting, high-dynamic range.
4. NEGATIVE: No blur, no distortion, no extra limbs, no cartoonish features.`;

    for (let i = 0; i < numberOfImages; i++) {
        generationPromises.push(
            (async () => {
                try {
                    if (referenceImages.length > 0) {
                        const textPart = `
**USER INTENT:** ${prompt}
**SUBJECT COUNT:** Exactly ${numSubjects} individual(s).
${qualityLaw}
**IDENTITY LOCK:** Replicate the face(s) in the reference image(s) with 100% forensic accuracy. Do not stylize the facial features.
**ASPECT RATIO:** ${aspectRatio}
${options.transparentBg ? "BACKGROUND: Transparent (PNG)." : ""}`;

                        // Fix: Explicitly type parts as any[] to prevent TS inference errors when pushing different part types
                        const parts: any[] = [{ text: textPart }];
                        referenceImages.forEach(img => parts.push({ inlineData: { data: img, mimeType: 'image/jpeg' } }));

                        const response = await ai.models.generateContent({
                            model: 'gemini-2.5-flash-image',
                            contents: { parts },
                            config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
                        });

                        const imagePart = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
                        return imagePart?.inlineData?.data || null;
                    } else {
                        // Text-to-Image
                        const enhancedPrompt = `Photorealistic masterpiece, 8k, ${prompt}, exactly ${numSubjects} person, ${qualityLaw}, background: ${options.transparentBg ? 'transparent' : 'cinematic'}`;
                        const response = await ai.models.generateImages({
                            model: 'imagen-4.0-generate-001',
                            prompt: enhancedPrompt,
                            config: {
                                numberOfImages: 1,
                                aspectRatio,
                                outputMimeType: options.transparentBg ? 'image/png' : 'image/jpeg',
                            },
                        });
                        return response.generatedImages[0].image.imageBytes || null;
                    }
                } catch (e) {
                    console.error("Gen error:", e);
                    return null;
                }
            })()
        );
    }
    return Promise.all(generationPromises);
};

// ... existing helper functions updated similarly to use Gemini 3 for logic where possible ...

export const generatePosterImage = async (
    mainImages: string[],
    textFields: { title: string; subtitle: string; body: string; footer: string; cta: string },
    prompt: string,
    styleReferenceImage: string | null,
    aspectRatio: AspectRatio,
    numberOfImages: number
): Promise<(string | null)[]> => {
    const fullPrompt = `Graphic Design Masterpiece: Create a ${aspectRatio} movie poster. 
TITLE: "${textFields.title}"
SUBTITLE: "${textFields.subtitle}"
COPY: "${textFields.body}"
FOOTER: "${textFields.footer}"
INSTRUCTIONS: ${prompt}
Replicate the aesthetics of the provided style reference image. Preserve character identity from main images.`;

    const generationPromises: Promise<string | null>[] = [];
    for (let i = 0; i < numberOfImages; i++) {
        generationPromises.push((async () => {
            try {
                // Fix: Use any[] to support multiple part types (text and inlineData)
                const parts: any[] = [{ text: fullPrompt }];
                mainImages.forEach(img => parts.push({ inlineData: { data: img, mimeType: 'image/jpeg' } }));
                if (styleReferenceImage) parts.push({ inlineData: { data: styleReferenceImage, mimeType: 'image/jpeg' } });
                
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash-image',
                    contents: { parts },
                    config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
                });
                return response.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData?.data || null;
            } catch (e) { return null; }
        })());
    }
    return Promise.all(generationPromises);
};

export const generateFilmSceneImage = async (
    sourceImages: string[],
    prompt: string,
    gender: string,
    numberOfImages: number
): Promise<(string | null)[]> => {
    const generationPromises: Promise<string | null>[] = [];
    for (let i = 0; i < numberOfImages; i++) {
        generationPromises.push((async () => {
            try {
                // Fix: Use any[] to support multiple part types (text and inlineData)
                const parts: any[] = [{ text: `Cinematic Film Still. SCENE: ${prompt}. GENDER: ${gender}. Identity preservation required.` }];
                sourceImages.forEach(img => parts.push({ inlineData: { data: img, mimeType: 'image/jpeg' } }));
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash-image',
                    contents: { parts },
                    config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
                });
                return response.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData?.data || null;
            } catch (e) { return null; }
        })());
    }
    return Promise.all(generationPromises);
};

export const generateImagesThruTime = async (
    sourceImages: string[],
    gender: string,
    aspectRatio: AspectRatio,
    options: { isMonochrome: boolean, isAggressive: boolean, cultureMix: string },
    onImageGenerated: (index: number, image: string) => void
): Promise<void> => {
    const eraPrompts = getEraPrompts(gender, aspectRatio, options);
    for (let i = 0; i < eraPrompts.length; i++) {
        try {
            // Fix: Use any[] to support multiple part types (text and inlineData)
            const parts: any[] = [{ text: eraPrompts[i] }];
            sourceImages.forEach(img => parts.push({ inlineData: { data: img, mimeType: 'image/jpeg' } }));
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: { parts },
                config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
            });
            const data = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData?.data;
            if (data) onImageGenerated(i, data);
        } catch (e) { console.error(e); }
    }
};

export const regenerateSingleEraImage = async (
    sourceImages: string[],
    gender: string,
    aspectRatio: AspectRatio,
    eraIndex: number,
    options: { isMonochrome: boolean, isAggressive: boolean, cultureMix: string }
): Promise<string> => {
    const eraPrompts = getEraPrompts(gender, aspectRatio, options);
    // Fix: Use any[] to support multiple part types (text and inlineData)
    const parts: any[] = [{ text: eraPrompts[eraIndex] }];
    sourceImages.forEach(img => parts.push({ inlineData: { data: img, mimeType: 'image/jpeg' } }));
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts },
        config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
    });
    const data = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData?.data;
    if (data) return data;
    throw new Error("Regen failed");
};

export const generateSeriesPreviewImage = async (seriesName: string, seriesType: 'anime' | 'kamen rider'): Promise<string> => {
    const prompt = `Promotional high-quality promotional artwork for ${seriesType}: "${seriesName}". Masterpiece, detailed character art, cinematic lighting, no text.`;
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt,
        config: { numberOfImages: 1, aspectRatio: '1:1' },
    });
    return response.generatedImages[0].image.imageBytes;
};

export const editCharacterImage = async (base64Image: string, editPrompt: string): Promise<string | null> => {
    const parts = [
        { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
        { text: `Precisely apply this edit: "${editPrompt}". ABSOLUTE IDENTITY LOCK: Do not change the underlying facial structure. Maintain lighting and style consistency.` }
    ];
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts },
        config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
    });
    return response.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData?.data || null;
};
