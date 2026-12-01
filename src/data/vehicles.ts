export type VehicleGroup = "everyday" | "heavy" | "emergency" | "special" | "air" | "water" | "rail" | "philippine";
export type Place = "road" | "sky" | "water" | "rail";
export type Motion = "drive" | "fly" | "float" | "rail" | "up";

export interface Vehicle {
  id: string;
  name: string;
  art: string;
  group: VehicleGroup;
  place: Place;
  /** Sound id in public/audio/vehicles (synth fallback exists for all). */
  sound: string;
  /** What Leo says for the sound. */
  says: string;
  does: string;
  motion: Motion;
  /** Extra sorting tags. */
  tags?: ("emergency" | "construction" | "philippine")[];
  level: 1 | 2 | 3 | 4;
}

const V = (
  id: string,
  name: string,
  group: VehicleGroup,
  place: Place,
  sound: string,
  says: string,
  does: string,
  motion: Motion,
  level: 1 | 2 | 3 | 4,
  tags?: Vehicle["tags"],
): Vehicle => ({ id, name, art: id, group, place, sound, says, does, motion, level, tags });

export const VEHICLES: Vehicle[] = [
  // everyday land
  { ...V("car", "Car", "everyday", "road", "car", "Vroom vroom!", "Cars have four wheels and drive on the road.", "drive", 1) },
  V("sedan", "Sedan", "everyday", "road", "car", "Vroom!", "A sedan is a car with a trunk at the back.", "drive", 2),
  V("suv", "SUV", "everyday", "road", "car", "Vroom!", "An SUV is a big, tall car for the whole family.", "drive", 2),
  V("van", "Van", "everyday", "road", "car", "Vroom!", "A van can carry many people or things.", "drive", 2),
  V("taxi", "Taxi", "everyday", "road", "carHorn", "Beep beep!", "A taxi takes people where they want to go.", "drive", 2),
  V("motorcycle", "Motorcycle", "everyday", "road", "motorcycle", "Brrrm brrrm!", "A motorcycle has two wheels and a motor.", "drive", 1),
  V("bicycle", "Bicycle", "everyday", "road", "bicycleBell", "Ring ring!", "A bicycle has pedals. We push them with our feet!", "drive", 1),
  V("scooter", "Scooter", "everyday", "road", "bicycleBell", "Whee!", "We ride a scooter by pushing with one foot.", "drive", 2),
  V("bus", "Bus", "everyday", "road", "bus", "Honk honk!", "A bus carries lots of people.", "drive", 1),
  V("schoolBus", "School Bus", "everyday", "road", "bus", "Honk honk!", "The yellow school bus takes children to school.", "drive", 2),
  // heavy / commercial
  V("pickupTruck", "Pickup Truck", "heavy", "road", "truck", "Rumble rumble!", "A pickup truck carries things in the back.", "drive", 2),
  V("deliveryTruck", "Delivery Truck", "heavy", "road", "truck", "Rumble!", "A delivery truck brings packages to our house.", "drive", 2),
  V("cargoTruck", "Cargo Truck", "heavy", "road", "truck", "Rumble rumble!", "Trucks carry heavy things.", "drive", 2),
  V("dumpTruck", "Dump Truck", "heavy", "road", "truck", "Rumble! Crash!", "A dump truck tips out dirt and rocks.", "drive", 3, ["construction"]),
  V("cementMixer", "Cement Mixer", "heavy", "road", "truck", "Swish swish!", "A cement mixer spins and spins to mix cement.", "drive", 3, ["construction"]),
  V("garbageTruck", "Garbage Truck", "heavy", "road", "truck", "Crunch crunch!", "Garbage trucks collect trash.", "drive", 2),
  V("towTruck", "Tow Truck", "heavy", "road", "truck", "Rumble!", "A tow truck pulls broken cars.", "drive", 3),
  V("tractor", "Tractor", "heavy", "road", "tractor", "Putt putt putt!", "Tractors help farmers on the farm.", "drive", 2),
  V("forklift", "Forklift", "heavy", "road", "truck", "Beep beep beep!", "A forklift lifts heavy boxes.", "drive", 3, ["construction"]),
  V("excavator", "Excavator", "heavy", "road", "truck", "Dig dig dig!", "An excavator digs big holes with its bucket.", "drive", 3, ["construction"]),
  V("bulldozer", "Bulldozer", "heavy", "road", "truck", "Push push!", "A bulldozer pushes dirt with its big blade.", "drive", 3, ["construction"]),
  V("roadRoller", "Road Roller", "heavy", "road", "truck", "Rumble roll!", "A road roller makes the road flat and smooth.", "drive", 3, ["construction"]),
  V("crane", "Crane", "heavy", "road", "truck", "Up up up!", "A crane lifts very heavy things up high.", "drive", 3, ["construction"]),
  V("backhoe", "Backhoe Loader", "heavy", "road", "truck", "Scoop scoop!", "A backhoe scoops in front and digs at the back.", "drive", 4, ["construction"]),
  V("concretePump", "Concrete Pump", "heavy", "road", "truck", "Whoosh!", "A concrete pump sends concrete up high.", "drive", 4, ["construction"]),
  // emergency
  V("policeCar", "Police Car", "emergency", "road", "policeSiren", "Wee-woo wee-woo!", "Police officers keep us safe.", "drive", 3, ["emergency"]),
  V("ambulance", "Ambulance", "emergency", "road", "ambulanceSiren", "Nee-naw nee-naw!", "An ambulance takes sick or hurt people to the hospital.", "drive", 3, ["emergency"]),
  V("fireTruck", "Fire Truck", "emergency", "road", "siren", "Wooo-wooo!", "Fire trucks help firefighters put out fires.", "drive", 3, ["emergency"]),
  V("rescueVehicle", "Rescue Truck", "emergency", "road", "siren", "Wooo!", "A rescue truck helps people in trouble.", "drive", 3, ["emergency"]),
  V("patrolMotorcycle", "Patrol Motorcycle", "emergency", "road", "policeSiren", "Wee-woo!", "Police can ride motorcycles too.", "drive", 4, ["emergency"]),
  // special
  V("racingCar", "Racing Car", "special", "road", "car", "Zoooom!", "Racing cars go super fast on a race track.", "drive", 3),
  V("goKart", "Go-Kart", "special", "road", "car", "Zoom!", "A go-kart is a tiny racing car.", "drive", 4),
  V("monsterTruck", "Monster Truck", "special", "road", "truck", "Vroom! Bounce!", "Monster trucks have giant wheels.", "drive", 3),
  V("snowplow", "Snowplow", "special", "road", "truck", "Push!", "A snowplow pushes snow off the road.", "drive", 4),
  V("golfCart", "Golf Cart", "special", "road", "car", "Hum hum!", "A golf cart is a small, quiet car.", "drive", 4),
  V("electricCar", "Electric Car", "special", "road", "car", "Hmmm!", "An electric car runs on a battery. We plug it in!", "drive", 4),
  // air
  V("airplane", "Airplane", "air", "sky", "airplane", "Whoooosh!", "Airplanes have wings and fly in the sky.", "fly", 1),
  V("passengerPlane", "Passenger Plane", "air", "sky", "airplane", "Whoosh!", "A passenger plane carries lots of people far away.", "fly", 3),
  V("cargoPlane", "Cargo Plane", "air", "sky", "airplane", "Whoosh!", "A cargo plane carries boxes and packages.", "fly", 4),
  V("helicopter", "Helicopter", "air", "sky", "helicopter", "Whup whup whup!", "A helicopter has spinning blades on top.", "fly", 2),
  V("hotAirBalloon", "Hot Air Balloon", "air", "sky", "wind", "Whoosh!", "A hot air balloon floats up with hot air.", "up", 3),
  V("glider", "Glider", "air", "sky", "wind", "Swish!", "A glider flies with no engine. It rides the wind!", "fly", 4),
  V("seaplane", "Seaplane", "air", "sky", "airplane", "Whoosh! Splash!", "A seaplane can land on water.", "fly", 4),
  V("fighterJet", "Fighter Jet", "air", "sky", "airplane", "Zoooom!", "Fighter jets fly very, very fast.", "fly", 4),
  V("privateJet", "Private Jet", "air", "sky", "airplane", "Whoosh!", "A private jet is a small fancy airplane.", "fly", 4),
  V("spaceShuttle", "Space Shuttle", "air", "sky", "rocket", "Blast off!", "A space shuttle flies to space and comes back.", "up", 4),
  V("rocket", "Rocket", "air", "sky", "rocket", "Three, two, one, blast off!", "Rockets fly up into space.", "up", 3),
  // water
  V("boat", "Boat", "water", "water", "boat", "Putt putt putt!", "Boats float on the water.", "float", 1),
  V("sailboat", "Sailboat", "water", "water", "waves", "Swish swish!", "The wind pushes a sailboat's sail.", "float", 2),
  V("speedboat", "Speedboat", "water", "water", "boat", "Vrooom! Splash!", "A speedboat zooms across the water.", "float", 3),
  V("fishingBoat", "Fishing Boat", "water", "water", "boat", "Putt putt!", "Fishermen catch fish from a fishing boat.", "float", 3),
  V("ship", "Ship", "water", "water", "shipHorn", "Toooot!", "A ship is a very big boat.", "float", 2),
  V("cruiseShip", "Cruise Ship", "water", "water", "shipHorn", "Toooot!", "People go on holiday on a cruise ship.", "float", 3),
  V("cargoShip", "Cargo Ship", "water", "water", "shipHorn", "Toooot!", "Cargo ships carry big boxes across the sea.", "float", 3),
  V("ferry", "Ferry", "water", "water", "shipHorn", "Toot toot!", "A ferry carries people and cars across the water.", "float", 2),
  V("submarine", "Submarine", "water", "water", "waves", "Bloop bloop!", "A submarine goes under the water.", "float", 3),
  V("yacht", "Yacht", "water", "water", "boat", "Splash!", "A yacht is a fancy boat.", "float", 4),
  V("canoe", "Canoe", "water", "water", "waves", "Paddle paddle!", "We paddle a canoe.", "float", 3),
  V("kayak", "Kayak", "water", "water", "waves", "Paddle paddle!", "A kayak uses a paddle with two ends.", "float", 4),
  V("jetSki", "Jet Ski", "water", "water", "boat", "Vroom! Splash!", "A jet ski is like a motorcycle on water.", "float", 4),
  // rail
  V("train", "Train", "rail", "rail", "train", "Choo choo!", "Trains travel on railway tracks.", "rail", 1),
  V("passengerTrain", "Passenger Train", "rail", "rail", "train", "Choo choo!", "A passenger train carries people.", "rail", 3),
  V("freightTrain", "Freight Train", "rail", "rail", "train", "Chugga chugga!", "A freight train carries heavy things.", "rail", 3),
  V("bulletTrain", "Bullet Train", "rail", "rail", "train", "Whoosh!", "Bullet trains are super fast.", "rail", 3),
  V("subway", "Subway Train", "rail", "rail", "train", "Ding ding!", "A subway train goes under the city.", "rail", 4),
  V("tram", "Tram", "rail", "rail", "bicycleBell", "Ding ding!", "A tram runs on tracks in the street.", "rail", 4),
  V("monorail", "Monorail", "rail", "rail", "train", "Hummm!", "A monorail runs on just one rail.", "rail", 4),
  V("steamLocomotive", "Steam Train", "rail", "rail", "steamTrain", "Choo choo! Chugga chugga!", "Old steam trains puff out steam.", "rail", 3),
  // Philippine
  V("jeepney", "Jeepney", "philippine", "road", "carHorn", "Beep beep! Para po!", "People ride jeepneys to travel to different places!", "drive", 2, ["philippine"]),
  V("modernJeepney", "Modern Jeepney", "philippine", "road", "bus", "Beep beep!", "The modern jeepney is new and has air-conditioning.", "drive", 3, ["philippine"]),
  V("tricycle", "Tricycle", "philippine", "road", "motorcycle", "Brrrm brrrm!", "A tricycle is a motorcycle with a sidecar for passengers.", "drive", 2, ["philippine"]),
  V("pedicab", "Pedicab", "philippine", "road", "bicycleBell", "Ring ring!", "A pedicab is a bicycle with a sidecar.", "drive", 3, ["philippine"]),
  V("uvExpress", "UV Express", "philippine", "road", "car", "Vroom!", "A UV Express van takes people to work and school.", "drive", 3, ["philippine"]),
  V("passengerBus", "Passenger Bus", "philippine", "road", "bus", "Honk honk!", "A big bus takes people to faraway towns.", "drive", 3, ["philippine"]),
  V("bangka", "Bangka", "philippine", "water", "waves", "Splash splash!", "A bangka is a Philippine boat with bamboo arms that help it float.", "float", 2, ["philippine"]),
];

export const vehicleBy = (id: string) => VEHICLES.find((v) => v.id === id)!;

/** Philippine collection also includes the common motorcycle and ferry. */
export const PH_VEHICLES = [...VEHICLES.filter((v) => v.group === "philippine"), vehicleBy("motorcycle"), vehicleBy("ferry")];

export const GROUPS: { id: VehicleGroup; name: string; art: string; color: string }[] = [
  { id: "everyday", name: "Everyday", art: "car", color: "#ff4d5e" },
  { id: "heavy", name: "Trucks & Builders", art: "excavator", color: "#ffb627" },
  { id: "emergency", name: "Emergency", art: "fireTruck", color: "#e0303a" },
  { id: "special", name: "Special", art: "racingCar", color: "#9468f5" },
  { id: "air", name: "Air", art: "airplane", color: "#3fb8f5" },
  { id: "water", name: "Water", art: "boat", color: "#2f7bf5" },
  { id: "rail", name: "Rail", art: "train", color: "#2fc99a" },
  { id: "philippine", name: "Philippines", art: "jeepney", color: "#ff7eb6" },
];

export const PLACES: { id: Place; name: string; art: string; color: string; phrase: string }[] = [
  { id: "road", name: "Road", art: "road", color: "#7d7590", phrase: "on the road" },
  { id: "sky", name: "Sky", art: "sky", color: "#3fb8f5", phrase: "in the sky" },
  { id: "water", name: "Water", art: "water", color: "#2f7bf5", phrase: "on the water" },
  { id: "rail", name: "Railway", art: "railTracks", color: "#a8754a", phrase: "on railway tracks" },
];

/** Learning levels from the brief. */
export const VEHICLE_LEVELS = [
  { n: 1, name: "Everyday Vehicles", ids: ["car", "bus", "motorcycle", "bicycle", "airplane", "boat", "train"] },
  { n: 2, name: "Special Vehicles", ids: ["taxi", "jeepney", "tricycle", "helicopter", "ferry", "cargoTruck", "schoolBus"] },
  { n: 3, name: "Emergency Vehicles", ids: ["ambulance", "fireTruck", "policeCar", "rescueVehicle"] },
  { n: 4, name: "Construction Vehicles", ids: ["excavator", "bulldozer", "crane", "cementMixer", "dumpTruck"] },
];

/** "How vehicles work" facts. */
export const VEHICLE_FACTS: { art: string; text: string }[] = [
  { art: "car", text: "Cars have wheels and travel on roads." },
  { art: "airplane", text: "Airplanes have wings and fly in the sky." },
  { art: "boat", text: "Boats travel on water." },
  { art: "train", text: "Trains travel on tracks." },
  { art: "helicopter", text: "Helicopters have spinning blades." },
  { art: "bicycle", text: "Bicycles have pedals." },
  { art: "cargoTruck", text: "Trucks carry heavy things." },
  { art: "ambulance", text: "Ambulances take sick or hurt people to the hospital." },
  { art: "fireTruck", text: "Fire trucks help firefighters put out fires." },
  { art: "garbageTruck", text: "Garbage trucks collect trash." },
  { art: "submarine", text: "Submarines go deep under the water." },
  { art: "rocket", text: "Rockets fly all the way to space!" },
];
