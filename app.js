const dishImageKeywords = {
  "Chicken Biryani": "chicken biryani rice indian food",
  "Hyderabadi Dum Biryani": "hyderabadi biryani indian rice",
  "Matka Chicken Biryani": "clay pot biryani chicken rice",
  "Mutton Biryani": "mutton biryani indian rice",
  "Veg Biryani": "vegetable biryani rice",
  "Egg Biryani": "egg biryani rice",
  "Fried Rice": "fried rice wok food",
  "Jeera Rice": "cumin rice indian food",
  "Chicken Pulao": "chicken pulao rice",
  "Kashmiri Pulao": "pulao rice nuts",
  "Paneer Fried Rice": "paneer fried rice",
  "Schezwan Rice": "schezwan fried rice spicy",
  "Butter Chicken": "butter chicken curry naan",
  "Chicken Tikka Masala": "chicken tikka masala curry",
  "Tandoori Chicken": "tandoori chicken grill",
  "Chicken Tikka": "chicken tikka skewers",
  "Fried Chicken": "fried chicken crispy",
  "Chicken Chilli": "chilli chicken asian",
  "Chicken Lollipop": "chicken lollipop spicy",
  "Chicken 65": "chicken 65 spicy indian",
  "Chicken Momo": "chicken momo dumplings",
  "Chicken Wings": "spicy chicken wings",
  "Chicken Korma": "chicken korma curry",
  "Chicken Sekuwa": "grilled chicken skewers",
  "Steam Momo": "steamed momo dumplings",
  "Jhol Momo": "jhol momo soup dumplings",
  "Fried Momo": "fried dumplings momo",
  "C-Momo": "chilli momo dumplings",
  Choila: "newari choila spicy meat",
  "Buff Sekuwa": "grilled meat skewers sekuwa",
  Bara: "lentil pancake bara nepal food",
  Yomari: "yomari sweet dumpling",
  "Aloo Tama": "aloo tama bamboo shoot curry",
  Chatamari: "chatamari rice crepe",
  Kachila: "spicy minced meat newari",
  "Wai Wai Sadeko": "spicy instant noodles salad",
  "Dal Bhat Set": "dal bhat thali nepal",
  "Mutton Curry": "mutton curry indian food",
  "Fish Curry": "fish curry rice",
  "Paneer Butter Masala": "paneer butter masala curry",
  "Aloo Gobi": "aloo gobi cauliflower curry",
  "Chana Masala": "chana masala chickpea curry",
  "Veg Thali": "vegetarian thali indian food",
  "Chicken Thali": "chicken thali curry rice",
  "Rajma Masala": "rajma masala kidney bean curry",
  "Palak Paneer": "palak paneer curry",
  "Mushroom Curry": "mushroom curry indian",
  "Egg Curry": "egg curry indian food",
  Chowmein: "chow mein noodles",
  "Classic Burger": "classic burger fries",
  "Chicken Burger": "chicken burger crispy",
  "Veg Pizza": "vegetable pizza",
  "Chicken Pizza": "chicken pizza",
  "French Fries": "french fries crispy",
  "Spring Rolls": "spring rolls asian",
  "Club Sandwich": "club sandwich",
  "Pani Puri": "pani puri street food",
  Samosa: "samosa indian snack",
  "Keema Noodles": "spicy noodles meat",
  "Sausage Roll": "sausage roll pastry",
  "Butter Naan": "butter naan bread",
  "Garlic Naan": "garlic naan bread",
  "Tandoori Roti": "tandoori roti bread",
  "Lachha Paratha": "lachha paratha indian bread",
  "Aloo Paratha": "aloo paratha bread",
  "Paneer Kulcha": "paneer kulcha bread",
  "Plain Roti": "roti indian bread",
  "Cheese Naan": "cheese naan bread",
  Chapati: "chapati bread",
  Puri: "puri indian bread",
  "Masala Kulcha": "masala kulcha bread",
  "Methi Paratha": "methi paratha bread",
  "Sweet Lassi": "sweet lassi drink",
  "Masala Tea": "masala chai tea",
  "Cold Coffee": "iced coffee glass",
  "Gulab Jamun": "gulab jamun dessert",
  Kheer: "rice pudding kheer",
  "Vanilla Ice Cream": "vanilla ice cream bowl",
  "Juju Dhau": "curd yogurt dessert",
  "Mango Shake": "mango milkshake",
  "Lemon Soda": "lemon soda drink",
  Rasmalai: "rasmalai indian dessert",
  "Chocolate Brownie": "chocolate brownie",
  Falooda: "falooda dessert drink",
  "Hakka Noodles": "hakka noodles",
  Manchurian: "veg manchurian gravy",
  "Hot Garlic Chicken": "hot garlic chicken",
  Sizzler: "sizzler platter",
  "Pasta Alfredo": "alfredo pasta",
  "Arrabbiata Pasta": "arrabbiata pasta tomato",
  "Fish and Chips": "fish and chips",
  "Grilled Sandwich": "grilled sandwich",
  "Mushroom Soup": "mushroom soup bowl",
  "Chicken Soup": "chicken soup bowl",
  "Caesar Salad": "caesar salad",
  "Garlic Bread": "garlic bread",
  "Keema Naan": "keema naan stuffed bread",
  "Sukuti Sadeko": "spicy dried meat salad",
  "Taas Set": "taas meat set nepal",
  "Chana Chatpate": "chatpate spicy snack",
  "Aloo Chop": "potato fritter snack",
  "Sel Roti": "sel roti nepal",
  "Pork Sekuwa": "pork skewers grilled",
  "Buff Chilli": "buff chilli spicy",
  "Egg Roll": "egg roll street food",
  "Kathi Roll": "kathi roll wrap",
  "Spicy Corn": "spicy corn cup",
  "Peanut Sadeko": "spicy peanut salad"
};

const fallbackImages = {
  hero: "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1600&q=86",
  default: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=82"
};

const verifiedDishPhotos = {
  "Hyderabadi Dum Biryani": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Hyderabadi_Chicken_Biryani.jpg/900px-Hyderabadi_Chicken_Biryani.jpg",
  "Butter Chicken": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Butter_Chicken_%26_Butter_Naan_-_Home_-_Chandigarh_-_India_-_0006.jpg/900px-Butter_Chicken_%26_Butter_Naan_-_Home_-_Chandigarh_-_India_-_0006.jpg",
  "Chicken Tikka Masala": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Chicken_tikka_masala_%28cropped%29.jpg/900px-Chicken_tikka_masala_%28cropped%29.jpg",
  "Tandoori Chicken": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/A_piece_of_a_tandoori_chicken.JPG/900px-A_piece_of_a_tandoori_chicken.JPG",
  "Chicken Tikka": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Chicken_Tikka%2C_Delhi_style_%2814023948639%29.jpg/900px-Chicken_Tikka%2C_Delhi_style_%2814023948639%29.jpg",
  "Chicken 65": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Chicken_65_-_ready_2.JPG/900px-Chicken_65_-_ready_2.JPG",
  "Steam Momo": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Momo_nepal.jpg/900px-Momo_nepal.jpg",
  "Samosa": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Vegetable_Samosa.jpg/900px-Vegetable_Samosa.jpg"
};

function unsplash(id) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=82`;
}

const categoryPhotoPools = {
  "Biryani & Rice": [
    unsplash("photo-1642821373181-696a54913e93"),
    unsplash("photo-1603133872878-684f208fb84b"),
    unsplash("photo-1598515214211-89d3c73ae83b"),
    unsplash("photo-1567188040759-fb8a883dc6d8"),
    unsplash("photo-1546833999-b9f581a1996d"),
    unsplash("photo-1585937421612-70a008356fbe"),
    unsplash("photo-1504674900247-0877df9cc836"),
    unsplash("photo-1543353071-873f17a7a088"),
    unsplash("photo-1555939594-58d7cb561ad1"),
    unsplash("photo-1604908176997-125f25cc6f3d"),
    unsplash("photo-1464306076886-debca5e8a6b0"),
    unsplash("photo-1596040033229-a9821ebd058d")
  ],
  "Chicken Specials": [
    unsplash("photo-1562967914-608f82629710"),
    unsplash("photo-1604908176997-125f25cc6f3d"),
    unsplash("photo-1529692236671-f1f6cf9683ba"),
    unsplash("photo-1600891964092-4316c288032e"),
    unsplash("photo-1555939594-58d7cb561ad1"),
    unsplash("photo-1567620832903-9fc6debc209f"),
    unsplash("photo-1569058242253-92a9c755a0ec"),
    unsplash("photo-1529042410759-befb1204b468"),
    unsplash("photo-1626777552726-4a6b54c97e46"),
    unsplash("photo-1606755962773-d324e0a13086"),
    unsplash("photo-1585937421612-70a008356fbe"),
    unsplash("photo-1544025162-d76694265947")
  ],
  "Momo & Newari": [
    unsplash("photo-1626777552726-4a6b54c97e46"),
    unsplash("photo-1541696432-82c6da8ce7bf"),
    unsplash("photo-1601050690597-df0568f70950"),
    unsplash("photo-1529042410759-befb1204b468"),
    unsplash("photo-1529692236671-f1f6cf9683ba"),
    unsplash("photo-1546833999-b9f581a1996d"),
    unsplash("photo-1567188040759-fb8a883dc6d8"),
    unsplash("photo-1555939594-58d7cb561ad1"),
    unsplash("photo-1504674900247-0877df9cc836"),
    unsplash("photo-1543353071-873f17a7a088"),
    unsplash("photo-1598515214211-89d3c73ae83b"),
    unsplash("photo-1603133872878-684f208fb84b")
  ],
  "Curries & Thali": [
    unsplash("photo-1546833999-b9f581a1996d"),
    unsplash("photo-1585937421612-70a008356fbe"),
    unsplash("photo-1567188040759-fb8a883dc6d8"),
    unsplash("photo-1598515214211-89d3c73ae83b"),
    unsplash("photo-1604908176997-125f25cc6f3d"),
    unsplash("photo-1464306076886-debca5e8a6b0"),
    unsplash("photo-1504674900247-0877df9cc836"),
    unsplash("photo-1543353071-873f17a7a088"),
    unsplash("photo-1603133872878-684f208fb84b"),
    unsplash("photo-1555939594-58d7cb561ad1"),
    unsplash("photo-1642821373181-696a54913e93"),
    unsplash("photo-1562967914-608f82629710")
  ],
  "Fast Food & Snacks": [
    unsplash("photo-1568901346375-23c9450c58cd"),
    unsplash("photo-1550547660-d9450f859349"),
    unsplash("photo-1604382355076-af4b0eb60143"),
    unsplash("photo-1513104890138-7c749659a591"),
    unsplash("photo-1593560708920-61dd98c46a4e"),
    unsplash("photo-1528735602780-2552fd46c7af"),
    unsplash("photo-1601050690597-df0568f70950"),
    unsplash("photo-1571091718767-18b5b1457add"),
    unsplash("photo-1541592106381-b31e9677c0e5"),
    unsplash("photo-1562967916-eb82221dfb36"),
    unsplash("photo-1555126634-323283e090fa"),
    unsplash("photo-1544025162-d76694265947")
  ],
  Breads: [
    unsplash("photo-1586190848861-99aa4a171e90"),
    unsplash("photo-1598373182133-52452f7691ef"),
    unsplash("photo-1509440159596-0249088772ff"),
    unsplash("photo-1549931319-a545dcf3bc73"),
    unsplash("photo-1608198093002-ad4e005484ec"),
    unsplash("photo-1604908176997-125f25cc6f3d"),
    unsplash("photo-1567188040759-fb8a883dc6d8"),
    unsplash("photo-1585937421612-70a008356fbe"),
    unsplash("photo-1543353071-873f17a7a088"),
    unsplash("photo-1504674900247-0877df9cc836"),
    unsplash("photo-1555939594-58d7cb561ad1"),
    unsplash("photo-1464306076886-debca5e8a6b0")
  ],
  "Drinks & Dessert": [
    unsplash("photo-1572490122747-3968b75cc699"),
    unsplash("photo-1544145945-f90425340c7e"),
    unsplash("photo-1610970881699-44a5587cabec"),
    unsplash("photo-1551024506-0bccd828d307"),
    unsplash("photo-1578985545062-69928b1d9587"),
    unsplash("photo-1565958011703-44f9829ba187"),
    unsplash("photo-1587314168485-3236d6710814"),
    unsplash("photo-1505250469679-203ad9ced0cb"),
    unsplash("photo-1513558161293-cdaf765ed2fd"),
    unsplash("photo-1523362628745-0c100150b504"),
    unsplash("photo-1551024601-bec78aea704b"),
    unsplash("photo-1499638673689-79a0b5115d87")
  ],
  "Chinese & Continental": [
    unsplash("photo-1612929633738-8fe44f7ec841"),
    unsplash("photo-1555126634-323283e090fa"),
    unsplash("photo-1563379926898-05f4575a45d8"),
    unsplash("photo-1621996346565-e3dbc646d9a9"),
    unsplash("photo-1512621776951-a57141f2eefd"),
    unsplash("photo-1540189549336-e6e99c3679fe"),
    unsplash("photo-1528735602780-2552fd46c7af"),
    unsplash("photo-1603133872878-684f208fb84b"),
    unsplash("photo-1543353071-873f17a7a088"),
    unsplash("photo-1504674900247-0877df9cc836"),
    unsplash("photo-1464306076886-debca5e8a6b0"),
    unsplash("photo-1565299585323-38d6b0865b47")
  ],
  "Street Favorites": [
    unsplash("photo-1529692236671-f1f6cf9683ba"),
    unsplash("photo-1601050690597-df0568f70950"),
    unsplash("photo-1544025162-d76694265947"),
    unsplash("photo-1541592106381-b31e9677c0e5"),
    unsplash("photo-1571091718767-18b5b1457add"),
    unsplash("photo-1550547660-d9450f859349"),
    unsplash("photo-1568901346375-23c9450c58cd"),
    unsplash("photo-1529042410759-befb1204b468"),
    unsplash("photo-1504674900247-0877df9cc836"),
    unsplash("photo-1543353071-873f17a7a088"),
    unsplash("photo-1612929633738-8fe44f7ec841"),
    unsplash("photo-1555126634-323283e090fa")
  ]
};

const catalogSeed = [
  ["Biryani & Rice", ["Chicken Biryani", "Hyderabadi Dum Biryani", "Matka Chicken Biryani", "Mutton Biryani", "Veg Biryani", "Egg Biryani", "Fried Rice", "Jeera Rice", "Chicken Pulao", "Kashmiri Pulao", "Paneer Fried Rice", "Schezwan Rice"]],
  ["Chicken Specials", ["Butter Chicken", "Chicken Tikka Masala", "Tandoori Chicken", "Chicken Tikka", "Fried Chicken", "Chicken Chilli", "Chicken Lollipop", "Chicken 65", "Chicken Momo", "Chicken Wings", "Chicken Korma", "Chicken Sekuwa"]],
  ["Momo & Newari", ["Steam Momo", "Jhol Momo", "Fried Momo", "C-Momo", "Choila", "Buff Sekuwa", "Bara", "Yomari", "Aloo Tama", "Chatamari", "Kachila", "Wai Wai Sadeko"]],
  ["Curries & Thali", ["Dal Bhat Set", "Mutton Curry", "Fish Curry", "Paneer Butter Masala", "Aloo Gobi", "Chana Masala", "Veg Thali", "Chicken Thali", "Rajma Masala", "Palak Paneer", "Mushroom Curry", "Egg Curry"]],
  ["Fast Food & Snacks", ["Chowmein", "Classic Burger", "Chicken Burger", "Veg Pizza", "Chicken Pizza", "French Fries", "Spring Rolls", "Club Sandwich", "Pani Puri", "Samosa", "Keema Noodles", "Sausage Roll"]],
  ["Breads", ["Butter Naan", "Garlic Naan", "Tandoori Roti", "Lachha Paratha", "Aloo Paratha", "Paneer Kulcha", "Plain Roti", "Cheese Naan", "Chapati", "Puri", "Masala Kulcha", "Methi Paratha"]],
  ["Drinks & Dessert", ["Sweet Lassi", "Masala Tea", "Cold Coffee", "Gulab Jamun", "Kheer", "Vanilla Ice Cream", "Juju Dhau", "Mango Shake", "Lemon Soda", "Rasmalai", "Chocolate Brownie", "Falooda"]],
  ["Chinese & Continental", ["Hakka Noodles", "Manchurian", "Hot Garlic Chicken", "Sizzler", "Pasta Alfredo", "Arrabbiata Pasta", "Fish and Chips", "Grilled Sandwich", "Mushroom Soup", "Chicken Soup", "Caesar Salad", "Garlic Bread"]],
  ["Street Favorites", ["Keema Naan", "Sukuti Sadeko", "Taas Set", "Chana Chatpate", "Aloo Chop", "Sel Roti", "Pork Sekuwa", "Buff Chilli", "Egg Roll", "Kathi Roll", "Spicy Corn", "Peanut Sadeko"]]
];

const restaurants = [
  {
    name: "Aama Ko Bhanchha",
    rating: 4.9,
    distance: 1.4,
    open: true,
    reopen: "7:00 AM",
    discount: 15,
    ends: "2h 15m",
    hygiene: 98,
    specialty: "Momo, thali, and Newari comfort plates",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=82"
  },
  {
    name: "Durbar Biryani House",
    rating: 4.8,
    distance: 2.1,
    open: true,
    reopen: "10:00 AM",
    discount: 10,
    ends: "48m",
    hygiene: 96,
    specialty: "Dum biryani, pulao, and rich curries",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=82"
  },
  {
    name: "Patan Tandoor",
    rating: 4.7,
    distance: 1.9,
    open: true,
    reopen: "9:30 AM",
    discount: 0,
    ends: "",
    hygiene: 94,
    specialty: "Tandoori chicken, naan, and grilled sekuwa",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=82"
  },
  {
    name: "Thamel Spice Kitchen",
    rating: 4.6,
    distance: 3.8,
    open: true,
    reopen: "11:00 AM",
    discount: 20,
    ends: "1h 02m",
    hygiene: 92,
    specialty: "Street snacks, rolls, and spicy Indo-Chinese",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=82"
  },
  {
    name: "Bhaktapur Comfort Meals",
    rating: 4.5,
    distance: 5.2,
    open: false,
    reopen: "5:30 PM",
    discount: 12,
    ends: "today",
    hygiene: 90,
    specialty: "Juju dhau, yomari, thali, and warm snacks",
    image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=82"
  },
  {
    name: "New Road Quick Bites",
    rating: 4.4,
    distance: 2.6,
    open: false,
    reopen: "8:00 AM",
    discount: 0,
    ends: "",
    hygiene: 88,
    specialty: "Burgers, fries, pizzas, and cold drinks",
    image: "https://images.unsplash.com/photo-1564759224907-65b945ff0e84?auto=format&fit=crop&w=900&q=82"
  }
];

const deliveryModes = [
  { id: "walk", label: "Walk", icon: "W", price: 35, eta: 42, maxKm: 1.8 },
  { id: "cycle", label: "Cycle", icon: "C", price: 55, eta: 30, maxKm: 4 },
  { id: "bike", label: "Bike-Scooter", icon: "B", price: 85, eta: 22, maxKm: 12 },
  { id: "car", label: "Car", icon: "A", price: 130, eta: 28, maxKm: 25 }
];

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("fastfood-cart") || "[]");
  } catch {
    return [];
  }
}

const state = {
  selectedCategory: "All",
  selectedFilter: "all",
  search: "",
  selectedDish: null,
  cart: loadCart(),
  wallet: 2480,
  routeKm: 3.2
};

const pageParams = new URLSearchParams(window.location.search);
if (pageParams.get("q")) state.search = pageParams.get("q").trim();
if (pageParams.get("category")) state.selectedCategory = pageParams.get("category");

function photoForDish(category, index) {
  const pool = categoryPhotoPools[category] || [fallbackImages.default];
  return pool[index % pool.length];
}

function escapeSvgText(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function placeholderForDish(name, category, categoryIndex, index) {
  const palettes = [
    ["#4f1720", "#e63946", "#ffb703"],
    ["#0f8b6f", "#00a6fb", "#fff5df"],
    ["#6d214f", "#e24a2d", "#ffd166"],
    ["#1f1715", "#0f8b6f", "#ffb703"]
  ];
  const [base, accent, light] = palettes[(categoryIndex + index) % palettes.length];
  const safeName = escapeSvgText(name);
  const safeCategory = escapeSvgText(category);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 650">
      <rect width="900" height="650" fill="${base}"/>
      <path d="M0 460 C180 390 250 560 420 480 C620 388 690 310 900 370 L900 650 L0 650 Z" fill="${accent}"/>
      <circle cx="675" cy="180" r="118" fill="${light}" opacity="0.94"/>
      <circle cx="675" cy="180" r="78" fill="${base}" opacity="0.12"/>
      <rect x="70" y="78" width="120" height="10" rx="5" fill="${light}"/>
      <text x="70" y="235" fill="#fffefa" font-family="Arial, sans-serif" font-size="58" font-weight="800">${safeName}</text>
      <text x="72" y="300" fill="${light}" font-family="Arial, sans-serif" font-size="28" font-weight="700">${safeCategory}</text>
      <text x="72" y="356" fill="#fffefa" opacity="0.78" font-family="Arial, sans-serif" font-size="24">Fresh kitchen photo coming soon</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const usedPhotoUrls = new Set();

const catalog = catalogSeed.flatMap(([category, names], categoryIndex) =>
  names.map((name, index) => {
    const price = 150 + ((categoryIndex * 37 + index * 29) % 390);
    const nonVeg = /Chicken|Mutton|Egg|Fish|Buff|Pork|Keema|Sausage|Kachila|Sukuti|Taas/i.test(name);
    const veg = !nonVeg;
    const spicy = /Chilli|Tandoori|Schezwan|Sadeko|Taas|Sekuwa|Hot|Masala|Spicy|Jhol|C-Momo|Chatpate/i.test(name);
    const placeholder = placeholderForDish(name, category, categoryIndex, index);
    const photo = photoForDish(category, index);
    const image = usedPhotoUrls.has(photo) ? placeholder : photo;
    usedPhotoUrls.add(image);
    return {
      id: `${categoryIndex}-${index}`,
      name,
      category,
      image,
      placeholder,
      price,
      rating: (4.25 + ((index + categoryIndex) % 7) / 10).toFixed(1),
      description: `${name} prepared fresh with ${spicy ? "bright spice" : "balanced flavor"}, local-style comfort, and fast delivery.`,
      veg,
      spicy,
      calories: 280 + ((index * 43) % 420)
    };
  })
);

const selectors = {
  categoryStrip: document.querySelector("#categoryStrip"),
  foodGrid: document.querySelector("#foodGrid"),
  itemPanel: document.querySelector("#itemPanel"),
  selectedDishName: document.querySelector("#selectedDishName"),
  selectedDishMeta: document.querySelector("#selectedDishMeta"),
  skeletonGrid: document.querySelector("#skeletonGrid"),
  restaurantGrid: document.querySelector("#restaurantGrid"),
  restaurantDirectory: document.querySelector("#restaurantDirectory"),
  dishDetail: document.querySelector("#dishDetail"),
  dishRestaurantGrid: document.querySelector("#dishRestaurantGrid"),
  searchForm: document.querySelector("#searchForm"),
  searchInput: document.querySelector("#searchInput"),
  cartToggle: document.querySelector("#cartToggle"),
  cartDrawer: document.querySelector("#cartDrawer"),
  cartClose: document.querySelector("#cartClose"),
  cartCount: document.querySelector("#cartCount"),
  cartItems: document.querySelector("#cartItems"),
  cartEmpty: document.querySelector("#cartEmpty"),
  subtotal: document.querySelector("#subtotal"),
  pointsEarned: document.querySelector("#pointsEarned"),
  checkoutButton: document.querySelector("#checkoutButton"),
  deliveryModes: document.querySelector("#deliveryModes"),
  walletModal: document.querySelector("#walletModal"),
  ratingModal: document.querySelector("#ratingModal"),
  walletOpen: document.querySelector("#walletOpen"),
  payButton: document.querySelector("#payButton"),
  toast: document.querySelector("#toast"),
  statusList: document.querySelector("#statusList"),
  ratingStack: document.querySelector("#ratingStack"),
  discountTimer: document.querySelector("#discountTimer")
};

function currency(value) {
  return `Rs. ${value.toLocaleString("en-NP")}`;
}

function saveCart() {
  localStorage.setItem("fastfood-cart", JSON.stringify(state.cart));
}

function setActiveNav() {
  const page = document.body.dataset.page || "home";
  document.querySelectorAll(".main-nav a").forEach(link => {
    const target = link.getAttribute("href") || "";
    const isActive = (page === "home" && target.includes("index")) || target.includes(`${page}.html`);
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
  });
}

function renderCategories() {
  if (!selectors.categoryStrip) return;
  const categories = ["All", ...catalogSeed.map(([category]) => category)];
  selectors.categoryStrip.innerHTML = categories.map(category => `
    <button class="category-pill ${state.selectedCategory === category ? "active" : ""}" type="button" data-category="${category}">
      ${category}
    </button>
  `).join("");
}

function getFilteredCatalog() {
  return catalog.filter(item => {
    const matchesCategory = state.selectedCategory === "All" || item.category === state.selectedCategory;
    const query = state.search.toLowerCase();
    const matchesSearch = !query || item.name.toLowerCase().includes(query) || item.category.toLowerCase().includes(query);
    const matchesFilter =
      state.selectedFilter === "all" ||
      (state.selectedFilter === "veg" && item.veg) ||
      (state.selectedFilter === "nonveg" && !item.veg) ||
      (state.selectedFilter === "spicy" && item.spicy) ||
      (state.selectedFilter === "under300" && item.price < 300);
    return matchesCategory && matchesSearch && matchesFilter;
  });
}

function foodCard(item) {
  return `
    <article class="food-card reveal visible" data-id="${item.id}">
      <a class="food-photo-link" href="dish.html?id=${encodeURIComponent(item.id)}" aria-label="Open ${item.name}">
        <img src="${item.image}" alt="${item.name}" loading="lazy" data-fallback="${item.placeholder}" onerror="this.onerror=null;this.src=this.dataset.fallback" />
      </a>
      <div class="food-body">
        <div class="food-title-row">
          <h3>${item.name}</h3>
          <strong>${currency(item.price)}</strong>
        </div>
        <p>${item.description}</p>
        <div class="tag-row">
          <span class="tag">${item.category}</span>
          <span class="tag">${item.veg ? "Veg" : "Non-veg"}</span>
          ${item.spicy ? `<span class="tag hot">Spicy</span>` : ""}
          <span class="tag">${item.calories} cal</span>
        </div>
        <div class="food-actions">
          <button class="ghost-button" type="button" data-view="${item.id}">View kitchens</button>
          <button class="primary-button" type="button" data-add="${item.id}">Add</button>
        </div>
      </div>
    </article>
  `;
}

function renderFood() {
  if (!selectors.foodGrid) return;
  const items = getFilteredCatalog();
  const limit = Number(selectors.foodGrid.dataset.limit || 48);
  selectors.foodGrid.innerHTML = items.length
    ? items.slice(0, limit).map(foodCard).join("")
    : `<div class="empty-state">No dishes matched that search. Try momo, biryani, curry, pizza, or thali.</div>`;
}

function sortedRestaurants() {
  return [...restaurants].sort((a, b) => {
    const rankA = (a.open ? 0 : 4) + (a.discount ? 0 : 1);
    const rankB = (b.open ? 0 : 4) + (b.discount ? 0 : 1);
    return rankA - rankB || b.rating - a.rating || a.distance - b.distance;
  });
}

function restaurantCards(item = null) {
  return sortedRestaurants().map(place => {
    const price = item ? Math.max(120, item.price - Math.round(item.price * (place.discount / 100))) : null;
    return `
      <article class="restaurant-card ${place.open ? "" : "closed"}">
        <img class="restaurant-photo" src="${place.image}" alt="${place.name} interior" loading="lazy" />
        <div class="restaurant-card-body">
          <div class="restaurant-top">
            <div>
              <h3>${place.name}</h3>
              <p>${place.specialty}</p>
              <p>${place.distance} km | ${place.rating} rating | hygiene ${place.hygiene}%</p>
            </div>
            <span class="status-badge ${place.open ? "open" : "closed"}">${place.open ? "Open" : `Closed until ${place.reopen}`}</span>
          </div>
          <div class="tag-row">
            ${place.discount ? `<span class="discount-badge">${place.discount}% off | ${place.ends}</span>` : `<span class="tag">Verified kitchen</span>`}
            ${item ? `<span class="tag">${currency(price)}</span>` : `<span class="tag">FastFood partner</span>`}
          </div>
          ${
            item
              ? `<button class="primary-button full" type="button" data-add="${item.id}" ${place.open ? "" : "disabled"}>${place.open ? "Order from here" : "Ordering paused"}</button>`
              : `<a class="primary-button full link-button" href="menu.html">Open menu</a>`
          }
        </div>
      </article>
    `;
  }).join("");
}

function openDish(item) {
  if (!item) return;
  window.location.href = `dish.html?id=${encodeURIComponent(item.id)}`;
}

function renderDishPage() {
  if (!selectors.dishDetail || !selectors.dishRestaurantGrid) return;
  const requestedId = pageParams.get("id");
  const item = catalog.find(dish => dish.id === requestedId) || catalog[0];
  state.selectedDish = item;
  document.title = `${item.name} | FastFood Nepal`;
  selectors.dishDetail.innerHTML = `
    <div class="dish-copy">
      <p class="eyebrow">${item.category}</p>
      <h1>${item.name}</h1>
      <p>${item.description} Compare kitchens, discounts, and open status before ordering.</p>
      <div class="quick-stats" aria-label="Dish highlights">
        <span><strong>${currency(item.price)}</strong> average</span>
        <span><strong>${item.rating}</strong> dish rating</span>
        <span><strong>${item.calories}</strong> calories</span>
      </div>
      <div class="hero-actions">
        <button class="primary-button" type="button" data-add="${item.id}">Add to cart</button>
        <a class="ghost-button link-button" href="menu.html">Back to menu</a>
      </div>
    </div>
    <img src="${item.image}" alt="${item.name}" data-fallback="${item.placeholder}" onerror="this.onerror=null;this.src=this.dataset.fallback" />
  `;
  selectors.dishRestaurantGrid.innerHTML = restaurantCards(item);
}

function renderRestaurantDirectory() {
  if (!selectors.restaurantDirectory) return;
  selectors.restaurantDirectory.innerHTML = restaurantCards();
}

function openDishPanel(item) {
  if (!selectors.itemPanel || !selectors.restaurantGrid || !item) {
    openDish(item);
    return;
  }

  state.selectedDish = item;
  selectors.itemPanel.classList.remove("hidden");
  selectors.selectedDishName.textContent = `${item.name} near you`;
  selectors.selectedDishMeta.textContent = `${item.category} | ${currency(item.price)} average | sorted by discount, open status, rating, and distance.`;
  selectors.skeletonGrid.classList.add("active");
  selectors.restaurantGrid.classList.add("loading");
  selectors.restaurantGrid.innerHTML = "";
  selectors.itemPanel.scrollIntoView({ behavior: "smooth", block: "start" });

  window.setTimeout(() => {
    selectors.skeletonGrid.classList.remove("active");
    selectors.restaurantGrid.classList.remove("loading");
    selectors.restaurantGrid.innerHTML = restaurantCards(item);
  }, 420);
}

function addToCart(item, sourceButton) {
  if (!item) return;
  const existing = state.cart.find(line => line.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...item, qty: 1 });
  }
  saveCart();
  renderCart();
  flyToCart(item.image, sourceButton);
  if (selectors.cartToggle) {
    selectors.cartToggle.classList.remove("bump");
    void selectors.cartToggle.offsetWidth;
    selectors.cartToggle.classList.add("bump");
  }
  showToast(`${item.name} added to cart`);
}

function flyToCart(image, sourceButton) {
  if (!sourceButton || !selectors.cartToggle) return;
  const start = sourceButton.getBoundingClientRect();
  const end = selectors.cartToggle.getBoundingClientRect();
  const clone = document.createElement("img");
  clone.src = image;
  clone.alt = "";
  clone.className = "fly-clone";
  clone.style.left = `${start.left + start.width / 2 - 32}px`;
  clone.style.top = `${start.top + start.height / 2 - 32}px`;
  document.body.appendChild(clone);
  requestAnimationFrame(() => {
    clone.style.transform = `translate(${end.left - start.left}px, ${end.top - start.top}px) scale(.25)`;
    clone.style.opacity = "0";
  });
  window.setTimeout(() => clone.remove(), 680);
}

function renderCart() {
  if (!selectors.cartCount || !selectors.subtotal || !selectors.pointsEarned || !selectors.cartItems || !selectors.cartEmpty) return;
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const total = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  selectors.cartCount.textContent = totalQty;
  selectors.subtotal.textContent = currency(total);
  selectors.pointsEarned.textContent = Math.floor(total / 10);
  selectors.cartEmpty.style.display = state.cart.length ? "none" : "grid";
  selectors.cartItems.innerHTML = state.cart.map(item => `
    <div class="cart-line">
      <img src="${item.image}" alt="${item.name}" data-fallback="${item.placeholder || fallbackImages.default}" onerror="this.onerror=null;this.src=this.dataset.fallback" />
      <div>
        <h4>${item.name}</h4>
        <span>${item.qty} x ${currency(item.price)}</span>
      </div>
      <strong>${currency(item.qty * item.price)}</strong>
    </div>
  `).join("");
}

function renderDeliveryModes(selected = "bike") {
  if (!selectors.deliveryModes) return;
  selectors.deliveryModes.innerHTML = deliveryModes.map(mode => {
    const disabled = state.routeKm > mode.maxKm;
    return `
      <button class="mode-card ${selected === mode.id ? "selected" : ""} ${disabled ? "disabled" : ""}" type="button" data-mode="${mode.id}">
        <span class="mode-icon">${mode.icon}</span>
        <h3>${mode.label}</h3>
        <p>${mode.eta} min | ${currency(mode.price)}</p>
        <small>${disabled ? "Too far for this route" : `${mode.maxKm} km max`}</small>
      </button>
    `;
  }).join("");
}

function renderTracking() {
  if (!selectors.statusList) return;
  const statuses = ["Order confirmed", "Being prepared", "Rider picked up", "On the way", "Delivered"];
  selectors.statusList.innerHTML = statuses.map((status, index) => `
    <li>
      <strong>${status}</strong>
      <span>${new Date(Date.now() + index * 7 * 60000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
    </li>
  `).join("");
}

function renderRatings() {
  if (!selectors.ratingStack) return;
  const rows = ["Food rating", "Restaurant rating", "Rider rating"];
  selectors.ratingStack.innerHTML = rows.map(row => `
    <div class="rating-row">
      <strong>${row}</strong>
      <span class="stars" aria-label="5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
    </div>
  `).join("");
}

function openModal(modal) {
  if (!modal) return;
  modal.classList.add("open");
  document.body.classList.add("modal-open");
}

function closeModals() {
  document.querySelectorAll(".modal-backdrop").forEach(modal => modal.classList.remove("open"));
  document.body.classList.remove("modal-open");
}

function showToast(message) {
  if (!selectors.toast) return;
  selectors.toast.textContent = message;
  selectors.toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => selectors.toast.classList.remove("show"), 2200);
}

function startTimer() {
  if (!selectors.discountTimer) return;
  let seconds = 8100;
  window.setInterval(() => {
    seconds = Math.max(0, seconds - 1);
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    selectors.discountTimer.textContent = `${h}:${m}:${s}`;
  }, 1000);
}

function setupReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: .14 });
  document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
}

document.addEventListener("click", event => {
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    state.selectedCategory = categoryButton.dataset.category;
    renderCategories();
    renderFood();
  }

  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) {
    state.selectedFilter = filterButton.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(button => button.classList.toggle("active", button === filterButton));
    renderFood();
  }

  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    const item = catalog.find(dish => dish.id === viewButton.dataset.view);
    openDish(item);
  }

  const addButton = event.target.closest("[data-add]");
  if (addButton && !addButton.disabled) {
    const item = catalog.find(dish => dish.id === addButton.dataset.add);
    addToCart(item, addButton);
  }

  const modeButton = event.target.closest("[data-mode]");
  if (modeButton) {
    renderDeliveryModes(modeButton.dataset.mode);
  }

  if (event.target.matches("[data-close-modal]") || event.target.classList.contains("modal-backdrop")) {
    closeModals();
  }
});

if (selectors.searchInput && state.search) selectors.searchInput.value = state.search;

if (selectors.searchForm) {
  selectors.searchForm.addEventListener("submit", event => {
    event.preventDefault();
    const query = selectors.searchInput ? selectors.searchInput.value.trim() : "";
    if (document.body.dataset.page === "menu") {
      state.search = query;
      renderFood();
      document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = query ? `menu.html?q=${encodeURIComponent(query)}` : "menu.html";
    }
  });
}

if (selectors.cartToggle) {
  selectors.cartToggle.addEventListener("click", () => {
    selectors.cartDrawer?.classList.add("open");
    document.body.classList.add("drawer-open");
  });
}

if (selectors.cartClose) {
  selectors.cartClose.addEventListener("click", () => {
    selectors.cartDrawer?.classList.remove("open");
    document.body.classList.remove("drawer-open");
  });
}

if (selectors.walletOpen) {
  selectors.walletOpen.addEventListener("click", () => openModal(selectors.walletModal));
}

if (selectors.checkoutButton) {
  selectors.checkoutButton.addEventListener("click", () => {
    if (!state.cart.length) {
      showToast("Add at least one dish before checkout");
      return;
    }
    openModal(selectors.walletModal);
  });
}

if (selectors.payButton) {
  selectors.payButton.addEventListener("click", () => {
    selectors.payButton.classList.add("loading");
    window.setTimeout(() => {
      selectors.payButton.classList.remove("loading");
      closeModals();
      state.cart = [];
      saveCart();
      renderCart();
      selectors.cartDrawer?.classList.remove("open");
      document.body.classList.remove("drawer-open");
      showToast("Payment confirmed. Tracking started.");
      window.setTimeout(() => {
        window.location.href = "tracking.html";
      }, 900);
    }, 900);
  });
}

document.querySelectorAll(".payment-option").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".payment-option").forEach(option => option.classList.remove("selected"));
    button.classList.add("selected");
  });
});

setActiveNav();
renderCategories();
renderFood();
renderCart();
renderDeliveryModes();
renderTracking();
renderRatings();
renderRestaurantDirectory();
renderDishPage();
startTimer();
setupReveal();
