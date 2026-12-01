/** Body parts, each with a hotspot on the BodyKid character (viewBox 0 0 200 400).
 *  `spots` are ellipses [cx, cy, rx, ry]; paired parts list both sides. */
export type Region = "head" | "upper" | "lower" | "inside";

export interface BodyPart {
  id: string;
  name: string; // singular or plural as we speak it: "eyes", "nose"
  plural: boolean;
  region: Region;
  use: string; // "We use our eyes to see!"
  level: 1 | 2 | 4;
  spots: [number, number, number, number][];
  /** Character animation to play when tapped. */
  anim?: "blink" | "clap" | "wiggle" | "jump" | "nod" | "stomp" | "wave" | "breathe" | "beat" | "flex" | "chew" | "sniff" | "listen" | "tongue";
  art?: string; // icon for flashcards / matching (else a zoomed character view)
}

export const BODY_PARTS: BodyPart[] = [
  // head & face
  { id: "head", name: "head", plural: false, region: "head", use: "Your head holds your brain, eyes, ears, nose and mouth!", level: 1, spots: [[100, 62, 46, 48]], anim: "nod" },
  { id: "hair", name: "hair", plural: false, region: "head", use: "Hair keeps your head warm.", level: 2, spots: [[100, 24, 44, 16]], anim: "wiggle" },
  { id: "forehead", name: "forehead", plural: false, region: "head", use: "Your forehead is above your eyes.", level: 2, spots: [[100, 42, 26, 9]] },
  { id: "eyebrows", name: "eyebrows", plural: true, region: "head", use: "Eyebrows help keep sweat out of your eyes.", level: 2, spots: [[82, 52, 10, 4], [118, 52, 10, 4]] },
  { id: "eyes", name: "eyes", plural: true, region: "head", use: "We use our eyes to see!", level: 1, spots: [[82, 62, 9, 8], [118, 62, 9, 8]], anim: "blink", art: "eyeIcon" },
  { id: "eyelashes", name: "eyelashes", plural: true, region: "head", use: "Eyelashes protect your eyes from dust.", level: 2, spots: [[82, 56, 8, 3], [118, 56, 8, 3]], anim: "blink" },
  { id: "ears", name: "ears", plural: true, region: "head", use: "We use our ears to hear!", level: 1, spots: [[52, 68, 8, 13], [148, 68, 8, 13]], anim: "listen", art: "earIcon" },
  { id: "nose", name: "nose", plural: false, region: "head", use: "We use our nose to smell!", level: 1, spots: [[100, 76, 7, 8]], anim: "sniff", art: "noseIcon" },
  { id: "nostrils", name: "nostrils", plural: true, region: "head", use: "Air goes in and out of your nostrils when you breathe.", level: 2, spots: [[100, 82, 7, 3]], anim: "sniff" },
  { id: "cheeks", name: "cheeks", plural: true, region: "head", use: "Your cheeks get rosy when you smile!", level: 2, spots: [[72, 82, 10, 8], [128, 82, 10, 8]] },
  { id: "mouth", name: "mouth", plural: false, region: "head", use: "We use our mouth to eat, talk and smile!", level: 1, spots: [[100, 94, 14, 7]], anim: "chew", art: "tongueIcon" },
  { id: "lips", name: "lips", plural: true, region: "head", use: "Your lips help you talk and give kisses!", level: 2, spots: [[100, 94, 12, 5]] },
  { id: "teeth", name: "teeth", plural: true, region: "head", use: "We use our teeth to chew food. Brush them every day!", level: 2, spots: [[100, 93, 9, 3]], anim: "chew" },
  { id: "tongue", name: "tongue", plural: false, region: "head", use: "We use our tongue to taste!", level: 2, spots: [[100, 98, 6, 3]], anim: "tongue", art: "tongueIcon" },
  { id: "chin", name: "chin", plural: false, region: "head", use: "Your chin is at the bottom of your face.", level: 2, spots: [[100, 106, 12, 6]], anim: "nod" },
  { id: "neck", name: "neck", plural: false, region: "upper", use: "Your neck lets you turn your head.", level: 2, spots: [[100, 120, 14, 9]], anim: "nod" },
  // upper body
  { id: "shoulders", name: "shoulders", plural: true, region: "upper", use: "Shoulders help you move your arms.", level: 2, spots: [[64, 136, 14, 9], [136, 136, 14, 9]], anim: "wiggle" },
  { id: "chest", name: "chest", plural: false, region: "upper", use: "Your heart and lungs are inside your chest.", level: 2, spots: [[100, 152, 26, 14]], anim: "breathe" },
  { id: "tummy", name: "tummy", plural: false, region: "upper", use: "Your tummy gets full when you eat!", level: 1, spots: [[100, 190, 26, 18]], anim: "breathe" },
  { id: "bellyButton", name: "belly button", plural: false, region: "upper", use: "Everybody has a belly button!", level: 2, spots: [[100, 196, 5, 5]] },
  { id: "waist", name: "waist", plural: false, region: "upper", use: "Your waist is where your belt goes.", level: 2, spots: [[100, 214, 32, 6]], anim: "wiggle" },
  { id: "arms", name: "arms", plural: true, region: "upper", use: "We use our arms to hug and reach!", level: 1, spots: [[48, 172, 9, 30], [152, 172, 9, 30]], anim: "wave" },
  { id: "elbows", name: "elbows", plural: true, region: "upper", use: "Elbows let your arms bend.", level: 2, spots: [[46, 176, 8, 8], [154, 176, 8, 8]], anim: "wave" },
  { id: "wrists", name: "wrists", plural: true, region: "upper", use: "Wrists let your hands wave.", level: 2, spots: [[42, 208, 7, 5], [158, 208, 7, 5]], anim: "wave" },
  { id: "hands", name: "hands", plural: true, region: "upper", use: "We use our hands to clap, hold toys, and play!", level: 1, spots: [[40, 222, 11, 11], [160, 222, 11, 11]], anim: "clap", art: "handIcon" },
  { id: "fingers", name: "fingers", plural: true, region: "upper", use: "You have ten fingers to wiggle!", level: 2, spots: [[38, 232, 8, 6], [162, 232, 8, 6]], anim: "wiggle" },
  { id: "thumbs", name: "thumbs", plural: true, region: "upper", use: "Thumbs help you hold things. Thumbs up!", level: 2, spots: [[50, 220, 4, 5], [150, 220, 4, 5]], anim: "clap" },
  // lower body
  { id: "hips", name: "hips", plural: true, region: "lower", use: "Hips help you wiggle and dance!", level: 2, spots: [[76, 228, 10, 9], [124, 228, 10, 9]], anim: "wiggle" },
  { id: "legs", name: "legs", plural: true, region: "lower", use: "We use our legs to walk, run and jump!", level: 1, spots: [[82, 290, 12, 44], [118, 290, 12, 44]], anim: "jump" },
  { id: "thighs", name: "thighs", plural: true, region: "lower", use: "Your thighs are the top part of your legs.", level: 2, spots: [[82, 258, 12, 14], [118, 258, 12, 14]], anim: "jump" },
  { id: "knees", name: "knees", plural: true, region: "lower", use: "Knees let your legs bend.", level: 2, spots: [[82, 290, 9, 8], [118, 290, 9, 8]], anim: "jump" },
  { id: "shins", name: "shins", plural: true, region: "lower", use: "Your shins are below your knees.", level: 2, spots: [[82, 316, 7, 12], [118, 316, 7, 12]] },
  { id: "ankles", name: "ankles", plural: true, region: "lower", use: "Ankles let your feet move.", level: 2, spots: [[82, 340, 7, 5], [118, 340, 7, 5]], anim: "stomp" },
  { id: "feet", name: "feet", plural: true, region: "lower", use: "We use our feet to stand, walk, and run!", level: 1, spots: [[76, 356, 16, 9], [124, 356, 16, 9]], anim: "stomp" },
  { id: "heels", name: "heels", plural: true, region: "lower", use: "Your heels are at the back of your feet.", level: 2, spots: [[86, 356, 6, 6], [114, 356, 6, 6]], anim: "stomp" },
  { id: "toes", name: "toes", plural: true, region: "lower", use: "You have ten toes to wiggle!", level: 2, spots: [[64, 358, 6, 6], [136, 358, 6, 6]], anim: "stomp" },
  // inside (shown with the "look inside" view)
  { id: "brain", name: "brain", plural: false, region: "inside", use: "Your brain helps you think and learn!", level: 4, spots: [[100, 44, 30, 20]], art: "brain" },
  { id: "heart", name: "heart", plural: false, region: "inside", use: "Your heart pumps blood around your body!", level: 4, spots: [[110, 154, 11, 11]], anim: "beat", art: "heartOrgan" },
  { id: "lungs", name: "lungs", plural: true, region: "inside", use: "Your lungs help you breathe!", level: 4, spots: [[84, 152, 12, 18], [116, 152, 12, 18]], anim: "breathe", art: "lungs" },
  { id: "stomach", name: "stomach", plural: false, region: "inside", use: "Your stomach helps digest food!", level: 4, spots: [[106, 186, 16, 12]], art: "stomach" },
  { id: "bones", name: "bones", plural: true, region: "inside", use: "Your bones help support your body!", level: 4, spots: [[82, 290, 6, 40], [118, 290, 6, 40]], art: "bone" },
  { id: "muscles", name: "muscles", plural: true, region: "inside", use: "Your muscles help you move!", level: 4, spots: [[48, 168, 9, 14], [152, 168, 9, 14]], anim: "flex", art: "muscle" },
];

export const partBy = (id: string) => BODY_PARTS.find((p) => p.id === id)!;
export const LEVEL1 = ["head", "eyes", "ears", "nose", "mouth", "hands", "arms", "legs", "feet", "tummy"];
export const LEVEL2 = ["forehead", "cheeks", "chin", "shoulders", "elbows", "wrists", "fingers", "knees", "ankles", "toes"];
export const INSIDE = ["brain", "heart", "lungs", "stomach", "bones", "muscles"];

/** "These are your EYES!" / "This is your NOSE!" */
export const thisIs = (p: BodyPart) => `${p.plural ? "These are" : "This is"} your ${p.name.toUpperCase()}!`;
export const findYour = (p: BodyPart) => `Zeke, can you find the ${p.name}?`;

export const SENSES = [
  { id: "sight", name: "See", organ: "eyes", art: "eyeIcon", verb: "see", q: "what do we use to see?" },
  { id: "hearing", name: "Hear", organ: "ears", art: "earIcon", verb: "hear", q: "what do we use to hear?" },
  { id: "smell", name: "Smell", organ: "nose", art: "noseIcon", verb: "smell", q: "what do we use to smell?" },
  { id: "taste", name: "Taste", organ: "tongue", art: "tongueIcon", verb: "taste", q: "what do we use to taste?" },
  { id: "touch", name: "Touch", organ: "hands", art: "handIcon", verb: "touch and feel", q: "what do we use to touch and feel?" },
] as const;

/** Sense examples: [art id, sense id, line]. */
export const SENSE_EXAMPLES: { art: string; sense: (typeof SENSES)[number]["id"]; text: string; sound?: [string, string] }[] = [
  { art: "rainbow", sense: "sight", text: "We see a rainbow with our eyes!" },
  { art: "star", sense: "sight", text: "We see the stars with our eyes!" },
  { art: "bellSound", sense: "hearing", text: "We hear the bell with our ears!", sound: ["sfx", "bell"] },
  { art: "dog", sense: "hearing", text: "We hear the dog bark with our ears!", sound: ["animals", "dog"] },
  { art: "drum", sense: "hearing", text: "We hear the drum with our ears!", sound: ["sfx", "drum"] },
  { art: "perfume", sense: "smell", text: "We smell the flowers with our nose!" },
  { art: "garbageSmell", sense: "smell", text: "Pee-yew! We smell the stinky garbage with our nose!" },
  { art: "bread", sense: "smell", text: "Mmm! We smell yummy bread with our nose!" },
  { art: "lemonSour", sense: "taste", text: "We taste the sour lemon with our tongue!" },
  { art: "candySweet", sense: "taste", text: "We taste the sweet candy with our tongue!" },
  { art: "saltShaker", sense: "taste", text: "We taste salty food with our tongue!" },
  { art: "feather", sense: "touch", text: "We feel the soft feather with our hands!" },
  { art: "icecube", sense: "touch", text: "Brrr! We feel the cold ice with our hands!" },
  { art: "cocoa", sense: "touch", text: "We feel the warm cup with our hands!" },
];

export const TEXTURES = [
  { id: "soft", name: "soft", items: ["feather", "pillow", "teddy"] },
  { id: "rough", name: "rough", items: ["sandpaper", "pineapple", "rock"] },
  { id: "smooth", name: "smooth", items: ["glassMarble", "apple", "egg"] },
  { id: "hard", name: "hard", items: ["rock", "coconut", "toy"] },
] as const;

export const TASTES = [
  { id: "sweet", name: "sweet", items: ["candySweet", "cake", "mango"] },
  { id: "sour", name: "sour", items: ["lemonSour", "lemon"] },
  { id: "salty", name: "salty", items: ["saltShaker", "chips", "fries"] },
] as const;
