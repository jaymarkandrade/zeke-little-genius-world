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
  {
    id: "animals", title: "Animals & Sounds", short: "Animals", art: "lion", bg: "#ffe7a8", accent: "#d98a00", intro: "Let's meet the animals!", ready: true,
    activities: [
      { id: "learn", title: "Meet the Animals", intro: "Tap an animal to hear it!", art: "lion" },
      { id: "sound", title: "Who Says That?", intro: "Listen! Which animal makes this sound?", art: "cow" },
      { id: "find", title: "Find the Animal", intro: "Can you find the animal?", art: "elephant" },
      { id: "match", title: "Match the Sound", intro: "Match each animal with its sound!", art: "duck" },
      { id: "babies", title: "Baby Animals", intro: "Match the baby to its parent!", art: "chick" },
      { id: "memory", title: "Animal Memory", intro: "Find the matching animals!", art: "cat" },
      { id: "habitat", title: "Where Do They Live?", intro: "Where does it live?", art: "frog" },
    ],
  },
  {
    id: "body", title: "My Amazing Body", short: "Body", art: "handIcon", bg: "#ffe0cc", accent: "#e0703a", intro: "Let's learn about your body!", ready: true,
    activities: [
      { id: "explore", title: "Tap My Body", intro: "Tap a body part to learn its name!", art: "handIcon" },
      { id: "find", title: "Find It!", intro: "Can you find it?", art: "noseIcon" },
      { id: "flashcards", title: "Body Cards", intro: "Let's learn our body parts!", art: "eyeIcon" },
      { id: "match", title: "Body Match", intro: "Match the picture to the body!", art: "earIcon" },
      { id: "inside", title: "Inside My Body", intro: "Let's look inside your body!", art: "heartOrgan" },
      { id: "song", title: "Wiggle and Move", intro: "Let's sing and move, Zeke!", art: "musicNote" },
      { id: "challenge", title: "Body Challenge", intro: "Are you ready for the body challenge?", art: "star" },
    ],
  },
  {
    id: "senses", title: "Five Senses", short: "Senses", art: "eyeIcon", bg: "#d6f0ff", accent: "#1d8fd0", intro: "Let's explore your five senses!", ready: true,
    activities: [
      { id: "learn", title: "My Five Senses", intro: "Tap a sense to learn about it!", art: "eyeIcon" },
      { id: "which", title: "Which Sense?", intro: "What do we use?", art: "earIcon" },
      { id: "listen", title: "Listen Carefully", intro: "What do you hear?", art: "bellSound" },
      { id: "textures", title: "Soft or Rough?", intro: "How does it feel?", art: "feather" },
      { id: "tastes", title: "Sweet or Sour?", intro: "How does it taste?", art: "lemonSour" },
    ],
  },
  {
    id: "fruits", title: "Fruits & Vegetables", short: "Fruits", art: "strawberry", bg: "#e1f6cf", accent: "#4ea51f", intro: "Yummy fruits and vegetables!", ready: true,
    activities: [
      { id: "learn", title: "Fruit & Veggie Cards", intro: "Let's learn yummy fruits and vegetables!", art: "mango" },
      { id: "find", title: "Find the Fruit", intro: "Can you find it?", art: "banana" },
      { id: "sort", title: "Fruit or Vegetable?", intro: "Put fruits and vegetables in their baskets!", art: "carrot" },
      { id: "color", title: "Food Colors", intro: "What color is it?", art: "watermelon" },
      { id: "basket", title: "Fruit Basket", intro: "Let's fill a fruit basket!", art: "pineapple" },
      { id: "name", title: "Name Match", intro: "Match the food to its name!", art: "broccoli" },
    ],
  },
  {
    id: "food", title: "Healthy Eating", short: "Food", art: "tomato", bg: "#ffe2d6", accent: "#e0573a", intro: "Let's eat healthy food!", ready: true,
    activities: [
      { id: "learn", title: "Food Friends", intro: "Let's learn about food!", art: "rice" },
      { id: "healthy", title: "Everyday or Sometimes?", intro: "Is it an everyday food or a sometimes treat?", art: "milk" },
      { id: "plate", title: "Make a Healthy Plate", intro: "Let's make a healthy plate!", art: "plate" },
      { id: "find", title: "Find the Food", intro: "Can you find it?", art: "bread" },
    ],
  },
  {
    id: "vehicles", title: "Vehicle World", short: "Vehicles", art: "car", bg: "#d6e4ff", accent: "#3a6be0", intro: "Vroom! Let's see the vehicles!", ready: true,
    activities: [
      { id: "explore", title: "Vehicle World", intro: "Tap a vehicle to hear it go!", art: "car" },
      { id: "flashcards", title: "Vehicle Cards", intro: "Let's learn the vehicles!", art: "bus" },
      { id: "find", title: "Find the Vehicle", intro: "Can you find it?", art: "airplane" },
      { id: "sound", title: "Guess the Sound", intro: "Listen! What vehicle makes this sound?", art: "fireTruck" },
      { id: "where", title: "Where Does It Go?", intro: "Where does it travel?", art: "sailboat" },
      { id: "sort", title: "Vehicle Sorting", intro: "Sort the vehicles!", art: "excavator" },
      { id: "how", title: "How Vehicles Work", intro: "Let's learn how vehicles work!", art: "helicopter" },
      { id: "color", title: "Vehicle Coloring", intro: "Let's color a vehicle!", art: "crayon" },
      { id: "build", title: "Build a Vehicle", intro: "Let's build your own vehicle!", art: "monsterTruck" },
      { id: "drive", title: "Drive to the Place", intro: "Help the vehicle get there!", art: "schoolBus" },
      { id: "levels", title: "Vehicle Expert", intro: "Let's become a vehicle expert!", art: "racingCar" },
    ],
  },
  {
    id: "ph-transport", title: "Philippine Rides", short: "Jeepney", art: "jeepney", artColor: "#2fc99a", bg: "#fff1c9", accent: "#c98a00", intro: "Let's ride a jeepney!", ready: true,
    activities: [
      { id: "learn", title: "Philippine Rides", intro: "Let's see Philippine vehicles!", art: "jeepney" },
      { id: "find", title: "Find the Ride", intro: "Can you find it?", art: "tricycle" },
      { id: "sound", title: "Beep Beep!", intro: "What vehicle is it?", art: "bangka" },
      { id: "drive", title: "Jeepney Ride", intro: "Let's drive the jeepney to the stop!", art: "jeepney" },
    ],
  },
  {
    id: "my-name", title: "My Name is Zeke!", short: "ZEKE", art: "zekeFace", bg: "#ffd9ea", accent: "#e0408a", intro: "Let's spell your name, Zeke!", ready: true,
    activities: [
      { id: "learn", title: "Learn My Name", intro: "Tap each letter of your name!", art: "zekeFace" },
      { id: "spell", title: "Spell My Name", intro: "Put the letters in order!", art: "star" },
      { id: "find", title: "Find My Name", intro: "Can you find your name?", art: "zekeFace" },
      { id: "missing", title: "Missing Letter", intro: "Which letter is missing?", art: "queen" },
      { id: "case", title: "Big and Small", intro: "Match big and small letters!", art: "ball" },
      { id: "akio", title: "My First Name", intro: "Let's learn your first name, Akio Yzekiel!", art: "kite" },
      { id: "full", title: "My Whole Name", intro: "This is your whole name!", art: "zekeFace" },
      { id: "trace", title: "Trace My Name", intro: "Let's trace your name!", art: "crayon" },
      { id: "letters", title: "Letters in My Name", intro: "Which letter is in your name?", art: "zebra" },
    ],
  },
  {
    id: "family", title: "My Lovely Family", short: "Family", art: "familyTogether", bg: "#ffd0d6", accent: "#e03a5a", intro: "Let's see Mama and Papa!", ready: true,
    activities: [
      { id: "learn", title: "My Lovely Family", intro: "This is your lovely family!", art: "familyTogether" },
      { id: "who", title: "Who Am I?", intro: "Listen! Who am I?", art: "familyTogether" },
      { id: "mama", title: "Find Mama", intro: "Can you find Mama?", art: "mamaFace" },
      { id: "papa", title: "Find Papa", intro: "Can you find Papa?", art: "papaFace" },
      { id: "zeke", title: "Find Zeke", intro: "Can you find yourself?", art: "zekeFace" },
      { id: "match", title: "Name Match", intro: "Match the names to the people!", art: "heart" },
      { id: "read", title: "Read the Names", intro: "Who is this name?", art: "book" },
      { id: "letters", title: "Family Letters", intro: "Which letter does it start with?", art: "star" },
      { id: "album", title: "My Family Album", intro: "Let's look at your family album!", art: "book" },
    ],
  },
  {
    id: "memory", title: "Memory Games", short: "Memory", art: "kite", bg: "#e4d9ff", accent: "#7444e0", intro: "Let's play a memory game!", ready: true,
    activities: [
      { id: "animals", title: "Animal Memory", intro: "Find the matching animals!", art: "cat" },
      { id: "vehicles", title: "Vehicle Memory", intro: "Find the matching vehicles!", art: "bus" },
      { id: "fruits", title: "Fruit Memory", intro: "Find the matching fruits!", art: "strawberry" },
      { id: "shapes", title: "Shape & Color Memory", intro: "Find the matching shapes and colors!", art: "star" },
      { id: "missing", title: "What's Missing?", intro: "Look carefully! What's missing?", art: "eyeIcon" },
    ],
  },
  {
    id: "puzzles", title: "Puzzles", short: "Puzzles", art: "chocolate", bg: "#ffe7a8", accent: "#d98a00", intro: "Let's solve a puzzle!", ready: true,
    activities: [
      { id: "picture", title: "Picture Puzzle", intro: "Let's make a puzzle!", art: "chocolate" },
      { id: "shadow", title: "Shadow Match", intro: "Match each picture to its shadow!", art: "elephantGray" },
      { id: "different", title: "Find the Different One", intro: "Which one is different?", art: "ladybug" },
      { id: "size", title: "Big or Small?", intro: "Find the big one and the small one!", art: "elephant" },
      { id: "more", title: "More or Less?", intro: "Which side has more?", art: "apple" },
      { id: "follow", title: "Follow the Instructions", intro: "Listen and tap!", art: "earIcon" },
    ],
  },
  {
    id: "matching", title: "Matching Games", short: "Match", art: "rabbit", bg: "#c9f5e6", accent: "#13a87a", intro: "Let's match things!", ready: true,
    activities: [
      { id: "same", title: "Match the Same", intro: "Find the one that is the same!", art: "rabbit" },
      { id: "together", title: "What Goes Together?", intro: "What goes together?", art: "monkey" },
      { id: "color", title: "Color Match", intro: "Match the fruit to its color!", art: "banana" },
      { id: "shape", title: "Shape Match", intro: "Match the thing to its shape!", art: "ball" },
      { id: "sort", title: "Sorting Baskets", intro: "Put each thing in the right basket!", art: "apple" },
    ],
  },
  {
    id: "patterns", title: "Patterns", short: "Patterns", art: "xylophone", bg: "#d6f0ff", accent: "#1d8fd0", intro: "What comes next?", ready: true,
    activities: [
      { id: "colors", title: "Color Patterns", intro: "What color comes next?", art: "balloon" },
      { id: "shapes", title: "Shape Patterns", intro: "What shape comes next?", art: "star" },
      { id: "pictures", title: "Picture Patterns", intro: "What picture comes next?", art: "cat" },
      { id: "sound", title: "Sound Patterns", intro: "Listen! What comes next?", art: "dog" },
      { id: "size", title: "Small, Bigger, Biggest", intro: "Small, bigger, biggest!", art: "teddy" },
      { id: "mixed", title: "Pattern Master", intro: "Are you a pattern master?", art: "xylophone" },
    ],
  },
  {
    id: "objects", title: "Everyday Things", short: "Things", art: "clock", bg: "#ffe0cc", accent: "#e0703a", intro: "Let's find things at home!", ready: true,
    activities: [
      { id: "learn", title: "Things at Home", intro: "Tap a thing to learn its name!", art: "chair" },
      { id: "find", title: "Where Is It?", intro: "Can you find it?", art: "spoon" },
      { id: "match", title: "What Goes Together?", intro: "What goes together?", art: "toothbrush" },
      { id: "scene", title: "My Room", intro: "Find the things in the room!", art: "bed" },
    ],
  },
  {
    id: "nature", title: "Nature & Weather", short: "Nature", art: "sun", bg: "#e1f6cf", accent: "#4ea51f", intro: "Let's explore nature!", ready: true,
    activities: [
      { id: "learn", title: "Nature Walk", intro: "Let's explore nature!", art: "tree" },
      { id: "weather", title: "What's the Weather?", intro: "What is the weather today?", art: "rain" },
      { id: "plant", title: "Parts of a Plant", intro: "Let's learn the parts of a plant!", art: "plantFlower" },
      { id: "find", title: "Find in Nature", intro: "Can you find it?", art: "rainbow" },
      { id: "sky", title: "Day and Night", intro: "Is it day or night?", art: "moon" },
    ],
  },
  {
    id: "music", title: "Music & Movement", short: "Music", art: "violin", bg: "#ffd9ea", accent: "#e0408a", intro: "Let's sing and dance!", ready: true,
    activities: [
      { id: "instruments", title: "Music Makers", intro: "Tap an instrument to play it!", art: "drum" },
      { id: "guess", title: "Guess the Instrument", intro: "Listen! Which instrument is it?", art: "guitar" },
      { id: "song", title: "Wiggle and Move", intro: "Let's sing and move, Zeke!", art: "musicNote" },
      { id: "piano", title: "My Piano", intro: "Let's play the piano!", art: "piano" },
    ],
  },
];

export const categoryBy = (id: string) => CATEGORIES.find((c) => c.id === id);
export const activityBy = (cat: string, act: string) => categoryBy(cat)?.activities.find((a) => a.id === act);
