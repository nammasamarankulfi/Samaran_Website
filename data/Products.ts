import samaranKulfi from "../public/product_img/samaran-kulfi.webp";
import samaranPaneer from "../public/product_img/samaran-panner.webp";
import samaranHoney from "../public/product_img/samaran-honey.webp";
import { Product } from "@/pages/ProductPage";

export const products: Product[] = [
  {
    id: 1,
    category: "Honey",
    name: "Samaran Honey",
    tamilSubtitle: "இயற்கை சுத்தமான தேன்",
    tagline: "Golden Purity in Every Drop",
    badge: "Raw & Unprocessed",
    theme: {
      pillBg: "bg-amber-50",
      pillText: "text-amber-900",
      pillBorder: "border-amber-300/80",
      glow: "from-amber-400/30 via-yellow-200/25 to-orange-300/20",
      barColor: "bg-amber-600",
    },
    image: samaranHoney,
    description:
      "இயற்கையான இனிமையும் தனித்துவமான மணமும் நிறைந்த சமரன் தேன். அதன் அழகிய தங்க நிறமும் மென்மையான சுவையும் ஒவ்வொரு துளியிலும் இயற்கையின் சிறப்பை உணர்த்துகின்றன. காலை உணவு, பானங்கள் மற்றும் பாரம்பரிய உணவுகளுடன் சேர்த்து சுவைக்க ஏற்றது.",
    pairingTips: [
      "Morning detox: Mix 1 tsp with warm water & lemon",
      "Drizzle over warm dosas, pancakes, or millet porridge",
      "Natural immunity booster for kids & elders",
    ],
    highlights: [
      { icon: "🍯", text: "100% Raw & Unheated" },
      { icon: "🌿", text: "Wildflower Aroma" },
      { icon: "✨", text: "Zero Added Sugar" },
    ],
    defaultUnit: "grams",
    unitShort: "g",
    stepSize: 250,
    minQty: 250,
    newLaunch:true,
    quickQuantities: [
      { quantity: "250", price: "195", tag: "Starter" },
      { quantity: "500", price: "390", tag: "Popular" },
      { quantity: "1000", price: "780", tag: "Family" },
    ],
    pricePerUnit: 1,
    nutrition: [
      { label: "Energy", value: "304 kcal", percent: 75 },
      { label: "Carbs", value: "82.4 g", percent: 82 },
      { label: "Sugars", value: "82.1 g", percent: 80 },
      { label: "Protein", value: "0.3 g", percent: 10 },
      { label: "Fat", value: "0 g", percent: 0 },
    ],
  },
  {
    id: 2,
    category: "Kulfi",
    name: "Samaran Kulfi",
    tamilSubtitle: "பாரம்பரிய பசும்பால் குல்ஃபி",
    tagline: "Slow-Simmered Traditional Delight",
    badge: "Authentic Cow Milk",
    theme: {
      pillBg: "bg-sky-50",
      pillText: "text-[#1D3C6A]",
      pillBorder: "border-sky-300/80",
      glow: "from-sky-300/30 via-indigo-200/20 to-amber-100/25",

      barColor: "bg-[#1D3C6A]",
    },
    image: samaranKulfi,
    description:
      "Samaran குல்ஃபி என்பது உண்மையான பசும்பாலில் இருந்து தயாரிக்கப்படும் பாரம்பரிய குல்ஃபி ஐஸ்கிரீம். அனுபவிக்கும் ஒவ்வொரு சுவைப்பிலும் மென்மையான தணிவு மற்றும் இயற்கையான பால் மணம் உணரலாம்.",
    pairingTips: [
      "Serve chilled straight from the freezer after dinner",
      "Top with crushed pistachios & saffron strands",
      "Perfect crowd-pleaser for family gatherings & festivals",
    ],
    highlights: [
      { icon: "🥛", text: "Pure Cow Milk" },
      { icon: "❄️", text: "Rich Creamy Bite" },
      { icon: "🏺", text: "Slow-Simmered" },
    ],
    defaultUnit: "pieces",
    unitShort: "pcs",
    stepSize: 5,
    minQty: 5,
    quickQuantities: [
      { quantity: "1", price: "60", tag: "மணபானை குல்பி" },
      { quantity: "2", price: "40", tag: "குச்சி குல்பி" },
    //   { quantity: "20", price: "200", tag: "Party Box" },
    ],
    pricePerUnit: 10,
    nutrition: [
      { label: "Energy", value: "201 kcal", percent: 55 },
      { label: "Fat", value: "3.0 g", percent: 25 },
      { label: "Protein", value: "1.1 g", percent: 20 },
      { label: "Carbs", value: "35.6 g", percent: 45 },
      { label: "Calcium", value: "45.1 mg", percent: 60 },
    ],
  },
  {
    id: 3,
    category: "Paneer",
    name: "Samaran Paneer",
    tamilSubtitle: "புதிய மென்மையான பனீர்",
    tagline: "Soft, Fresh & Protein-Rich",
    badge: "Daily Kitchen Essential",
    theme: {
      pillBg: "bg-emerald-50",
      pillText: "text-emerald-950",
      pillBorder: "border-emerald-300/80",
      glow: "from-emerald-300/30 via-teal-200/20 to-amber-100/20",
      barColor: "bg-emerald-700",
    },
    image: samaranPaneer,
    description:
      "Samaran பனீர் என்பது மென்மையான அமைப்பு கொண்ட, உயர்தரமான பனீர். உண்மையான பால் மணம் மற்றும் இயற்கையான சுவை அதன் சிறப்பு. சத்தான புரதம் நிறைந்ததால் தினசரி உணவுக்கு சிறந்த தேர்வு.",
    pairingTips: [
      "Soak cubes in warm salted water for 5 mins for extra softness",
      "Ideal for Paneer Butter Masala, Tikka & Palak Paneer",
      "High-protein post-workout pan-seared snack",
    ],
    highlights: [
      { icon: "💪", text: "18g Protein / 100g" },
      { icon: "☁️", text: "Cloud-Soft Texture" },
      { icon: "🌱", text: "Freshly Set Daily" },
    ],
    defaultUnit: "grams",
    unitShort: "g",
    stepSize: 200,
    minQty: 200,
    quickQuantities: [
      { quantity: "100", price: "65", tag: "Single Meal" },
      { quantity: "200", price: "130", tag: "Best Seller" },
    //   { quantity: "1000", price: "1250", tag: "Value Pack" },
    ],
    pricePerUnit: 1.25,
    nutrition: [
      { label: "Energy", value: "265 kcal", percent: 65 },
      { label: "Fat", value: "21 g", percent: 50 },
      { label: "Protein", value: "18 g", percent: 85 },
      { label: "Carbs", value: "3 g", percent: 12 },
      { label: "Calcium", value: "208 mg", percent: 90 },
    ],
  },
];
