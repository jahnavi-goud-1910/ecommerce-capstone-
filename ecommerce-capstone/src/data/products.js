// Centralized product data — in a real backend this would come from an API.
// Images use lazy-loaded, responsive Unsplash source URLs sized for performance.

const img = (id, w = 600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

const products = [
  {
    id: "p1",
    name: "Aria Wireless Headphones",
    category: "Audio",
    price: 89.99,
    rating: 4.6,
    image: img("photo-1505740420928-5e560c06d30e"),
    description:
      "Over-ear wireless headphones with active noise cancellation, 30-hour battery life, and plush memory-foam ear cups for all-day comfort.",
    stock: 24,
  },
  {
    id: "p2",
    name: "Pulse Smartwatch",
    category: "Wearables",
    price: 149.0,
    rating: 4.3,
    image: img("photo-1523275335684-37898b6baf30"),
    description:
      "Track heart rate, sleep, and workouts with a vivid AMOLED display and a battery that lasts up to 7 days on a single charge.",
    stock: 12,
  },
  {
    id: "p3",
    name: "Nimbus Backpack",
    category: "Accessories",
    price: 64.5,
    rating: 4.8,
    image: img("photo-1553062407-98eeb64c6a62"),
    description:
      "A weatherproof 22L backpack with a padded 15-inch laptop sleeve, hidden zip pocket, and breathable mesh straps.",
    stock: 40,
  },
  {
    id: "p4",
    name: "Lumen Desk Lamp",
    category: "Home",
    price: 39.99,
    rating: 4.4,
    image: img("photo-1507473885765-e6ed057f782c"),
    description:
      "Adjustable LED desk lamp with 5 brightness levels, USB-C charging port, and a touch-sensitive dimmer.",
    stock: 31,
  },
  {
    id: "p5",
    name: "Stride Running Shoes",
    category: "Footwear",
    price: 110.0,
    rating: 4.5,
    image: img("photo-1542291026-7eec264c27ff"),
    description:
      "Lightweight running shoes with responsive cushioning and a breathable knit upper, built for daily training miles.",
    stock: 18,
  },
  {
    id: "p6",
    name: "Brew Master Coffee Grinder",
    category: "Home",
    price: 54.0,
    rating: 4.2,
    image: img("photo-1495474472287-4d71bcdd2085"),
    description:
      "Conical burr grinder with 18 grind settings, from espresso-fine to French-press coarse, in a brushed steel housing.",
    stock: 9,
  },
  {
    id: "p7",
    name: "Horizon Sunglasses",
    category: "Accessories",
    price: 45.0,
    rating: 4.1,
    image: img("photo-1572635196237-14b3f281503f"),
    description:
      "Polarized UV400 lenses in a lightweight titanium frame, designed for all-day outdoor wear.",
    stock: 27,
  },
  {
    id: "p8",
    name: "Voyager Travel Mug",
    category: "Home",
    price: 22.5,
    rating: 4.7,
    image: img("photo-1517256064527-09c73fc73e38"),
    description:
      "Double-walled stainless steel mug that keeps drinks hot for 6 hours or cold for 12, with a leak-proof lid.",
    stock: 55,
  },
];

export default products;

export const categories = ["All", ...new Set(products.map((p) => p.category))];
