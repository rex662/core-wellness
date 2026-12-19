/**
 * Editorial copy from the corev1 Figma file.
 * Items marked SAMPLE are placeholders in the design itself; confirm or replace before launch.
 */

export const trustStatements = ["Melbourne lab tested", "Methylated actives", "No proprietary blends", "Vegan"]; // SAMPLE claims

export const ritualSteps = [
  { n: "01", title: "Tear the sachet", image: "/images/ritual-sachet-tray.jpg" },
  { n: "02", title: "Place on tongue", image: "/images/ritual-dissolving-strip.jpg" },
  { n: "03", title: "Gone in 30 seconds", image: "/images/ritual-crystal.jpg" }, // SAMPLE: dissolution time provisional
];

export const sciencePrinciples = [
  {
    title: "Methylated, not masked",
    body: "Every active is delivered in its most bioavailable form — methylfolate instead of folic acid, methylcobalamin instead of cyanocobalamin.",
  },
  {
    title: "Dosed for a day, not a shelf",
    body: "Amounts follow the research, not the label. No fairy dusting, no proprietary blends hiding behind a number.",
  },
  {
    title: "Tested three times over",
    body: "Raw material, blend and finished strip. Heavy metals, microbials and potency, verified batch by batch in Melbourne.",
  },
];

export type Ingredient = { name: string; form: string; amount: string };
/** SAMPLE formulation: ingredients, forms and doses are illustrative, not product directions. */
export const ingredientGroups: Array<{ title: string; items: Ingredient[] }> = [
  {
    title: "Energy",
    items: [
      { name: "Vitamin B1", form: "Thiamine HCl", amount: "1.1 mg" },
      { name: "Vitamin B2", form: "Riboflavin", amount: "1.4 mg" },
      { name: "Vitamin B3", form: "Nicotinamide", amount: "8 mg" },
      { name: "Vitamin B5", form: "Pantothenate", amount: "3 mg" },
      { name: "Vitamin B6", form: "Pyridoxal-5-P", amount: "1.3 mg" },
      { name: "Vitamin B12", form: "Methylcobalamin", amount: "2.4 µg" },
    ],
  },
  {
    title: "Immunity",
    items: [
      { name: "Vitamin C", form: "Ascorbic acid", amount: "10 mg" },
      { name: "Vitamin D3", form: "Cholecalciferol", amount: "10 µg" },
      { name: "Zinc", form: "Citrate", amount: "2 mg" },
      { name: "Selenium", form: "Selenomethionine", amount: "25 µg" },
      { name: "Copper", form: "Gluconate", amount: "0.4 mg" },
      { name: "Vitamin A", form: "Retinyl acetate", amount: "300 µg" },
    ],
  },
  {
    title: "Focus",
    items: [
      { name: "Folate", form: "L-5-MTHF", amount: "200 µg" },
      { name: "Choline", form: "Bitartrate", amount: "5 mg" },
      { name: "Iodine", form: "Potassium iodide", amount: "75 µg" },
      { name: "Biotin", form: "D-biotin", amount: "30 µg" },
      { name: "Iron", form: "Bisglycinate", amount: "2 mg" },
    ],
  },
  {
    title: "Recovery",
    items: [
      { name: "Magnesium", form: "Citrate", amount: "5 mg" },
      { name: "Vitamin E", form: "Tocopherol", amount: "3 mg" },
      { name: "Manganese", form: "Gluconate", amount: "1 mg" },
      { name: "Vitamin K2", form: "MK-7", amount: "30 µg" },
      { name: "Chromium", form: "Picolinate", amount: "20 µg" },
    ],
  },
];

/** SAMPLE reviews from the design. Replace with approved customer reviews before publishing. */
export const reviews = [
  { quote: "I keep a sachet next to my coffee cup. It’s the first routine I haven’t had to remind myself to do.", author: "Ella M." },
  { quote: "Packing for a week away used to mean counting capsules. Now I just take seven sachets.", author: "Maya L." },
  { quote: "I wanted something simple enough to remember on a busy morning. One strip is exactly that.", author: "James R." },
];

export const journalStories = [
  { title: "A small habit that lasts", category: "Ritual", minutes: 4, image: "/images/journal-small-habit.jpg", href: "/journal" },
  { title: "What three rounds of testing tell us", category: "Science", minutes: 6, image: "/images/journal-testing.jpg", href: "/journal" },
  { title: "Inside the sachet", category: "Design", minutes: 3, image: "/images/journal-inside-sachet.jpg", href: "/journal" },
];

export const formatComparison = [
  { format: "Strip", body: "Open one sachet and let the strip dissolve on your tongue." },
  { format: "Capsules", body: "Count out your serving and swallow with water." },
  { format: "Powders", body: "Measure a scoop, stir into liquid and rinse your glass." },
];

export const productFaqs = [
  { q: "How long does a box last?", a: "Each box contains four sets of seven sachets. Taken daily, one box lasts 28 days." },
  { q: "Do I need water?", a: "No. Place the strip directly on your tongue and allow it to dissolve." },
  { q: "Can I pause my subscription?", a: "Yes. Open Subscription in your account to skip or pause a delivery." },
  { q: "Where is my batch tested?", a: "An independent Melbourne lab checks each batch at three stages." },
  { q: "How much is shipping?", a: "Shipping is free throughout Australia." },
];

export const productDetails = {
  howToTake: "Tear open one sachet and place the strip on your tongue. Let it dissolve. Take one strip each day.",
  testing: "An independent Melbourne laboratory tests raw materials, the blend and the finished strip for heavy metals, microbials and potency.",
  shipping: "Free shipping throughout Australia. Unopened boxes can be returned within 30 days.", // SAMPLE terms
  assurances: ["Free AU shipping", "Pause anytime", "Batch tested"],
};

export const bag = {
  freeShipping: "Free shipping Australia-wide",
  shippingValue: "Free",
  /** Shown in the bag when nothing in it is on a subscription. SAMPLE terms. */
  subscriptionOffer: {
    title: "Quiet Habits Stay",
    body: "Save 10% on every delivery when you subscribe. Skip or pause anytime.",
  },
};
