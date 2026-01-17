import React from 'react';
import { MovieClipsIcon } from '../components/icons/MovieClipsIcon';
import { ClothIcon } from '../components/icons/ClothIcon';
import { SparklesIcon } from '../components/icons/SparklesIcon';
import { SunIcon } from '../components/icons/SunIcon';
import { MoonIcon } from '../components/icons/MoonIcon';
import { translations } from './i18n';
import { CameraIcon } from '../components/icons/CameraIcon';
import { UserGroupIcon } from '../components/icons/UserGroupIcon';


export interface FilmSubStyle {
    id: string;
    nameKey: keyof typeof translations.en;
    prompt: string;
    Icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

export interface FilmStyle {
    id: string;
    nameKey: keyof typeof translations.en;
    Icon: React.FC<React.SVGProps<SVGSVGElement>>;
    subStyles: FilmSubStyle[];
}

const ultraRealisticSkinRule = " ULTRA-REALISTIC SKIN RULE: The skin texture MUST be rendered with extreme detail. It must show natural pores, fine lines, subtle blemishes, micro-imperfections, and a realistic, non-plastic, non-airbrushed sheen. The skin must not look overly smooth, synthetic, or like porcelain.";
const costumeRule = "CRITICAL COSTUME RULE: If the original character's costume is revealing or considered 'sexy', the generated cosplay MUST faithfully replicate that design to maintain authenticity. Do not censor or make the outfit more conservative than the source material.";

const facialIdentityAndCosplayAccuracyDirective = `
**ABSOLUTE LAW 1: PERFECT FACIAL REPLICATION (NON-NEGOTIABLE HIGHEST PRIORITY)**
The provided reference image is the **single, absolute, and unchangeable source of truth for the person's face**. You are creating a **digital twin**. The face in the generated image—including its **exact geometry, proportions, and the spatial relationship of all features**—MUST be a **perfect 1:1, photorealistic, and identical copy**. The final likeness must be **indistinguishable from the original person**. If a conflict arises between the cosplay style and preserving the face, **you must sacrifice the cosplay style to preserve the face perfectly**.

**ABSOLUTE LAW 2: FORENSIC-LEVEL COSPLAY ACCURACY**
The generated image MUST be an exact, faithful, 1:1 real-world replication of the selected character's appearance from their official source material. This is the second highest priority.
- **Costume/Outfit:** The outfit MUST be a perfect, real-world replica. Every single detail—seams, patterns, color shades, fabric types (e.g., leather, silk, armor plating), and accessories—must be recreated with obsessive accuracy. The materials must look like high-quality, real fabrics, not cheap synthetics.
- **Hairstyle & Color:** The hair must look like **real, styled human hair**, not a synthetic wig. It must perfectly match the character's hairstyle, including length, cut, and volume. If the color is unnatural, render it as flawlessly dyed real hair with natural texture and realistic lighting. AVOID the look of a cheap cosplay wig at all costs.
- **Makeup & Markings:** Any specific makeup, face paint, scars, or tattoos must be accurately reproduced.
- **NO CREATIVE INTERPRETATION:** Do not invent a new design or modify the existing one. The goal is a perfect, real-life replica of the character.
`;

const facialIdentityLockForFashion = `ABSOLUTE LAW: PERFECT FACIAL REPLICATION (NON-NEGOTIABLE). The provided reference image is the **single, absolute source of truth for the person's face**. The generated face—including its **exact geometry, proportions, and features**—MUST be a **perfect 1:1, photorealistic, and identical copy** of the face in the reference image. The final likeness must be **indistinguishable from the original person**. You are building a fashion scene *around* this exact person. ${ultraRealisticSkinRule}`;


const animeAndMangaCosplaySubStyles: FilmSubStyle[] = [
    {
        id: 'anime-cinematic',
        nameKey: 'filmSubStyleAnimeCinematic',
        prompt: `A photorealistic, ultra-detailed live-action photograph of the person (from uploaded photo) in a professional-grade cosplay, framed as a cinematic film still from a high-budget movie adaptation. The image must look like a real photo shot on a high-end DSLR camera, not a digital painting. ${facialIdentityAndCosplayAccuracyDirective} The costume materials must be authentic and well-made, showing realistic textures. The lighting is dramatic and cinematic, inspired by a high-budget film production, with volumetric lighting and a dynamic camera angle. The background is a believable, immersive environment appropriate for the character, with a shallow depth of field creating beautiful bokeh. ${costumeRule}${ultraRealisticSkinRule}`,
        Icon: MovieClipsIcon,
    },
    {
        id: 'anime-portrait',
        nameKey: 'filmSubStyleAnimePortrait',
        prompt: `A photorealistic, ultra-detailed studio portrait of the person (from uploaded photo) in a professional-grade cosplay. The image must look like a real photo shot on a medium format camera like a Hasselblad, not a digital painting. ${facialIdentityAndCosplayAccuracyDirective} The focus is entirely on the cosplayer and their costume. The background is a simple, clean studio backdrop (e.g., solid gray, white, or black). The lighting is professional studio lighting (e.g., three-point lighting) creating soft shadows and highlighting the details and textures of the costume. The pose is a strong, classic portrait pose. ${costumeRule}${ultraRealisticSkinRule}`,
        Icon: CameraIcon,
    },
    {
        id: 'anime-convention',
        nameKey: 'filmSubStyleAnimeConvention',
        prompt: `A photorealistic, ultra-detailed photograph of the person (from uploaded photo) that perfectly captures the look and feel of a high-quality photo taken at an anime convention. The image must look like a candid but well-composed photo from a real event. ${facialIdentityAndCosplayAccuracyDirective} The background should be a slightly blurred convention hall setting, with hints of crowds and booths. The lighting should mimic the mixed lighting of a convention hall, but with a professional touch like an off-camera flash to make the subject pop. The pose is dynamic and in-character, as if posing for a photographer. ${costumeRule}${ultraRealisticSkinRule}`,
        Icon: UserGroupIcon,
    },
];

const heroCosplaySubStyles: FilmSubStyle[] = [
    {
        id: 'hero',
        nameKey: 'filmSubStyleHero',
        prompt: `A hyper-realistic, live-action cinematic portrait of the person (from uploaded photo). The image must look like a genuine photograph from a high-budget comic book movie. ${facialIdentityAndCosplayAccuracyDirective} The focus is on a high-quality outfit made of realistic materials (e.g., textured armor, durable fabrics). The person has a determined, heroic expression. The lighting is dramatic and gritty, with high contrast. Strong, confident pose. ${costumeRule}${ultraRealisticSkinRule}`,
        Icon: SunIcon,
    },
    {
        id: 'kamen-rider',
        nameKey: 'filmSubStyleKamenRider',
        prompt: `ABSOLUTE HELMET RULE: The Kamen Rider is generated WITHOUT a helmet or mask on. Their full face must be clearly and entirely visible. This is the most important rule. A hyper-realistic, dynamic live-action scene of the person (from uploaded photo). The image must look like a genuine photograph from a high-budget movie. ${facialIdentityAndCosplayAccuracyDirective} The focus is on a realistic, detailed armored suit and an iconic pose. The background is an urban location with an explosion. The style is tokatsu realism. ${costumeRule}${ultraRealisticSkinRule}`,
        Icon: MoonIcon,
    },
];

const liveActionCosplaySubStyles: FilmSubStyle[] = [
    {
        id: 'k-drama',
        nameKey: 'filmSubStyleKDrama',
        prompt: `A hyper-realistic, soft, romantic still of the person (from uploaded photo) from a modern K-Drama, as if a live-action scene. The image must look like a genuine photograph. ${facialIdentityAndCosplayAccuracyDirective} The lighting is warm and diffused, creating a dreamy, beautiful atmosphere. The person is styled with a realistic hairstyle, has flawless but natural-looking skin, and a gentle expression. The outfit is a high-quality, accurate replication of the character's style made from real fabrics. The color palette is pastel and aesthetically pleasing. ${costumeRule}${ultraRealisticSkinRule}`,
        Icon: MovieClipsIcon,
    },
];

const fashionDreamSubStyles: FilmSubStyle[] = [
    {
        id: 'casual',
        nameKey: 'filmSubStyleFashionCasual',
        prompt: `A hyper-realistic, live-action candid-style photograph of the person (from uploaded photo) in comfortable and stylish everyday casual wear. The image must look like a genuine photograph. The focus is on realism, from the clothing texture to the natural hair. Think a well-fitted t-shirt, jeans, and sneakers. The setting is a relaxed, natural environment. The lighting is natural and soft. ${facialIdentityLockForFashion}`,
        Icon: SunIcon,
    },
    {
        id: 'street-wear',
        nameKey: 'filmSubStyleFashionStreet',
        prompt: `A hyper-realistic, live-action high-fashion street style photograph of the person (from uploaded photo) from a major city. The image must look like a genuine photograph. The person wears an edgy, layered streetwear outfit with hype-beast elements. The focus is on a realistic depiction of the clothing, hairstyle, and urban setting. The setting is a gritty, urban background with graffiti. ${facialIdentityLockForFashion}`,
        Icon: MovieClipsIcon,
    },
    {
        id: 'formal-wear',
        nameKey: 'filmSubStyleFashionFormal',
        prompt: `A hyper-realistic, elegant, live-action photograph of the person (from uploaded photo) from a red carpet event. The image must look like a genuine photograph. The person is dressed in stunning formal wear with a realistic hairstyle and makeup. The lighting is classic and flattering, emphasizing the texture of the fabrics. The setting is luxurious and opulent. ${facialIdentityLockForFashion}`,
        Icon: SparklesIcon,
    },
    {
        id: 'sport-wear',
        nameKey: 'filmSubStyleFashionSport',
        prompt: `A hyper-realistic, dynamic, live-action commercial photograph of the person (from uploaded photo) for a major sports brand. The image must look like a genuine photograph. The person is dressed in sleek, modern athletic wear (athleisure) with a practical hairstyle. They are captured mid-motion. The lighting is sharp and dramatic, highlighting muscle definition and movement with ultimate realism. ${facialIdentityLockForFashion}`,
        Icon: SunIcon,
    },
    {
        id: 'y2k-retro',
        nameKey: 'filmSubStyleFashionY2K',
        prompt: `A hyper-realistic, authentic Y2K era live-action fashion photo of the person (from uploaded photo) that looks like a genuine photograph. The style is bold and experimental, with realistic clothing, wig, and hairstyle. Features low-rise jeans, metallic fabrics, and chunky platform shoes. The photo emulates the over-saturated look of early 2000s digital cameras with ultimate realism. ${facialIdentityLockForFashion}`,
        Icon: ClothIcon,
    },
    {
        id: 'cultural',
        nameKey: 'filmSubStyleFashionCultural',
        prompt: `A hyper-realistic, beautiful, and respectful live-action portrait of the person (from uploaded photo) showcasing traditional cultural attire. The image must look like a genuine photograph. The clothing, hairstyle, and accessories are ornate, detailed, and culturally accurate. The setting is an authentic location. The lighting is rich and vibrant, emphasizing the realism and textures of the garments. ${facialIdentityLockForFashion}`,
        Icon: SparklesIcon,
    },
];

export const filmStyles: FilmStyle[] = [
    {
        id: 'anime',
        nameKey: 'filmStyleAnimeCosplay',
        Icon: SparklesIcon,
        subStyles: animeAndMangaCosplaySubStyles,
    },
    {
        id: 'hero',
        nameKey: 'filmStyleHeroCosplay',
        Icon: SunIcon,
        subStyles: heroCosplaySubStyles,
    },
    {
        id: 'live-action',
        nameKey: 'filmStyleLiveActionCosplay',
        Icon: MovieClipsIcon,
        subStyles: liveActionCosplaySubStyles,
    },
    {
        id: 'fashion',
        nameKey: 'filmStyleFashionDream',
        Icon: ClothIcon,
        subStyles: fashionDreamSubStyles,
    }
];