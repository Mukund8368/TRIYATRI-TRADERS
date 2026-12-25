/* ==========================================================================
   TRIYATRI-TRADERS - PRODUCT CATALOG, RENDERING, FILTERING & SORTING (products.js)
   20 Realistic Products with Real Photography (Local-first + Verified Fallback)
   ========================================================================== */

window.CATALOG_PRODUCTS = [
  {
    id: 1,
    name: "Sony WH-1000XM5 Noise Canceling Headphones",
    category: "Electronics",
    brand: "Sony",
    price: 24990,
    originalPrice: 29990,
    rating: 4.8,
    reviews: 342,
    stock: 18,
    badge: "trending",
    image: "assets/images/products/prod-01.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    description:
      "Industry-leading active noise cancellation with 30-hour battery life and crystal-clear hands-free calling.",
  },
  {
    id: 2,
    name: "Apple Watch Series 9 GPS (45mm)",
    category: "Electronics",
    brand: "Apple",
    price: 41900,
    originalPrice: 44900,
    rating: 4.9,
    reviews: 518,
    stock: 12,
    badge: "bestseller",
    image: "assets/images/products/prod-02.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
    description:
      "Brighter Always-On Retina display, S9 SiP chip, advanced health sensors, and precision workout tracking.",
  },
  {
    id: 3,
    name: "Minimalist Leather Chronograph Watch",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 4,
    name: "Nike Air Max Pulse Running Sneakers",
    category: "Footwear",
    brand: "Nike",
    price: 11995,
    originalPrice: 13995,
    rating: 4.7,
    reviews: 276,
    stock: 14,
    badge: "bestseller",
    image: "assets/images/products/prod-04.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    description:
      "Point-loaded Air cushioning and breathable mesh upper engineered for responsive everyday comfort.",
  },
  {
    id: 5,
    name: "Urban Classic Cotton Trench Coat",
    category: "Fashion",
    brand: "H&M",
    price: 3999,
    originalPrice: 5499,
    rating: 4.5,
    reviews: 129,
    stock: 20,
    badge: "new",
    image: "assets/images/products/prod-05.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=800&q=80",
    description:
      "Tailored mid-length trench coat in water-repellent twill with belted waist and storm flap detailing.",
  },
  {
    id: 6,
    name: "Portable Bluetooth Speaker Pro 20W",
    category: "Electronics",
    brand: "JBL",
    price: 5499,
    originalPrice: 7999,
    rating: 4.6,
    reviews: 410,
    stock: 30,
    badge: "trending",
    image: "assets/images/products/prod-06.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
    description:
      "IP67 waterproof and dustproof outdoor speaker delivering punchy bass and 12 hours of nonstop playtime.",
  },
  {
    id: 7,
    name: "Polarized Aviator UV400 Sunglasses",
    category: "Accessories",
    brand: "Ray-Ban",
    price: 6290,
    originalPrice: 8590,
    rating: 4.8,
    reviews: 215,
    stock: 19,
    badge: "bestseller",
    image: "assets/images/products/prod-07.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
    description:
      "Lightweight gold-tone metal frame with polarized green G-15 lenses for complete UV400 glare protection.",
  },
  {
    id: 8,
    name: "Organic Vitamin C Glow Serum (30ml)",
    category: "Beauty",
    brand: "Minimalist",
    price: 699,
    originalPrice: 899,
    rating: 4.7,
    reviews: 640,
    stock: 45,
    badge: "bestseller",
    image: "assets/images/products/prod-08.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    description:
      "Stabilized 16% Vitamin C serum with Vitamin E & Ferulic Acid for visibly brighter, even-toned skin.",
  },
  {
    id: 9,
    name: "Nordic Ceramic Matte Vase Set",
    category: "Home Decor",
    brand: "VelaHome",
    price: 1899,
    originalPrice: 2499,
    rating: 4.6,
    reviews: 98,
    stock: 22,
    badge: "new",
    image: "assets/images/products/prod-09.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=800&q=80",
    description:
      "Handcrafted set of 3 minimalist matte stoneware vases ideal for pampas grass and modern interiors.",
  },
  {
    id: 10,
    name: "Canon EOS Mirrorless 4K Camera Kit",
    category: "Electronics",
    brand: "Canon",
    price: 58990,
    originalPrice: 64990,
    rating: 4.9,
    reviews: 164,
    stock: 7,
    badge: "trending",
    image: "assets/images/products/prod-10.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    description:
      "24.2MP APS-C sensor with dual-pixel autofocus and 18-45mm kit lens for creators and travelers.",
  },
  {
    id: 11,
    name: "Handcrafted Leather Weekender Duffle Bag",
    category: "Accessories",
    brand: "Hidekraft",
    price: 4599,
    originalPrice: 6999,
    rating: 4.7,
    reviews: 156,
    stock: 11,
    badge: "trending",
    image: "assets/images/products/prod-11.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    description:
      "Full-grain vintage leather travel bag with reinforced brass zippers and detachable padded shoulder strap.",
  },
  {
    id: 12,
    name: "Women’s Tailored Denim Jacket",
    category: "Fashion",
    brand: "Levi’s",
    price: 2999,
    originalPrice: 4299,
    rating: 4.5,
    reviews: 204,
    stock: 27,
    badge: "offer",
    image: "assets/images/products/prod-12.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=800&q=80",
    description:
      "100% cotton trucker silhouette with vintage medium wash, chest flap pockets, and adjustable waist tabs.",
  },
  {
    id: 13,
    name: "Suede Chelsea Ankle Boots",
    category: "Footwear",
    brand: "Woodland",
    price: 4895,
    originalPrice: 6495,
    rating: 4.6,
    reviews: 112,
    stock: 16,
    badge: "new",
    image: "assets/images/products/prod-13.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80",
    description:
      "Water-resistant genuine suede upper with elastic side gussets and cushioned anti-slip rubber outsole.",
  },
  {
    id: 14,
    name: "Aromatherapy Soy Wax Candle Trio",
    category: "Home Decor",
    brand: "VelaHome",
    price: 1299,
    originalPrice: 1799,
    rating: 4.8,
    reviews: 289,
    stock: 38,
    badge: "offer",
    image: "assets/images/products/prod-14.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80",
    description:
      "Clean-burning natural soy wax candles infused with Sandalwood, Vanilla Bean, and Fresh Lavender.",
  },
  {
    id: 15,
    name: "Wireless Mechanical Gaming Keyboard",
    category: "Electronics",
    brand: "Keychron",
    price: 6899,
    originalPrice: 8499,
    rating: 4.8,
    reviews: 192,
    stock: 15,
    badge: "new",
    image: "assets/images/products/prod-15.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    description:
      "Hot-swappable tactile switches with RGB backlighting, Bluetooth 5.1 multi-device pairing, and Mac/Windows support.",
  },
  {
    id: 16,
    name: "Hydrating Botanical Face Moisturizer",
    category: "Beauty",
    brand: "Cetaphil",
    price: 899,
    originalPrice: 1150,
    rating: 4.7,
    reviews: 421,
    stock: 50,
    badge: "offer",
    image: "assets/images/products/prod-16.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
    description:
      "Lightweight non-comedogenic daily cream enriched with hyaluronic acid and ceramides for 24-hour hydration.",
  },
  {
    id: 17,
    name: "Linen Slim-Fit Casual Shirt",
    category: "Fashion",
    brand: "Zara",
    price: 2199,
    originalPrice: 2999,
    rating: 4.4,
    reviews: 147,
    stock: 31,
    badge: "trending",
    image: "assets/images/products/prod-17.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    description:
      "Breathable European flax linen weave designed for crisp smart-casual summer styling.",
  },
  {
    id: 18,
    name: "Modern Brass Architect Desk Lamp",
    category: "Home Decor",
    brand: "VelaHome",
    price: 2499,
    originalPrice: 3499,
    rating: 4.7,
    reviews: 87,
    stock: 21,
    badge: "offer",
    image: "assets/images/products/prod-18.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    description:
      "Adjustable warm-LED task lamp featuring brushed antique brass finish and touch dimmer control.",
  },
  {
    id: 19,
    name: "Luxury Eau De Parfum (100ml)",
    category: "Beauty",
    brand: "Armani",
    price: 5499,
    originalPrice: 6999,
    rating: 4.9,
    reviews: 230,
    stock: 10,
    badge: "bestseller",
    image: "assets/images/products/prod-19.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
    description:
      "Sophisticated woody-amber fragrance with bergamot top notes and long-lasting cedarwood base.",
  },
  {
    id: 20,
    name: "Adidas Ultraboost Light Running Shoes",
    category: "Footwear",
    brand: "Adidas",
    price: 13999,
    originalPrice: 16999,
    rating: 4.8,
    reviews: 315,
    stock: 9,
    badge: "offer",
    image: "assets/images/products/prod-20.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
    description:
      "Ultra-lightweight Boost midsole delivering maximum energy return with snug Primeknit+ upper.",
  },
  {
    id: 21,
    name: "Cute Bookey Flower",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Bookey_Flower_keychain.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 22,
    name: "Cute Little Bubu Keycahin",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Cute_Little_Bubu_Keycahin.jpeg",
  },
  {
    id: 23,
    name: "Cute Duck Keychain",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/product_images/Cute_Duck_Keychain.jpeg",
    fallbackImage:
      "assets/product_images/Cute_Duck_Keychain.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 24,
    name: "Cute Little Minions Keychain",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Cute_Little_Minions_Keychain.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 25,
    name: "Cute Little Octopus Keychain",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Cute_Little_Octopus_Keychain.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 26,
    name: "Cute Little Turtoise Keychain",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Cute_Little_Turtoise_Keychain.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 27,
    name: "Cute Rabbit Keycahin",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Cute_Rabbit_Keycahin.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 28,
    name: "Evill Eye Keychain",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Evill_Eye.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 29,
    name: "Flower Bookey Keychain",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Flower_Bookey_Keychain.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 30,
    name: "Flower Bottle Stylish",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Flower_Bottle_Stylish.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 31,
    name: "Ice Cream Cute Keycahin",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Ice_Cream_Cute_Keycahin.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 32,
    name: "Little Bookey Cute Keycahin",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Little_Bookey_Cute.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 33,
    name: "Little Dck Keychain",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Little_Dck_Keychain.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 34,
    name: "Little Duck Keycahin",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Little_Duck_Keycahin.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 35,
    name: "Little Spider Man Keychain",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Little_Spider_Man_Keychain.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 36,
    name: "Love you Forever Red heart keychain",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Love_you_Forever_Red_heart_keychain.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 37,
    name: "StrawBerry Keychain",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/StrawBerry_Keychain.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 38,
    name: "White Flower Keychain",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/White_Flower_Keychain.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 39,
    name: "Little Cute Camera",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Little Cute Camera.jpg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 40,
    name: "Small Nuts Cute Keycahin",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Small Nuts.jpg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 41,
    name: "Evil-Eye keycahin Mirrored",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Evileye keycahin mirrored.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 42,
    name: "Black Handbag For Women",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Black Handbag For Women.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 43,
    name: "Cute Small Black Purse",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Cute Small Black Purse.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 44,
    name: "Small Purse",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Small Purse.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 45,
    name: "Brown Pocket Purse For Men",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Brown Pocket Purse For Men.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 46,
    name: "Men Leather MultiCards Purse",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Men Leather MultiCards Purse.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 47,
    name: "Small Bag Purse For Men",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Small Bag Purse For Men.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 48,
    name: "Men's Watch Silver",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Men_Watch_Silver.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 49,
    name: "Men's Classic Watch",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Men Classic Watch.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
  {
    id: 50,
    name: "Cute Hair Clips Small",
    category: "Accessories",
    brand: "Fossil",
    price: 7495,
    originalPrice: 9995,
    rating: 4.6,
    reviews: 184,
    stock: 25,
    badge: "new",
    image: "assets/images/products/prod-03.jpg",
    fallbackImage:
      "assets/product_images/Cute Hair Clips Small.jpeg",
    description:
      "Classic tan Italian leather strap paired with a brushed stainless steel case and water resistance up to 50m.",
  },
];

function renderProductCard(product) {
  const discount =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0;
  const wishlist = getWishlist();
  const isWishlisted = wishlist.includes(Number(product.id));

  return `
    <article class="product-card">
      <div class="product-media">
        ${discount > 0 ? `<span class="product-badge">-${discount}%</span>` : product.badge === "new" ? `<span class="product-badge new">NEW</span>` : ""}
        <button class="wishlist-btn ${isWishlisted ? "active" : ""}" onclick="handleToggleWishlist(${product.id}, this)" aria-label="Save to wishlist">
          <i class="fa-solid fa-heart"></i>
        </button>
        <a href="product-details.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy"
               onerror="this.onerror=null;this.src='${product.fallbackImage || APP_CONFIG.FALLBACK_IMAGE}';">
        </a>
      </div>
      <div class="product-body">
        <div class="product-category">${product.category}</div>
        <a href="product-details.html?id=${product.id}" class="product-title">${product.name}</a>
        <div class="product-rating">
          <i class="fa-solid fa-star"></i>
          <strong>${product.rating.toFixed(1)}</strong>
          <span>(${product.reviews})</span>
        </div>
        <div class="product-price-row">
          <span class="price-current">${formatCurrency(product.price)}</span>
          ${product.originalPrice > product.price ? `<span class="price-original">${formatCurrency(product.originalPrice)}</span>` : ""}
        </div>
        <div class="product-actions">
          <button class="btn btn-primary btn-sm" onclick="handleAddToCart(${product.id}, 1)">
            <i class="fa-solid fa-bag-shopping"></i> Add to Cart
          </button>
          <a href="product-details.html?id=${product.id}" class="btn btn-outline btn-sm" aria-label="View Details">
            <i class="fa-regular fa-eye"></i>
          </a>
        </div>
      </div>
    </article>
  `;
}

function initHomepageSections() {
  const trendingEl = document.querySelector("#trendingGrid");
  const bestEl = document.querySelector("#bestsellerGrid");
  const newEl = document.querySelector("#newArrivalsGrid");
  const offersEl = document.querySelector("#specialOffersGrid");

  if (trendingEl) {
    trendingEl.innerHTML = CATALOG_PRODUCTS.filter(
      (p) => p.badge === "trending",
    )
      .slice(0, 4)
      .map(renderProductCard)
      .join("");
  }
  if (bestEl) {
    bestEl.innerHTML = CATALOG_PRODUCTS.filter((p) => p.badge === "bestseller")
      .slice(0, 4)
      .map(renderProductCard)
      .join("");
  }
  if (newEl) {
    newEl.innerHTML = CATALOG_PRODUCTS.filter((p) => p.badge === "new")
      .slice(0, 4)
      .map(renderProductCard)
      .join("");
  }
  if (offersEl) {
    offersEl.innerHTML = CATALOG_PRODUCTS.filter((p) => p.badge === "offer")
      .slice(0, 4)
      .map(renderProductCard)
      .join("");
  }
}

function initShopPage() {
  const grid = document.querySelector("#shopProductGrid");
  if (!grid) return;

  const urlParams = new URLSearchParams(window.location.search);
  const initialSearch = (urlParams.get("search") || "").toLowerCase();
  const initialCategory = urlParams.get("category") || "";

  const categoryChecks = document.querySelectorAll(".js-filter-category");
  const priceRange = document.querySelector("#priceRangeFilter");
  const priceLabel = document.querySelector("#priceRangeLabel");
  const sortSelect = document.querySelector("#sortSelect");
  const resultCount = document.querySelector("#resultCount");
  const resetBtn = document.querySelector("#resetFiltersBtn");

  if (initialCategory) {
    categoryChecks.forEach((cb) => {
      if (cb.value.toLowerCase() === initialCategory.toLowerCase())
        cb.checked = true;
    });
  }

  function applyFilters() {
    let filtered = [...CATALOG_PRODUCTS];

    if (initialSearch) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(initialSearch) ||
          p.category.toLowerCase().includes(initialSearch) ||
          p.brand.toLowerCase().includes(initialSearch),
      );
    }

    const selectedCats = Array.from(categoryChecks)
      .filter((cb) => cb.checked)
      .map((cb) => cb.value);
    if (selectedCats.length > 0) {
      filtered = filtered.filter((p) => selectedCats.includes(p.category));
    }

    if (priceRange) {
      const maxPrice = Number(priceRange.value);
      if (priceLabel) priceLabel.textContent = formatCurrency(maxPrice);
      filtered = filtered.filter((p) => p.price <= maxPrice);
    }

    const sortVal = sortSelect ? sortSelect.value : "featured";
    if (sortVal === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (sortVal === "price-desc") filtered.sort((a, b) => b.price - a.price);
    if (sortVal === "rating") filtered.sort((a, b) => b.rating - a.rating);
    if (sortVal === "newest") filtered.sort((a, b) => b.id - a.id);

    if (resultCount)
      resultCount.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"} found`;

    grid.innerHTML =
      filtered.length > 0
        ? filtered.map(renderProductCard).join("")
        : `<div style="grid-column:1/-1;text-align:center;padding:48px 20px;background:#fff;border-radius:10px;border:1px solid #e2e8f0;">
           <h3>No matching products found</h3>
           <p style="color:#64748b;margin-top:6px;">Try adjusting your price range or category filters.</p>
         </div>`;
  }

  categoryChecks.forEach((cb) => cb.addEventListener("change", applyFilters));
  if (priceRange) priceRange.addEventListener("input", applyFilters);
  if (sortSelect) sortSelect.addEventListener("change", applyFilters);
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      categoryChecks.forEach((cb) => {
        cb.checked = false;
      });
      if (priceRange) priceRange.value = 65000;
      if (sortSelect) sortSelect.value = "featured";
      applyFilters();
    });
  }

  applyFilters();
}

document.addEventListener("DOMContentLoaded", () => {
  initHomepageSections();
  initShopPage();
});
