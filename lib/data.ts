export type DishCategory = "small" | "fire" | "mains" | "desserts" | "drinks";

/**
 * Ember & Oak is a 100% vegetarian, eggless kitchen. Cheeses are set with
 * vegetarian rennet. Most dishes can be made Jain on request.
 */
export interface Dish {
  id: string;
  name: string;
  category: DishCategory;
  price: number;
  description: string;
  /** plain-language kitchen note shown in the dish dialog */
  notes: string;
  /** allergens worth naming, written as a sentence (no tags) */
  allergens?: string;
  /** true when the kitchen can prepare a Jain version */
  jain?: boolean;
  image?: string;
}

export const CATEGORY_LABELS: Record<DishCategory, string> = {
  small: "Small plates",
  fire: "From the fire",
  mains: "Mains",
  desserts: "Desserts",
  drinks: "Drinks",
};

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const IMAGES = {
  hero: img("1470119693884-47d3a1d1f180", 2000),
  fireCooking: img("1577219491135-ce391730fb2c", 1100),
  kitchen: img("1428515613728-6b4607e44363", 900),
  interiorWide: img("1517248135467-4c7edcad34c4", 1500),
  plated: img("1511690656952-34342bb7c2f2", 900),
  guests: img("1552566626-52f8b828add9", 900),
  market: img("1518843875459-f738682238a6", 1100),
  chefPlating: img("1577219491135-ce391730fb2c", 700),
  cafeTable: img("1521017432531-fbd92d768814", 900),
};

export const DISHES: Dish[] = [
  // Small plates
  {
    id: "wood-flatbread",
    name: "Wood-Fired Flatbread",
    category: "small",
    price: 345,
    description: "Whipped ricotta, roasted garlic, thyme.",
    notes: "Baked to order in the wood oven. Allow ten minutes.",
    allergens: "Contains gluten and dairy.",
    jain: true,
    image: img("1513104890138-7c749659a591"),
  },
  {
    id: "charred-cauliflower",
    name: "Charred Cauliflower",
    category: "small",
    price: 425,
    description: "Smoked almond cream, herb oil, lemon.",
    notes: "Finished over embers until the edges catch.",
    allergens: "Contains almonds.",
  },
  {
    id: "tandoor-corn",
    name: "Tandoor-Charred Corn",
    category: "small",
    price: 325,
    description: "Chilli butter, lime, chaat masala, coriander.",
    notes: "Local sweet corn, charred on the cob until the kernels blister.",
    allergens: "Contains dairy. Ask for it without butter.",
    jain: true,
    image: img("1470119693884-47d3a1d1f180"),
  },
  {
    id: "burrata-tomato",
    name: "Burrata & Heirloom Tomato",
    category: "small",
    price: 495,
    description: "Basil oil, aged balsamic, grilled sourdough.",
    notes: "Burrata from a small dairy near Anand, set with vegetarian rennet. Tomatoes depend on the market.",
    allergens: "Contains dairy and gluten.",
  },
  // From the fire
  {
    id: "paneer-tikka",
    name: "Ember Paneer Tikka",
    category: "fire",
    price: 645,
    description: "Hung-curd marinade, charred peppers, mint chutney.",
    notes: "Paneer made in-house each morning, marinated overnight and finished on a hot iron.",
    allergens: "Contains dairy.",
    jain: true,
    image: img("1567188040759-fb8a883dc6d8"),
  },
  {
    id: "smoked-baingan",
    name: "Fire-Roasted Baingan",
    category: "fire",
    price: 495,
    description: "Hung curd, pomegranate, crisp garlic, herb oil.",
    notes: "Whole aubergines go straight into the embers until the skin chars and the inside turns silky.",
    allergens: "Contains dairy.",
    image: img("1518779578993-ec3579fee39f"),
  },
  {
    id: "smoked-jackfruit",
    name: "Slow-Smoked Jackfruit",
    category: "fire",
    price: 695,
    description: "Tamarind glaze, smoked aubergine, pickled onion.",
    notes: "Raw jackfruit smoked for four hours, then pulled and glazed over the fire. Made for sharing.",
  },
  {
    id: "broccolini",
    name: "Charred Broccolini",
    category: "fire",
    price: 445,
    description: "Chilli, almond, lemon tahini.",
    notes: "Blistered in the fire so the tips catch and crisp. Vegan as served.",
    allergens: "Contains almonds and sesame.",
  },
  // Mains
  {
    id: "pumpkin-soup",
    name: "Roasted Pumpkin & Sage Soup",
    category: "mains",
    price: 395,
    description: "Brown butter, toasted seeds, grilled sourdough.",
    notes: "Pumpkins are roasted in the embers first, seeds and all.",
    allergens: "Contains dairy and gluten.",
  },
  {
    id: "citrus-salad",
    name: "Citrus & Fennel Salad",
    category: "mains",
    price: 465,
    description: "Olives, herbs, honeyed yoghurt.",
    notes: "A bright counterpoint to the fire. Good alongside the baingan.",
    allergens: "Contains dairy.",
  },
  {
    id: "mushroom-risotto",
    name: "Wild Mushroom Risotto",
    category: "mains",
    price: 685,
    description: "Vegetarian hard cheese, thyme, crispy sage.",
    notes: "Stirred to order, so allow twenty minutes.",
    allergens: "Contains dairy.",
    image: img("1476124369491-e7addf5db371"),
  },
  {
    id: "paneer-steak",
    name: "Smoked Paneer Steak",
    category: "mains",
    price: 645,
    description: "Charred peppers, tomato ragù, basil oil.",
    notes: "A thick slab of house paneer, cold-smoked over oak and seared hard. Medium spice.",
    allergens: "Contains dairy.",
    jain: true,
  },
  {
    id: "tagliatelle",
    name: "Handmade Tagliatelle",
    category: "mains",
    price: 665,
    description: "Slow-roasted tomato, garlic, vegetarian hard cheese.",
    notes: "Eggless semolina pasta, rolled each morning. It sells out by nine some nights.",
    allergens: "Contains gluten and dairy.",
  },
  // Desserts
  {
    id: "chocolate-tart",
    name: "Dark Chocolate Tart",
    category: "desserts",
    price: 395,
    description: "Sea salt, cultured cream, cocoa nib.",
    notes: "Eggless, baked the same morning, and served just set.",
    allergens: "Contains gluten and dairy.",
    jain: true,
    image: img("1551024506-0bccd828d307"),
  },
  {
    id: "jaggery-cheesecake",
    name: "Burnt Jaggery Cheesecake",
    category: "desserts",
    price: 425,
    description: "Jaggery caramel, bay leaf.",
    notes: "Eggless, baked dark on top in the wood oven and soft in the middle.",
    allergens: "Contains dairy.",
  },
  {
    id: "baked-apple",
    name: "Wood-Oven Baked Apple",
    category: "desserts",
    price: 375,
    description: "Oat crumble, cinnamon, vanilla cream.",
    notes: "Baked in the dying heat of the oven after lunch service. Ask for it vegan.",
    allergens: "Contains gluten and dairy.",
  },
  // Drinks
  {
    id: "smoked-citrus",
    name: "Smoked Citrus Cooler",
    category: "drinks",
    price: 295,
    description: "Orange, rosemary smoke, soda.",
    notes: "Smoked to order under a glass cloche at the bar.",
  },
  {
    id: "cold-brew-tonic",
    name: "Cold Brew Tonic",
    category: "drinks",
    price: 245,
    description: "18-hour cold brew, tonic, orange peel.",
    notes: "Brewed in small batches through the week.",
  },
  {
    id: "spiced-hot-chocolate",
    name: "Spiced Hot Chocolate",
    category: "drinks",
    price: 275,
    description: "Dark chocolate, chilli warmth, steamed milk.",
    notes: "Gentle warmth, not heat. Ask us to adjust it.",
    allergens: "Contains dairy.",
  },
];

export const dishById = (id: string) => DISHES.find((d) => d.id === id);

/** A body block: a paragraph, or a question-style subheading. */
export type ArticleBlock = string | { h2: string };

export interface ArticleFaq {
  q: string;
  a: string;
}

export interface Article {
  id: string;
  category: string;
  title: string;
  /** 150 to 160 characters, used for meta description and cards */
  description: string;
  excerpt: string;
  /** ISO dates for structured data and sitemap */
  published: string;
  updated?: string;
  readTime: string;
  image: string;
  imageAlt: string;
  /** answer-first summary shown at the top ("In short"), 2 to 4 lines */
  summary: string[];
  pullQuote: string;
  body: ArticleBlock[];
  /** visible on the page and mirrored in FAQPage structured data */
  faq: ArticleFaq[];
  /** the search phrases this article is written to answer (not rendered) */
  targets: string[];
}

export const ARTICLES: Article[] = [
  {
    id: "first-visit-guide",
    category: "Visiting",
    title: "Your First Visit to Ember & Oak: Timings, Parking and What to Order",
    description:
      "Opening hours, Monday closure, parking on VIP Road, when to book, and a four-dish order for two that comes to ₹1,880 before taxes.",
    excerpt:
      "Lunch from noon, dinner from seven, closed Mondays. Here is how to plan a first visit, where to park, and what to order for two.",
    published: "2026-12-02",
    readTime: "4 min read",
    image: img("1517248135467-4c7edcad34c4", 1200),
    imageAlt: "The Ember and Oak dining room set for evening service",
    summary: [
      "Open Tuesday to Sunday for lunch (from 12.00 pm) and dinner (from 7.00 pm). Closed Mondays.",
      "Street parking nearby on VIP Road; valet on weekend evenings.",
      "Book ahead for Friday to Sunday. Walk-ins are welcome at the counter.",
      "A good first order for two: paneer tikka, fire-roasted baingan, flatbread and the chocolate tart, ₹1,880 before taxes.",
    ],
    pullQuote: "Order less than you think, then order dessert.",
    body: [
      "Ember & Oak sits on VIP Road, just past Eros Restaurant, a short drive from Science City. Everything on the menu is vegetarian and eggless, and several dishes can be made Jain. This guide covers the practical questions people ask before their first visit.",
      { h2: "When is Ember & Oak open?" },
      "Lunch runs from 12.00 pm to 3.30 pm on weekdays and to 4.00 pm on Saturday and Sunday. Dinner starts at 7.00 pm and service runs until 11.00 pm on weekdays and 11.30 pm on weekends. The restaurant is closed every Monday.",
      { h2: "Where do I park?" },
      "There is street parking along VIP Road and the lanes around it. On Friday, Saturday and Sunday evenings a valet works the entrance. Lunch is the easiest time to find a space.",
      { h2: "Do I need to book?" },
      "On weekdays you can usually walk in. From Friday evening to Sunday the room fills, so book ahead through the reservation form, by phone or on WhatsApp. Groups of nine or more should call so the kitchen can plan.",
      { h2: "What should two people order?" },
      "Start with the Ember Paneer Tikka (₹645) and the Fire-Roasted Baingan (₹495), both cooked directly over the fire. Add a Wood-Fired Flatbread (₹345) to share, then finish with the Dark Chocolate Tart (₹395). That comes to ₹1,880 before taxes and shows what the kitchen does best.",
      "If one of you eats Jain, the paneer tikka, flatbread and tart can all be prepared without onion, garlic or root vegetables. Mention it when you order.",
    ],
    faq: [
      {
        q: "Is Ember & Oak open on Mondays?",
        a: "No. Ember & Oak is closed every Monday and open Tuesday to Sunday for lunch and dinner.",
      },
      {
        q: "Is Ember & Oak pure vegetarian?",
        a: "Yes. The kitchen is 100% vegetarian and eggless. Cheeses are set with vegetarian rennet.",
      },
      {
        q: "How much does dinner for two cost?",
        a: "Two small plates from the fire, a flatbread and one dessert come to about ₹1,880 before taxes.",
      },
    ],
    targets: [
      "ember and oak ahmedabad timings",
      "veg restaurant vip road ahmedabad",
      "restaurant near eros vip road parking",
    ],
  },
  {
    id: "jain-food",
    category: "Ingredients",
    title: "Jain Food at Ember & Oak: What We Cook Without Onion, Garlic or Roots",
    description:
      "Which dishes we prepare Jain, what we leave out, how we keep Jain orders separate, and why lunch suits guests who keep chauvihar.",
    excerpt:
      "Jain preparation is not a stripped-down version of a dish. Here is what we change, which plates work best, and when to visit if you keep chauvihar.",
    published: "2026-11-28",
    readTime: "5 min read",
    image: img("1567188040759-fb8a883dc6d8", 1200),
    imageAlt: "Paneer tikka with charred peppers on a hot iron plate",
    summary: [
      "Five dishes can be made Jain: Wood-Fired Flatbread, Tandoor-Charred Corn, Ember Paneer Tikka, Smoked Paneer Steak and Dark Chocolate Tart.",
      "Jain versions leave out onion, garlic, ginger, potato and all other root vegetables.",
      "Jain orders are cooked in pans kept only for them.",
      "Guests who keep chauvihar usually come for lunch, which runs from 12.00 pm.",
    ],
    pullQuote: "A Jain plate should taste finished, not like something was taken away.",
    body: [
      "Jain food is one of the first things guests ask about at a pure vegetarian restaurant in Ahmedabad. At Ember & Oak we treat Jain preparation as a recipe in its own right, so the flavour has to come from somewhere other than onion and garlic.",
      { h2: "What does Jain preparation leave out?" },
      "Onion, garlic, ginger, potato, carrot, beetroot, radish and every other vegetable grown underground. Many guests also avoid mushrooms and honey, so the risotto and the citrus salad with honeyed yoghurt are not offered Jain.",
      { h2: "Which dishes can be made Jain?" },
      "Five, at the moment: the Wood-Fired Flatbread, the Tandoor-Charred Corn, the Ember Paneer Tikka, the Smoked Paneer Steak and the Dark Chocolate Tart. The menu search finds them if you type “jain”.",
      "For the paneer, the marinade swaps garlic and ginger for roasted cumin, hing and a little more smoke. The corn keeps its chilli butter and lime. The tart needed no changes at all.",
      { h2: "How do you keep Jain orders separate?" },
      "Jain orders go into pans and onto boards kept only for them, and the paneer for Jain tikka is marinated in its own container from the night before. If you need anything else kept apart, tell your server.",
      { h2: "When should guests who keep chauvihar visit?" },
      "Lunch, which starts at 12.00 pm. Dinner begins at 7.00 pm, which is after sunset in Ahmedabad for most of the year.",
    ],
    faq: [
      {
        q: "Does Ember & Oak serve Jain food?",
        a: "Yes. Five dishes can be prepared Jain, without onion, garlic, ginger, potato or other root vegetables. Ask when you order.",
      },
      {
        q: "Are Jain dishes cooked separately?",
        a: "Yes. Jain orders are cooked in pans and on boards kept only for Jain food.",
      },
      {
        q: "What time should I visit if I keep chauvihar?",
        a: "Come for lunch, from 12.00 pm Tuesday to Sunday. Dinner starts at 7.00 pm, after sunset for most of the year.",
      },
    ],
    targets: ["jain food ahmedabad", "jain restaurant vip road", "jain food near science city"],
  },
  {
    id: "art-of-fire",
    category: "Cooking",
    title: "The Art of Cooking Over Fire",
    description:
      "How a vegetarian kitchen cooks over oak and charcoal: reading embers, why wood beats gas for aubergine and paneer, and why we keep plates simple.",
    excerpt:
      "There is no dial on a wood fire. Our kitchen works with embers the way a carpenter works with grain, by feel, and by paying attention.",
    published: "2026-11-20",
    readTime: "5 min read",
    image: img("1518779578993-ec3579fee39f", 1200),
    imageAlt: "Fire-roasted aubergine with hung curd, tomato and herbs",
    summary: [
      "The grill is ready when the coals stop flaming and start glowing.",
      "Wood is slower than gas, and the extra minutes in smoke give vegetables and paneer a flavour no pan can.",
      "We keep plates to salt, oil, lemon, herbs and the fire.",
    ],
    pullQuote: "Fire is not an ingredient. It is a conversation you have to keep listening to.",
    body: [
      "People often ask how we know when the grill is ready. The honest answer is that the fire tells you. The coals stop flaming and start glowing, the wood stops smoking white and starts smelling sweet. Everything we cook over the fire at Ember & Oak is timed against that moment.",
      { h2: "Why cook vegetables over wood instead of gas?" },
      "Cooking over wood is slower than cooking over gas, and that slowness changes the food. Aubergines buried in the coals turn smoky and soft right through. Paneer picks up a crust no pan can give. Even resting a tray of corn near the embers, rather than under a lamp, keeps it warm without drying it out.",
      { h2: "Why are the plates so simple?" },
      "The discipline is in doing less. Salt, good oil, lemon, herbs, and the fire does the heavy lifting. When a dish needs four sauces to make sense, we put it back on the board and start again.",
      "If you sit at the chef's counter you can watch all of this happen six feet from your table. It is the best seat in the house, and the hardest to book. We would not have it any other way.",
    ],
    faq: [
      {
        q: "What fuel does Ember & Oak cook with?",
        a: "Oak and charcoal. The main kitchen has no gas burners for the fire dishes.",
      },
      {
        q: "Can I watch the kitchen cook?",
        a: "Yes. The eight-seat chef's counter faces the fire. Book it ahead, especially on weekends.",
      },
    ],
    targets: ["wood fired vegetarian food ahmedabad", "live fire restaurant ahmedabad"],
  },
  {
    id: "seasonal-matters",
    category: "Ingredients",
    title: "Why Seasonal Ingredients Matter",
    description:
      "How a weekly market walk writes the Ember & Oak menu: what is in season around Ahmedabad, why dishes come and go, and what replaces them.",
    excerpt:
      "A tomato in December should taste like a punishment. Ours waits for summer, and the menu is better for the waiting.",
    published: "2026-10-14",
    readTime: "4 min read",
    image: img("1542838132-92c53300491e", 1200),
    imageAlt: "Shelves of fresh vegetables and greens at a market",
    summary: [
      "The menu is rewritten each week after a Monday market walk.",
      "Around Ahmedabad: winter squash and mustard greens, summer mangoes and okra, citrus when nights turn cool.",
      "When a dish leaves, ask what replaced it.",
    ],
    pullQuote: "Seasonal cooking is mostly the art of leaving things off the menu.",
    body: [
      "Every Monday we walk the market before we write the menu. Whatever looks alive (pumpkins with depth to them, citrus still sharp, greens that smell green) decides what we cook that week. Whatever does not, waits.",
      { h2: "What is in season around Ahmedabad?" },
      "Winter squash and mustard greens, summer mangoes and okra, citrus when the nights turn cool. Ingredients picked at their moment need very little help in the kitchen, and they cost less too.",
      { h2: "Why do dishes disappear from the menu?" },
      "The trade-off is a menu that changes under your feet. Regulars will tell you the smoked jackfruit arrives when the weather turns, and leaves without ceremony when spring does. We think that is how a neighbourhood restaurant should behave.",
      "If a favourite dish disappears for a season, ask us what replaced it. There is usually something you will like more. That is the whole point of cooking this way.",
    ],
    faq: [
      {
        q: "How often does the Ember & Oak menu change?",
        a: "Weekly. Dishes stay while their main ingredient is at its best, then make way for the next.",
      },
    ],
    targets: ["seasonal menu ahmedabad restaurant", "farm to table ahmedabad vegetarian"],
  },
  {
    id: "behind-the-pass",
    category: "From the kitchen",
    title: "Behind the Pass: A Night at Ember & Oak",
    description:
      "What happens at the pass during a busy Saturday service: the final check on every plate, how dishes are built to travel, and the best seat to watch it.",
    excerpt:
      "Service starts at noon, but the room is won or lost at the pass, that narrow shelf where every plate pauses before it reaches you.",
    published: "2026-09-18",
    readTime: "6 min read",
    image: img("1428515613728-6b4607e44363", 1200),
    imageAlt: "Chefs working the pass during evening service",
    summary: [
      "The pass is the heated shelf where every plate is checked one last time.",
      "A plate goes back if the temperature, seasoning or rim is not right.",
      "Sit at the chef's counter to watch it work.",
    ],
    pullQuote: "A plate leaves the pass when it is right, not when it is on time.",
    body: [
      "The pass is a heated shelf between the kitchen and the dining room, and it is where a dish is judged one last time: temperature, seasoning, a final wipe of the rim. If it is not right, it goes back. No exceptions, even at 9 pm on a Saturday.",
      { h2: "What does a busy night look like?" },
      "On a busy night the pass runs like a small orchestra: orders called, plates lifted, tweezers placing the last herb where it belongs. It looks calm from the dining room. Up close, it is anything but, and that is exactly how it should be.",
      { h2: "Why are the plates built so simply?" },
      "We plate simply because plates travel. A dish that looks perfect under the kitchen light but arrives tired at table three has failed. So sauces go under, garnish stays sturdy, and the food is built to survive the ten steps from pass to guest.",
      "Next time you are in, take the counter seats and watch the pass work. Order the flatbread, and dinner will entertain you before it has even arrived.",
    ],
    faq: [
      {
        q: "What is the pass in a restaurant kitchen?",
        a: "A heated shelf between kitchen and dining room where each plate gets a final check before it is served.",
      },
    ],
    targets: ["chef's counter ahmedabad", "restaurant kitchen experience ahmedabad"],
  },
];

/** Newest first. */
export const ARTICLES_BY_DATE = [...ARTICLES].sort((a, b) => b.published.localeCompare(a.published));

export const articleById = (id: string) => ARTICLES.find((a) => a.id === id);

/** "2026-11-20" → "20 Nov 2026" (fixed locale so server and client agree) */
export const formatArticleDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

/**
 * Canonical origin for metadata, sitemap, RSS and structured data.
 * Set NEXT_PUBLIC_SITE_URL for a custom domain; on Vercel it falls back to the
 * project's production domain; locally to localhost.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const TESTIMONIALS = [
  {
    quote:
      "The cauliflower alone is worth the drive. Calm room, no rushing, and service that actually listens.",
    source: "Sunday lunch",
    context: "Table of four",
  },
  {
    quote:
      "You can taste that everything came off one fire. Simple plates, done properly, and the bread should be illegal.",
    source: "Family dinner",
    context: "Three generations, one table",
  },
  {
    quote:
      "Our go-to for birthdays on VIP Road. Book ahead on weekends. The room fills, and for good reason.",
    source: "Birthday dinner",
    context: "The Oak Room",
  },
  {
    quote:
      "My mother eats Jain and usually orders whatever is left. Here she had the paneer tikka and the corn, and asked for the tart twice.",
    source: "Jain lunch",
    context: "Saturday, table of three",
  },
  {
    quote:
      "We sat at the counter and watched every plate leave the pass. Quiet, focused kitchen. Worth booking the counter on purpose.",
    source: "Chef's counter",
    context: "Anniversary dinner",
  },
  {
    quote:
      "Came for a quick weekday lunch near Science City and stayed for coffee. Baingan straight off the coals.",
    source: "Weekday lunch",
    context: "Two colleagues",
  },
];

export const HOURS = [
  { label: "Monday", value: "Closed" },
  { label: "Tue to Fri", value: "12.00 to 3.30 pm · 7.00 to 11.00 pm" },
  { label: "Sat to Sun", value: "12.00 to 4.00 pm · 7.00 to 11.30 pm" },
];
