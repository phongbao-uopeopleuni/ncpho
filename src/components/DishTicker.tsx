import { Language } from "../constants";

/** Dish names as the Vietnamese menu lists them; they read the same in both languages. */
const DISHES = [
  "Phở Đặc Biệt", "Bún Bò Cay", "Bánh Mì", "Gỏi Cuốn Tôm", "Chả Giò",
  "Bò Kho", "Cơm Sườn Trứng", "Bún Thịt Bò Nướng", "Cà Phê Sữa Đá", "Phở Chay",
];

function Run({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {DISHES.map(dish => (
        <li key={dish} className="flex items-center whitespace-nowrap">
          <span className="serif-italic px-6 text-2xl text-hero-gold sm:px-8 sm:text-3xl">{dish}</span>
          <span className="text-sm text-hero-gold/50" aria-hidden>✦</span>
        </li>
      ))}
    </ul>
  );
}

/** A slow band of signature dishes under the hero. CSS-only loop; still for reduced motion. */
export default function DishTicker({ lang }: { lang: Language }) {
  return (
    <section className="dish-ticker bg-primary py-5 sm:py-6" aria-label={lang === "en" ? "Signature dishes" : "Món đặc trưng"}>
      <div className="dish-ticker-window">
        <div className="dish-ticker-track">
          <Run />
          <Run hidden />
        </div>
      </div>
    </section>
  );
}
