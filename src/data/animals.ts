export type Habitat = "farm" | "wild" | "water" | "sky" | "home";

export interface Animal {
  id: string;
  name: string;
  art: string;
  /** Recorded sound id in public/audio/animals (fallback: synthesized). */
  sound?: string;
  /** What the animal "says", spoken by Leo. */
  says: string;
  fact: string;
  habitat: Habitat;
  baby?: { name: string; art: string };
}

export const ANIMALS: Animal[] = [
  { id: "dog", name: "Dog", art: "dog", sound: "dog", says: "Woof woof!", fact: "Dogs love to play and wag their tails.", habitat: "home", baby: { name: "puppy", art: "puppy" } },
  { id: "cat", name: "Cat", art: "cat", sound: "cat", says: "Meow!", fact: "Cats have soft fur and like to nap.", habitat: "home", baby: { name: "kitten", art: "kitten" } },
  { id: "cow", name: "Cow", art: "cow", sound: "cow", says: "Moooo!", fact: "Cows give us milk.", habitat: "farm", baby: { name: "calf", art: "calf" } },
  { id: "pig", name: "Pig", art: "pig", sound: "pig", says: "Oink oink!", fact: "Pigs love to roll in the mud.", habitat: "farm", baby: { name: "piglet", art: "piglet" } },
  { id: "sheep", name: "Sheep", art: "sheep", sound: "sheep", says: "Baa baa!", fact: "Sheep have fluffy wool.", habitat: "farm", baby: { name: "lamb", art: "lamb" } },
  { id: "horse", name: "Horse", art: "horse", sound: "horse", says: "Neigh!", fact: "Horses can run very fast.", habitat: "farm", baby: { name: "foal", art: "foal" } },
  { id: "duck", name: "Duck", art: "duck", sound: "duck", says: "Quack quack!", fact: "Ducks love to swim in the pond.", habitat: "farm", baby: { name: "duckling", art: "duckling" } },
  { id: "chicken", name: "Chicken", art: "chicken", sound: "chicken", says: "Cluck cluck!", fact: "Chickens lay eggs.", habitat: "farm", baby: { name: "chick", art: "chick" } },
  { id: "rooster", name: "Rooster", art: "rooster", sound: "rooster", says: "Cock-a-doodle-doo!", fact: "The rooster wakes everyone up in the morning.", habitat: "farm" },
  { id: "goat", name: "Goat", art: "goat", sound: "goat", says: "Maa maa!", fact: "Goats love to climb.", habitat: "farm" },
  { id: "carabao", name: "Carabao", art: "carabao", sound: "cow", says: "Mmmmoo!", fact: "The carabao helps farmers in the Philippines.", habitat: "farm" },
  { id: "turkey", name: "Turkey", art: "turkey", sound: "turkey", says: "Gobble gobble!", fact: "Turkeys have big, fancy tail feathers.", habitat: "farm" },
  { id: "lion", name: "Lion", art: "lion", sound: "lion", says: "Roaaar!", fact: "The lion is called the king of the jungle.", habitat: "wild", baby: { name: "cub", art: "cub" } },
  { id: "tiger", name: "Tiger", art: "tiger", sound: "tiger", says: "Grrrr!", fact: "Tigers have orange fur with black stripes.", habitat: "wild" },
  { id: "elephant", name: "Elephant", art: "elephant", sound: "elephant", says: "Pawoo!", fact: "Elephants have a long trunk.", habitat: "wild" },
  { id: "monkey", name: "Monkey", art: "monkey", sound: "monkey", says: "Ooh ooh ah ah!", fact: "Monkeys love bananas and swinging in trees.", habitat: "wild" },
  { id: "bear", name: "Bear", art: "bear", sound: "bear", says: "Grrr!", fact: "Bears are big and furry.", habitat: "wild" },
  { id: "giraffe", name: "Giraffe", art: "giraffe", says: "Hmmm!", fact: "Giraffes have very long necks to reach the leaves.", habitat: "wild" },
  { id: "zebra", name: "Zebra", art: "zebra", sound: "horse", says: "Hee-haw!", fact: "Zebras have black and white stripes.", habitat: "wild" },
  { id: "kangaroo", name: "Kangaroo", art: "kangaroo", says: "Boing boing!", fact: "Kangaroos jump with their strong legs.", habitat: "wild", baby: { name: "joey", art: "joey" } },
  { id: "hippo", name: "Hippo", art: "hippo", says: "Hrrumph!", fact: "Hippos love to stay cool in the water.", habitat: "wild" },
  { id: "panda", name: "Panda", art: "panda", says: "Munch munch!", fact: "Pandas love to eat bamboo.", habitat: "wild" },
  { id: "snake", name: "Snake", art: "snake", sound: "snake", says: "Hisss!", fact: "Snakes have no legs. They slither!", habitat: "wild" },
  { id: "rabbit", name: "Rabbit", art: "rabbit", says: "Sniff sniff!", fact: "Rabbits have long ears and love carrots.", habitat: "home" },
  { id: "mouse", name: "Mouse", art: "mouse", sound: "mouse", says: "Squeak squeak!", fact: "Mice are tiny and love cheese.", habitat: "home" },
  { id: "frog", name: "Frog", art: "frog", sound: "frog", says: "Ribbit ribbit!", fact: "Frogs can jump very far.", habitat: "water", baby: { name: "tadpole", art: "tadpole" } },
  { id: "fish", name: "Fish", art: "fish", says: "Blub blub!", fact: "Fish swim in the water.", habitat: "water" },
  { id: "dolphin", name: "Dolphin", art: "dolphin", sound: "dolphin", says: "Eee eee!", fact: "Dolphins are very smart and love to jump.", habitat: "water" },
  { id: "whale", name: "Whale", art: "whale", sound: "whale", says: "Ooooo!", fact: "Whales are the biggest animals in the ocean.", habitat: "water" },
  { id: "turtle", name: "Turtle", art: "turtle", says: "Slow and steady!", fact: "Turtles carry their house on their back.", habitat: "water" },
  { id: "octopus", name: "Octopus", art: "octopus", says: "Wiggle wiggle!", fact: "An octopus has eight arms.", habitat: "water" },
  { id: "crab", name: "Crab", art: "crab", says: "Snip snip!", fact: "Crabs walk sideways.", habitat: "water" },
  { id: "bird", name: "Bird", art: "bird", sound: "bird", says: "Tweet tweet!", fact: "Birds have wings and can fly.", habitat: "sky" },
  { id: "owl", name: "Owl", art: "owl", sound: "owl", says: "Hoo hoo!", fact: "Owls stay awake at night.", habitat: "sky" },
  { id: "parrot", name: "Parrot", art: "parrot", sound: "parrot", says: "Hello! Hello!", fact: "Some parrots can talk!", habitat: "sky" },
  { id: "eagle", name: "Eagle", art: "eagle", sound: "eagle", says: "Screech!", fact: "Eagles fly high in the sky.", habitat: "sky" },
  { id: "bee", name: "Bee", art: "bee", sound: "bee", says: "Bzzzz!", fact: "Bees make sweet honey.", habitat: "sky" },
  { id: "butterfly", name: "Butterfly", art: "butterfly", says: "Flutter flutter!", fact: "Butterflies have beautiful wings.", habitat: "sky", baby: { name: "caterpillar", art: "caterpillar" } },
];

export const animalBy = (id: string) => ANIMALS.find((a) => a.id === id)!;
export const WITH_SOUND = ANIMALS.filter((a) => a.sound);
export const HABITATS: { id: Habitat; name: string; art: string; color: string }[] = [
  { id: "farm", name: "Farm", art: "house", color: "#c98a3a" },
  { id: "wild", name: "Wild", art: "tree", color: "#4ea51f" },
  { id: "water", name: "Water", art: "water", color: "#2f7bf5" },
  { id: "sky", name: "Sky", art: "sky", color: "#3fb8f5" },
];
