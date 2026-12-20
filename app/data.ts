export type Lang = "id" | "en";
export const translate = (lang: Lang) => (id: string, en: string) =>
  lang === "id" ? id : en;
export const brand = "Bricks";
export const location = "Gading Serpong";
export const quizEnabled: boolean = true;
export const routes = ["", "menu", "about", "space", "visit"];
export const navigation = (l: Lang) =>
  l === "id"
    ? ["Beranda", "Menu", "Tentang Kami", "Ruang & Fasilitas", "Kunjungi Kami"]
    : ["Home", "Menu", "About Us", "Space & Facilities", "Visit Us"];
export const categories = (l: Lang) =>
  l === "id"
    ? ["Semua", "Kopi", "Nonkopi", "Pastry", "Makanan Ringan"]
    : ["All", "Coffee", "Non-coffee", "Pastry", "Snacks"];
export const features = (l: Lang) =>
  l === "id"
    ? [
        ["Rasa yang beragam", "Kopi hitam hingga kopi susu."],
        ["Sesuai selera", "Pilih rasa lewat kuis singkat."],
        ["Teman minum kopi", "Pastry dan camilan ringan."],
        ["Ruang untuk singgah", "Sudut hangat di " + location + "."],
      ]
    : [
        ["A range of flavours", "From black coffee to milky lattes."],
        ["Your taste", "Find a drink with a short quiz."],
        ["On the side", "Pastries and light bites."],
        ["Room to pause", "A warm corner in " + location + "."],
      ];
export const preferences = (l: Lang) =>
  l === "id"
    ? [
        ["Dingin", "Hangat"],
        ["Tanpa gula", "Sedikit manis", "Manis"],
        ["Tegas", "Lembut", "Rempah"],
      ]
    : [
        ["Iced", "Hot"],
        ["Unsweetened", "Lightly sweet", "Sweet"],
        ["Bold", "Creamy", "Spiced"],
      ];
export type Item = {
  id: string;
  name: string;
  price: number;
  category: number;
  description: string;
  detail: string;
  image?: string;
  profile?: [number, number, number];
};
export function catalog(l: Lang): Item[] {
  const t = translate(l);
  return [
    {
      id: "americano",
      name: "Americano",
      price: 24000,
      category: 1,
      image: "americano",
      description: t("Espresso, air, dan es.", "Espresso, water and ice."),
      detail: t(
        "Espresso dengan air dingin dan es. Rasa kopi yang tegas tanpa tambahan gula.",
        "Espresso poured over cold water and ice. A bold cup with no added sugar.",
      ),
      profile: [0, 0, 0],
    },
    {
      id: "cappuccino",
      name: "Cappuccino",
      price: 28000,
      category: 1,
      image: "cappuccino",
      description: t(
        "Espresso dengan busa susu lembut.",
        "Espresso with soft milk foam.",
      ),
      detail: t(
        "Espresso hangat dengan susu dan busa halus. Nikmati selagi hangat.",
        "Hot espresso and steamed milk under a thick layer of fine foam.",
      ),
      profile: [1, 0, 1],
    },
    {
      id: "es-kopi-susu-gula-aren",
      name: t("Es Kopi Susu Gula Aren", "Iced Palm Sugar Latte"),
      price: 29000,
      category: 1,
      image: "gula-aren",
      description: t(
        "Espresso, susu, dan gula aren.",
        "Espresso, milk and palm sugar.",
      ),
      detail: t(
        "Espresso bertemu susu segar dan gula aren. Aduk dulu untuk menikmati ketiga lapisannya.",
        "Espresso meets fresh milk and palm sugar. Stir to bring the three layers together.",
      ),
      profile: [0, 2, 1],
    },
    {
      id: "mont-blanc",
      name: "Mont Blanc",
      price: 34000,
      category: 1,
      image: "mont-blanc",
      description: t(
        "Kopi dingin dengan krim dan kakao.",
        "Iced coffee with cream and cocoa.",
      ),
      detail: t(
        "Kopi hitam dingin dengan krim dan taburan kakao. Teguk langsung untuk merasakan dua lapisan ini.",
        "Iced black coffee with cream and a dusting of cocoa. Sip through the cream to taste both layers.",
      ),
      profile: [0, 1, 1],
    },
    {
      id: "chai-latte",
      name: "Chai Latte",
      price: 29000,
      category: 2,
      image: "latte",
      description: t(
        "Teh hitam, rempah, dan susu.",
        "Black tea, spices and milk.",
      ),
      detail: t(
        "Teh hitam dengan susu hangat, kayu manis, dan kapulaga.",
        "Black tea steeped with warm milk, cinnamon and cardamom.",
      ),
      profile: [1, 1, 2],
    },
    {
      id: "iced-chocolate",
      name: t("Es Cokelat", "Iced Chocolate"),
      price: 30000,
      category: 2,
      image: "cream",
      description: t(
        "Cokelat susu dengan krim.",
        "Milk chocolate with whipped cream.",
      ),
      detail: t(
        "Cokelat pekat, susu dingin, dan krim lembut di atas es.",
        "Rich chocolate, cold milk and soft whipped cream over ice.",
      ),
      profile: [0, 2, 1],
    },
    {
      id: "croissant",
      name: "Butter Croissant",
      category: 3,
      price: 26000,
      description: t(
        "Pastry renyah berlapis mentega.",
        "Flaky layers of buttery pastry.",
      ),
      detail: t(
        "Croissant mentega dengan bagian luar renyah dan bagian tengah lembut.",
        "A buttery croissant with a crisp shell and a soft centre.",
      ),
    },
    {
      id: "fries",
      name: t("Kentang Goreng", "French Fries"),
      category: 4,
      price: 22000,
      description: t(
        "Kentang goreng dengan garam laut.",
        "Crispy fries with sea salt.",
      ),
      detail: t(
        "Kentang goreng hangat bertabur garam laut untuk dinikmati bersama.",
        "A warm portion of fries with a sprinkle of sea salt to share.",
      ),
    },
  ];
}
export const price = (p: Item, l: Lang) =>
  (l === "id" ? "Rp" : "IDR ") +
  p.price.toLocaleString(l === "id" ? "id-ID" : "en-US");
export const featured = ["americano", "es-kopi-susu-gula-aren", "mont-blanc"];
export function validate(items: Item[]) {
  if (
    new Set(items.map((p) => p.id)).size !== items.length ||
    items.some(
      (p) =>
        !p.name.trim() ||
        !p.description.trim() ||
        !p.detail.trim() ||
        !Number.isInteger(p.price) ||
        p.price <= 0,
    )
  )
    throw Error("Invalid menu data");
  if (
    quizEnabled &&
    [1, 2].some(
      (c) => !items.some((p) => p.category === c && p.profile?.length === 3),
    )
  )
    throw Error("Missing quiz category");
  if (
    new Set(featured).size !== 3 ||
    featured.some(
      (id) => !items.find((p) => p.id === id && p.profile && p.image),
    )
  )
    throw Error("Expected three featured drinks");
}
