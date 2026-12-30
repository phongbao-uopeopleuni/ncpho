import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { Language } from "../constants";
import { featuredDishes } from "../data/featured";
import { dishArtwork } from "../data/dishArtwork";
import { menuPath } from "../site";

const copy = {
  en: {
    p18: ["Beef Phở", "Slow-simmered broth, tender beef, rice noodles and fresh herbs."],
    a8: ["Bánh Mì", "Crisp Vietnamese baguette, savory filling and fresh vegetables."],
    "sp-83": ["Spicy Beef Soup", "Rich, spicy broth with beef and hearty rice noodles."],
    b37: ["Lemongrass Beef", "Vermicelli, fragrant beef, crisp vegetables and fresh herbs."],
    f61: ["Special Fried Rice", "Wok-fried rice with BBQ pork, Chinese sausage and shrimp."],
    v66: ["Shaking Tofu", "Colorful vegetables and savory shaking tofu with steamed rice."],
  },
  vi: {
    p18: ["Phở Bò", "Nước dùng hầm chậm, thịt bò mềm, bánh phở và rau thơm tươi."],
    a8: ["Bánh Mì", "Bánh mì Việt Nam giòn rụm, nhân đậm đà và rau tươi."],
    "sp-83": ["Bún Bò Cay", "Nước dùng đậm đà, vị cay, thịt bò và sợi bún."],
    b37: ["Bún Bò Sả", "Bún, thịt bò thơm sả, rau giòn và rau thơm tươi."],
    f61: ["Cơm Chiên Đặc Biệt", "Cơm chiên cùng thịt xá xíu, lạp xưởng và tôm."],
    v66: ["Đậu Hũ Lúc Lắc", "Đậu hũ lúc lắc đậm vị, rau củ và cơm trắng."],
  },
} as const;

type Meal = ReturnType<typeof featuredDishes>[number];
function DishArt({ meal, thumbnail = false }: { meal: Meal; thumbnail?: boolean }) {
  const { path, viewBox } = dishArtwork(meal.id);
  const clipId = `signature-${thumbnail ? "thumb" : "stage"}-${meal.id}`;
  return <svg className="signature-dish-art" viewBox={viewBox} preserveAspectRatio="xMidYMid meet"
    role={thumbnail ? undefined : "img"} aria-label={thumbnail ? undefined : meal.name}
    aria-hidden={thumbnail || undefined} focusable="false">
    <defs><clipPath id={clipId} clipPathUnits="userSpaceOnUse"><path d={path} /></clipPath></defs>
    <image href={thumbnail ? meal.thumbnailImage : meal.stageImage} width="720" height="1018"
      preserveAspectRatio="none" clipPath={`url(#${clipId})`} />
  </svg>;
}

export default function SpecialMeals({ lang }: { lang: Language }) {
  const meals = featuredDishes(lang);
  const [selected, setSelected] = useState(0);
  const meal = meals[selected];
  const [short, detail] = copy[lang][meal.id as keyof typeof copy.en];
  const ordinal = (i: number) => String(i + 1).padStart(2, "0");
  const move = (delta: number) => setSelected(i => (i + delta + meals.length) % meals.length);
  return (
    <section aria-labelledby="special-meals-heading" className="signature-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-8">
        <div className="signature-heading">
          <div>
            <p className="signature-kicker">{lang === "en" ? "THE NC PHỞ TABLE" : "BÀN ĂN NC PHỞ"}</p>
            <h2 id="special-meals-heading">{lang === "en" ? "Flavors worth " : "Hương vị đáng "}<em>{lang === "en" ? "sharing." : "sẻ chia."}</em></h2>
          </div>
          <p>{lang === "en" ? "Discover our signature favorites, made to bring the taste of Vietnam to your table." : "Khám phá những món đặc trưng, mang hương vị Việt Nam đến bàn ăn của bạn."}</p>
        </div>
        <div className="signature-experience">
          <div className="signature-stage">
            <div className="signature-stage-top"><span className="signature-stamp">NC<span>·</span>PHỞ</span><span>{lang === "en" ? "FRESH FROM OUR KITCHEN" : "TƯƠI NGON TỪ CĂN BẾP"}</span></div>
            <div className="signature-mat" aria-hidden="true" />
            <div className="signature-dish-layer" key={meal.id}><DishArt meal={meal} /></div>
            <div className="signature-stage-bottom">
              <span className="signature-desktop-label">WASHINGTON · NC</span><span className="signature-mobile-label" aria-hidden="true">{short}</span>
              <span className="signature-desktop-label">{ordinal(selected)} / {String(meals.length).padStart(2, "0")}</span><span className="signature-mobile-label" aria-hidden="true">{meal.price}</span>
            </div>
          </div>
          <div className="signature-info">
            <div className="signature-meta"><span>{meal.categoryTitle}</span><span>{ordinal(selected)}</span></div>
            <div className="signature-description" aria-live="polite" aria-atomic="true">
              <h3>{meal.name}</h3><p>{detail}</p><p className="signature-price">{meal.price}</p>
            </div>
            <Link className="signature-menu-link" to={`${menuPath(lang)}#menu-${meal.category}`}>{lang === "en" ? "Discover on the menu" : "Khám phá trong thực đơn"}<ArrowUpRight size={18} aria-hidden /></Link>
            <div className="signature-navigation">
              <button type="button" onClick={() => move(-1)} aria-label={lang === "en" ? "Previous dish" : "Món trước"}><ChevronLeft size={20} aria-hidden /></button>
              <button type="button" onClick={() => move(1)} aria-label={lang === "en" ? "Next dish" : "Món tiếp theo"}><ChevronRight size={20} aria-hidden /></button>
              <span>{lang === "en" ? "Explore all six favorites" : "Khám phá cả sáu món"}</span>
            </div>
          </div>
          <div className="signature-tray">
            <div className="signature-tray-heading"><span>{lang === "en" ? "THE SIGNATURE COLLECTION" : "BỘ SƯU TẬP MÓN ĐẶC TRƯNG"}</span><Link to={menuPath(lang)}>{lang === "en" ? "Full menu" : "Thực đơn đầy đủ"} <ArrowUpRight size={13} aria-hidden /></Link></div>
            <div className="signature-options" role="group" aria-label={lang === "en" ? "Select a signature dish" : "Chọn món đặc trưng"}>
              {meals.map((item, i) => <button key={item.id} type="button" data-featured-dish={item.id} aria-pressed={i === selected}
                aria-label={`${item.name}, ${item.price}`} onClick={() => setSelected(i)}>
                <span className="signature-option-index" aria-hidden="true">{ordinal(i)}</span>
                <span className="signature-thumb"><DishArt meal={item} thumbnail /></span>
                <span className="signature-option-label">{copy[lang][item.id as keyof typeof copy.en][0]}</span>
              </button>)}
            </div>
          </div>
        </div>
        <div className="signature-gallery-link"><Link to="/gallery">{lang === "en" ? "View all food photos" : "Xem tất cả ảnh món ăn"} <ArrowUpRight size={16} aria-hidden /></Link></div>
      </div>
    </section>
  );
}
