// Auto-ported from the original home.js catalogue (products, livestock, drivers).
// Image paths are absolute so they work from /home.html, /dashboard.html and /sell-Product.html.
export const FARMLINK_CONTACT = {
  email: "magumodestiny@gmail.com",
  phone: "+27718846311",
  whatsapp: "27718846311",
};

const PRODUCTS = [
  {
    id: "maize",
    name: "Fresh Maize",
    price: 35,
    unit: "kg",
    category: "Grains & Cereals",
    location: "Pretoria, Gauteng",
    stock: 50,
    badge: "Best Seller",
  },
  {
    id: "maize-meal",
    name: "Maize Meal",
    price: 34.99,
    unit: "2.5kg",
    category: "Grains & Cereals",
    location: "Gauteng",
    stock: 80,
  },
  {
    id: "brown-rice",
    name: "Brown Rice",
    price: 42,
    unit: "2kg",
    category: "Grains & Cereals",
    location: "KwaZulu-Natal",
    stock: 60,
  },
  {
    id: "sorghum",
    name: "Sorghum Meal",
    price: 38,
    unit: "2.5kg",
    category: "Grains & Cereals",
    location: "Limpopo",
    stock: 45,
  },
  {
    id: "samp-beans",
    name: "Samp & Beans Mix",
    price: 36,
    unit: "1kg",
    category: "Grains & Cereals",
    location: "Free State",
    stock: 50,
  },
  {
    id: "wheat-flour",
    name: "Stone-Ground Wheat Flour",
    price: 32,
    unit: "2.5kg",
    category: "Grains & Cereals",
    location: "Western Cape",
    stock: 55,
  },
  {
    id: "dried-beans",
    name: "Sugar Beans",
    price: 44,
    unit: "500g",
    category: "Grains & Cereals",
    location: "Mpumalanga",
    stock: 40,
  },

  {
    id: "tomatoes",
    name: "Farm Tomatoes",
    price: 32,
    unit: "kg",
    category: "Vegetables",
    location: "Pretoria, Gauteng",
    stock: 60,
    badge: "Best Seller",
  },
  {
    id: "potatoes",
    name: "Potatoes",
    price: 28,
    unit: "kg",
    category: "Vegetables",
    location: "Tshwane, Gauteng",
    stock: 75,
  },
  {
    id: "onions",
    name: "Brown Onions",
    price: 25,
    unit: "kg",
    category: "Vegetables",
    location: "Mpumalanga",
    stock: 70,
  },
  {
    id: "spinach",
    name: "Fresh Spinach",
    price: 15,
    unit: "bunch",
    category: "Vegetables",
    location: "Soshanguve, Gauteng",
    stock: 45,
    badge: "Organic",
  },
  {
    id: "carrots",
    name: "Carrots",
    price: 18,
    unit: "kg",
    category: "Vegetables",
    location: "Sandveld, Western Cape",
    stock: 65,
  },
  {
    id: "cabbage",
    name: "Green Cabbage",
    price: 16,
    unit: "head",
    category: "Vegetables",
    location: "Gauteng",
    stock: 50,
  },
  {
    id: "sweet-potato",
    name: "Sweet Potatoes",
    price: 22,
    unit: "kg",
    category: "Vegetables",
    location: "Mpumalanga",
    stock: 55,
  },
  {
    id: "green-beans",
    name: "Green Beans",
    price: 26,
    unit: "kg",
    category: "Vegetables",
    location: "KwaZulu-Natal",
    stock: 35,
  },
  {
    id: "cucumber",
    name: "Cucumbers",
    price: 14,
    unit: "each (3-pack)",
    category: "Vegetables",
    location: "Gauteng",
    stock: 60,
  },
  {
    id: "peppers",
    name: "Green & Red Peppers",
    price: 34,
    unit: "kg",
    category: "Vegetables",
    location: "Limpopo",
    stock: 30,
  },
  {
    id: "butternut",
    name: "Butternut Squash",
    price: 20,
    unit: "kg",
    category: "Vegetables",
    location: "Free State",
    stock: 48,
  },
  {
    id: "beetroot",
    name: "Beetroot",
    price: 19,
    unit: "kg",
    category: "Vegetables",
    location: "Western Cape",
    stock: 38,
  },

  {
    id: "fruit",
    name: "Mixed Farm Fruits",
    price: 55,
    unit: "kg basket",
    category: "Fruits",
    location: "Centurion, Gauteng",
    stock: 30,
  },
  {
    id: "bananas",
    name: "Bananas",
    price: 24,
    unit: "kg",
    category: "Fruits",
    location: "Limpopo",
    stock: 55,
    badge: "Best Seller",
  },
  {
    id: "apples",
    name: "Farm Apples",
    price: 38,
    unit: "kg",
    category: "Fruits",
    location: "Western Cape",
    stock: 40,
  },
  {
    id: "oranges",
    name: "Navel Oranges",
    price: 30,
    unit: "kg",
    category: "Fruits",
    location: "Limpopo",
    stock: 65,
  },
  {
    id: "naartjies",
    name: "Naartjies",
    price: 33,
    unit: "kg",
    category: "Fruits",
    location: "Mpumalanga",
    stock: 42,
  },
  {
    id: "mangoes",
    name: "Mangoes",
    price: 45,
    unit: "kg",
    category: "Fruits",
    location: "Limpopo",
    stock: 38,
    badge: "New",
  },
  {
    id: "grapes",
    name: "Table Grapes",
    price: 52,
    unit: "kg",
    category: "Fruits",
    location: "Western Cape",
    stock: 26,
  },
  {
    id: "watermelon",
    name: "Full Watermelon",
    price: 40,
    unit: "each",
    category: "Fruits",
    location: "Northern Cape",
    stock: 22,
  },
  {
    id: "avocado",
    name: "Avocados",
    price: 48,
    unit: "kg",
    category: "Fruits",
    location: "Mpumalanga",
    stock: 34,
    badge: "Organic",
  },
  {
    id: "peaches",
    name: "Peaches",
    price: 36,
    unit: "kg",
    category: "Fruits",
    location: "Western Cape",
    stock: 28,
  },
  {
    id: "strawberries",
    name: "Strawberries",
    price: 35,
    unit: "250g punnet",
    category: "Fruits",
    location: "Gauteng",
    stock: 44,
    badge: "New",
  },

  {
    id: "eggs",
    name: "Farm Eggs",
    price: 65,
    unit: "18-pack",
    category: "Eggs & Poultry",
    location: "Pretoria, Gauteng",
    stock: 35,
    badge: "Best Seller",
  },
  {
    id: "free-range-eggs",
    name: "Free-Range Eggs",
    price: 78,
    unit: "18-pack",
    category: "Eggs & Poultry",
    location: "Free State",
    stock: 28,
    badge: "Organic",
  },
  {
    id: "quail-eggs",
    name: "Quail Eggs",
    price: 45,
    unit: "18-pack",
    category: "Eggs & Poultry",
    location: "Gauteng",
    stock: 20,
  },
  {
    id: "live-chickens",
    name: "Live Chickens",
    price: 140,
    unit: "bird",
    category: "Eggs & Poultry",
    location: "KwaZulu-Natal",
    stock: 15,
  },

  {
    id: "chicken",
    name: "Fresh Chicken Portions",
    price: 105,
    unit: "kg",
    category: "Meat & Poultry",
    location: "Gauteng",
    stock: 25,
  },
  {
    id: "beef-mince",
    name: "Beef Mince",
    price: 75,
    unit: "500g",
    category: "Meat & Poultry",
    location: "Gauteng",
    stock: 20,
    badge: "Best Seller",
  },
  {
    id: "pork-chops",
    name: "Pork Chops",
    price: 95,
    unit: "kg",
    category: "Meat & Poultry",
    location: "North West",
    stock: 18,
  },
  {
    id: "lamb-chops",
    name: "Lamb Chops",
    price: 180,
    unit: "kg",
    category: "Meat & Poultry",
    location: "Free State",
    stock: 12,
  },
  {
    id: "boerewors",
    name: "Farm Boerewors",
    price: 88,
    unit: "kg",
    category: "Meat & Poultry",
    location: "Gauteng",
    stock: 30,
    badge: "Best Seller",
  },
  {
    id: "biltong",
    name: "Beef Biltong",
    price: 220,
    unit: "kg",
    category: "Meat & Poultry",
    location: "Gauteng",
    stock: 15,
  },

  {
    id: "dairy",
    name: "Full Cream Milk",
    price: 34,
    unit: "2L",
    category: "Dairy",
    location: "Midrand, Gauteng",
    stock: 40,
  },
  {
    id: "cheese",
    name: "Farm Cheese",
    price: 75,
    unit: "500g",
    category: "Dairy",
    location: "Free State",
    stock: 18,
  },
  {
    id: "yoghurt",
    name: "Farm Yoghurt",
    price: 42,
    unit: "1L",
    category: "Dairy",
    location: "Gauteng",
    stock: 25,
  },
  {
    id: "butter",
    name: "Farm Butter",
    price: 55,
    unit: "500g",
    category: "Dairy",
    location: "Free State",
    stock: 22,
  },
  {
    id: "cream",
    name: "Fresh Cream",
    price: 38,
    unit: "500ml",
    category: "Dairy",
    location: "Gauteng",
    stock: 20,
  },
  {
    id: "amasi",
    name: "Amasi (Cultured Milk)",
    price: 28,
    unit: "1L",
    category: "Dairy",
    location: "KwaZulu-Natal",
    stock: 30,
  },

  {
    id: "herbs",
    name: "Fresh Herbs & Spices Mix",
    price: 30,
    unit: "pack",
    category: "Herbs & Spices",
    location: "Pretoria, Gauteng",
    stock: 40,
  },
  {
    id: "basil",
    name: "Fresh Basil",
    price: 16,
    unit: "bunch",
    category: "Herbs & Spices",
    location: "Gauteng",
    stock: 35,
    badge: "Organic",
  },
  {
    id: "mint",
    name: "Fresh Mint",
    price: 14,
    unit: "bunch",
    category: "Herbs & Spices",
    location: "Gauteng",
    stock: 32,
  },
  {
    id: "coriander",
    name: "Fresh Coriander",
    price: 14,
    unit: "bunch",
    category: "Herbs & Spices",
    location: "Western Cape",
    stock: 38,
  },
  {
    id: "garlic",
    name: "Garlic",
    price: 45,
    unit: "kg",
    category: "Herbs & Spices",
    location: "Western Cape",
    stock: 26,
  },
  {
    id: "ginger",
    name: "Fresh Ginger",
    price: 60,
    unit: "kg",
    category: "Herbs & Spices",
    location: "Limpopo",
    stock: 20,
  },
  {
    id: "chili",
    name: "Fresh Chillies",
    price: 50,
    unit: "250g",
    category: "Herbs & Spices",
    location: "Limpopo",
    stock: 24,
  },

  {
    id: "honey",
    name: "Pure Farm Honey",
    price: 95,
    unit: "500g",
    category: "Honey & Bee Products",
    location: "Limpopo",
    stock: 22,
    badge: "Best Seller",
  },
  {
    id: "honeycomb",
    name: "Raw Honeycomb",
    price: 120,
    unit: "300g",
    category: "Honey & Bee Products",
    location: "Mpumalanga",
    stock: 12,
    badge: "Organic",
  },
  {
    id: "beeswax",
    name: "Pure Beeswax Blocks",
    price: 65,
    unit: "250g",
    category: "Honey & Bee Products",
    location: "Limpopo",
    stock: 18,
  },

  {
    id: "nuts",
    name: "Farm Nuts & Seeds Mix",
    price: 65,
    unit: "250g",
    category: "Nuts & Seeds",
    location: "Limpopo",
    stock: 24,
  },
  {
    id: "peanuts",
    name: "Raw Peanuts",
    price: 38,
    unit: "500g",
    category: "Nuts & Seeds",
    location: "North West",
    stock: 40,
  },
  {
    id: "sunflower-seeds",
    name: "Sunflower Seeds",
    price: 28,
    unit: "500g",
    category: "Nuts & Seeds",
    location: "Free State",
    stock: 36,
  },
  {
    id: "macadamia",
    name: "Macadamia Nuts",
    price: 110,
    unit: "250g",
    category: "Nuts & Seeds",
    location: "Mpumalanga",
    stock: 15,
    badge: "New",
  },

  {
    id: "seedlings",
    name: "Vegetable Seedlings",
    price: 4.5,
    unit: "plant",
    category: "Plants & Seedlings",
    location: "Gauteng",
    stock: 500,
  },
  {
    id: "herb-seedlings",
    name: "Herb Seedling Trays",
    price: 55,
    unit: "tray of 12",
    category: "Plants & Seedlings",
    location: "Gauteng",
    stock: 40,
  },
  {
    id: "fruit-saplings",
    name: "Fruit Tree Saplings",
    price: 85,
    unit: "sapling",
    category: "Plants & Seedlings",
    location: "Mpumalanga",
    stock: 25,
  },

  {
    id: "compost",
    name: "Compost / Organic Manure",
    price: 45,
    unit: "40L bag",
    category: "Farm Inputs",
    location: "Gauteng",
    stock: 100,
  },
  {
    id: "fertilizer",
    name: "General Fertilizer",
    price: 180,
    unit: "10kg",
    category: "Farm Inputs",
    location: "Gauteng",
    stock: 50,
  },
  {
    id: "seed-potatoes",
    name: "Certified Seed Potatoes",
    price: 65,
    unit: "10kg bag",
    category: "Farm Inputs",
    location: "Free State",
    stock: 45,
  },
  {
    id: "organic-spray",
    name: "Organic Pest Spray",
    price: 209.99,
    unit: "5L",
    category: "Farm Inputs",
    location: "Gauteng",
    stock: 30,
    badge: "Organic",
  },

  {
    id: "animal-feed",
    name: "Animal Feed",
    price: 60,
    unit: "5kg",
    category: "Animal Feed",
    location: "Gauteng",
    stock: 35,
  },
  {
    id: "chicken-feed",
    name: "Layer Chicken Feed",
    price: 88,
    unit: "5kg",
    category: "Animal Feed",
    location: "Gauteng",
    stock: 40,
  },
  {
    id: "lucerne",
    name: "Lucerne Bales",
    price: 95,
    unit: "bale",
    category: "Animal Feed",
    location: "Free State",
    stock: 60,
  },

  {
    id: "firewood",
    name: "Dry Farm Firewood",
    price: 80,
    unit: "bundle",
    category: "Farm Goods",
    location: "Mpumalanga",
    stock: 60,
  },
  {
    id: "charcoal",
    name: "Braai Charcoal",
    price: 65,
    unit: "4kg",
    category: "Farm Goods",
    location: "Anywhere",
    stock: 50,
  },
  {
    id: "raw-wool",
    name: "Raw Sheep Wool",
    price: 120,
    unit: "kg",
    category: "Farm Goods",
    location: "Eastern Cape",
    stock: 20,
  },

  {
    id: "flowers",
    name: "Fresh Farm Flowers",
    price: 80,
    unit: "bouquet",
    category: "Flowers & Plants",
    location: "Gauteng",
    stock: 20,
  },
  {
    id: "proteas",
    name: "Protea Bouquet",
    price: 150,
    unit: "bouquet",
    category: "Flowers & Plants",
    location: "Western Cape",
    stock: 14,
    badge: "New",
  },
  {
    id: "potted-herbs",
    name: "Potted Herb Set",
    price: 95,
    unit: "set of 3",
    category: "Flowers & Plants",
    location: "Gauteng",
    stock: 22,
  },

  {
    id: "tractor-hire",
    name: "Tractor & Field Equipment Hire",
    price: 650,
    unit: "hour",
    category: "Farm Services",
    location: "Gauteng",
    stock: 10,
    service: true,
  },
  {
    id: "ploughing",
    name: "Land Preparation / Ploughing",
    price: 850,
    unit: "hectare",
    category: "Farm Services",
    location: "Gauteng",
    stock: 10,
    service: true,
  },
  {
    id: "delivery",
    name: "Farm-to-Door Delivery",
    price: 65,
    unit: "trip starting",
    category: "Farm Services",
    location: "Local areas",
    stock: 50,
    service: true,
  },
  {
    id: "cold-storage",
    name: "Cold Storage Space",
    price: 35,
    unit: "crate/day",
    category: "Farm Services",
    location: "Gauteng",
    stock: 50,
    service: true,
  },
  {
    id: "fencing",
    name: "Farm Fencing Repair",
    price: 380,
    unit: "call-out",
    category: "Farm Services",
    location: "Gauteng",
    stock: 15,
    service: true,
  },

  {
    id: "farm-tour",
    name: "Farm Tour / Educational Visit",
    price: 120,
    unit: "person",
    category: "Farm Experiences",
    location: "Gauteng",
    stock: 20,
    service: true,
  },
  {
    id: "farm-stay",
    name: "Farm Stay",
    price: 650,
    unit: "night",
    category: "Farm Experiences",
    location: "Gauteng",
    stock: 5,
    service: true,
  },
  {
    id: "picnic-pass",
    name: "Farm Picnic Day Pass",
    price: 85,
    unit: "person",
    category: "Farm Experiences",
    location: "Gauteng",
    stock: 30,
    service: true,
    badge: "New",
  },
];

const PRODUCT_EMOJI = {
  maize: "🌽",
  "maize-meal": "🌽",
  "brown-rice": "🍚",
  sorghum: "🌾",
  "samp-beans": "🫘",
  "wheat-flour": "🌾",
  "dried-beans": "🫘",
  tomatoes: "🍅",
  potatoes: "🥔",
  onions: "🧅",
  spinach: "🥬",
  carrots: "🥕",
  cabbage: "🥬",
  "sweet-potato": "🍠",
  "green-beans": "🫛",
  cucumber: "🥒",
  peppers: "🫑",
  butternut: "🎃",
  beetroot: "🟣",
  fruit: "🧺",
  bananas: "🍌",
  apples: "🍎",
  oranges: "🍊",
  naartjies: "🍊",
  mangoes: "🥭",
  grapes: "🍇",
  watermelon: "🍉",
  avocado: "🥑",
  peaches: "🍑",
  strawberries: "🍓",
  eggs: "🥚",
  "free-range-eggs": "🥚",
  "quail-eggs": "🥚",
  "live-chickens": "🐔",
  chicken: "🍗",
  "beef-mince": "🥩",
  "pork-chops": "🥩",
  "lamb-chops": "🍖",
  boerewors: "🌭",
  biltong: "🥓",
  dairy: "🥛",
  cheese: "🧀",
  yoghurt: "🥣",
  butter: "🧈",
  cream: "🥛",
  amasi: "🥛",
  herbs: "🌿",
  basil: "🌿",
  mint: "🌿",
  coriander: "🌿",
  garlic: "🧄",
  ginger: "🫚",
  chili: "🌶️",
  honey: "🍯",
  honeycomb: "🍯",
  beeswax: "🐝",
  nuts: "🥜",
  peanuts: "🥜",
  "sunflower-seeds": "🌻",
  macadamia: "🌰",
  seedlings: "🌱",
  "herb-seedlings": "🌱",
  "fruit-saplings": "🌳",
  compost: "🍂",
  fertilizer: "🧪",
  "seed-potatoes": "🥔",
  "organic-spray": "🧴",
  "animal-feed": "🌾",
  "chicken-feed": "🌾",
  lucerne: "🌾",
  firewood: "🪵",
  charcoal: "🔥",
  "raw-wool": "🧶",
  flowers: "💐",
  proteas: "🌺",
  "potted-herbs": "🪴",
  "tractor-hire": "🚜",
  ploughing: "🚜",
  delivery: "🚚",
  "cold-storage": "❄️",
  "harvest-labour": "🧑\u200d🌾",
  fencing: "🚧",
  "farm-tour": "🧑\u200d🌾",
  "farm-stay": "🏡",
  "picnic-pass": "🧺",
};
const CATEGORY_EMOJI_FALLBACK = {
  Vegetables: "🥕",
  Fruits: "🍎",
  "Grains & Cereals": "🌾",
  "Eggs & Poultry": "🥚",
  "Meat & Poultry": "🍗",
  Dairy: "🧀",
  "Herbs & Spices": "🌿",
  "Honey & Bee Products": "🍯",
  "Nuts & Seeds": "🥜",
  "Plants & Seedlings": "🌱",
  "Farm Inputs": "🧪",
  "Animal Feed": "🐖",
  "Farm Goods": "🧺",
  "Flowers & Plants": "💐",
  "Farm Services": "🚜",
  "Farm Experiences": "🏡",
};
const CATEGORY_GRADIENT = {
  "Grains & Cereals": ["#f5d98b", "#c98f2e"],
  Vegetables: ["#a8e6a1", "#3f9142"],
  Fruits: ["#ffd1a9", "#e8703a"],
  "Eggs & Poultry": ["#fff3c4", "#e0ac2b"],
  "Meat & Poultry": ["#f7b3ab", "#c23b34"],
  Dairy: ["#eef3fb", "#9db3d6"],
  "Herbs & Spices": ["#c8e6c9", "#4c9350"],
  "Honey & Bee Products": ["#ffe08a", "#dc9200"],
  "Nuts & Seeds": ["#e3c9a0", "#8a6238"],
  "Plants & Seedlings": ["#c5e8b7", "#5c9b34"],
  "Farm Inputs": ["#d7ccc8", "#6d5a54"],
  "Animal Feed": ["#f0e5c9", "#a9895a"],
  "Farm Goods": ["#d7ccc8", "#5a4038"],
  "Flowers & Plants": ["#f8bbd0", "#d13d73"],
  "Farm Services": ["#b3e5fc", "#0d6fa8"],
  "Farm Experiences": ["#ffe0b2", "#d9720a"],
};
function productThumb(p) {
  const emoji =
    PRODUCT_EMOJI[p.id] || CATEGORY_EMOJI_FALLBACK[p.category] || "🌾";
  const [c1, c2] = CATEGORY_GRADIENT[p.category] || ["#dfeee2", "#7fae86"];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 225">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/>
    </linearGradient></defs>
    <rect width="300" height="225" fill="url(#g)"/>
    <circle cx="250" cy="35" r="55" fill="#ffffff" opacity="0.12"/>
    <circle cx="20" cy="200" r="70" fill="#ffffff" opacity="0.10"/>
    <text x="150" y="132" font-size="86" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
  </svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
const PRODUCT_PHOTO = {
  boerewors:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIK-aQW_FWbrc0uRAZ9a-HbtnslHi8KxG9fNgjl-ODzg&s",
  "beef-mince":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Ground%20Beef.jpg",
  "lamb-chops":
    "https://c8.alamy.com/comp/2M7208W/raw-fresh-lamb-ribs-on-dark-background-close-up-raw-lamb-chops-rack-of-lamb-on-isolated-background-on-black-backdrop-2M7208W.jpg",
  biltong:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbeLFTLvHbiDF1_KGqpfviiVFjGwzyNdC9JDTTqEMjSA&s=10",
  "pork-chops":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRctlJqxnJVW1hf3idgnNCpjCPM-Lty1m9_lyZzODOZLg&s=10",
  chicken:
    "https://c8.alamy.com/comp/2H3EAW9/raw-chicken-schnitzel-escalope-in-breadcrumbs-white-background-top-view-copy-space-2H3EAW9.jpg",
  eggs: "/imgs/eggs.jpg",
  "free-range-eggs":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTusVxZ-4QCG9w1zilBnzAbCuH6IKdFRoG2Jmr4h8d-Bw&s=10",
  "quail-eggs":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK2GnuWKV5FlVJ3RWtjm8lt9faiT8PrQ5tDrkGfsQkrw&s=10",
  "live-chickens": "/imgs/herns.jpg",
  dairy: "/imgs/dairy.jpg",
  cheese:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3EfxgySnWrcxQqyBTifHyanlyPNZ9gqdPGC_sLsnLVA&s=10",
  yoghurt:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5lszinJKbkLhRkHc_rTE5mnFmKJ9ioRuqgogR_MAP2Q&s=10",
  butter:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUgxOOLY0crPP79JoJrSkfiiRkc2xhJGFjTnIaLKzEtw&s=10",
  cream:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLZy2o23KPbBSYJstrjFkHH4NImVTYGivyc8lLju9C9g&s=10",
  amasi:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5t-4cll6NjkPALLXcwNG8gUKCsUCSjryptCfnnqXpcA&s",
  tomatoes: "https://commons.wikimedia.org/wiki/Special:FilePath/Tomatoes.jpg",
  potatoes: "https://commons.wikimedia.org/wiki/Special:FilePath/Patates.jpg",
  onions:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Mixed_onions.jpg",
  "Brown Onions":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDZ5F9e3e4qszWrNJ6Hx3y4CHEVH-tiRfkaTbdrpxKQw&s=10",
  spinach:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTkc9FxwWAfY5IEupdmfhotLJL4Qx182FsBIsyOE0vBQ&s=10",
  carrots: "https://commons.wikimedia.org/wiki/Special:FilePath/Carrot.jpg",
  cabbage: "https://commons.wikimedia.org/wiki/Special:FilePath/Cabbage.jpg",
  "sweet-potato":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx3VUn7XpnJcjrcMkiD3m63X7ENwhbir37Ls4cSsgKlQ&s=10",
  "green-beans": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0",
  cucumber:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQHXgTdh7aT9Bjo9dPbDeDUrOafbb179Jii_oIG-X1MA&s=10",
  peppers:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Bell_peppers_2020_G2.jpg",
  butternut:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Cucurbita_moschata_Butternut_2012_G1.jpg",
  beetroot:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSckD7kZFi9SjE8eM3HEq4Ci77fyoVJzyK785UM63_nBw&s",
  bananas:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhGkv-aMySr4eZOqkeJ0JhbGsxiY9vKf4WucslGCUlmg&s",
  apples: "/imgs/apples.jpeg",
  oranges:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSksdZ8gob_W18mvKRGqVURJeQo-OG1dYDCF1jpPxGCRg&s=10",
  naartjies:
    "https://i.pinimg.com/736x/f8/16/c6/f816c6dba0770cca75c54fd4a23b5a06.jpg",
  mangoes:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ79NfgiiZ-LJ5MzshzYZ0qUnVCvDptqAM88kDp3QbKKQ&s=10",
  grapes:
    "https://www.farmersweekly.co.za/wp-content/uploads/2026/10/Table-grapes-696x464.jpg.webp",
  watermelon:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx4EZwIFao7x-aaabycoIZGKll-V4wflH3b6J5nVwj0g&s=10",
  avocado:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Avocado_Hass_-_single_and_halved.jpg",
  peaches:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Autumn_Red_peaches.jpg",
  strawberries:
    "https://commons.wikimedia.org/wiki/Special:FilePath/PerfectStrawberry.jpg",
  maize: "/imgs/maize.jpg",
  "maize-meal":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmrAvmMba8oNB4ZaKt3rtfIB4UORfL5ulCyAtMqzHqlA&s=10",
  "brown-rice":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJXgW3ft3Pqc2B2yR45vNYs9wr58bjXesfERJZI6CYdg&s=10",
  sorghum:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiUZjlARD-SNSWJVsOLTvkZ2NoGE3bCKby8hU3BcUljA&s=10",
  "samp-beans":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA9sW9hbtvGgxr5IJYV2DH9oAmVRMFGtWjtkfevlPONA&s=10",
  "wheat-flour":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Wheat_flour.jpg",
  "dried-beans":
    "https://i.pinimg.com/736x/33/eb/99/33eb993fe1b114d7e5b2f5a6c93f0326.jpg",
  herbs: "/imgs/herbs.jpg",
  basil:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Basil-Basilico-Ocimum%20basilicum-albahaca.jpg",
  mint: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhD_pw5Dn72qfT7Fes0Ram82mvJsJV6Z3ZQ-sAthOGmw&s=10",
  coriander:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbNNzjW4pZGkMMsB5tkqK84LDXwXq1RkOagWg4ll52Hw&s=10",
  garlic:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-BhK4CK_xf060SK1cGJnuhdRlDhFmEX2GVkkyzqar0w&s=10",
  ginger:
    "https://i.pinimg.com/1200x/8e/b9/a4/8eb9a4f3745493f542dca43a8c0515ac.jpg",
  chili:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX944N3vQUcsvjtDBRLEBitzrWqJYGvRoOPZsXI5zP-Q&s=10",
  honey: "/imgs/honey.jpg",
  honeycomb:
    "https://stingnaturals.co.za/wp-content/uploads/2024/11/10A0E686-B79D-4894-A887-EADC5F3506BA-600x600.png",
  beeswax:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq9M1kxIHNeQokYveR72v6L72ip81cNLj65geGW7pkzg&s=10",
  nuts: "https://i.pinimg.com/1200x/9b/1a/d6/9b1ad6f474104368105227421ed52e65.jpg",
  peanuts:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoD4SyGAVSxcNQt05lqtTPB9otQUklh1pdrXNsTIUk5Q&s",
  "sunflower-seeds":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9PrJzUe9_Q89C128ntX3-5yxFJg1X7F8ObEsYhV9Jsg&s=10",
  macadamia:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Macadamia_sawn_nutshell.jpg",
  seedlings:
    "https://i.pinimg.com/1200x/24/1d/f7/241df7f9111eb6c9482dc4fe4609e7e5.jpg",
  "herb-seedlings":
    "https://i.pinimg.com/1200x/9e/41/e1/9e41e14a3c51de859bdbdf58d525a997.jpg",
  "fruit-saplings": "/imgs/fruit-saplings.jpg",
  compost:
    "https://images.unsplash.com/photo-1784285142743-71b20648d416?auto=format&fit=crop&fm=jpg&q=80&w=1200",
  fertilizer:
    "https://www.alshardware.co.za/cdn/shop/files/image_0603ea69-efd0-4bb1-b5d6-833796e2f22d.webp?v=1776350895&width=550",
  "seed-potatoes":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPlifMT5YTB-8yokrN7GbQAwP5NRwuns2VYu2MUL-3ta6evmasNgqDnqUK&s=10",
  "organic-spray":
    "https://www.futurama.co.za/media/catalog/product/cache/ecd08c998766ed656774fbfdfeece653/s/a/sanot_san-o-agri_light_disinfectant_-_plant_care_5l.jpg",
  "chicken-feed":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS05FCOnYh8cLVL3ZoE9xlCyOLpydIxtOurQcsEkDYIiw&s",
  lucerne:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVZCPBrY675bf-IdkLEfvmFexI1B904N9yTRVxktcyGg&s=10",
  "animal-feed":
    "https://i.pinimg.com/736x/f9/82/94/f982941c2cfc9df88ec80ee6cf1b580f.jpg",
  firewood:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzbQFCp7kczOdieoUr0tGXPloA0R-Gi_LxBnLBdVW-ZQ&s=10",
  charcoal:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0-_Z463x5t_dRM4-8VCVtXMsEarF2daGs1AvSSe06sg&s=10",
  "raw-wool":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGgOOxaaNpdKrfFPFmd-Tw8VNpvS1lPWfcNBqZFs8Jkw&s=10",
  flowers:
    "https://m.media-amazon.com/images/I/6113P2f9P-L._AC_SY300_SX300_QL70_ML2_.jpg",
  proteas:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSs2mMxFmkO4eXAFmizenMdTv7YvUqbfb5ZXVg_AbvVA&s=10",
  "potted-herbs":
    "https://m.media-amazon.com/images/I/51+ga3wY6xL._AC_SY300_SX300_QL70_ML2_.jpg",
  "tractor-hire":
    "https://commons.wikimedia.org/wiki/Special:FilePath/Farm_tractor.jpg",
  ploughing:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Field%20Ploughing,%20Tigray%20(14424613203).jpg",
  delivery: "https://images.unsplash.com/photo-1542838132-92c53300491e",
  "cold-storage":
    "https://commons.wikimedia.org/wiki/Special:FilePath/4C%20cold%20room.jpg",
  fencing:
    "https://a0.muscache.com/im/pictures/0b5913cf-74bc-4b96-b382-5682cd58b9bd.jpg",
  "farm-tour":
    "https://images.squarespace-cdn.com/content/v1/617f462807184a6f59675174/0edf6911-7e4f-4604-b67c-4f234b5d82be/Singing%2BFrogs%2BFarm%2B-%2BElizabeth%2BTalking%2B-%2BPurple%2BTop.jpg",
  "farm-stay":
    "https://a0.muscache.com/im/pictures/0b5913cf-74bc-4b96-b382-5682cd58b9bd.jpg",
  "picnic-pass":
    "https://images.squarespace-cdn.com/content/v1/586b0be5ff7c50bb14e60c9a/1672692896048-ZJZYAUGNICCPK74FUXFE/1J4A6797.jpg?format=1000w",
  fruit:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb8kYyd1BgnsWlPYURnQIp4vfOTxuisN4YEl0ycOLj-Q&s=10",
};
PRODUCTS.forEach((p) => {
  p.image = PRODUCT_PHOTO[p.id] || productThumb(p);
});

function enrichProductFilters(p) {
  const cat = p.category;
  const unit = (p.unit || "").toLowerCase();

  let freshnessType = "Shelf-stable";
  if (
    [
      "Vegetables",
      "Fruits",
      "Dairy",
      "Meat & Poultry",
      "Eggs & Poultry",
      "Herbs & Spices",
    ].includes(cat)
  )
    freshnessType = "Fresh";
  else if (["Plants & Seedlings", "Flowers & Plants"].includes(cat))
    freshnessType = "Live / Fresh-cut";
  else if (["Farm Services", "Farm Experiences"].includes(cat))
    freshnessType = "Service";
  else if (cat === "Farm Goods") freshnessType = "Dried / Processed";
  if (p.id === "biltong") freshnessType = "Dried";

  let weightTier = "Standard";
  if (/\b(bag|bale|crate|hectare|40kg|10kg|25kg)\b/.test(unit))
    weightTier = "Bulk";
  else if (
    /\b(bunch|punnet|dozen|pack|tray|jar|bottle|slot|day|hour|person|night|trip|call-out|18-pack)\b/.test(
      unit,
    ) ||
    /^(250g|500g)/.test(unit)
  )
    weightTier = "Small";

  let packaging = "Loose";
  if (p.service) packaging = "N/A (service)";
  else if (/bag/.test(unit)) packaging = "Bagged";
  else if (/(crate|basket|box|tray)/.test(unit)) packaging = "Boxed / Crated";
  else if (/(bottle|jar)/.test(unit)) packaging = "Bottled / Jarred";
  else if (/(bunch|punnet|pack|dozen|18-pack)/.test(unit))
    packaging = "Packaged";

  let deliveryOptions = p.service
    ? ["On-site / call-out"]
    : ["Farm pickup", "Local delivery"];
  if (
    !p.service &&
    [
      "Vegetables",
      "Fruits",
      "Dairy",
      "Meat & Poultry",
      "Eggs & Poultry",
    ].includes(cat)
  )
    deliveryOptions = [...deliveryOptions, "Same-day delivery"];

  let dietary = [];
  if (
    [
      "Vegetables",
      "Fruits",
      "Grains & Cereals",
      "Herbs & Spices",
      "Nuts & Seeds",
      "Plants & Seedlings",
    ].includes(cat)
  )
    dietary.push("Vegan", "Vegetarian");
  else if (["Dairy", "Eggs & Poultry", "Honey & Bee Products"].includes(cat))
    dietary.push("Vegetarian");
  if (p.id !== "wheat-flour") dietary.push("Gluten-Free");
  if (p.badge === "Organic") dietary.push("Organic");
  if (p.id === "live-chickens") dietary = [];

  let allergens = [];
  if (cat === "Dairy") allergens.push("Dairy");
  if (cat === "Nuts & Seeds") allergens.push("Nuts");
  if (p.id === "wheat-flour") allergens.push("Gluten");
  if (["eggs", "free-range-eggs", "quail-eggs"].includes(p.id))
    allergens.push("Eggs");

  return {
    ...p,
    freshnessType,
    weightTier,
    packaging,
    deliveryOptions,
    dietary,
    allergens,
  };
}

for (let i = 0; i < PRODUCTS.length; i++) {
  PRODUCTS[i] = enrichProductFilters(PRODUCTS[i]);
}

const ON_SALE_IDS = [
  "maize",
  "tomatoes",
  "bananas",
  "eggs",
  "dairy",
  "honey",
  "nuts",
  "seedlings",
  "compost",
  "firewood",
  "flowers",
  "tractor-hire",
  "farm-tour",
  "chicken",
  "apples",
];
PRODUCTS.forEach((p) => {
  p.onSale = ON_SALE_IDS.includes(p.id);
  if (p.onSale) p.salePrice = Math.round(p.price * 0.85 * 100) / 100;
  p.specialOffer = p.onSale || !!p.badge;
});

const LOCATION_DISTANCE_KM = {
  "Pretoria, Gauteng": 5,
  "Tshwane, Gauteng": 8,
  "Centurion, Gauteng": 20,
  "Soshanguve, Gauteng": 25,
  "Midrand, Gauteng": 45,
  Gauteng: 55,
  "Local areas": 15,
  "North West": 150,
  "Free State": 250,
  Mpumalanga: 300,
  Limpopo: 300,
  "KwaZulu-Natal": 600,
  "Northern Cape": 700,
  "Eastern Cape": 900,
  "Western Cape": 1450,
  "Sandveld, Western Cape": 1500,
};
const PERISHABLE_CATEGORIES = new Set([
  "Vegetables",
  "Fruits",
  "Dairy",
  "Eggs & Poultry",
  "Meat & Poultry",
  "Herbs & Spices",
]);
function hashId(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return h;
}
PRODUCTS.forEach((p) => {
  p.distanceKm = LOCATION_DISTANCE_KM[p.location] ?? 100;
  const perishable = PERISHABLE_CATEGORIES.has(p.category);
  p.freshDays = (perishable ? 1 : 6) + (hashId(p.id) % (perishable ? 5 : 20));
});

const LIVESTOCK = [
  {
    id: "cattle-1",
    species: "Cattle",
    breed: "Bonsmara",
    title: "Bonsmara breeding cow",
    price: 18000,
    unit: "animal",
    location: "Free State",
    age: "36 months",
    weight: "450 kg",
    qty: 1,
    image: "/imgs/bonsmara.jpg",
  },
  {
    id: "cattle-2",
    species: "Cattle",
    breed: "Nguni",
    title: "Nguni heifer",
    price: 14500,
    unit: "animal",
    location: "KwaZulu-Natal",
    age: "24 months",
    weight: "320 kg",
    qty: 2,
    image: "/imgs/NguniCow.jpg",
  },
  {
    id: "sheep-1",
    species: "Sheep",
    breed: "Merino",
    title: "Merino ewe",
    price: 2200,
    unit: "animal",
    location: "Eastern Cape",
    age: "18 months",
    weight: "55 kg",
    qty: 8,
    image: "/imgs/merino.jpg",
  },
  {
    id: "goat-1",
    species: "Goat",
    breed: "Boer Goat",
    title: "Boer goat",
    price: 2800,
    unit: "animal",
    location: "Northern Cape",
    age: "16 months",
    weight: "65 kg",
    qty: 6,
    image: "/imgs/goat.jpg",
  },
  {
    id: "pig-1",
    species: "Pig",
    breed: "Large White",
    title: "Young breeding pig",
    price: 3200,
    unit: "animal",
    location: "Gauteng",
    age: "8 months",
    weight: "90 kg",
    qty: 4,
    image: "/imgs/pigs.jpg",
  },
  {
    id: "horse-1",
    species: "Horse",
    breed: "Crossbreed",
    title: "Farm riding horse",
    price: 25000,
    unit: "animal",
    location: "Gauteng",
    age: "7 years",
    weight: "480 kg",
    qty: 1,
    image: "/imgs/horse.jpg",
  },
  {
    id: "poultry-1",
    species: "Poultry",
    breed: "Layer hens",
    title: "Point-of-lay hens",
    price: 180,
    unit: "bird",
    location: "Limpopo",
    age: "18 weeks",
    weight: "1.6 kg",
    qty: 50,
    image:
      "https://www.meadowfeeds.co.za/wp-content/uploads/2022/09/10072574_l-scaled.jpg",
  },
  {
    id: "donkey-1",
    species: "Donkey",
    breed: "Standard",
    title: "Farm donkey",
    price: 6500,
    unit: "animal",
    location: "Limpopo",
    age: "5 years",
    weight: "220 kg",
    qty: 2,
    image: "/imgs/donkey.jpg",
  },
  {
    id: "rabbit-1",
    species: "Rabbit",
    breed: "Meat rabbit",
    title: "Breeding rabbits",
    price: 350,
    unit: "animal",
    location: "Gauteng",
    age: "6 months",
    weight: "3 kg",
    qty: 12,
    image: "/imgs/rabbits.jpg",
  },
];


export const DRIVERS = [
  {
    id: "d1",
    name: "Thabo M.",
    rating: 4.9,
    trips: 312,
    vehicle: "Toyota Corolla",
    year: 2022,
    area: "Pretoria",
    status: "Verified",
    price: 65,
    capacity: "Small/medium orders",
  },
  {
    id: "d2",
    name: "Lerato K.",
    rating: 4.8,
    trips: 198,
    vehicle: "VW Polo",
    year: 2021,
    area: "Centurion",
    status: "Verified",
    price: 75,
    capacity: "Small/medium orders",
  },
  {
    id: "d3",
    name: "Sibusiso N.",
    rating: 4.7,
    trips: 421,
    vehicle: "Toyota Avanza",
    year: 2023,
    area: "Soshanguve",
    status: "Verified",
    price: 95,
    capacity: "Large orders",
  },
];

export { PRODUCTS, LIVESTOCK, productThumb, enrichProductFilters, LOCATION_DISTANCE_KM, PERISHABLE_CATEGORIES, hashId };
