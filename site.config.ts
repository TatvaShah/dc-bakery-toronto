import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "DC Bakery Toronto",
  shortName: "DC Bakery",
  tagline: "Homemade Venezuelan food, full of flavour. Hallacas, pan de jamón, pernil and ponche crema from a home kitchen in Toronto.",
  category: "Venezuelan home kitchen",
  schemaType: "FoodEstablishment",
  area: "Toronto, ON",
  siteUrl: "https://dc-bakery-toronto-ca.vercel.app",

  theme: {
    tone: "sand",
    preset: "warm-food",
    colors: { accent: "#8f1d1d" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Homemade Venezuelan food in Toronto",
    headline: "Homemade Venezuelan food, full of flavour",
    subhead: "DC Bakery Toronto is a home based Venezuelan kitchen making hallacas wrapped in banana leaves, golden pan de jamón (ham bread), pernil (roasted pork leg) and creamy ponche crema. Pickup and delivery in Toronto, with no physical store. Place your order by DM or on WhatsApp at 647-563-7910.",
    primaryCta: { label: "Order on WhatsApp", href: "https://wa.me/16475637910" },
    images: [
      { src: "/images/post-3.jpg", alt: "A plate of pan de jamón slices served with shredded pernil", width: 2992, height: 2992 },
      { src: "/images/post-1.jpg", alt: "Hallacas wrapped in banana leaves and tied with string", width: 1328, height: 1328 },
      { src: "/images/post-8.jpg", alt: "A glass of creamy ponche crema in front of the Venezuelan flag", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the food", href: "#gallery" },
  },

  highlights: [
    "Homemade Venezuelan food",
    "Hallacas, pan de jamón and pernil",
    "Ponche crema",
    "Pickup and delivery in Toronto",
    "Order by DM or WhatsApp",
  ],

  about: {
    title: "A taste of Venezuela, made at home",
    body: [
      "DC Bakery Toronto cooks homemade Venezuelan food full of flavour, from hallacas wrapped in banana leaves to pan de jamón with its spiral of ham and olives.",
      "We are not a physical store: orders are made by pre order, with pickup and delivery in Toronto. Place your order by DM or on WhatsApp at 647-563-7910.",
    ],
    image: { src: "/images/post-6.jpg", alt: "A golden pan de jamón on a baking tray in front of the Venezuelan flag", width: 3680, height: 4096 },
  },

  menu: {
    label: "Menu",
    title: "Our Venezuelan favourites",
    variant: "list",
    showPrices: false,
    priceNote: "Place your order by DM or on WhatsApp at 647-563-7910 for current prices.",
    groups: [
      {
        title: "Favourites",
        items: [
          { name: "Hallacas", description: "Venezuelan parcels wrapped in banana leaves." },
          { name: "Pan de jamón", description: "Ham bread with a spiral of ham filling." },
          { name: "Pernil", description: "Roasted pork leg." },
          { name: "Ponche crema", description: "A creamy Venezuelan cream punch." },
        ],
      },
    ],
    footnote: "Orders are by pre order, with pickup and delivery in Toronto.",
  },

  gallery: {
    title: "From our kitchen",
    items: [
      { src: "/images/post-1.jpg", width: 1328, height: 1328, alt: "Hallacas wrapped in banana leaves and tied with string", caption: "Hallacas", href: "https://www.instagram.com/p/DgyiNt3oi2Z/" },
      { src: "/images/post-3.jpg", width: 2992, height: 2992, alt: "A plate of pan de jamón slices served with shredded pernil", caption: "Pan de jamón with pernil", href: "https://www.instagram.com/p/Dgf0asguynL/" },
      { src: "/images/post-6.jpg", width: 3680, height: 4096, alt: "A golden pan de jamón on a baking tray in front of the Venezuelan flag", caption: "Pan de jamón", href: "https://www.instagram.com/p/DgLEY5tuc_q/" },
      { src: "/images/post-2.jpg", width: 1320, height: 2347, alt: "Pan de jamón slices with shredded pernil on a plate", caption: "Pan de jamón slices", href: "https://www.instagram.com/p/Dguu1EVuC2x/" },
      { src: "/images/post-8.jpg", width: 720, height: 1280, alt: "A glass of creamy ponche crema in front of the Venezuelan flag", caption: "Ponche crema", href: "https://www.instagram.com/p/Df-J5k1OMsZ/" },
      { src: "/images/post-9.jpg", width: 720, height: 1280, alt: "A pan de jamón on a baking tray", caption: "Fresh pan de jamón", href: "https://www.instagram.com/p/Df7adkHursb/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "dcbakerytoronto",
    embeds: ["https://www.instagram.com/p/Dgf0asguynL/", "https://www.instagram.com/p/DgyiNt3oi2Z/", "https://www.instagram.com/p/DgLEY5tuc_q/"],
  },

  order: {
    label: "Order",
    title: "Place your order",
    intro: "Place your order by DM or on WhatsApp at 647-563-7910. Let us know what you would like, how many, and whether you prefer pickup or delivery.",
    headerCtaLabel: "Order",
    dmMessage: "Hi DC Bakery! I would like to place an order.\nItems:\nQuantity:\nPickup or delivery:",
    links: [
      { label: "Order on WhatsApp", href: "https://wa.me/16475637910" },
      { label: "Message on Instagram", href: "https://ig.me/m/dcbakerytoronto" },
    ],
    note: "Toronto, ON. Pickup and delivery.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "Place your order by DM or on WhatsApp at 647-563-7910." },
    { q: "Do you have a store?", a: "No, we are not a physical store. Orders are by pre order, with pickup and delivery in Toronto." },
    { q: "What do you make?", a: "Homemade Venezuelan food such as hallacas, pan de jamón, pernil and ponche crema." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto, ON",
    phone: "647-563-7910",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/dcbakerytoronto/" },
      { label: "WhatsApp", href: "https://wa.me/16475637910" },
    ],
  },

  seo: {
    title: "DC Bakery Toronto | Homemade Venezuelan food in Toronto",
    description: "Homemade Venezuelan food in Toronto: hallacas, pan de jamón, pernil and ponche crema. Pickup and delivery. Order by DM or WhatsApp.",
    keywords: ["DC Bakery Toronto", "Venezuelan food Toronto", "hallacas Toronto", "pan de jamon Toronto", "pernil Toronto", "ponche crema Toronto"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
