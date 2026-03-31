// ========================================
// Agent 2: Seed Data - Grocery Products
// ========================================

const products = [
  // 🥬 Fresh Vegetables
  {
    id: "v1",
    name: "Organic Spinach (Palak)",
    category: "vegetables",
    price: 30,
    unit: "250g",
    image: "🥬",
    description: "Tender, pre-washed fresh spinach leaves. Perfect for salads and curries.",
    inStock: true,
    rating: 4.7,
    reviews: 234
  },
  {
    id: "v2",
    name: "Fresh Tomatoes",
    category: "vegetables",
    price: 45,
    unit: "1 kg",
    image: "🍅",
    description: "Firm, flavorful farm-fresh tomatoes ideal for curries, salads, and sandwiches.",
    inStock: true,
    rating: 4.5,
    reviews: 189
  },
  {
    id: "v3",
    name: "Fresh Broccoli",
    category: "vegetables",
    price: 80,
    unit: "1 pc (approx 500g)",
    image: "🥦",
    description: "Crisp, dark green broccoli crowns packed with vitamins.",
    inStock: true,
    rating: 4.6,
    reviews: 156
  },
  {
    id: "v4",
    name: "Sweet Bell Peppers (Capsicum)",
    category: "vegetables",
    price: 60,
    unit: "500g",
    image: "🫑",
    description: "Colorful mix of fresh green, red, and yellow bell peppers.",
    inStock: true,
    rating: 4.8,
    reviews: 201
  },
  {
    id: "v5",
    name: "Organic Carrots",
    category: "vegetables",
    price: 50,
    unit: "1 kg",
    image: "🥕",
    description: "Sweet, crunchy organic carrots. Great for snacking and cooking.",
    inStock: true,
    rating: 4.4,
    reviews: 178
  },

  // 🍎 Fresh Fruits
  {
    id: "f1",
    name: "Kashmiri Apples",
    category: "fruits",
    price: 180,
    unit: "1 kg",
    image: "🍎",
    description: "Exceptionally crisp and sweet-tart flavor. India's favorite apple.",
    inStock: true,
    rating: 4.9,
    reviews: 412
  },
  {
    id: "f2",
    name: "Organic Bananas",
    category: "fruits",
    price: 60,
    unit: "1 Dozen",
    image: "🍌",
    description: "Perfectly ripe organic bananas. Great source of potassium.",
    inStock: true,
    rating: 4.6,
    reviews: 523
  },
  {
    id: "f3",
    name: "Fresh Strawberries",
    category: "fruits",
    price: 120,
    unit: "200g box",
    image: "🍓",
    description: "Juicy, sweet Mahabaleshwar strawberries picked at peak ripeness.",
    inStock: true,
    rating: 4.7,
    reviews: 367
  },
  {
    id: "f4",
    name: "Imported Avocados",
    category: "fruits",
    price: 150,
    unit: "1 pc",
    image: "🥑",
    description: "Creamy, rich avocados. Perfect for guacamole and toast.",
    inStock: true,
    rating: 4.8,
    reviews: 445
  },
  {
    id: "f5",
    name: "Seedless Green Grapes",
    category: "fruits",
    price: 90,
    unit: "500g",
    image: "🍇",
    description: "Sweet, plump seedless grapes. A healthy snack favorite.",
    inStock: true,
    rating: 4.5,
    reviews: 289
  },

  // 🥛 Dairy & Eggs
  {
    id: "d1",
    name: "Cow Milk (Toned)",
    category: "dairy",
    price: 65,
    unit: "1 Ltr packet",
    image: "🥛",
    description: "Farm-fresh everyday cow milk. Pasteurized and homogenized.",
    inStock: true,
    rating: 4.8,
    reviews: 312
  },
  {
    id: "d2",
    name: "Farm Fresh Eggs",
    category: "dairy",
    price: 85,
    unit: "1 Dozen",
    image: "🥚",
    description: "Large protein-rich eggs from healthy farm hens.",
    inStock: true,
    rating: 4.7,
    reviews: 278
  },
  {
    id: "d3",
    name: "Desi Dahi (Curd)",
    category: "dairy",
    price: 80,
    unit: "500g tub",
    image: "🫙",
    description: "Thick, creamy traditional set curd with live active cultures.",
    inStock: true,
    rating: 4.6,
    reviews: 198
  },
  {
    id: "d4",
    name: "Fresh Paneer",
    category: "dairy",
    price: 90,
    unit: "200g block",
    image: "🧀",
    description: "Soft and fresh malai paneer, perfect for curries and snacks.",
    inStock: true,
    rating: 4.9,
    reviews: 267
  },
  {
    id: "d5",
    name: "Amul Butter",
    category: "dairy",
    price: 270,
    unit: "500g",
    image: "🧈",
    description: "Utterly butterly delicious butter made from fresh cream.",
    inStock: true,
    rating: 4.7,
    reviews: 189
  },

  // 🥖 Bakery
  {
    id: "b1",
    name: "Fresh Whole Wheat Bread",
    category: "bakery",
    price: 50,
    unit: "400g pack",
    image: "🍞",
    description: "Soft and healthy 100% whole wheat bread baked fresh daily.",
    inStock: true,
    rating: 4.9,
    reviews: 356
  },
  {
    id: "b2",
    name: "Butter Croissants",
    category: "bakery",
    price: 180,
    unit: "4 pack",
    image: "🥐",
    description: "Flaky, buttery bakery-style croissants.",
    inStock: true,
    rating: 4.8,
    reviews: 234
  },
  {
    id: "b3",
    name: "Burger Buns",
    category: "bakery",
    price: 40,
    unit: "4 pack",
    image: "🥯",
    description: "Soft sesame seed buns perfect for homemade burgers.",
    inStock: true,
    rating: 4.6,
    reviews: 198
  },

  // 🥩 Meat & Seafood
  {
    id: "m1",
    name: "Mutton Minced (Keema)",
    category: "meat",
    price: 550,
    unit: "500g",
    image: "🥩",
    description: "Premium tender goat minced meat. Cleaned and ready to cook.",
    inStock: true,
    rating: 4.8,
    reviews: 289
  },
  {
    id: "m2",
    name: "Chicken Breast Boneless",
    category: "meat",
    price: 280,
    unit: "1 kg",
    image: "🍗",
    description: "Fresh boneless, skinless chicken breast. High protein, low fat.",
    inStock: true,
    rating: 4.6,
    reviews: 345
  },
  {
    id: "m3",
    name: "Fresh Pomfret Fish",
    category: "meat",
    price: 750,
    unit: "500g",
    image: "🐟",
    description: "Freshly caught silver pomfret, cleaned and sliced.",
    inStock: true,
    rating: 4.9,
    reviews: 267
  },

  // 🥫 Pantry
  {
    id: "p1",
    name: "Extra Virgin Olive Oil",
    category: "pantry",
    price: 650,
    unit: "500ml",
    image: "🫒",
    description: "Cold-pressed extra virgin olive oil from Spain.",
    inStock: true,
    rating: 4.8,
    reviews: 456
  },
  {
    id: "p2",
    name: "Aashirvaad Atta",
    category: "pantry",
    price: 250,
    unit: "5 kg",
    image: "🌾",
    description: "100% pure whole wheat multi-grain atta.",
    inStock: true,
    rating: 4.7,
    reviews: 812
  },
  {
    id: "p3",
    name: "Premium Basmati Rice",
    category: "pantry",
    price: 550,
    unit: "5 kg bag",
    image: "🍚",
    description: "Aged long-grain basmati rice with a fragrant aroma.",
    inStock: true,
    rating: 4.7,
    reviews: 234
  },
  {
    id: "p4",
    name: "Raw Organic Honey",
    category: "pantry",
    price: 320,
    unit: "500g bottle",
    image: "🍯",
    description: "Unfiltered raw wildflower honey. Pure and natural.",
    inStock: true,
    rating: 4.9,
    reviews: 378
  },

  // 🥤 Beverages
  {
    id: "bv1",
    name: "Filter Coffee Powder",
    category: "beverages",
    price: 160,
    unit: "200g",
    image: "☕",
    description: "Authentic South Indian filter coffee blend (80% coffee, 20% chicory).",
    inStock: true,
    rating: 4.7,
    reviews: 289
  },
  {
    id: "bv2",
    name: "Real Orange Juice",
    category: "beverages",
    price: 110,
    unit: "1 Ltr",
    image: "🍊",
    description: "Rich in Vitamin C, no added preservatives orange juice.",
    inStock: true,
    rating: 4.5,
    reviews: 234
  },
  {
    id: "bv3",
    name: "Mineral Water",
    category: "beverages",
    price: 60,
    unit: "6 x 1L pack",
    image: "💧",
    description: "Packaged drinking mineral water.",
    inStock: true,
    rating: 4.5,
    reviews: 189
  },

  // 🧊 Frozen
  {
    id: "fr1",
    name: "Frozen Green Peas",
    category: "frozen",
    price: 85,
    unit: "500g pack",
    image: "🌱",
    description: "Flash-frozen tender green peas. Farm fresh goodness.",
    inStock: true,
    rating: 4.7,
    reviews: 267
  },
  {
    id: "fr2",
    name: "Vanilla Ice Cream",
    category: "frozen",
    price: 180,
    unit: "1 Ltr tub",
    image: "🍦",
    description: "Premium creamy vanilla bean ice cream.",
    inStock: true,
    rating: 4.9,
    reviews: 445
  }
];

module.exports = products;
