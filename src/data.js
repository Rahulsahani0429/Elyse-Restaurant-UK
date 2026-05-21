// ─── Restaurant Info ───────────────────────────────────────────────────────────
export const restaurantInfo = {
  name: "Kvell Bakery & Cafe",
  tagline: "Where fresh bakery, Indian flavours, and family dining come together in Siwan.",
  description:
    "Experience authentic Indian flavours, premium bakery items, and family dining in the heart of Siwan.",
  rating: 4.6,
  reviews: "75+",
  priceRange: "₹1–₹400 per person",
  category: "Indian Restaurant, Bakery & Cafe",
  address: "Nai Basti, Malviya Nagar, Siwan, Bihar 841226",
  phone: "091131 69939",
  phoneLink: "tel:09113169939",
  whatsapp: "919113169939",
  whatsappMsg: "Hi Kvell Bakery & Cafe, I want to order food or reserve a table.",
  instagram: "https://www.instagram.com",
  reservation: "https://wa.me/919113169939",
  openTime: "Currently closed, opens 10 AM Friday",
  tags: ["Dine-in", "Takeaway", "No-contact delivery"],
  hours: [
    { days: "Friday – Wednesday", time: "10 AM – 10 PM" },
    { days: "Thursday", time: "Closed" }
  ],
  directionsLink:
    "https://maps.google.com/?q=Kvell+Restaurant+and+Bakery+Nai+Basti+Malviya+Nagar+Siwan+Bihar"
};

// ─── Food Image Library (unique, item-specific) ────────────────────────────────
export const foodImages = {
  // Bakery & Desserts
  bakeryHero:     "https://images.unsplash.com/photo-1555507036-ab1e4006aaeb?auto=format&fit=crop&w=1500&q=90",
  cake:           "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
  gulabJamun:     "https://images.unsplash.com/photo-1666537116986-cbe2b68b3a80?auto=format&fit=crop&w=600&q=80",
  iceCream:       "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80",
  // Paneer dishes — all unique
  paneerMasala:   "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80",
  paneerDoPyaza:  "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80",
  paneerButter:   "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
  paneerTikkaM:   "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?auto=format&fit=crop&w=600&q=80",
  shahiPaneer:    "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80",
  matarPaneer:    "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80",
  paneerKofta:    "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80",
  paneerTikka:    "https://images.unsplash.com/photo-1599487405270-87dc462bd8e5?auto=format&fit=crop&w=600&q=80",
  // Veg dishes
  mixVeg:         "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
  vegKolhapuri:   "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80",
  vegKadhai:      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
  vegKofta:       "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=600&q=80",
  vegHandi:       "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=600&q=80",
  mushroom:       "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=600&q=80",
  mushroomPaneer: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80",
  dalFry:         "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80",
  dalTadka:       "https://images.unsplash.com/photo-1505253304499-671c55fb57fe?auto=format&fit=crop&w=600&q=80",
  // Chicken dishes — all unique
  chickenMasala:  "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80",
  chickenCurry:   "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?auto=format&fit=crop&w=600&q=80",
  chickenDoPyaza: "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?auto=format&fit=crop&w=600&q=80",
  chickenHandi:   "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=600&q=80",
  chickenTikkaM:  "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80",
  chickenKadhai:  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
  murghMusallam:  "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=600&q=80",
  // Tandoor
  chickenTikka:   "https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=600&q=80",
  tandooriChicken:"https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=600&q=80",
  tangriKebab:    "https://images.unsplash.com/photo-1599487405270-87dc462bd8e5?auto=format&fit=crop&w=600&q=80",
  hariyaliTikka:  "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
  malaiTikka:     "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=600&q=80",
  mushroomTikka:  "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=600&q=80",
  // Breads
  plainRoti:      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80",
  naan:           "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
  garlicNaan:     "https://images.unsplash.com/photo-1512485800893-b08ec1ea59b1?auto=format&fit=crop&w=600&q=80",
  paratha:        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
  // Rice
  plainRice:      "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80",
  jeeraRice:      "https://images.unsplash.com/photo-1601050690117-76cd9e3c8304?auto=format&fit=crop&w=600&q=80",
  vegPulao:       "https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?auto=format&fit=crop&w=600&q=80",
  biryani:        "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
  // Fallback
  fallback:       "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80"
};

// ─── Images ────────────────────────────────────────────────────────────────────
export const images = {
  hero: foodImages.bakeryHero,
  dining: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=90",
  specialtyPlate: foodImages.cake,
  chef: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1100&q=90", // baker
  menuPlate: foodImages.chickenCurry,
  contact: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1100&q=90"
};

// ─── Banners ───────────────────────────────────────────────────────────────────
export const banners = {
  home: [foodImages.bakeryHero, images.dining, foodImages.chickenCurry],
  about: [images.contact, images.dining, foodImages.bakeryHero],
  menu: [foodImages.cake, foodImages.paneerMasala, foodImages.chickenTikka],
  chef: [images.chef, images.dining, foodImages.bakeryHero],
  portfolio: [images.dining, images.contact, foodImages.cake],
  blogs: [foodImages.bakeryHero, images.dining, images.contact],
  reservation: [images.dining, images.contact, foodImages.bakeryHero],
  contact: [images.contact, images.dining, foodImages.bakeryHero],
  privateDining: [images.dining, images.contact, foodImages.bakeryHero],
  events: [images.dining, images.contact, foodImages.bakeryHero]
};

// ═══════════════════════════════════════════════════════════════
// FULL MENU – Kvell Bakery & Cafe
// ═══════════════════════════════════════════════════════════════
export const rasrajMenu = [
  // ── Non-Veg Main Course ──────────────────────────────────────
  { id: 1,  category: "Non-Veg Main Course", name: "Chicken Masala",           price: "₹240",     desc: "Spicy and flavourful chicken cooked in rich onion-tomato gravy.",               image: foodImages.chickenMasala,  popular: true  },
  { id: 2,  category: "Non-Veg Main Course", name: "Chicken Curry",            price: "₹120/₹240",desc: "Homestyle classic chicken curry with aromatic spices.",                         image: foodImages.chickenCurry,   popular: false },
  { id: 3,  category: "Non-Veg Main Course", name: "Chicken Do Pyaza",         price: "₹240",     desc: "Tender chicken cooked with loads of onions in a rich gravy.",                  image: foodImages.chickenDoPyaza, popular: false },
  { id: 4,  category: "Non-Veg Main Course", name: "Chicken Handi",            price: "₹240",     desc: "Slow-cooked chicken in an earthen pot with a creamy, spiced gravy.",          image: foodImages.chickenHandi,   popular: false },
  { id: 5,  category: "Non-Veg Main Course", name: "Chicken Tikka Masala",     price: "₹230",     desc: "Roasted chicken tikka in a creamy, spiced tomato sauce.",                      image: foodImages.chickenTikkaM,  popular: true  },
  { id: 6,  category: "Non-Veg Main Course", name: "Chicken Kadhai",           price: "₹220",     desc: "Spicy chicken stir-fried with bell peppers in a kadhai.",                      image: foodImages.chickenKadhai,  popular: false },
  { id: 7,  category: "Non-Veg Main Course", name: "Murgh Musallam",           price: "₹700",     desc: "Whole chicken roasted and slow-cooked in a rich Mughlai gravy.",              image: foodImages.murghMusallam,  popular: false },

  // ── Veg Main Course ──────────────────────────────────────────
  { id: 8,  category: "Veg Main Course",     name: "Paneer Masala",            price: "₹220",     desc: "Classic paneer in a spiced tomato and onion gravy.",                          image: foodImages.paneerMasala,   popular: true  },
  { id: 9,  category: "Veg Main Course",     name: "Paneer Do Pyaza",          price: "₹240",     desc: "Soft paneer cubes cooked with plenty of onions.",                             image: foodImages.paneerDoPyaza,  popular: false },
  { id: 10, category: "Veg Main Course",     name: "Paneer Butter Masala",     price: "₹240",     desc: "Rich and creamy paneer curry in a buttery tomato gravy.",                     image: foodImages.paneerButter,   popular: true  },
  { id: 11, category: "Veg Main Course",     name: "Paneer Tikka Masala",      price: "₹240",     desc: "Grilled paneer chunks simmered in a spiced masala.",                          image: foodImages.paneerTikkaM,   popular: false },
  { id: 12, category: "Veg Main Course",     name: "Shahi Paneer",             price: "₹260",     desc: "Royal paneer dish with a sweet and creamy cashew gravy.",                     image: foodImages.shahiPaneer,    popular: true  },
  { id: 13, category: "Veg Main Course",     name: "Matar Paneer",             price: "₹220",     desc: "Comforting curry of green peas and paneer.",                                  image: foodImages.matarPaneer,    popular: false },
  { id: 14, category: "Veg Main Course",     name: "Paneer Kofta",             price: "₹260",     desc: "Soft paneer dumplings in a rich, smooth gravy.",                             image: foodImages.paneerKofta,    popular: false },
  { id: 15, category: "Veg Main Course",     name: "Mix Veg",                  price: "₹200",     desc: "Assorted seasonal vegetables cooked in a dry spice mix.",                     image: foodImages.mixVeg,         popular: false },
  { id: 16, category: "Veg Main Course",     name: "Veg Kolhapuri",            price: "₹220",     desc: "Spicy and fiery mixed vegetable curry from Kolhapur.",                        image: foodImages.vegKolhapuri,   popular: false },
  { id: 17, category: "Veg Main Course",     name: "Veg Kadhai",               price: "₹220",     desc: "Mixed veggies tossed with bell peppers and kadhai masala.",                   image: foodImages.vegKadhai,      popular: false },
  { id: 18, category: "Veg Main Course",     name: "Veg Kofta",                price: "₹240",     desc: "Fried vegetable dumplings simmered in a flavourful curry.",                   image: foodImages.vegKofta,       popular: false },
  { id: 19, category: "Veg Main Course",     name: "Veg Handi",                price: "₹220",     desc: "Mixed vegetables slow-cooked in a creamy, rich sauce.",                       image: foodImages.vegHandi,       popular: false },
  { id: 20, category: "Veg Main Course",     name: "Mushroom Masala",          price: "₹230",     desc: "Tender mushrooms cooked in a spiced onion-tomato gravy.",                     image: foodImages.mushroom,       popular: false },
  { id: 21, category: "Veg Main Course",     name: "Mushroom Paneer Masala",   price: "₹250",     desc: "A hearty combination of mushrooms and paneer in masala.",                     image: foodImages.mushroomPaneer, popular: false },
  { id: 22, category: "Veg Main Course",     name: "Mushroom Do Pyaza",        price: "₹240",     desc: "Mushrooms cooked with double the onions for a sweet-spicy flavour.",          image: foodImages.mushroom,       popular: false },
  { id: 23, category: "Veg Main Course",     name: "Daal Fry",                 price: "₹150",     desc: "Yellow lentils tempered with ghee, cumin, and garlic.",                       image: foodImages.dalFry,         popular: false },
  { id: 24, category: "Veg Main Course",     name: "Daal Tadka",               price: "₹180",     desc: "Double-tempered yellow lentils for extra smokiness.",                         image: foodImages.dalTadka,       popular: true  },

  // ── Sweets ───────────────────────────────────────────────────
  { id: 25, category: "Sweets",              name: "Ice Cream",                price: "₹50",      desc: "Creamy and refreshing assorted ice cream scoops.",                            image: foodImages.iceCream,       popular: false },
  { id: 26, category: "Sweets",              name: "Gulab Jamun",              price: "₹30",      desc: "Soft, melt-in-the-mouth Indian sweet soaked in sugar syrup.",                 image: foodImages.gulabJamun,     popular: true  },

  // ── Roti & Naan ──────────────────────────────────────────────
  { id: 27, category: "Roti & Naan",         name: "Plain Roti",               price: "₹15",      desc: "Soft whole wheat flatbread cooked in tandoor.",                               image: foodImages.plainRoti,      popular: false },
  { id: 28, category: "Roti & Naan",         name: "Butter Roti",              price: "₹20",      desc: "Tandoori roti brushed with generous butter.",                                 image: foodImages.plainRoti,      popular: false },
  { id: 29, category: "Roti & Naan",         name: "Naan",                     price: "₹35",      desc: "Soft and fluffy refined flour bread baked in tandoor.",                        image: foodImages.naan,           popular: false },
  { id: 30, category: "Roti & Naan",         name: "Butter Naan",              price: "₹40",      desc: "Classic soft naan layered with butter.",                                      image: foodImages.naan,           popular: true  },
  { id: 31, category: "Roti & Naan",         name: "Garlic Naan",              price: "₹50",      desc: "Naan topped with minced garlic and cilantro.",                                image: foodImages.garlicNaan,     popular: true  },
  { id: 32, category: "Roti & Naan",         name: "Butter Garlic Naan",       price: "₹60",      desc: "Garlic naan brushed with extra butter.",                                      image: foodImages.garlicNaan,     popular: false },
  { id: 33, category: "Roti & Naan",         name: "Paneer Paratha",           price: "₹65",      desc: "Stuffed flatbread loaded with spiced paneer filling.",                         image: foodImages.paratha,        popular: false },

  // ── Rice & Pulao ─────────────────────────────────────────────
  { id: 34, category: "Rice & Pulao",        name: "Plain Rice",               price: "₹60",      desc: "Steamed fluffy basmati rice.",                                                image: foodImages.plainRice,      popular: false },
  { id: 35, category: "Rice & Pulao",        name: "Jeera Rice",               price: "₹70",      desc: "Basmati rice tossed with roasted cumin seeds.",                               image: foodImages.jeeraRice,      popular: true  },
  { id: 36, category: "Rice & Pulao",        name: "Veg Pulao",                price: "₹150",     desc: "Fragrant basmati rice cooked with mixed vegetables.",                          image: foodImages.vegPulao,       popular: false },
  { id: 37, category: "Rice & Pulao",        name: "Biryani Rice",             price: "₹120",     desc: "Flavourful spiced biryani rice (without meat/veg chunks).",                    image: foodImages.biryani,        popular: false },

  // ── Tandoor Non-Veg ──────────────────────────────────────────
  { id: 38, category: "Tandoor Non-Veg",     name: "Chicken Tikka Kebab 8pc",  price: "₹220",     desc: "Juicy, spicy roasted chicken chunks from the tandoor.",                       image: foodImages.chickenTikka,   popular: true  },
  { id: 39, category: "Tandoor Non-Veg",     name: "Chicken Tandoori",         price: "₹200/₹350",desc: "Classic bone-in chicken marinated in yogurt and spices.",                      image: foodImages.tandooriChicken,popular: true  },
  { id: 40, category: "Tandoor Non-Veg",     name: "Chicken Tangri Kebab 3pc", price: "₹240",     desc: "Chicken drumsticks marinated and grilled to perfection.",                      image: foodImages.tangriKebab,    popular: false },
  { id: 41, category: "Tandoor Non-Veg",     name: "Chicken Hariyali Tikka 8pc",price: "₹230",    desc: "Chicken chunks in a vibrant mint-coriander marinade.",                         image: foodImages.hariyaliTikka,  popular: false },
  { id: 42, category: "Tandoor Non-Veg",     name: "Chicken Malai Tikka 8pc",  price: "₹250",     desc: "Melt-in-mouth chicken marinated in rich cream and mild spices.",              image: foodImages.malaiTikka,     popular: false },
  { id: 43, category: "Tandoor Non-Veg",     name: "Chicken Malai Tangri Kebab 3pc",price:"₹270", desc: "Creamy, tender chicken drumsticks grilled in tandoor.",                        image: foodImages.tangriKebab,    popular: false },

  // ── Tandoor Veg ──────────────────────────────────────────────
  { id: 44, category: "Tandoor Veg",         name: "Paneer Tikka",             price: "₹220",     desc: "Spiced and tandoor-charred cottage cheese cubes.",                            image: foodImages.paneerTikka,    popular: true  },
  { id: 45, category: "Tandoor Veg",         name: "Paneer Hariyali Tikka",    price: "₹230",     desc: "Paneer marinated in fresh mint and coriander, roasted.",                      image: foodImages.hariyaliTikka,  popular: false },
  { id: 46, category: "Tandoor Veg",         name: "Paneer Malai Tikka",       price: "₹250",     desc: "Creamy, mildly spiced paneer chunks from the tandoor.",                       image: foodImages.malaiTikka,     popular: false },
  { id: 47, category: "Tandoor Veg",         name: "Mushroom Tikka",           price: "₹250",     desc: "Plump mushrooms marinated in spices and charred.",                            image: foodImages.mushroomTikka,  popular: false },
  { id: 48, category: "Tandoor Veg",         name: "Mushroom Malai Tikka",     price: "₹250",     desc: "Mushrooms coated in a creamy marinade and grilled.",                          image: foodImages.mushroomTikka,  popular: false }
];

// ─── Menu categories for filter tabs ──────────────────────────────────────────
export const menuCategories = [
  "All",
  "Non-Veg Main Course",
  "Veg Main Course",
  "Sweets",
  "Roti & Naan",
  "Rice & Pulao",
  "Tandoor Non-Veg",
  "Tandoor Veg"
];

// ─── Legacy menu data (kept for other pages) ──────────────────────────────────
export const menuItems = [
  { name: "Chicken Tikka Masala", desc: "Roasted chicken tikka in a creamy, spiced tomato sauce.", price: "₹230" },
  { name: "Paneer Butter Masala", desc: "Rich and creamy paneer curry in a buttery tomato gravy.", price: "₹240" },
  { name: "Chicken Tandoori", desc: "Classic bone-in chicken marinated in yogurt and spices.", price: "₹350" },
  { name: "Daal Tadka", desc: "Double-tempered yellow lentils for extra smokiness.", price: "₹180" },
  { name: "Butter Garlic Naan", desc: "Garlic naan brushed with extra butter.", price: "₹60" },
  { name: "Chicken Malai Tikka", desc: "Melt-in-mouth chicken marinated in rich cream.", price: "₹250" },
  { name: "Shahi Paneer", desc: "Royal paneer dish with a sweet and creamy cashew gravy.", price: "₹260" },
  { name: "Gulab Jamun", desc: "Soft, melt-in-the-mouth Indian sweet soaked in sugar syrup.", price: "₹30" }
];

export const menuCards = rasrajMenu.filter(m => m.popular).map(item => ({
  category: item.category,
  type: item.category.includes("Non-Veg") ? "Non-Veg" : "Veg",
  name: item.name,
  price: item.price,
  image: item.image,
  desc: item.desc
}));

export const foodCollections = {
  indian: [
    {
      category: "Main Course",
      title: "Chicken Tikka Masala",
      image: foodImages.chickenTikka,
      text: "Roasted chicken tikka in a creamy, spiced tomato sauce."
    },
    {
      category: "Main Course",
      title: "Paneer Butter Masala",
      image: foodImages.shahiPaneer,
      text: "Rich and creamy paneer curry in a buttery tomato gravy."
    },
    {
      category: "Tandoor",
      title: "Chicken Tandoori",
      image: foodImages.tandooriChicken,
      text: "Classic bone-in chicken marinated in yogurt and spices."
    },
    {
      category: "Main Course",
      title: "Daal Tadka",
      image: foodImages.dalTadka,
      text: "Double-tempered yellow lentils for extra smokiness."
    }
  ],
  fastFood: [
    {
      category: "Tandoor",
      title: "Paneer Tikka",
      image: foodImages.paneerTikka,
      text: "Spiced and tandoor-charred cottage cheese cubes."
    },
    {
      category: "Tandoor",
      title: "Chicken Malai Tikka",
      image: foodImages.chickenTikka,
      text: "Melt-in-mouth chicken marinated in rich cream and mild spices."
    },
    {
      category: "Bread",
      title: "Garlic Naan",
      image: foodImages.garlicNaan,
      text: "Naan topped with minced garlic and cilantro."
    }
  ],
  iceCream: [
    {
      category: "Dessert",
      title: "Gulab Jamun",
      image: foodImages.gulabJamun,
      text: "Soft, melt-in-the-mouth Indian sweet soaked in sugar syrup."
    },
    {
      category: "Dessert",
      title: "Ice Cream",
      image: foodImages.iceCream,
      text: "Creamy and refreshing assorted ice cream scoops."
    },
    {
      category: "Bakery",
      title: "Fresh Cakes",
      image: foodImages.cake,
      text: "Premium quality cakes baked fresh daily."
    }
  ],
  coffee: [
    {
      category: "Cafe",
      title: "Bakery Specials",
      image: foodImages.bakeryHero,
      text: "Explore our range of freshly baked breads and pastries."
    },
    {
      category: "Beverage",
      title: "Hot Coffee",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
      text: "Freshly brewed hot coffee to pair with your bakery delights."
    },
    {
      category: "Beverage",
      title: "Cold Coffee",
      image: "https://images.unsplash.com/photo-1461023058943-0708e52235eb?auto=format&fit=crop&w=600&q=80",
      text: "Chilled blended coffee for a refreshing boost."
    }
  ]
};

export const galleryImages = [
  ["Interior", images.dining],
  ["Food", foodImages.chickenCurry],
  ["Food", foodImages.paneerMasala],
  ["Food", foodImages.shahiPaneer],
  ["Food", foodImages.tandooriChicken],
  ["Desserts", foodImages.gulabJamun],
  ["Bakery", foodImages.cake],
  ["Events", images.dining],
  ["Chef", images.chef],
  ["Dining", images.dining],
  ["Interior", images.contact],
  ["Food", foodImages.dalTadka],
  ["Events", images.contact],
  ["Chef", images.chef]
];

export const blogCards = [
  {
    category: "Food",
    title: "The Art of Tandoori Spices",
    image: foodImages.tandooriChicken,
    text: "Discover the secret behind our perfectly charred, juicy tandoori dishes."
  },
  {
    category: "Culture",
    title: "A Blend of Bakery and Indian Dining",
    image: foodImages.bakeryHero,
    text: "How Kvell brings together the best of freshly baked goods and rich Indian curries."
  },
  {
    category: "Chef Stories",
    title: "Inside Kvell's Kitchen",
    image: images.chef,
    text: "The flavours, the philosophy, and the passion behind every dish we serve."
  }
];

export const indianLocations = [
  {
    city: "Siwan",
    image: images.dining,
    address: "Nai Basti, Malviya Nagar, Siwan, Bihar 841226"
  }
];
