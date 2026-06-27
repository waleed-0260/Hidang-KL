export type Category =
  | "lauk-utama"
  | "ikan-seafood"
  | "ulam-sayur"
  | "nasi-lempeng"
  | "sambal-condiments"
  | "minuman"
  | "kuih";

export interface MenuItem {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  price: number;
  category: Category;
  isSignature?: boolean;
  isHidangPick?: boolean;
}

export interface CategoryInfo {
  id: Category;
  label: string;
  labelEn: string;
}

export const CATEGORIES: CategoryInfo[] = [
  { id: "lauk-utama",         label: "Lauk Utama",          labelEn: "Mains" },
  { id: "ikan-seafood",       label: "Ikan & Seafood",       labelEn: "Fish & Seafood" },
  { id: "ulam-sayur",         label: "Ulam & Sayur",         labelEn: "Salads & Vegetables" },
  { id: "nasi-lempeng",       label: "Nasi & Lempeng",       labelEn: "Rice & Breads" },
  { id: "sambal-condiments",  label: "Sambal & Condiments",  labelEn: "Condiments" },
  { id: "minuman",            label: "Minuman",              labelEn: "Drinks" },
  { id: "kuih",               label: "Kuih",                 labelEn: "Kuih" },
];

export const MENU_ITEMS: MenuItem[] = [
  // ── Lauk Utama ──────────────────────────────────────────────────────────────
  {
    id: "asam-pedas-ikan",
    name: "Asam Pedas Ikan",
    nameEn: "Sour & Spicy Fish Curry",
    description:
      "Our most-requested dish — Muar-style asam pedas with tender fish in a tangy, fragrant tamarind gravy.",
    price: 28,
    category: "lauk-utama",
    isSignature: true,
    isHidangPick: true,
  },
  {
    id: "daging-salai-masak-lemak",
    name: "Daging Salai Masak Lemak Cili Api",
    nameEn: "Smoked Beef in Coconut Curry",
    description:
      "Slow-smoked beef simmered in rich, creamy coconut milk with bird's eye chili — a house heirloom.",
    price: 32,
    category: "lauk-utama",
    isSignature: true,
    isHidangPick: true,
  },
  {
    id: "rendang-daging",
    name: "Rendang Daging",
    nameEn: "Dry Beef Rendang",
    description:
      "Tender beef slow-cooked in a complex spice paste until caramelised and deeply aromatic.",
    price: 32,
    category: "lauk-utama",
    isSignature: true,
  },
  {
    id: "ayam-kampung-goreng",
    name: "Ayam Kampung Goreng",
    nameEn: "Village Fried Chicken",
    description:
      "Free-range kampung chicken marinated in turmeric and spices, then fried to a golden crisp.",
    price: 26,
    category: "lauk-utama",
    isSignature: true,
    isHidangPick: true,
  },
  {
    id: "gulai-temenung",
    name: "Gulai Temenung",
    nameEn: "Temenung Curry",
    description:
      "A rare heirloom curry with a delicate blend of spices and coconut milk — a house specialty seldom found elsewhere.",
    price: 30,
    category: "lauk-utama",
    isSignature: true,
  },

  // ── Ikan & Seafood ───────────────────────────────────────────────────────────
  {
    id: "ikan-keli-salai-masak-lemak",
    name: "Ikan Keli Salai Masak Lemak Cili Api",
    nameEn: "Smoked Catfish in Coconut Curry",
    description:
      "Wood-smoked catfish in a golden, aromatic coconut lemak sauce with fresh bird's eye chili.",
    price: 30,
    category: "ikan-seafood",
    isSignature: true,
    isHidangPick: true,
  },
  {
    id: "udang-petai-masak-sambal",
    name: "Udang Petai Masak Sambal",
    nameEn: "Prawns with Petai in Sambal",
    description:
      "Juicy tiger prawns and stink beans tossed in a robust, deeply fragrant house sambal.",
    price: 34,
    category: "ikan-seafood",
    isSignature: true,
  },
  {
    id: "ikan-bakar-sotong-bakar",
    name: "Ikan Bakar / Sotong Bakar",
    nameEn: "Charcoal Grilled Fish / Squid",
    description:
      "Fresh fish or squid marinated in rempah and grilled over charcoal. Served with sambal and ulam.",
    price: 35,
    category: "ikan-seafood",
  },

  // ── Ulam & Sayur ─────────────────────────────────────────────────────────────
  {
    id: "ulam-ulaman",
    name: "Ulam-Ulaman",
    nameEn: "Fresh Herb Salad",
    description:
      "A seasonal selection of fresh Malay herbs and raw vegetables served with house sambal belacan.",
    price: 10,
    category: "ulam-sayur",
  },
  {
    id: "sayur-pucuk-paku-goreng",
    name: "Sayur Pucuk Paku Goreng",
    nameEn: "Stir-Fried Fiddlehead Ferns",
    description:
      "Young fiddlehead ferns wok-fried with garlic and toasted belacan until tender and fragrant.",
    price: 14,
    category: "ulam-sayur",
  },
  {
    id: "terong-goreng-berlado",
    name: "Terong Goreng Berlado",
    nameEn: "Fried Eggplant with Chili Sambal",
    description:
      "Silky eggplant fried until golden, then blanketed in a fiery, punchy sambal berlado.",
    price: 14,
    category: "ulam-sayur",
  },

  // ── Nasi & Lempeng ───────────────────────────────────────────────────────────
  {
    id: "nasi-putih",
    name: "Nasi Putih",
    nameEn: "Steamed Jasmine Rice",
    description: "Fragrant steamed jasmine rice — the natural companion to every lauk.",
    price: 3,
    category: "nasi-lempeng",
  },
  {
    id: "lempeng-roti-jala",
    name: "Lempeng / Roti Jala",
    nameEn: "Coconut Pancake / Lace Crepe",
    description:
      "Soft coconut-flour lempeng or delicate roti jala lace crepes — wonderful dipped in curry.",
    price: 6,
    category: "nasi-lempeng",
  },

  // ── Sambal & Condiments ──────────────────────────────────────────────────────
  {
    id: "sambal-ikan-bilis",
    name: "Sambal Ikan Bilis",
    nameEn: "Anchovy Sambal",
    description:
      "Crispy dried anchovies in a fragrant, slightly sweet sambal — a kampung table staple.",
    price: 12,
    category: "sambal-condiments",
  },

  // ── Minuman ──────────────────────────────────────────────────────────────────
  {
    id: "teh-tarik",
    name: "Teh Tarik",
    nameEn: "Pulled Milk Tea",
    description:
      "Frothy, creamy pulled tea — the undisputed kampung staple, served hot.",
    price: 4,
    category: "minuman",
  },
  {
    id: "kopi-o-ais",
    name: "Kopi O / Ais",
    nameEn: "Black Coffee — Hot or Iced",
    description:
      "Traditional robusta black coffee, bold and slightly bitter. Hot or iced.",
    price: 4,
    category: "minuman",
  },
  {
    id: "air-bandung",
    name: "Air Bandung",
    nameEn: "Rose Milk Drink",
    description:
      "Classic rose syrup with evaporated milk over ice — sweet, creamy, and cooling.",
    price: 5,
    category: "minuman",
  },

  // ── Kuih ────────────────────────────────────────────────────────────────────
  {
    id: "kuih-muih",
    name: "Kuih-Muih",
    nameEn: "Traditional Malay Kuih",
    description:
      "Rotating selection of handmade traditional kuih, made fresh daily. Ask your server what's on today.",
    price: 3,
    category: "kuih",
  },
];

export const SIGNATURE_DISHES = MENU_ITEMS.filter((item) => item.isSignature);
export const HIDANG_PICKS    = MENU_ITEMS.filter((item) => item.isHidangPick);
