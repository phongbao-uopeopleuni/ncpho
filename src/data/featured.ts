import { GALLERY_ITEMS, gallerySrcSet } from "./gallery";
import { menuCategories, menuCopy, priceNumber } from "./menu";
import type { Language, MenuDishItem } from "../constants";

const picks = [
  { photo: "food-3", dish: "p18", label: { en: "Eye Round Steak & Brisket Phở", vi: "Phở Tái Nạm" } },
  { photo: "food-2", dish: "a8", label: { en: "Vietnamese Bánh Mì", vi: "Bánh Mì Việt Nam" } },
  { photo: "food-23", dish: "sp-83", label: { en: "Spicy Beef Noodle Soup", vi: "Bún Bò Cay" } },
  { photo: "food-19", dish: "b37", label: { en: "Lemongrass Beef Vermicelli", vi: "Bún Bò Sả" } },
  { photo: "food-14", dish: "f61", label: { en: "House Special Fried Rice", vi: "Cơm Chiên Đặc Biệt" } },
  { photo: "food-17", dish: "v66", label: { en: "Shaking Tofu with Rice", vi: "Cơm Đậu Hũ Lúc Lắc" } },
] as const;

export function featuredDishes(lang: Language) {
  return picks.map(pick => {
    const category = menuCategories(lang).find(c => c.items.some(item => item.id === pick.dish));
    const dish = category?.items.find((item): item is MenuDishItem => item.id === pick.dish && "name" in item);
    const photo = GALLERY_ITEMS.find(item => item.id === pick.photo);
    if (!category || !dish || !photo) throw new Error(`Featured dish is missing: ${pick.dish}`);
    const prices = Object.values(dish.variations || {}).map(priceNumber).filter((n): n is number => n !== undefined);
    const price = prices.length
      ? `${new Set(prices).size > 1 ? menuCopy[lang].from + " " : ""}$${Math.min(...prices).toFixed(2)}`
      : dish.price;
    const base = import.meta.env?.BASE_URL ?? "/";
    return { id: dish.id, name: pick.label[lang], category: category.id, categoryTitle: category.title, menuName: dish.name, price, image: photo.image, srcSet: gallerySrcSet(photo),
      stageImage: `${base}images/special-meals/${photo.id}-720.webp`,
      thumbnailImage: `${base}images/special-meals/${photo.id}-360.webp` };
  });
}
