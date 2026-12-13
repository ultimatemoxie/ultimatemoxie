export type FilmFrame = {
  src: string;
  alt: string;
  caption: string;
};

export type FilmCaseStudy = {
  slug: "dance-to-my-code" | "the-wrath-trilogy";
  title: string;
  subtitle: string;
  hook: string;
  category: string;
  genre: string;
  format: string;
  runtime?: string;
  setting?: string;
  purpose?: string;
  client?: string;
  roles: string[];
  overview: string[];
  goal: string;
  challenge: string;
  characters: Array<{ name: string; description: string }>;
  frames: FilmFrame[];
  visualDirection: string[];
  soundDirection: string;
  workflow: string[];
  tools: string[];
  videoSrc: string;
  poster: string;
  result?: { intro: string; points: string[] };
  testimonial: {
    quote: string;
    rating: string;
    client: string;
    location: string;
    note?: string;
  };
};

export const danceToMyCode: FilmCaseStudy = {
  slug: "dance-to-my-code",
  title: "Dance to My Code",
  subtitle: "Official Cinematic Trailer",
  hook: "When logic meets passion, not everything can be calculated.",
  category: "AI-assisted cinematic series trailer / romantic drama",
  genre: "Boys’ Love · Romance · Drama",
  format: "16:9 cinematic widescreen",
  runtime: "Approximately 1 minute 40 seconds",
  setting: "Andalusia, Spain",
  roles: ["AI Film Director", "AI Video Creator", "Editor", "Sound Designer", "Voice Director", "Post-Production Artist"],
  overview: [
    "Dance to My Code is a romantic drama following Adrian, a reserved Filipino AI designer, and Mateo, a charismatic Spanish flamenco dancer, who meet through an AI motion-capture project.",
    "Their growing attraction is complicated by Rafael, Mateo’s childhood friend, who has quietly loved him for years. The project began as a shorter trailer using client-supplied material, then expanded into a more cinematic piece with newly created scenes, stronger character development, emotional conflict and a more film-like narrative structure.",
  ],
  goal: "Transform the material into a premium drama-series trailer—not a collection of unrelated AI clips—while establishing the characters, their romantic tension, Rafael’s conflict, the Andalusian setting and the connection between dance and technology without resolving the story before Episode 1.",
  challenge: "Keeping three AI-generated characters visually and emotionally consistent while telling a coherent romance across multiple environments and newly generated scenes.",
  characters: [
    { name: "Adrian", description: "A reserved Filipino AI designer: analytical, observant and emotionally guarded." },
    { name: "Mateo", description: "A Spanish flamenco dancer: confident, expressive, sensual and playful." },
    { name: "Rafael", description: "Mateo’s childhood friend and guitarist: protective, quietly jealous and emotionally conflicted." },
  ],
  frames: [
    { src: "/images/projects/dance-to-my-code/frame-01.jpg", alt: "Adrian watching from the audience in Dance to My Code", caption: "The observer enters the story" },
    { src: "/images/projects/dance-to-my-code/frame-02.jpg", alt: "Golden Andalusian town and flamenco venue in Dance to My Code", caption: "Andalusia as emotional atmosphere" },
    { src: "/images/projects/dance-to-my-code/frame-03.jpg", alt: "Adrian and Mateo in Dance to My Code", caption: "Romantic tension" },
    { src: "/images/projects/dance-to-my-code/frame-04.jpg", alt: "AI motion-capture sequence in Dance to My Code", caption: "Dance meets technology" },
    { src: "/images/projects/dance-to-my-code/frame-05.jpg", alt: "Emotional conflict scene in Dance to My Code", caption: "The triangle tightens" },
    { src: "/images/projects/dance-to-my-code/frame-06.jpg", alt: "Cinematic closing scene from Dance to My Code", caption: "A trailer built around longing" },
  ],
  visualDirection: [
    "Warm golden Andalusian tones carry romance, dance and Mateo’s expressive world.",
    "Cool blue-gray light defines Adrian’s technical environment. As the relationship develops, both visual languages begin to overlap.",
  ],
  soundDirection: "Spanish guitar and flamenco textures gradually give way to electronic pulses, cello tension and emotional orchestral scoring as attraction becomes conflict.",
  workflow: ["Character reference development", "Identity locking", "Environment consistency", "Cinematic shot planning", "Image-to-video generation", "Seedance animation workflow", "AI-generated dialogue sequences", "Lip sync", "Character continuity management", "Motion-capture studio visualization", "Dialogue-driven editing", "Voice direction", "Sound design", "Music layering", "Color grading", "Trailer pacing", "Cinematic mastering"],
  tools: ["Seedance Pro / Seedance 2.x", "AI image generation", "AI voice tools", "CapCut", "Cinematic sound-design workflow"],
  videoSrc: "/videos/dance-to-my-code.mp4",
  poster: "/images/projects/dance-to-my-code/poster.jpg",
  testimonial: {
    quote: "Working with Abraham has been such a great experience! 💗 He’s talented, creative, patient, and really puts his heart into his work. He listened to all my ideas, paid attention to the little details, and went above and beyond to bring my vision for Dance to My Code to life. What I appreciate most is…",
    rating: "5.0 / 5",
    client: "Client",
    location: "Canada",
    note: "Reviewed on Fiverr as Abraham · Ongoing collaboration",
  },
};

export const wrathTrilogy: FilmCaseStudy = {
  slug: "the-wrath-trilogy",
  title: "The Wrath Trilogy",
  subtitle: "Cinematic AI Book Trailer",
  hook: "Two survivors. A collapsing world. And something far worse than the people hunting them.",
  category: "Cinematic AI book trailer",
  genre: "Post-Apocalyptic Thriller · Horror · Survival",
  format: "2.39:1 cinematic presentation",
  purpose: "Promotional trailer for the complete Wrath Trilogy, created for book promotion, online advertising and Amazon campaigns.",
  client: "Duane Roquemore",
  roles: ["AI Trailer Director", "Visual Storyteller", "AI Video Creator", "Editor", "Sound Designer", "Post-Production Artist"],
  overview: [
    "The trailer follows Jackson and Anna, two young survivors navigating a violent post-apocalyptic world while being hunted by the Zone Police and confronting supernatural threats.",
    "The client supplied material from Book Two, character information, and visual references for the demon creature and armored vehicle. My role was to translate those materials into a cinematic survival trailer promoting the entire trilogy.",
  ],
  goal: "Make the project feel less like a traditional book advertisement and more like a real post-apocalyptic movie trailer while remaining faithful to the novel’s characters, creature, vehicle references and story world.",
  challenge: "Translate prose and supplied visual references into a coherent film-style trailer while maintaining continuity across survivor identities, creature design, armored vehicle design, action, environment and tone.",
  characters: [
    { name: "Jackson", description: "A young survivor in worn clothing with a small pack and handgun—exhausted, dirty and hardened rather than stylized or glamorous." },
    { name: "Anna", description: "A young survivor travelling with Jackson, visibly worn by danger and moving through the world with fear, urgency and resolve." },
    { name: "Creature", description: "A humanoid upper body over a locust-like lower body, with a scorpion tail, long dark hair and bronze-brown exoskeleton—kept faithful to the supplied reference without horns or wings." },
    { name: "Zone Police", description: "An MRAP-style armored pursuit vehicle developed from the client’s supplied reference." },
  ],
  frames: [
    { src: "/images/projects/the-wrath-trilogy/frame-01.jpg", alt: "Abandoned post-apocalyptic environment in The Wrath Trilogy", caption: "A world already collapsing" },
    { src: "/images/projects/the-wrath-trilogy/frame-02.jpg", alt: "Jackson and Anna surviving in The Wrath Trilogy", caption: "Survival written on the characters" },
    { src: "/images/projects/the-wrath-trilogy/frame-03.jpg", alt: "Zone Police pursuit in The Wrath Trilogy", caption: "Human danger closes in" },
    { src: "/images/projects/the-wrath-trilogy/frame-04.jpg", alt: "Apocalyptic creature in The Wrath Trilogy", caption: "Reference fidelity under pressure" },
    { src: "/images/projects/the-wrath-trilogy/frame-05.jpg", alt: "Action sequence in The Wrath Trilogy", caption: "Escalation through movement" },
    { src: "/images/projects/the-wrath-trilogy/frame-06.jpg", alt: "The Wrath Trilogy promotional end card", caption: "The trilogy, positioned as cinema" },
  ],
  visualDirection: [
    "Grounded, dirty post-apocalyptic realism: worn clothing, sweat, damaged surroundings, survival gear and exhausted body language.",
    "The image language avoids glossy fantasy so the supernatural threat feels as if it exists inside the same physical, dangerous world.",
  ],
  soundDirection: "The sound design builds pressure through environmental texture, pursuit energy, creature threat, voice elements and trailer-scale music without smoothing away the world’s grit.",
  workflow: ["Source-material analysis", "Selection of cinematic moments", "Prose-to-screen adaptation", "Jackson and Anna character development", "Identity locking", "Creature-reference locking", "Vehicle-reference locking", "Environment generation", "Action-image generation", "Sequence animation", "Dialogue / voice elements", "Pacing", "Sound design", "Music", "Color treatment", "Cinematic edit", "Final mastering"],
  tools: ["AI image generation", "AI video generation", "AI voice tools", "CapCut", "Cinematic sound-design workflow"],
  videoSrc: "/videos/the-wrath-trilogy.mp4",
  poster: "/images/projects/the-wrath-trilogy/poster.jpg",
  result: {
    intro: "The final trailer was approved for the trilogy’s promotional use.",
    points: ["Final trailer approved", "5-star client review", "$64 tip after delivery", "Later discussion about a Google Ads campaign", "Referral to another published author"],
  },
  testimonial: {
    quote: "The value for this project was exceptional. I now have an amazing book trailer at a great price to use for my trilogy. I would highly recommend this vendor for your AI book trailer needs!",
    rating: "5.0 / 5",
    client: "Duane Roquemore",
    location: "United States",
  },
};

export const filmCaseStudies = [danceToMyCode, wrathTrilogy];
