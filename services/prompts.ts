
import { AspectRatio } from './geminiService';

/**
 * Selects a random element from an array.
 * @param arr The array to pick from.
 * @returns A random element from the array.
 */
const getRandomElement = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const ultraRealisticSkinRule = " ULTRA-REALISTIC SKIN RULE: The skin texture MUST be rendered with extreme detail. It must show natural pores, fine lines, subtle blemishes, micro-imperfections, and a realistic, non-plastic, non-airbrushed sheen. The skin must not look overly smooth, synthetic, or like porcelain.";

const culturePrompts: { [key: string]: string[] } = {
    japanese: [
        /* 0: Ancient */ 'CRITICAL FUSION RULE: Seamlessly blend the Khmer aesthetic with that of ancient Japan (Heian to Sengoku periods). Infuse elements of samurai armor (o-yoroi), traditional patterns (seigaiha, asanoha), or the elegance of a court noble\'s attire (junihitoe).',
        /* 1: 1950s */ 'CRITICAL FUSION RULE: Blend the scene with 1950s Japanese fashion. Think post-war Tokyo elegance: men in sharp suits inspired by "Taiyo-zoku" (Sun Tribe) films, women in graceful, Dior-influenced silhouettes or sophisticated kimonos for formal occasions.',
        /* 2: 1960s */ 'CRITICAL FUSION RULE: Blend the scene with 1960s Japanese "Miyuki-zoku" (Ivy League) style or Tokyo Mod fashion. Think tailored suits and slim trousers for men, and A-line mini dresses or geometric prints for women.',
        /* 3: 2000s */ 'CRITICAL FUSION RULE: Blend the scene with iconic 2000s Harajuku street style. Infuse elements of Decora, Visual Kei, or the Ura-Harajuku look with layered, eclectic clothing and bold accessories.',
        /* 4: Y2K High School */ 'CRITICAL FUSION RULE: Blend the high school uniform with Japanese "Kogal" culture of the Y2K era. Think customized uniforms with loose socks, burberry-esque scarves, and decorated keitai (flip phones).',
        /* 5: 2010s */ 'CRITICAL FUSION RULE: Blend the scene with 2010s Japanese fashion trends like "Mori Kei" (forest girl) with its earthy tones and layered natural fabrics, or minimalist, clean styles from brands like Muji or Uniqlo.',
        /* 6: 2020s */ 'CRITICAL FUSION RULE: Blend the scene with contemporary Japanese fashion, such as the oversized silhouettes of city pop revival, functional techwear, or the gender-neutral styles common in Tokyo.',
        /* 7: Solarpunk */ 'CRITICAL FUSION RULE: Blend the Solarpunk aesthetic with Japanese Metabolism architecture, focusing on organic, modular structures, clean lines, and a seamless integration with nature and technology.',
        /* 8: Cyberpunk */ 'CRITICAL FUSION RULE: The cyberpunk aesthetic is heavily influenced by 1980s Tokyo. Blend the scene with Kanji neon signs, crowded alleyways reminiscent of Shinjuku\'s Golden Gai, and perhaps elements of a bosozoku biker gang aesthetic in the fashion.'
    ],
    chinese: [
        /* 0: Ancient */ 'CRITICAL FUSION RULE: Seamlessly blend the Khmer aesthetic with that of a legendary hero from one of China\'s great dynasties (e.g., Tang, Ming). Incorporate elements of ornate lamellar armor, silk robes (hanfu) with dragon motifs, or the look of a wandering Wuxia martial artist.',
        /* 1: 1950s */ 'CRITICAL FUSION RULE: Blend the scene with the style of 1950s Shanghai or Beijing. Think practical, socialist-era "Mao suits" (Zhongshan suit) for a formal look, or simple, modest dresses and early variations of the qipao for women.',
        /* 2: 1960s */ 'CRITICAL FUSION RULE: Blend the scene with the austere aesthetic of 1960s China. Think simple, functional clothing, military-style uniforms, and a general absence of overt fashion statements.',
        /* 3: 2000s */ 'CRITICAL FUSION RULE: Blend the scene with the emerging pop culture of 2000s China. Incorporate influences from Taiwanese pop idols (F4 style), and colorful, casual streetwear seen in bustling cities.',
        /* 4: Y2K High School */ 'CRITICAL FUSION RULE: Blend the high school uniform with the style seen in early 2000s Chinese school-themed dramas. Think neat, often sport-inspired uniforms that are less customized than their Japanese counterparts.',
        /* 5: 2010s */ 'CRITICAL FUSION RULE: Blend the scene with the rapidly modernizing fashion of 2010s China. Incorporate elements of "Taobao fashion," the strong influence of K-pop styles, and the rise of local streetwear brands.',
        /* 6: 2020s */ 'CRITICAL FUSION RULE: Blend the scene with contemporary Chinese fashion, which could include "Guochao" (National Trend) incorporating traditional elements into modern streetwear, or the high-tech, minimalist styles seen in cities like Shanghai and Shenzhen.',
        /* 7: Solarpunk */ 'CRITICAL FUSION RULE: Blend the Solarpunk aesthetic with sci-fi orientalism. Envision megastructures that incorporate lush, vertical gardens and flowing water features, inspired by the harmony of traditional Chinese landscape paintings (Shan shui).',
        /* 8: Cyberpunk */ 'CRITICAL FUSION RULE: Blend the cyberpunk aesthetic with influences from Hong Kong\'s Kowloon Walled City or modern Shanghai. Incorporate traditional Chinese characters in neon signs, dragon-themed holographic ads, and fashion that mixes high-tech materials with mandarin collars or silk-like textures.'
    ],
    korean: [
        /* 0: Ancient */ 'CRITICAL FUSION RULE: Seamlessly blend the Khmer aesthetic with that of the Korean Joseon or Goryeo Dynasty. Incorporate the distinctive layered armor, gat-style helmets, or the elegant lines of a royal hanbok.',
        /* 1: 1950s */ 'CRITICAL FUSION RULE: Blend the scene with the post-war reality of 1950s Korea. Think practical, often military-surplus-inspired clothing, mixed with simple, adapted hanboks for daily wear.',
        /* 2: 1960s */ 'CRITICAL FUSION RULE: Blend the scene with the beginnings of modern fashion in 1960s South Korea. Think tailored suits and dresses influenced by Western trends, as seen in early Korean cinema.',
        /* 3: 2000s */ 'CRITICAL FUSION RULE: Blend the scene with the first Hallyu (Korean Wave) boom of the 2000s. Incorporate fashion from 1st generation K-pop idols: baggy jeans, colorful dyed hair, and sporty, casual streetwear.',
        /* 4: Y2K High School */ 'CRITICAL FUSION RULE: Blend the high school uniform with the style seen in early 2000s K-dramas. Think impeccably neat, tailored school uniforms, often with stylish vests or blazers, epitomizing the "ulzzang" (good-looking) aesthetic.',
        /* 5: 2010s */ 'CRITICAL FUSION RULE: Blend the scene with the global explosion of K-pop fashion in the 2010s. Think sharp, highly coordinated "idol" stage outfits, or the trendy, influential streetwear seen in Seoul\'s Hongdae district.',
        /* 6: 2020s */ 'CRITICAL FUSION RULE: Blend the scene with contemporary South Korean fashion. Incorporate minimalist "less is more" aesthetics, gender-fluid clothing, and the clean, sophisticated styles popularized by modern K-dramas.',
        /* 7: Solarpunk */ 'CRITICAL FUSION RULE: Blend the Solarpunk aesthetic with the clean, sleek, high-tech vision of Seoul futurism. Imagine gleaming white towers with integrated green spaces, advanced public transport, and a society in harmony with technology.',
        /* 8: Cyberpunk */ 'CRITICAL FUSION RULE: Blend the cyberpunk aesthetic with a sleek, Seoul-inspired neo-futurism. Incorporate Hangul neon signs, massive holographic K-pop ads, and fashion that is a mix of high-tech idol stage outfits and advanced, minimalist streetwear.'
    ],
    medieval: [
        /* 0: Ancient */ 'CRITICAL FUSION RULE: Seamlessly blend the Khmer aesthetic with that of a medieval European Knight. Incorporate elements like plate armor, a greathelm or bascinet, and a longsword into the final design.',
        /* Modern Generic */ 'CRITICAL FUSION RULE: For this modern era, interpret the "Medieval" fusion with a contemporary "Gothic" or "Dark Academia" influence. Blend the era\'s fashion with dark, dramatic elements like leather, corsetry, or ornate silver jewelry.',
        /* Future Cyberpunk */ 'CRITICAL FUSION RULE: For this futuristic era, interpret "Medieval" as a "Cyber-Gothic" subculture. Blend the cyberpunk scene with architecture that has neo-gothic spires amongst the skyscrapers, and fashion that incorporates high-tech, armored, corset-like elements or flowing dark robes made of smart fabrics.'
    ],
    norse: [
        /* 0: Ancient */ 'CRITICAL FUSION RULE: Seamlessly blend the Khmer aesthetic with that of a Norse Viking warrior. Incorporate elements like chainmail, spectacle helmets, round shields, and battle axes into the final design.',
        /* Modern Generic */ 'CRITICAL FUSION RULE: For this modern era, interpret the "Norse" fusion with contemporary Scandinavian style ("Scandi-chic") and subtle folk or Viking-inspired elements. Blend the era\'s fashion with clean, minimalist lines, natural textures (wool, leather), and perhaps hints of runic-inspired patterns or jewelry.',
        /* Future Cyberpunk */ 'CRITICAL FUSION RULE: For this futuristic era, interpret "Norse" as a "Viking Bio-hacker" subculture. Blend the cyberpunk scene with brutalist architecture featuring holographic projections of runic patterns, and fashion that combines rugged, durable tech-wear with bio-mechanical augmentations that have a raw, powerful aesthetic.'
    ]
};

const getEraSpecificCultureMixPrompt = (culture: string, eraIndex: number): string => {
    if (!culture || culture === 'none') return '';

    const prompts = culturePrompts[culture];
    if (!prompts) return '';

    if (culture === 'medieval' || culture === 'norse') {
        if (eraIndex === 0) return prompts[0]; // Ancient
        if (eraIndex === 8) return prompts[2]; // Future Night (Cyberpunk)
        return prompts[1]; // Modern Generic
    }
    
    return prompts[eraIndex] || '';
};

// --- SCENARIO PACKS ---

// ERA 0: Ancient Khmer
const ancientKhmerScenarios = {
    male: [
        { role: "a mighty Royal Guard, bare-chested with intricate Sak Yant tattoos (NO FACE TATTOOS), adorned with a golden *kse-sangvar* and armlets, wearing a sampot chong kben", activity: "practicing the martial art of Bokator in a temple courtyard", setting: "The grand causeway of Angkor Wat at sunrise provides a stunning backdrop." },
        { role: "a formidable General, wearing leather and engraved bronze armor over a sampot", activity: "surveying his troops from atop a decorated war elephant", setting: "The scene is a smoky, sun-drenched battlefield at the edge of a dense jungle." },
        { role: "an opulent Prince, adorned with a magnificent golden *mokot* crown", activity: "inspecting a ceremonial sword in his private chambers", setting: "The throne room is filled with ornate carvings and silk banners." },
        { role: "a skilled artisan, wearing a simple sampot", activity: "deeply absorbed in his work, carving intricate details into a temple bas-relief", setting: "The location is a dusty, sunlit workshop at the Banteay Srei temple complex." },
        { role: "a wise scholar-monk", activity: "carefully documenting events on a fragile palm-leaf manuscript", setting: "The scene is the quiet, serene library of a secluded mountain temple." },
        { role: "a weathered but strong fisherman on a traditional boat", activity: "casting a large fishing net with a powerful, practiced motion", setting: "The vast, shimmering Tonle Sap lake at dawn is the background." },
    ],
    female: [
        { role: "a graceful Apsara dancer, adorned in intricate gold jewelry and a sampot", activity: "captured mid-movement in a freeze-frame of a classic, elegant dance pose", setting: "The setting is the Hall of Dancers at Preah Khan temple, with columns framing the shot." },
        { role: "a powerful Queen, wearing exquisite silks and a tall *mokot* crown", activity: "looking thoughtfully across her court from a grand throne", setting: "Her throne room is opulent, with gilded pillars and views of the royal city." },
        { role: "a fierce female warrior, in lightweight but ornate bronze armor", activity: "in a dynamic action stance, skillfully drawing a bow and arrow", setting: "She is positioned on the upper terrace of a temple, defending it from below." },
        { role: "a prosperous merchant noblewoman", activity: "examining fine silks and spices in a bustling market", setting: "The market is a vibrant, crowded scene at the heart of the Angkorian capital." },
        { role: "a focused weaver, her posture one of deep concentration", activity: "creating a complex, patterned silk textile on a traditional wooden loom", setting: "The scene is a quiet, airy workshop in a village known for its silk production." },
        { role: "a royal scribe or poet", activity: "composing verses on a set of clay tablets in a lush, peaceful temple garden", setting: "The garden is filled with blooming frangipani trees and tranquil ponds." },
    ]
};

// ERA 1: 1950s French Colonial
const colonial1950sScenarios = {
    male: [
        { activity: "casually leaning against a classic Peugeot 203 car, smoking a cigarette", setting: "The background is a street in Phnom Penh with elegant French colonial architecture." },
        { activity: "reading a newspaper and enjoying a coffee on a colonial-era veranda", setting: "The veranda overlooks a bustling city square with a fountain." },
        { activity: "engaged in a lively conversation at a street-side noodle stall", setting: "The stall is busy, with steam rising from the pots and colorful ingredients on display." },
        { activity: "riding a cyclo through the city streets", setting: "The shot captures the motion and energy of the city, with classic storefronts blurring past." },
    ],
    female: [
        { activity: "laughing while riding a bicycle, a basket of flowers on the front", setting: "The scene is a sun-dappled boulevard lined with tamarind trees." },
        { activity: "enjoying an iced coffee at a chic outdoor cafe", setting: "The cafe has rattan chairs and small, round tables, reminiscent of Parisian style." },
        { activity: "browsing a bustling market, perhaps haggling good-naturedly with a vendor", setting: "The market is Phsar Thmey (Central Market), with its iconic art deco dome in the background." },
        { activity: "holding a parasol while strolling along the riverside promenade", setting: "The Mekong river and traditional fishing boats are visible in the background." },
    ]
};

// ERA 2: 1960s Golden Era
const goldenEra1960sScenarios = {
    male: [
        { activity: "confidently performing on stage with a vintage microphone, channeling Sinn Sisamouth", setting: "The background is a vibrant nightclub with a live band and dancing audience." },
        { activity: "stepping out of a classic Mercedes-Benz like a movie star arriving at a premiere", setting: "The location is the front of a grand cinema with a brightly lit marquee." },
        { activity: "directing a film, looking through the viewfinder of a vintage motion picture camera", setting: "The film set is a stylish, modernist villa, with actors and crew in the background." },
        { activity: "striking a cool, casual pose for a magazine-style photo on a bustling street", setting: "The street is filled with iconic 1960s vehicles and Cambodians in fashionable attire." },
    ],
    female: [
        { activity: "joyfully dancing the twist or cha-cha-cha at a lively party", setting: "The party is in a stylishly decorated apartment, filled with other fashionable young people." },
        { activity: "posing like a high-fashion model next to the Independence Monument", setting: "The composition is dramatic, using the monument's unique architecture as a graphic element." },
        { activity: "singing soulfully into a classic condenser microphone in a recording studio", setting: "The studio has wood-paneled walls and vintage audio equipment, capturing the era's warm analog feel." },
        { activity: "as a glamorous film star, being interviewed by a reporter on a movie set", setting: "The background shows period-correct film lights, cameras, and set pieces." },
    ]
};

// ERA 3: 2000s
const era2000sScenarios = {
    unspecified: [
        { activity: "browsing a crowded CD store for the latest pop album, holding a discman", setting: "The store is filled with posters of local and international pop stars of the era." },
        { activity: "playing a LAN game like Counter-Strike with intense focus in a dimly lit internet cafe", setting: "The cafe is filled with CRT monitors and other gamers." },
        { activity: "laughing with a friend while eating at a local street-side food stall at night", setting: "The stall is illuminated by a single fluorescent bulb, with plastic chairs and tables." },
        { activity: "posing for a slightly awkward but genuine snapshot with friends in front of a city landmark", setting: "The photo has the harsh, direct flash look of an early point-and-shoot digital camera." },
    ]
};

// ERA 4: Y2K High School
const y2kHighSchoolScenarios = {
    unspecified: [
        { activity: "listening to an MP3 player with chunky headphones, sitting on the school steps", setting: "Other students are visible in the background, walking through the school courtyard." },
        { activity: "waiting for a moto-dup with friends after school, laughing and joking", setting: "The scene is just outside the school gates on a busy street." },
        { activity: "studying in a classroom during a break, with textbooks and notebooks on a wooden desk", setting: "Sunlight streams through the open windows of the classroom." },
        { activity: "playing volleyball or sepak takraw in the schoolyard during a sports period", setting: "The action is dynamic, capturing the energy of the game." },
    ]
};

// ERA 5: 2010s
const era2010sScenarios = {
    unspecified: [
        { activity: "sipping bubble tea at a trendy cafe, engrossed in their first-generation smartphone", setting: "The cafe has an industrial-chic decor with exposed brick and hanging lights." },
        { activity: "taking a well-posed selfie with a smartphone against a city skyline backdrop", setting: "The location is a popular rooftop bar or a new modern bridge." },
        { activity: "vlogging with a small vlogging camera while exploring a bustling night market", setting: "The market is full of colorful lights, food stalls, and interesting products." },
        { activity: "shopping in a modern mall like AEON, carrying several shopping bags", setting: "The mall is bright, clean, and filled with international brand stores." },
    ]
};

// ERA 6: 2020s
const era2020sScenarios = {
    male: [
        { role: "an Urban Streetwear enthusiast", activity: "creating a dynamic TikTok transition video in a gritty, graffiti-covered alleyway", style: "Oversized graphic hoodie, cargo pants, chunky sneakers." },
        { role: "a Smart Casual Minimalist", activity: "working on a laptop at a high-tech co-working space", style: "Linen shirt over a tee, tailored chinos, leather sneakers." },
        { role: "an E-Boy/K-Pop influenced creator", activity: "live streaming a video game from a setup with neon RGB lighting", style: "Dark turtleneck under a loose shirt, slim-fit black jeans, chunky boots." },
        { role: "a 'Get Ready With Me' influencer", activity: "unboxing a new tech gadget for a YouTube video in a stylishly minimalist apartment", style: "A comfortable but trendy loungewear set." },
    ],
    female: [
        { role: "an influencer with a 'Clean Girl' Aesthetic", activity: "arranging a perfect flat lay of her coffee and brunch for an Instagram post", style: "Neutral-toned ribbed top, high-waisted white linen trousers, delicate gold jewelry." },
        { role: "a Y2K Revivalist fashionista", activity: "posing with a friend, making a peace sign for a BeReal post in a colorful 'selfie studio'", style: "Colorful crop top, low-rise baggy jeans, platform sandals." },
        { role: "a Cafe Hopper with chic style", activity: "laughing candidly while looking off-camera at a minimalist coffee shop", style: "Oversized blazer with a simple top and biker shorts." },
        { role: "an E-girl gamer", activity: "intensely focused on her competitive match while streaming to her followers", style: "A mix of cute and edgy clothing, with gaming headset and perhaps cat-ear headphones." },
    ]
};

// ERA 7 & 8: Future States
const futureFashion = {
    male: [
        "'Tech-Ninja' style: All-black layered outfit, modern haori jacket with white futuristic graphics, tactical pants, combat boots.",
        "'Deconstructed Futurist' style: Asymmetrical jacket with unique cuts and straps, slim-fit trousers, futuristic boots.",
        "'Bionic Power-Wear' style: Sleek athletic jacket over a tech t-shirt, with advanced, glowing cybernetic limbs.",
        "'Avant-Garde Tailoring' style: Deconstructed blazer or cropped bolero over a turtleneck, with very wide-leg trousers.",
        "'Cyber-Street Biker' style: Oversized leather racing jacket or distressed moto jacket with chaps-style trousers.",
        "'Cyber-Neuromancer' style: A sleek, dark bodysuit made of a smart fabric that subtly glows with data patterns, hair styled into intricate braids interwoven with glowing fiber-optic wires.",
    ],
    female: [
        "'Chrome Idol' style: Form-fitting liquid chrome/silver armor outfit with sleek cutouts.",
        "'Architectural Elegance' style: Sophisticated, minimalist outfit with sharp, asymmetrical lines and emissive trim.",
        "'Urban Shadow' style: Dark, functional techwear outfit with a cropped technical jacket and cargo pants.",
        "'Sleek Tech-Knit' style: Form-fitting ribbed knit top with asymmetrical zipper details.",
        "'Future Moto-Racer' style: High-fashion, color-blocked motorcycle racing jacket over a sleek bodysuit.",
        "'Data-Weaver' style: Elegant, dark robes made of a smart fabric with glowing circuit patterns, hair styled into a complex updo interwoven with delicate, glowing electronic wires.",
    ]
};

const solarpunkScenarios = {
    unspecified: [
        { role: "a skilled bio-architect", activity: "designing a new living structure on a massive holographic interface", setting: "The scene is a bright, airy studio overlooking a Solarpunk city." },
        { role: "a drone botanist", activity: "tending to a massive vertical garden on the side of a skyscraper, assisted by small drones", setting: "The shot is a breathtaking high-angle view of the green city." },
        { role: "a sky-sail pilot", activity: "confidently piloting a sleek, silent personal transport vehicle between towering buildings", setting: "The vehicle flies over sky-bridges adorned with Khmer-inspired naga balustrades." },
        { role: "a hydroponics farmer", activity: "harvesting glowing, genetically modified fruits inside a massive, transparent biodome", setting: "The biodome is filled with lush, alien-looking flora and advanced agricultural tech." },
    ]
};

const cyberpunkScenarios = {
    unspecified: [
        { role: "a rebellious netrunner", activity: "jacking into the net from a terminal in a grimy, cluttered back-alley workshop", setting: "The workshop is filled with spare parts, wires, and flickering monitors." },
        { role: "a cyber-enhanced street samurai", activity: "practicing a futuristic form of Bokator in a high-tech dojo with holographic training partners", setting: "The dojo has a dark, minimalist aesthetic with glowing floor panels." },
        { role: "a black market techie", activity: "repairing a complex cybernetic limb on a workbench, surrounded by specialized tools", setting: "The location is a dimly lit, hidden stall in a sprawling underground market." },
        { role: "a sharp information broker", activity: "making a clandestine data-chip exchange in a crowded, neon-lit noodle bar", setting: "The bar is filled with steam, holographic menus, and shady-looking patrons." },
    ]
};

// --- PROMPT ASSEMBLY ---

const facialIdentityLockRule = `ABSOLUTE LAW: PERFECT FACIAL REPLICATION (NON-NEGOTIABLE HIGHEST PRIORITY). The provided reference image is the single, absolute, and unchangeable source of truth for the person's face. You are not creating a *similar* person; you are creating a **digital twin** of the person in the photograph. The face in the generated image—including its **exact geometry, proportions, and the spatial relationship of all features (eyes, nose, mouth, jawline, brow)**—MUST be a **perfect 1:1, photorealistic, and identical copy**. The final likeness must be so perfect that it is **indistinguishable from the original person**. If a conflict arises between the era's art style and preserving the face, **you must sacrifice the art style to preserve the face perfectly**. IGNORE any conflicting physical descriptions in the text prompt.`;

const getEraPromptsArray = (gender: string, aspectRatio: AspectRatio, options: { isMonochrome: boolean }): string[] => {
    
    // --- ERA 0: Ancient Khmer ---
    const ancientScenario = getRandomElement(gender === 'male' ? ancientKhmerScenarios.male : ancientKhmerScenarios.female);
    const era0 = `An epic, breathtakingly realistic, 8k cinematic portrait emulating a 70mm film still from a historical epic. The camera composition is dynamic, using a dramatic low-angle or a compelling rule-of-thirds framing. The shot has a cinematic depth of field that beautifully isolates the subject. The person is depicted as an ANCIENT KHMER figure from the golden age of the Angkorian Empire, specifically as ${ancientScenario.role} (uploaded photo). The shot captures them ${ancientScenario.activity}. ${ancientScenario.setting} ${facialIdentityLockRule} CRITICAL ACCURACY RULE: The attire must be deeply rooted in historical Khmer designs from the Angkorian period, inspired by the bas-reliefs of Angkor Wat and Banteay Srei. Avoid generic Southeast Asian or fantasy influences. The lighting is dramatic chiaroscuro. The camera is a Panavision with anamorphic lenses. Emulate the color science and subtle film grain of Kodak Portra 400 film stock. CRITICAL ASPECT RATIO: The final generated image MUST have a ${aspectRatio} aspect ratio. Gender: ${gender}.${ultraRealisticSkinRule}`;

    // --- ERA 1: 1950s ---
    const colonialScenario = getRandomElement(gender === 'male' ? colonial1950sScenarios.male : colonial1950sScenarios.female);
    const era1 = `A hyperrealistic photograph with the feel of authentic 1950s street photography, emulating Agfacolor Neu film. The composition is candid and natural, as if capturing a fleeting moment. The camera uses a shallow depth of field, creating beautiful bokeh. The person (from uploaded photo) is captured mid-activity: ${colonialScenario.activity}. ${colonialScenario.setting} The fashion is 1950s Western style, flawlessly blended with Khmer elements like a patterned silk krama or traditional jewelry. CRITICAL ASPECT RATIO: The final generated image MUST have a ${aspectRatio} aspect ratio. ${facialIdentityLockRule} Gender: ${gender}.${ultraRealisticSkinRule}`;
    
    // --- ERA 2: 1960s ---
    const goldenEraScenario = getRandomElement(gender === 'male' ? goldenEra1960sScenarios.male : goldenEra1960sScenarios.female);
    const era2 = `A hyperrealistic photograph emulating a high-fashion magazine shoot from the 1960s, on vibrant Kodak Ektachrome. The composition is dynamic and stylish, using interesting angles. The person (from uploaded photo) has a confident, expressive posture, captured mid-activity: ${goldenEraScenario.activity}. ${goldenEraScenario.setting} Women's fashion features elegant beehive hairstyles and bold patterned A-line mini-dresses. Men's fashion is impeccably sharp, with tailored slim-fit suits and psychedelic-inspired prints. CRITICAL ASPECT RATIO: The final generated image MUST have a ${aspectRatio} aspect ratio. ${facialIdentityLockRule} Gender: ${gender}.${ultraRealisticSkinRule}`;

    // --- ERA 3: 2000s ---
    const scenario2000s = getRandomElement(era2000sScenarios.unspecified);
    const era3 = `A glossy, hyperrealistic photograph capturing 2000s Cambodia, evoking the look of an early digital point-and-shoot camera with a direct, on-camera flash. The composition feels like an authentic, candid snapshot. The person (from uploaded photo) is captured mid-activity: ${scenario2000s.activity}. ${scenario2000s.setting} Fashion is a mix of global trends: for males, layered looks with an open button-up over a graphic tee and bootcut jeans. For females, stylish camisole tops and low-rise jeans. Hairstyles are inspired by East Asian pop culture. CRITICAL ASPECT RATIO: The final generated image MUST have a ${aspectRatio} aspect ratio. ${facialIdentityLockRule} Gender: ${gender}.${ultraRealisticSkinRule}`;

    // --- ERA 4: Y2K High School ---
    const scenarioY2K = getRandomElement(y2kHighSchoolScenarios.unspecified);
    const era4 = `A hyperrealistic photograph of a Cambodian high school student (person from uploaded photo) in the Y2K era (2000-2005). The composition is like a personal snapshot. The posture is natural and candid: ${scenarioY2K.activity}. ${scenarioY2K.setting} They wear a standard uniform customized with personal flair: for males, a stylish oversized jacket over their shirt; for females, a colorful cardigan and loose socks. The photo looks taken on an early digital camera with direct flash. CRITICAL ASPECT RATIO: The final generated image MUST have a ${aspectRatio} aspect ratio. CRITICAL: For male subjects, strictly avoid feminine accessories. ${facialIdentityLockRule} Gender: ${gender}.${ultraRealisticSkinRule}`;

    // --- ERA 5: 2010s ---
    const scenario2010s = getRandomElement(era2010sScenarios.unspecified);
    const era5 = `A hyperrealistic photograph of the person (from uploaded photo) in 2010s Cambodia. The composition is clean and professional, with a shallow depth of field creating creamy bokeh. The person is captured in a natural, candid activity: ${scenario2010s.activity}. ${scenario2010s.setting} The style is heavily influenced by K-pop and international street fashion. FOR MALES: a well-fitted bomber jacket or blazer over a t-shirt, paired with slim-fit jeans. FOR FEMALES: a stylish flowy blouse with high-waisted skinny jeans. CRITICAL ASPECT RATIO: The final generated image MUST have a ${aspectRatio} aspect ratio. ${facialIdentityLockRule} Gender: ${gender}.${ultraRealisticSkinRule}`;

    // --- ERA 6: 2020s ---
    const scenario2020s = getRandomElement(gender === 'male' ? era2020sScenarios.male : era2020sScenarios.female);
    const era6 = `A hyperrealistic, 8k portrait of the person (from uploaded photo) in current 2020s Cambodia, styled as ${scenario2020s.role}. The composition is dynamic and eye-catching, like a shot for an Instagram feed. The camera uses a shallow depth of field. The person is captured ${scenario2020s.activity}. Their fashion is: ${scenario2020s.style} The setting is a modern, trendy location. CRITICAL ASPECT RATIO: The final generated image MUST have a ${aspectRatio} aspect ratio. ${facialIdentityLockRule} Gender: ${gender}.${ultraRealisticSkinRule}`;

    // --- ERA 7: Solarpunk ---
    const solarpunkScenario = getRandomElement(solarpunkScenarios.unspecified);
    const solarpunkFashion = getRandomElement(gender === 'male' ? futureFashion.male : futureFashion.female);
    const era7 = `An ultra-realistic, 8k high-fashion concept photoshoot. ${facialIdentityLockRule} The person (from uploaded photo) is depicted as ${solarpunkScenario.role}, ${solarpunkScenario.activity}. ${solarpunkScenario.setting} The scene is a spectacular utopian Solarpunk metropolis, seamlessly fusing brilliant white, curvilinear architecture with Khmer motifs. The camera angle is dramatic and avant-garde. CRITICAL ASPECT RATIO: The final generated image MUST have a ${aspectRatio} aspect ratio. CRITICAL AUGMENTATION RULE: The person has subtle, intricate cybernetic panel lines on their face/neck, a minimalist '+884' barcode, and optionally, a sleek robotic prosthesis. Their fashion is an avant-garde ${solarpunkFashion} ${options.isMonochrome ? "The person's clothing is strictly monochrome (black, white, grey). Their skin tone must remain absolutely natural and realistic." : ''} Gender: ${gender}.${ultraRealisticSkinRule}`;

    // --- ERA 8: Cyberpunk ---
    const cyberpunkScenario = getRandomElement(cyberpunkScenarios.unspecified);
    const cyberpunkFashion = getRandomElement(gender === 'male' ? futureFashion.male : futureFashion.female);
    const timeOfDay = getRandomElement(['day', 'night']);
    const environmentDescription = timeOfDay === 'night'
        ? 'a sprawling megalopolis with rain-slicked streets, vibrant neon signs, and massive holographic ads that illuminate the perpetual night'
        : 'a sprawling, sun-drenched megalopolis under a hazy, polluted sky. Massive, futuristic skyscrapers tower over crowded streets where holographic ads shimmer and glitch in the bright sunlight';
    
    const era8 = `An ultra-realistic, 8k high-fashion concept photoshoot set in a CYBERPUNK city during the ${timeOfDay}. ${facialIdentityLockRule} The person (from uploaded photo) is depicted as ${cyberpunkScenario.role}, ${cyberpunkScenario.activity}. ${cyberpunkScenario.setting} The environment is ${environmentDescription}, all fused with Cambodian architectural motifs and holographic/LED Cambodian flags. The camera angle is dramatic and cinematic. CRITICAL ASPECT RATIO: The final generated image MUST have a ${aspectRatio} aspect ratio. The shot emulates an ARRI Alexa camera with anamorphic lenses. CRITICAL AUGMENTATION RULE: The person has subtle, intricate cybernetic panel lines on their face/neck, a minimalist '+884' barcode, and optionally, a sleek robotic prosthesis. Their fashion is an avant-garde, tech-focused ${cyberpunkFashion} ${options.isMonochrome ? "The person's clothing is strictly monochrome (black, white, grey), but the environment MUST have vibrant color. Their skin tone must remain natural and realistic." : ''} Gender: ${gender}.${ultraRealisticSkinRule}`;

    return [era0, era1, era2, era3, era4, era5, era6, era7, era8];
};

export const getEraPrompts = (gender: string, aspectRatio: AspectRatio, options: { isMonochrome: boolean, isAggressive: boolean, cultureMix: string }) => {
    const culture = options.cultureMix || 'none';
    const basePrompts = getEraPromptsArray(gender, aspectRatio, { isMonochrome: options.isMonochrome });

    return basePrompts.map((prompt, index) => {
        const cultureMixInstruction = getEraSpecificCultureMixPrompt(culture, index);
        return `${prompt} ${cultureMixInstruction}`.trim();
    });
};
