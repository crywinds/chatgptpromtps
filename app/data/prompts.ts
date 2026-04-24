export interface Prompt {
  id: string;
  title: string;
  prompt: string;
  category: string;
  tags: string[];
  author?: string;
  imageUrl?: string;
}

export const prompts: Prompt[] = [
  // Game & Entertainment
  {
    id: "hitman-openai-hq",
    title: "Hitman - OpenAI HQ Level",
    prompt: "A Hitman level where you are in the OpenAI HQ and your mission is to steal GPT-6 without getting caught",
    category: "Game & Entertainment",
    tags: ["game", "stealth", "hitman", "screenshot"],
  },
  {
    id: "gta6-beach",
    title: "GTA 6 Beach Scene",
    prompt: "GTA 6 in-game footage, very detailed, very realistic. Close-up shot taken from a stationary 4k monitor. (There's a slight blurriness in the image, as it feels like it was taken handheld). A wide, bright environment. Realistic details. The character is walking on the beach with a dog.",
    category: "Game & Entertainment",
    tags: ["game", "gta", "realistic", "screenshot"],
  },
  {
    id: "pixel-art-grid",
    title: "100 Unique Pixel Art Items",
    prompt: "Create a single image containing a grid of 100 completely unique pixel art items, each with a meaningful label",
    category: "Game & Entertainment",
    tags: ["pixel art", "grid", "items", "game assets"],
  },
  
  // Photorealistic & Lifestyle
  {
    id: "subway-blur",
    title: "Subway Motion Blur",
    prompt: "Create a completely RAW quality, unprocessed, unedited image with full iPhone camera quality. A subway station in USA, a momentary blur. The subway is in motion. In front of the subway, there is an elderly woman and man.",
    category: "Photorealistic & Lifestyle",
    tags: ["iphone", "photography", "raw", "subway"],
  },
  {
    id: "apple-keynote",
    title: "Apple Keynote iPhone 20",
    prompt: "Amateur iPhone photo at Apple Park during the iPhone 20 keynote, Tim Cook presenting on stage. Shot from the crowd at a distance",
    category: "Photorealistic & Lifestyle",
    tags: ["iphone", "photography", "event", "apple"],
  },
  {
    id: "notebook-notes",
    title: "Handwritten Notebook",
    prompt: "Amateur photo of an open notebook lying flat, filled with handwritten notes in black ballpoint pen. The handwriting is casual and slightly messy, like personal notes, natural imperfections, crossed out words, underlined headings. Shot from slightly above, natural daylight from a window, no flash. Casual desk setting, shot on iPhone",
    category: "Photorealistic & Lifestyle",
    tags: ["iphone", "photography", "notebook", "handwriting"],
  },

  // Creative & Artistic
  {
    id: "steampunk-fish",
    title: "Steampunk Mechanical Fish",
    prompt: "A mechanical fish swimming in water. Its body is made of brass and copper gears, with transparent glass sections showing the intricate internal mechanisms. Its mechanical teeth can be slightly seen. The tail fin has a metal wire mesh structure, while other fins are made of semi-transparent amber-colored glass. The eyes are multi-faceted rubies. The fish has 'f-is-h' text clearly visible on its body. The image is square, showing the entire fish in the center, with its head pointing to the right. The background has subtle steampunk-style gear patterns. This is a high-definition image with extremely rich details and unique texture and aesthetics.",
    category: "Creative & Artistic",
    tags: ["steampunk", "mechanical", "artistic", "detailed"],
  },
  {
    id: "barcelona-poster",
    title: "Barcelona Summer Poster",
    prompt: "Barcelona Spain colourful summer vector art poster with big 'BARCELONA' title at the top and smaller 'SPAIN' title under",
    category: "Creative & Artistic",
    tags: ["poster", "vector art", "travel", "colorful"],
  },

  // UI/UX & Design
  {
    id: "product-ad-soda",
    title: "Summer Soda Product Ad",
    prompt: "Product advertising photo, seasonal summer product, carbonated beverage, name='Summer Citrus SODA', shape=500ml plastic bottle, research 2025 high-CTR drink ad designs and generate accordingly, aspect ratio 3:4",
    category: "UI/UX & Design",
    tags: ["product", "advertising", "commercial", "beverage"],
  },

  // Character & Portrait
  {
    id: "side-profile-poster",
    title: "Epic Character Silhouette Poster",
    prompt: "A collectible epic poster featuring a character's side-profile silhouette. Inside the silhouette grows a complete world and iconic scenes. Overall style: cinematic poster meets dreamlike watercolor illustration. Quiet, grand, sacred, nostalgic. Paper grain, light haze, dry-brush strokes, premium negative space.",
    category: "Character & Portrait",
    tags: ["poster", "silhouette", "cinematic", "watercolor"],
  },

  // Encyclopedia & Educational
  {
    id: "science-encyclopedia",
    title: "Science Encyclopedia Image",
    prompt: "Generate a high-quality vertical science popularization encyclopedia image based on [Theme].",
    category: "Encyclopedia & Educational",
    tags: ["educational", "science", "encyclopedia", "vertical"],
  },

  // Social Media & Twitter
  {
    id: "einstein-twitter",
    title: "Einstein's Twitter Post",
    prompt: "a hyper realistic twitter post by Albert Einstein right after finishing the theory of relativity. include a selfie where you can clearly see scribbled equations and a chalkboard in the background. have it visible that the post was liked by Nikola Tesla",
    category: "Social Media & Twitter",
    tags: ["social media", "twitter", "historical", "humorous"],
  },
];

export const categories = Array.from(new Set(prompts.map(p => p.category)));

export const allTags = Array.from(
  new Set(prompts.flatMap(p => p.tags))
).sort();
