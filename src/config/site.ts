// Central content config: prices, purchase links, covers, texts, videos, testimonials.
import logo from "@/assets/logo.png";
const v1 = { url: "/media/videos/recette-1.mp4" };
const v2 = { url: "/media/videos/recette-2.mp4" };
const v3 = { url: "/media/videos/recette-3.mp4" };
const v4 = { url: "/media/videos/recette-4.mp4" };
const v5 = { url: "/media/videos/recette-5.mp4" };
const v6 = { url: "/media/videos/recette-6.mp4" };
const v7 = { url: "/media/videos/recette-7.mp4" };
const v8 = { url: "/media/videos/recette-8.mp4" };
const v9 = { url: "/media/videos/recette-9.mp4" };
const v10 = { url: "/media/videos/recette-10.mp4" };
import a1 from "@/assets/avatar-1.jpg";
import a2 from "@/assets/avatar-2.jpg";
import a3 from "@/assets/avatar-3.jpg";
import a4 from "@/assets/avatar-4.jpg";
import a5 from "@/assets/avatar-5.jpg";
import a6 from "@/assets/avatar-6.jpg";
import a7 from "@/assets/avatar-7.jpg";
import a8 from "@/assets/avatar-8.jpg";
import a9 from "@/assets/avatar-9.jpg";
const c20fr = { url: "/media/cover-20-fr.webp" };
const c20en = { url: "/media/cover-20-en.webp" };
const c40fr = { url: "/media/cover-40-fr.webp" };
const c40en = { url: "/media/cover-40-en.webp" };
const c60fr = { url: "/media/cover-60-fr.webp" };
const c60en = { url: "/media/cover-60-en.webp" };

export type Lang = "fr" | "en";
export const LOGO_URL = logo;

export type Pack = {
  id: string;
  count: number;
  price: string;
  basePrice: number;
  oldPrice?: string; // only set if a real discount is confirmed
  cover: Record<Lang, string>;
  link: Record<Lang, string>;
  name: Record<Lang, string>;
  description: Record<Lang, string>;
  benefits: Record<Lang, string[]>;
  cta: Record<Lang, string>;
  featured?: boolean;
};

export const PACKS: Pack[] = [
  {
    id: "pack-20", count: 20, price: "11,00 $", basePrice: 11,
    cover: { fr: c20fr.url, en: c20en.url },
    link: {
      fr: "https://shop.beacons.ai/delices.maison/999d248fb6f4-4f92-8c7c-c0b95e38968a",
      en: "https://shop.beacons.ai/delices.maison/9d89f4fd-fbec-4b3e-b461-eed147d0e30a",
    },
    name: { fr: "20 Recettes Gourmandes", en: "20 Delicious Recipes" },
    description: {
      fr: "L'essentiel pour se régaler chaque semaine : des plats réconfortants, simples et savoureux, prêts en un clin d'œil.",
      en: "The essentials to treat yourself every week: comforting, simple and tasty dishes, ready in no time.",
    },
    benefits: {
      fr: ["Recettes rapides du quotidien", "Ingrédients faciles à trouver", "Parfait pour débuter"],
      en: ["Quick everyday recipes", "Easy-to-find ingredients", "Perfect to get started"],
    },
    cta: { fr: "🍳 Prendre mes recettes", en: "🍳 Grab my recipes" },
  },
  {
    id: "pack-40", count: 40, price: "19,85 $", basePrice: 19.85, featured: true,
    cover: { fr: c40fr.url, en: c40en.url },
    link: {
      fr: "https://shop.beacons.ai/delices.maison/b56fe518-96c8-4c7d-9046-5d3b32f62824",
      en: "https://shop.beacons.ai/delices.maison/93588ae7-2264-4e8c-a143-35f39b2c8eef",
    },
    name: { fr: "40 Recettes Délicieuses", en: "40 Delicious Recipes" },
    description: {
      fr: "Variez les plaisirs : entrées, plats et douceurs pour surprendre toute la famille sans passer des heures en cuisine.",
      en: "Mix it up: starters, mains and sweet treats to delight the whole family without spending hours in the kitchen.",
    },
    benefits: {
      fr: ["Deux fois plus d'idées", "Plats familiaux & desserts", "Pour varier les repas"],
      en: ["Twice as many ideas", "Family meals & desserts", "More variety every day"],
    },
    cta: { fr: "🧁 Récupérer mes recettes", en: "🧁 Get my recipes" },
  },
  {
    id: "pack-60", count: 60, price: "22,99 $", basePrice: 22.99,
    cover: { fr: c60fr.url, en: c60en.url },
    link: {
      fr: "https://shop.beacons.ai/delices.maison/4cec94e4-278e-45c9-ae48-1b2f18d49d15",
      en: "https://shop.beacons.ai/delices.maison/02b4f25d-28fe-447f-b04a-e0950c441025",
    },
    name: { fr: "60 Recettes Exceptionnelles", en: "60 Exceptional Recipes" },
    description: {
      fr: "La collection complète pour cuisiner comme un chef : des recettes raffinées et gourmandes pour toutes les occasions.",
      en: "The complete collection to cook like a chef: refined, mouth-watering recipes for every occasion.",
    },
    benefits: {
      fr: ["La collection la plus complète", "Recettes raffinées & festives", "Des mois d'inspiration"],
      en: ["The most complete collection", "Refined & festive recipes", "Months of inspiration"],
    },
    cta: { fr: "👨‍🍳 Je passe en cuisine", en: "👨‍🍳 Let's get cooking" },
  },
];

// Recipe videos: carousel of play-on-tap cards, poster = first frame.
const VIDEO_NAMES: Record<Lang, string>[] = [
  { fr: "Crêpes roulées", en: "Crispy Crêpe Rolls" },
  { fr: "Pancakes gourmands", en: "Chocolate Pancakes" },
  { fr: "Tarte pistache", en: "Pistachio Tart" },
  { fr: "Ravioles crémeuses", en: "Creamy Ravioli" },
  { fr: "Bouchées & sauces", en: "Bites & Dips" },
  { fr: "Beignets chocolat", en: "Chocolate Doughnuts" },
  { fr: "Crêpes fruits rouges", en: "Berry Crêpes" },
  { fr: "Douceur maison", en: "Homemade Treat" },
  { fr: "Forêt-noire", en: "Black Forest Cake" },
  { fr: "Cœur aux fraises", en: "Strawberry Heart Cake" },
];
export const VIDEOS: { src: string; poster: string; name: Record<Lang, string> }[] = [
  v1, v2, v3, v4, v5, v6, v7, v8, v9, v10,
].map((v, i) => ({
  src: v.url,
  poster: v.url.replace(/\.mp4$/, ".webp"),
  name: VIDEO_NAMES[i] ?? { fr: `Recette ${i + 1}`, en: `Recipe ${i + 1}` },
}));

// Customer reviews: shown three at a time.
export const TESTIMONIALS: { name: string; flag: string; avatar: string; rating: number; text: Record<Lang, string> }[] = [
  { name: "Sophie L.", flag: "🇫🇷", avatar: a1, rating: 5, text: { fr: "Un site incroyable ! Les recettes sont simples et délicieuses. Je recommande à 100 %.", en: "An amazing site! The recipes are simple and delicious. I recommend it 100%." } },
  { name: "Mamadou D.", flag: "🇸🇳", avatar: a2, rating: 5, text: { fr: "Enfin des recettes faciles à suivre. Toute la famille en redemande, merci Délices Maison !", en: "Finally, recipes that are easy to follow. The whole family wants more, thank you Délices Maison!" } },
  { name: "Emma R.", flag: "🇫🇷", avatar: a8, rating: 5, text: { fr: "Parfait pour toute la famille. Les recettes sont un vrai régal, mes enfants adorent !", en: "Perfect for the whole family. The recipes are a real treat, my kids love them!" } },
  { name: "Nadia B.", flag: "🇲🇦", avatar: a3, rating: 5, text: { fr: "Rapport qualité-prix imbattable. Je ne me demande plus jamais quoi cuisiner, un vrai bonheur.", en: "Unbeatable value. I never wonder what to cook anymore, pure joy." } },
  { name: "Thomas G.", flag: "🇨🇦", avatar: a4, rating: 5, text: { fr: "E-book reçu en deux minutes. Les photos donnent faim et j'ai tout réussi du premier coup.", en: "Got the e-book in two minutes. The photos make you hungry and I nailed everything first try." } },
  { name: "Aïcha K.", flag: "🇨🇮", avatar: a6, rating: 5, text: { fr: "Chaque recette fonctionne, les quantités sont justes. Le meilleur achat de l'année !", en: "Every recipe works and the quantities are spot on. Best purchase of the year!" } },
  { name: "Julien M.", flag: "🇧🇪", avatar: a5, rating: 5, text: { fr: "Je ne savais pas cuisiner, maintenant je prépare de vrais repas le soir. Ma femme est bluffée !", en: "I couldn't cook, now I make real dinners every night. My wife is amazed!" } },
  { name: "Samuel N.", flag: "🇨🇲", avatar: a7, rating: 5, text: { fr: "Des recettes généreuses qui rappellent la cuisine de famille. Je les ai offertes à ma sœur !", en: "Generous recipes that taste like family cooking. I gifted them to my sister!" } },
  { name: "Camille R.", flag: "🇫🇷", avatar: a9, rating: 5, text: { fr: "Magnifique mise en page. Les desserts du pack 60 ont fait sensation à l'anniversaire de ma mère.", en: "Beautiful layout. The desserts from the 60 pack were a hit at my mum's birthday." } },
];

export const T = {
  fr: {
    title: "Délices Maison — E-books de recettes gourmandes",
    metaDesc: "Des recettes délicieuses à portée de clic : e-books de recettes faciles, rapides et gourmandes, livrés instantanément.",
    heroBadge: "Découvrez le plaisir de cuisiner",
    motto: "Cuisinez. Savourez. Partagez.",
    heroSub: "Ce Noël, préparez de délicieuses recettes en toute simplicité !",
    heroCta: "Découvrir nos recettes",
    packsTitle: "Nos Packs de Recettes",
    packsSub: "Choisissez le pack qui vous convient",
    packName: (n: number) => `Pack ${n} Recettes`,
    proof: "Des recettes délicieuses, testées et approuvées par des milliers de passionnés de cuisine !",
    videosTitle: "Nos Recettes en Vidéo",
    videosSub: "Découvrez nos recettes en action",
    play: (name: string) => `Lire la vidéo : ${name}`,
    pause: (name: string) => `Mettre en pause : ${name}`,
    prev: "Vidéos précédentes",
    next: "Vidéos suivantes",
    reviewsTitle: "Témoignages de nos Clients",
    reviewsSub: "Ils adorent Délices Maison !",
    guarTitle: "Notre Garantie",
    guarSub: "Satisfait ou remboursé pendant 14 jours !",
    guarText: "Essayez nos recettes sans risque. Si vous n'êtes pas satisfait, nous vous remboursons, sans aucune question.",
    faqTitle: "Questions Fréquentes",
    faq: [
      ["Comment vais-je recevoir mon e-book ?", "Juste après le paiement, votre e-book est disponible au téléchargement et vous le recevez aussi par e-mail, en quelques minutes."],
      ["Le paiement est-il sécurisé ?", "Oui, le paiement est 100 % sécurisé et traité par notre plateforme de vente. Nous n'avons jamais accès à vos données bancaires."],
      ["Puis-je être remboursé ?", "Oui, vous bénéficiez de notre garantie satisfait ou remboursé pendant 14 jours. Il suffit de nous écrire."],
      ["Les recettes sont-elles faciles à réaliser ?", "Absolument ! Chaque recette est expliquée pas à pas, avec des ingrédients faciles à trouver."],
      ["Puis-je utiliser les recettes pour ma famille ?", "Bien sûr ! Les e-books sont faits pour régaler toute la maison, petits et grands."],
    ],
    rights: "Tous droits réservés.",
    previewAlt: "Aperçu des pages de nos e-books de recettes",
    videoAlt: (n: number) => `Vidéo de recette ${n}`,
  },
  en: {
    title: "Délices Maison — Delicious recipe e-books",
    metaDesc: "Delicious recipes just a click away: easy, quick and mouth-watering recipe e-books, delivered instantly.",
    heroBadge: "Discover the joy of cooking",
    motto: "Cook. Enjoy. Share.",
    heroSub: "This Christmas, make delicious recipes with ease!",
    heroCta: "Discover our recipes",
    packsTitle: "Our Recipe Packs",
    packsSub: "Choose the pack that suits you",
    packName: (n: number) => `Pack ${n} Recipes`,
    proof: "Delicious recipes, tested and approved by thousands of cooking lovers!",
    videosTitle: "Our Recipes in Video",
    videosSub: "Discover our recipes in action",
    play: (name: string) => `Play video: ${name}`,
    pause: (name: string) => `Pause video: ${name}`,
    prev: "Previous videos",
    next: "Next videos",
    reviewsTitle: "Testimonials from Our Clients",
    reviewsSub: "They adore Délices Maison!",
    guarTitle: "Our Guarantee",
    guarSub: "Satisfaction or your money back for 14 days!",
    guarText: "Try our recipes risk-free. If you're not satisfied, we'll refund you, no questions asked.",
    faqTitle: "Frequent Questions",
    faq: [
      ["How will I receive my e-book?", "Right after payment, your e-book is ready to download and is also sent to you by email within minutes."],
      ["Is the payment secure?", "Yes, payment is 100% secure and handled by our sales platform. We never see your card details."],
      ["Will I get a refund?", "Yes, you're covered by our 14-day satisfaction-or-money-back guarantee. Just write to us."],
      ["Are the recipes easy to make?", "Absolutely! Every recipe is explained step by step, with easy-to-find ingredients."],
      ["Can I use the recipes for my family?", "Of course! The e-books are made to delight the whole household, young and old."],
    ],
    rights: "All rights reserved.",
    previewAlt: "Preview of our recipe e-book pages",
    videoAlt: (n: number) => `Recipe video ${n}`,
  },
} as const;
