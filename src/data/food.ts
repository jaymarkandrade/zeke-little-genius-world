export type FoodKind = "fruit" | "vegetable" | "meal" | "treat";

export interface Food {
  id: string;
  name: string;
  art: string;
  kind: FoodKind;
  color: string; // colour id from data/colors.ts
  fact: string;
  healthy: boolean;
  ph?: boolean; // common in the Philippines
}

export const FOODS: Food[] = [
  // fruits
  { id: "apple", name: "Apple", art: "apple", kind: "fruit", color: "red", fact: "Apples are crunchy and sweet.", healthy: true },
  { id: "banana", name: "Banana", art: "banana", kind: "fruit", color: "yellow", fact: "We peel a banana before we eat it.", healthy: true, ph: true },
  { id: "orange", name: "Orange", art: "orange", kind: "fruit", color: "orange", fact: "Oranges are juicy and full of vitamin C.", healthy: true },
  { id: "mango", name: "Mango", art: "mango", kind: "fruit", color: "yellow", fact: "Philippine mangoes are super sweet!", healthy: true, ph: true },
  { id: "watermelon", name: "Watermelon", art: "watermelon", kind: "fruit", color: "red", fact: "Watermelon is green outside and red inside.", healthy: true },
  { id: "grapes", name: "Grapes", art: "grapes", kind: "fruit", color: "purple", fact: "Grapes grow in bunches.", healthy: true },
  { id: "strawberry", name: "Strawberry", art: "strawberry", kind: "fruit", color: "red", fact: "Strawberries have tiny seeds on the outside.", healthy: true },
  { id: "pineapple", name: "Pineapple", art: "pineapple", kind: "fruit", color: "yellow", fact: "A pineapple has a spiky crown on top.", healthy: true, ph: true },
  { id: "papaya", name: "Papaya", art: "papaya", kind: "fruit", color: "orange", fact: "Papaya is orange inside with black seeds.", healthy: true, ph: true },
  { id: "avocado", name: "Avocado", art: "avocado", kind: "fruit", color: "green", fact: "An avocado has a big seed in the middle.", healthy: true },
  { id: "coconut", name: "Coconut", art: "coconut", kind: "fruit", color: "brown", fact: "Coconuts have yummy water inside.", healthy: true, ph: true },
  { id: "guava", name: "Guava", art: "guava", kind: "fruit", color: "green", fact: "Guava is green outside and pink inside.", healthy: true, ph: true },
  { id: "melon", name: "Melon", art: "melon", kind: "fruit", color: "orange", fact: "Melon is sweet and juicy.", healthy: true },
  { id: "lemon", name: "Lemon", art: "lemon", kind: "fruit", color: "yellow", fact: "Lemons taste sour!", healthy: true },
  // vegetables
  { id: "carrot", name: "Carrot", art: "carrot", kind: "vegetable", color: "orange", fact: "Carrots grow under the ground.", healthy: true },
  { id: "broccoli", name: "Broccoli", art: "broccoli", kind: "vegetable", color: "green", fact: "Broccoli looks like a little tree.", healthy: true },
  { id: "tomato", name: "Tomato", art: "tomato", kind: "vegetable", color: "red", fact: "Tomatoes are red and round.", healthy: true },
  { id: "potato", name: "Potato", art: "potato", kind: "vegetable", color: "brown", fact: "We can make fries from potatoes.", healthy: true },
  { id: "cucumber", name: "Cucumber", art: "cucumber", kind: "vegetable", color: "green", fact: "Cucumbers are cool and crunchy.", healthy: true },
  { id: "corn", name: "Corn", art: "corn", kind: "vegetable", color: "yellow", fact: "Corn has lots of yellow kernels.", healthy: true },
  { id: "pumpkin", name: "Pumpkin", art: "pumpkin", kind: "vegetable", color: "orange", fact: "Pumpkins are big and orange.", healthy: true },
  { id: "lettuce", name: "Lettuce", art: "lettuce", kind: "vegetable", color: "green", fact: "We put lettuce in salads.", healthy: true },
  { id: "cabbage", name: "Cabbage", art: "cabbage", kind: "vegetable", color: "green", fact: "Cabbage has many leaves.", healthy: true },
  { id: "eggplant", name: "Eggplant", art: "eggplant", kind: "vegetable", color: "purple", fact: "Eggplant is purple. In the Philippines we call it talong!", healthy: true, ph: true },
  { id: "onion", name: "Onion", art: "onion", kind: "vegetable", color: "purple", fact: "Onions can make our eyes water.", healthy: true },
  { id: "garlic", name: "Garlic", art: "garlic", kind: "vegetable", color: "white", fact: "Garlic makes food smell yummy.", healthy: true },
  // meals & drinks
  { id: "rice", name: "Rice", art: "rice", kind: "meal", color: "white", fact: "Rice gives us energy to play!", healthy: true, ph: true },
  { id: "bread", name: "Bread", art: "bread", kind: "meal", color: "brown", fact: "Bread is made from wheat.", healthy: true },
  { id: "egg", name: "Egg", art: "egg", kind: "meal", color: "white", fact: "Eggs help us grow strong.", healthy: true },
  { id: "milk", name: "Milk", art: "milk", kind: "meal", color: "white", fact: "Milk helps make strong bones and teeth.", healthy: true },
  { id: "water", name: "Water", art: "waterGlass", kind: "meal", color: "blue", fact: "Water is the best drink!", healthy: true },
  { id: "fishDish", name: "Fish", art: "fishDish", kind: "meal", color: "orange", fact: "Fish is good for our brain.", healthy: true },
  { id: "drumstick", name: "Chicken", art: "drumstick", kind: "meal", color: "brown", fact: "Chicken helps our muscles grow.", healthy: true },
  { id: "cheese", name: "Cheese", art: "cheese", kind: "meal", color: "yellow", fact: "Cheese is made from milk.", healthy: true },
  // treats (sometimes foods)
  { id: "candy", name: "Candy", art: "candy", kind: "treat", color: "pink", fact: "Candy is a sometimes treat. Brush your teeth after!", healthy: false },
  { id: "soda", name: "Soda", art: "soda", kind: "treat", color: "red", fact: "Soda has lots of sugar. Water is better!", healthy: false },
  { id: "chips", name: "Chips", art: "chips", kind: "treat", color: "yellow", fact: "Chips are a sometimes snack.", healthy: false },
  { id: "cake", name: "Cake", art: "cake", kind: "treat", color: "pink", fact: "Cake is for special days, like birthdays!", healthy: false },
  { id: "cookie", name: "Cookie", art: "cookie", kind: "treat", color: "brown", fact: "Cookies are a sometimes treat.", healthy: false },
  { id: "burger", name: "Burger", art: "burger", kind: "treat", color: "brown", fact: "Burgers are a sometimes food.", healthy: false },
  { id: "fries", name: "Fries", art: "fries", kind: "treat", color: "yellow", fact: "Fries are a sometimes food.", healthy: false },
];

export const FRUITS = FOODS.filter((f) => f.kind === "fruit");
export const VEGETABLES = FOODS.filter((f) => f.kind === "vegetable");
export const foodBy = (id: string) => FOODS.find((f) => f.id === id)!;
