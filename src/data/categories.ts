export interface ActivityDef {
  id: string;
  title: string;
  /** Short spoken intro the mascot says when the activity opens. */
  intro: string;
  art: string;
}

export interface Category {
  id: string;
  title: string;
  short: string;
  art: string;
  artColor?: string;
  bg: string; // card background
  accent: string;
  intro: string;
  /** Phase the module ships in; categories not built yet show "Coming soon". */
  ready: boolean;
  activities: ActivityDef[];
}

export const CATEGORIES: Category[] = [
  {
    id: "alphabet",
    title: "ABC Alphabet",
    short: "ABC",
    art: "apple",
    bg: "#ffd0d0",
    accent: "#ff4d5e",
    intro: "Let's learn the ABCs, Zeke!",
    ready: true,
    activities: [
      { id: "flashcards", title: "Letter Cards", intro: "Tap a letter to hear it, Zeke!", art: "apple" },
      { id: "find", title: "Find the Letter", intro: "Listen and find the letter!", art: "ball" },
      { id: "match", title: "Big and Small", intro: "Match the big letter with the small letter!", art: "cat" },
      { id: "listen", title: "Listen and Tap", intro: "Listen carefully, Zeke!", art: "dog" },
      { id: "trace", title: "Trace Letters", intro: "Let's trace a letter with your finger!", art: "kite" },
      { id: "sequence", title: "ABC Train", intro: "Put the letters in order!", art: "car" },
      { id: "missing", title: "Missing Letter", intro: "Which letter is missing?", art: "queen" },
      { id: "sort", title: "Letter or Not?", intro: "Let's sort letters and pictures!", art: "star" },
      { id: "scene", title: "Letter Hunt", intro: "Can you find the letters hiding in the picture?", art: "sun" },
    ],
  },
  {
    id: "numbers",
    title: "Numbers & Counting",
    short: "123",
    art: "balloon",
    bg: "#c9f5e6",
    accent: "#13a87a",
    intro: "Let's count together, Zeke!",
    ready: true,
    activities: [
      { id: "learn", title: "Number Cards", intro: "Let's count together, Zeke!", art: "star" },
      { id: "count", title: "How Many?", intro: "Count the things and pick the number!", art: "apple" },
      { id: "find", title: "Find the Number", intro: "Listen and find the number!", art: "balloon" },
      { id: "match", title: "Match the Number", intro: "Match each number with the right group!", art: "duck" },
      { id: "more", title: "More or Fewer", intro: "Which group has more?", art: "fish" },
      { id: "sequence", title: "Number Train", intro: "What number comes next?", art: "car" },
      { id: "trace", title: "Trace Numbers", intro: "Let's trace a number!", art: "kite" },
    ],
  },
  {
    id: "colors",
    title: "Colors",
    short: "Colors",
    art: "crayon",
    bg: "#ffd9ea",
    accent: "#e0408a",
    intro: "Let's discover colors, Zeke!",
    ready: true,
    activities: [
      { id: "learn", title: "Color Friends", intro: "Tap a color, Zeke!", art: "balloon" },
      { id: "find", title: "Find the Color", intro: "Can you find the color?", art: "apple" },
      { id: "match", title: "Color Match", intro: "Match things with the same color!", art: "banana" },
      { id: "sort", title: "Color Buckets", intro: "Put each thing in its color bucket!", art: "strawberry" },
      { id: "paint", title: "Paint Time", intro: "Let's paint a picture, Zeke!", art: "crayon" },
      { id: "scene", title: "Color Hunt", intro: "Find the colors in the picture!", art: "flower" },
    ],
  },
  {
    id: "shapes",
    title: "Shapes",
    short: "Shapes",
    art: "star",
    bg: "#e4d9ff",
    accent: "#7444e0",
    intro: "Let's learn shapes, Zeke!",
    ready: true,
    activities: [
      { id: "learn", title: "Shape Friends", intro: "Tap a shape to learn its name!", art: "star" },
      { id: "find", title: "Find the Shape", intro: "Can you find the shape?", art: "ball" },
      { id: "match", title: "Same Shape", intro: "Find the shape that is the same!", art: "heart" },
      { id: "sorter", title: "Shape Sorter", intro: "Put each shape in its hole!", art: "chocolate" },
      { id: "things", title: "Shapes Around Us", intro: "What shape is it?", art: "sun" },
      { id: "trace", title: "Trace Shapes", intro: "Let's trace a shape!", art: "kite" },
    ],
  },
  { id: "animals", title: "Animals & Sounds", short: "Animals", art: "lion", bg: "#ffe7a8", accent: "#d98a00", intro: "Let's meet the animals!", ready: false, activities: [] },
  { id: "body", title: "My Amazing Body", short: "Body", art: "teddy", bg: "#ffe0cc", accent: "#e0703a", intro: "Let's learn about your body!", ready: false, activities: [] },
  { id: "senses", title: "Five Senses", short: "Senses", art: "flower", bg: "#d6f0ff", accent: "#1d8fd0", intro: "Let's explore your five senses!", ready: false, activities: [] },
  { id: "fruits", title: "Fruits & Vegetables", short: "Fruits", art: "strawberry", bg: "#e1f6cf", accent: "#4ea51f", intro: "Yummy fruits and vegetables!", ready: false, activities: [] },
  { id: "food", title: "Healthy Eating", short: "Food", art: "tomato", bg: "#ffe2d6", accent: "#e0573a", intro: "Let's eat healthy food!", ready: false, activities: [] },
  { id: "vehicles", title: "Vehicle World", short: "Vehicles", art: "car", bg: "#d6e4ff", accent: "#3a6be0", intro: "Vroom! Let's see the vehicles!", ready: false, activities: [] },
  { id: "ph-transport", title: "Philippine Rides", short: "Jeepney", art: "car", artColor: "#2fc99a", bg: "#fff1c9", accent: "#c98a00", intro: "Let's ride a jeepney!", ready: false, activities: [] },
  { id: "my-name", title: "My Name is Zeke!", short: "ZEKE", art: "star", artColor: "#ff7eb6", bg: "#ffd9ea", accent: "#e0408a", intro: "Let's spell your name, Zeke!", ready: false, activities: [] },
  { id: "family", title: "My Lovely Family", short: "Family", art: "heart", bg: "#ffd0d6", accent: "#e03a5a", intro: "Let's see Mama and Papa!", ready: false, activities: [] },
  { id: "memory", title: "Memory Games", short: "Memory", art: "kite", bg: "#e4d9ff", accent: "#7444e0", intro: "Let's play a memory game!", ready: false, activities: [] },
  { id: "puzzles", title: "Puzzles", short: "Puzzles", art: "chocolate", bg: "#ffe7a8", accent: "#d98a00", intro: "Let's solve a puzzle!", ready: false, activities: [] },
  { id: "matching", title: "Matching Games", short: "Match", art: "rabbit", bg: "#c9f5e6", accent: "#13a87a", intro: "Let's match things!", ready: false, activities: [] },
  { id: "patterns", title: "Patterns", short: "Patterns", art: "xylophone", bg: "#d6f0ff", accent: "#1d8fd0", intro: "What comes next?", ready: false, activities: [] },
  { id: "objects", title: "Everyday Things", short: "Things", art: "umbrella", bg: "#ffe0cc", accent: "#e0703a", intro: "Let's find things at home!", ready: false, activities: [] },
  { id: "nature", title: "Nature & Weather", short: "Nature", art: "sun", bg: "#e1f6cf", accent: "#4ea51f", intro: "Let's explore nature!", ready: false, activities: [] },
  { id: "music", title: "Music & Movement", short: "Music", art: "violin", bg: "#ffd9ea", accent: "#e0408a", intro: "Let's sing and dance!", ready: false, activities: [] },
];

export const categoryBy = (id: string) => CATEGORIES.find((c) => c.id === id);
export const activityBy = (cat: string, act: string) => categoryBy(cat)?.activities.find((a) => a.id === act);
