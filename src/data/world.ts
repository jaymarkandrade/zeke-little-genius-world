/** Everyday objects, nature, weather, plant parts and instruments. */

export interface Thing {
  id: string;
  name: string;
  art: string;
  where: string; // room / use, for questions
  fact: string;
}

export const OBJECTS: Thing[] = [
  { id: "chair", name: "chair", art: "chair", where: "We sit on a chair.", fact: "We sit on a chair." },
  { id: "table", name: "table", art: "table", where: "We eat at the table.", fact: "We eat our food at the table." },
  { id: "bed", name: "bed", art: "bed", where: "We sleep in a bed.", fact: "We sleep in a cozy bed." },
  { id: "cup", name: "cup", art: "cup", where: "We drink from a cup.", fact: "We drink from a cup." },
  { id: "spoon", name: "spoon", art: "spoon", where: "We eat with a spoon.", fact: "We eat with a spoon." },
  { id: "plate", name: "plate", art: "plate", where: "We put food on a plate.", fact: "We put food on a plate." },
  { id: "shoes", name: "shoes", art: "shoes", where: "We wear shoes on our feet.", fact: "We wear shoes on our feet." },
  { id: "shirt", name: "shirt", art: "shirt", where: "We wear a shirt.", fact: "We wear a shirt." },
  { id: "door", name: "door", art: "door", where: "We open the door.", fact: "We open and close the door." },
  { id: "window", name: "window", art: "window", where: "We look out the window.", fact: "We look out the window." },
  { id: "clock", name: "clock", art: "clock", where: "A clock tells the time.", fact: "A clock tells us the time. Tick tock!" },
  { id: "toothbrush", name: "toothbrush", art: "toothbrush", where: "We brush our teeth.", fact: "We brush our teeth with a toothbrush." },
  { id: "soap", name: "soap", art: "soap", where: "We wash our hands with soap.", fact: "We wash our hands with soap." },
  { id: "ball", name: "ball", art: "ball", where: "We play with a ball.", fact: "We throw and kick a ball." },
  { id: "bag", name: "bag", art: "bag", where: "We carry things in a bag.", fact: "We carry things in a bag." },
  { id: "book", name: "book", art: "book", where: "We read a book.", fact: "We read stories in a book." },
  { id: "toy", name: "toy", art: "toy", where: "We play with toys.", fact: "We play with toys." },
  { id: "bottle", name: "bottle", art: "bottle", where: "We drink milk from a bottle.", fact: "Babies drink milk from a bottle." },
  { id: "umbrella", name: "umbrella", art: "umbrella", where: "An umbrella keeps us dry.", fact: "An umbrella keeps us dry in the rain." },
  { id: "teddy", name: "teddy bear", art: "teddy", where: "We hug a teddy bear.", fact: "A teddy bear is soft to hug." },
];

export const NATURE: Thing[] = [
  { id: "sun", name: "sun", art: "sun", where: "sky", fact: "The sun gives us light and keeps us warm." },
  { id: "moon", name: "moon", art: "moon", where: "sky", fact: "We see the moon at night." },
  { id: "stars", name: "stars", art: "stars", where: "sky", fact: "Stars twinkle in the night sky." },
  { id: "cloud", name: "clouds", art: "cloud", where: "sky", fact: "Clouds float in the sky." },
  { id: "rain", name: "rain", art: "rain", where: "sky", fact: "Rain falls from the clouds. Plants drink the rain." },
  { id: "rainbow", name: "rainbow", art: "rainbow", where: "sky", fact: "A rainbow comes when the sun shines after rain." },
  { id: "mountain", name: "mountains", art: "mountain", where: "land", fact: "Mountains are very, very tall." },
  { id: "tree", name: "trees", art: "tree", where: "land", fact: "Trees give us fresh air and shade." },
  { id: "flower", name: "flowers", art: "flower", where: "land", fact: "Flowers are pretty and smell nice." },
  { id: "grass", name: "grass", art: "grass", where: "land", fact: "Green grass grows in the park." },
  { id: "river", name: "river", art: "river", where: "water", fact: "A river is water that flows and flows." },
  { id: "ocean", name: "ocean", art: "ocean", where: "water", fact: "The ocean is big and has waves. Fish live there!" },
];

export const WEATHER = [
  { id: "sunny", name: "sunny", art: "sunny", fact: "It's sunny! Let's wear a hat.", sound: "birdsong", wear: "hat" },
  { id: "rainy", name: "rainy", art: "rain", fact: "It's rainy! Let's use an umbrella.", sound: "rain", wear: "umbrella" },
  { id: "cloudy", name: "cloudy", art: "cloudy", fact: "It's cloudy! The clouds cover the sun.", sound: "wind", wear: "shirt" },
  { id: "windy", name: "windy", art: "windy", fact: "It's windy! Let's fly a kite.", sound: "wind", wear: "kite" },
  { id: "stormy", name: "stormy", art: "stormy", fact: "It's stormy! Let's stay inside where it's safe.", sound: "thunder", wear: "house" },
];

export const PLANT_PARTS = [
  { id: "roots", name: "roots", art: "plantRoots", fact: "Roots drink water from the ground." },
  { id: "stem", name: "stem", art: "plantStem", fact: "The stem holds the plant up tall." },
  { id: "leaves", name: "leaves", art: "plantLeaves", fact: "Leaves catch the sunlight." },
  { id: "flower", name: "flower", art: "plantFlower", fact: "Flowers are colourful. Bees love them!" },
  { id: "fruit", name: "fruit", art: "plantFruit", fact: "Some plants grow fruit we can eat." },
];

export const INSTRUMENTS = [
  { id: "drum", name: "drum", art: "drum", sound: "drum", says: "Boom boom!" },
  { id: "guitar", name: "guitar", art: "guitar", sound: "guitar", says: "Strum strum!" },
  { id: "piano", name: "piano", art: "piano", sound: "piano", says: "Plink plink!" },
  { id: "trumpet", name: "trumpet", art: "trumpet", sound: "trumpet", says: "Toot toot!" },
  { id: "maraca", name: "maracas", art: "maraca", sound: "maraca", says: "Shake shake!" },
  { id: "tambourine", name: "tambourine", art: "tambourine", sound: "tambourine", says: "Jingle jingle!" },
  { id: "bell", name: "bell", art: "bell", sound: "bell", says: "Ding ding!" },
  { id: "xylophone", name: "xylophone", art: "xylophone", sound: "piano", says: "Plink plonk!" },
];

/** Original body-movement song "Wiggle and Move" — original lyrics, original tune. */
export const BODY_SONG: { line: string; move: "head" | "shoulders" | "knees" | "toes" | "clap" | "wiggle" | "stomp" | "turn" | "jump" | "wave" }[] = [
  { line: "Touch your head, touch your head, pat pat pat!", move: "head" },
  { line: "Touch your shoulders, up and down, just like that!", move: "shoulders" },
  { line: "Touch your knees, bend them low, one two three!", move: "knees" },
  { line: "Touch your toes, way down there, look at me!", move: "toes" },
  { line: "Clap your hands, clap clap clap, loud and proud!", move: "clap" },
  { line: "Wiggle your fingers, wiggle wiggle, up to the clouds!", move: "wiggle" },
  { line: "Stamp your feet, stamp stamp stamp, on the floor!", move: "stomp" },
  { line: "Turn around, round and round, one time more!", move: "turn" },
  { line: "Jump up high, jump jump jump, like a frog!", move: "jump" },
  { line: "Wave goodbye, bye bye bye! Great job, Zeke!", move: "wave" },
];
