import { Link } from "react-router-dom";
import type { Language } from "../constants";
import { menuPath } from "../site";
import { menuCategories } from "../data/menu";
import { ArrowUpRight } from "lucide-react";
import SpecialMeals from "./SpecialMeals";

const previewIds = ["pho", "appetizers", "vermicelli", "rice", "vegetarian", "specials"];

export default function MenuSection({ lang }: { lang: Language }) {
  const categories = menuCategories(lang);
  return <>
    <SpecialMeals lang={lang} />
    <section className="menu-home-preview" aria-labelledby="menu-preview-heading">
      <p className="menu-eyebrow">{lang === "en" ? "Our Menu" : "Thực đơn"}</p>
      <h2 id="menu-preview-heading">{lang === "en" ? "Find your next favorite" : "Tìm món ngon bạn yêu thích"}</h2>
      <p>{lang === "en" ? "Choose a category to see dishes, prices and options." : "Chọn danh mục để xem các món ăn, giá và lựa chọn."}</p>
      <div className="category-preview">
        {previewIds.map(id => categories.find(c => c.id === id)!).map(c => (
          <Link key={c.id} to={`${menuPath(lang)}#menu-${c.id}`} className="category-preview-link">
            <div><strong>{c.title}</strong><span>{c.items.filter(item => "name" in item).length} {lang === "en" ? "items" : "món"}</span></div><ArrowUpRight size={18} aria-hidden />
          </Link>
        ))}
      </div>
      <Link to={menuPath(lang)} className="menu-full-link">{lang === "en" ? "Explore the full menu" : "Xem toàn bộ thực đơn"}<ArrowUpRight size={18} aria-hidden /></Link>
    </section>
  </>;
}
