/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { BRAND_INFO, Language } from "../constants";
import { menuPath } from "../site";

interface HeroProps {
  lang: Language;
}

/**
 * Thin steam filaments (100×100 frame) rising from behind the far rim, where the photo's own
 * steam is: curls grow and drift right as they rise, so the photo's steam appears to move.
 */
const STEAM_PATHS = [
  "M50.1 24.0 L50.3 23.2 50.5 22.4 50.7 21.5 50.8 20.7 51.0 19.9 51.1 19.1 51.2 18.2 51.1 17.4 50.9 16.6 50.5 15.8 50.2 14.9 50.1 14.1 50.3 13.3 50.7 12.5 51.0 11.6 51.4 10.8 51.8 10.0 52.4 9.2 53.4 8.4 54.4 7.5 55.2 6.7 55.5 5.9 55.2 5.1 54.7 4.2 54.2 3.4 53.8 2.6 53.4 1.8 52.8 0.9 51.8 0.1 51.0 -0.7 50.6 -1.5 51.2 -2.4 52.4 -3.2 54.0 -4.0",
  "M53.3 23.0 L53.4 22.2 53.5 21.4 53.6 20.6 53.6 19.8 53.6 19.0 53.4 18.2 53.3 17.4 53.3 16.6 53.7 15.9 54.2 15.1 54.7 14.3 55.2 13.5 55.7 12.7 56.5 11.9 57.3 11.1 57.6 10.3 57.3 9.5 56.6 8.7 56.1 7.9 55.9 7.1 55.6 6.3 55.2 5.5 54.9 4.7 55.2 3.9 56.4 3.1 58.1 2.4 59.6 1.6 60.5 0.8 61.1 -0.0 61.8 -0.8 62.4 -1.6 62.3 -2.4 61.1 -3.2 59.2 -4.0",
  "M56.2 24.0 L56.1 23.2 56.2 22.4 56.2 21.5 56.2 20.7 56.2 19.9 56.1 19.1 56.1 18.2 56.2 17.4 56.5 16.6 56.9 15.8 57.5 14.9 58.0 14.1 58.4 13.3 58.8 12.5 59.2 11.6 59.8 10.8 60.3 10.0 60.7 9.2 60.7 8.4 60.4 7.5 59.8 6.7 59.0 5.9 58.5 5.1 58.2 4.2 58.1 3.4 58.2 2.6 58.1 1.8 58.1 0.9 58.3 0.1 59.0 -0.7 60.3 -1.5 62.0 -2.4 63.7 -3.2 65.0 -4.0",
  "M58.2 22.0 L58.5 21.2 58.6 20.5 58.8 19.7 58.9 18.9 58.9 18.2 58.7 17.4 58.6 16.6 58.7 15.9 59.1 15.1 59.7 14.4 60.2 13.6 60.8 12.8 61.7 12.1 62.6 11.3 63.0 10.5 62.7 9.8 62.2 9.0 61.9 8.2 61.7 7.5 61.2 6.7 60.8 5.9 61.0 5.2 62.3 4.4 64.0 3.6 65.3 2.9 66.2 2.1 67.1 1.4 68.1 0.6 68.3 -0.2 67.2 -0.9 65.3 -1.7 64.1 -2.5 63.8 -3.2 63.9 -4.0",
  "M61.0 23.0 L60.9 22.2 61.0 21.4 61.0 20.6 61.1 19.8 61.2 19.0 61.5 18.2 62.1 17.4 62.6 16.6 63.2 15.9 63.6 15.1 63.9 14.3 64.3 13.5 64.7 12.7 64.9 11.9 64.6 11.1 64.0 10.3 63.4 9.5 63.2 8.7 63.3 7.9 63.6 7.1 63.8 6.3 64.1 5.5 64.8 4.7 66.1 3.9 67.8 3.1 69.2 2.4 70.0 1.6 70.1 0.8 69.9 -0.0 69.8 -0.8 69.6 -1.6 69.0 -2.4 67.7 -3.2 66.1 -4.0",
  "M63.7 24.0 L63.8 23.2 63.8 22.4 63.9 21.5 64.1 20.7 64.4 19.9 64.9 19.1 65.3 18.2 65.8 17.4 66.1 16.6 66.2 15.8 66.4 14.9 66.6 14.1 66.8 13.3 66.8 12.5 66.5 11.6 66.0 10.8 65.4 10.0 65.0 9.2 65.0 8.4 65.3 7.5 65.8 6.7 66.2 5.9 66.7 5.1 67.2 4.2 68.1 3.4 69.3 2.6 70.7 1.8 71.9 0.9 72.4 0.1 72.3 -0.7 71.8 -1.5 71.1 -2.4 70.6 -3.2 70.2 -4.0",
  "M54.7 25.0 L54.9 24.1 55.2 23.3 55.6 22.4 56.1 21.6 56.6 20.7 56.9 19.9 57.1 19.0 57.3 18.2 57.4 17.3 57.4 16.5 57.0 15.6 56.7 14.8 56.7 13.9 57.2 13.1 57.9 12.2 58.6 11.4 59.3 10.5 60.3 9.6 61.5 8.8 62.6 7.9 62.9 7.1 62.4 6.2 61.8 5.4 61.4 4.5 61.1 3.7 60.5 2.8 59.7 2.0 59.6 1.1 60.6 0.3 62.5 -0.6 64.5 -1.4 65.8 -2.3 66.9 -3.1 68.1 -4.0",
  "M60.3 25.0 L60.3 24.1 60.3 23.3 60.3 22.4 60.2 21.6 60.2 20.7 60.0 19.9 59.8 19.0 59.8 18.2 60.0 17.3 60.4 16.5 60.9 15.6 61.3 14.8 61.7 13.9 62.1 13.1 62.7 12.2 63.3 11.4 63.6 10.5 63.5 9.6 62.8 8.8 62.1 7.9 61.4 7.1 61.1 6.2 60.9 5.4 60.6 4.5 60.3 3.7 60.2 2.8 60.8 2.0 62.1 1.1 63.8 0.3 65.3 -0.6 66.1 -1.4 66.6 -2.3 66.8 -3.1 67.2 -4.0",
  "M46.8 25.0 L46.8 24.1 46.8 23.3 46.7 22.4 46.7 21.6 46.7 20.7 46.8 19.9 47.1 19.0 47.5 18.2 47.9 17.3 48.3 16.5 48.6 15.6 48.8 14.8 49.0 13.9 49.2 13.1 49.4 12.2 49.5 11.4 49.5 10.5 49.2 9.6 48.6 8.8 47.9 7.9 47.2 7.1 46.7 6.2 46.6 5.4 46.7 4.5 47.0 3.7 47.2 2.8 47.4 2.0 47.7 1.1 48.4 0.3 49.5 -0.6 50.9 -1.4 52.3 -2.3 53.5 -3.1 54.0 -4.0",
  "M67.1 23.0 L67.4 22.2 67.6 21.4 67.8 20.6 67.9 19.8 68.1 19.0 68.2 18.2 68.1 17.4 67.8 16.6 67.6 15.9 67.5 15.1 67.8 14.3 68.2 13.5 68.6 12.7 69.1 11.9 69.7 11.1 70.6 10.3 71.6 9.5 72.4 8.7 72.5 7.9 72.1 7.1 71.6 6.3 71.2 5.5 70.9 4.7 70.4 3.9 69.6 3.1 69.0 2.4 69.3 1.6 70.5 0.8 72.1 -0.0 73.6 -0.8 74.6 -1.6 75.5 -2.4 76.7 -3.2 77.9 -4.0",
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero({ lang }: HeroProps) {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  // Steam, glow and zoom only run while the hero is on screen.
  const inView = useInView(sectionRef, { amount: 0.15 });
  const textItem: Variants = reducedMotion
    ? { hidden: { opacity: 1 }, shown: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 18 }, shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } };

  return (
    <section
      ref={sectionRef}
      id="home"
      className={`hero-warmth relative isolate overflow-hidden scroll-mt-24 pb-24 pt-24 sm:pt-32 lg:flex lg:min-h-svh lg:items-center lg:scroll-mt-32 lg:py-32 ${inView ? "hero-live" : ""}`}
    >
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-6 sm:gap-12 sm:px-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-8">
        <motion.div
          initial="hidden"
          animate="shown"
          transition={{ staggerChildren: reducedMotion ? 0 : 0.09 }}
          className="min-w-0"
        >
          <motion.p variants={textItem} className="mb-6 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-hero-ink sm:text-sm">
            <MapPin size={16} className="text-accent-clay" aria-hidden />
            {BRAND_INFO.location}
          </motion.p>
          <motion.h1 variants={textItem} className="font-serif text-hero-green">
            <span className="hero-brand block font-bold">
              NC PHO
            </span>
            <span className="mt-5 block font-sans text-xs font-semibold tracking-[0.17em] text-accent-clay sm:text-sm lg:text-base">
              VIETNAMESE NOODLE HOUSE
            </span>
          </motion.h1>
          <motion.p variants={textItem} className="mt-7 max-w-lg font-serif text-3xl italic leading-tight text-hero-ink sm:text-4xl">
            {lang === "en" ? "Comfort, by the bowl." : "Ấm lòng từ một tô phở."}
          </motion.p>
          <motion.p variants={textItem} className="mt-5 max-w-md text-base leading-relaxed text-hero-muted sm:text-lg">
            {lang === "en"
              ? "Slow-simmered broth, fresh herbs, and a warm Vietnamese welcome in the heart of Washington, NC."
              : "Nước dùng hầm chậm, rau thơm tươi và một lời chào Việt Nam ấm áp ngay tại Washington, NC."}
          </motion.p>
          <motion.div variants={textItem} className="mt-8 flex flex-wrap gap-3 sm:gap-4">
            <Link to={menuPath(lang)} className="cta-shine inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-accent-clay px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent-clay/20 transition-[background-color,transform,box-shadow] hover:-translate-y-0.5 hover:bg-hero-clay-hover hover:shadow-xl hover:shadow-accent-clay/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-clay motion-reduce:hover:translate-y-0 sm:gap-3 sm:px-7 sm:text-base">
              {lang === "en" ? "Explore Menu" : "Xem thực đơn"}
              <ArrowRight size={19} aria-hidden />
            </Link>
            <a
              href={`tel:${BRAND_INFO.phoneTel}`}
              className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full border border-hero-green/40 px-5 py-3.5 text-sm font-semibold text-hero-green transition-colors hover:border-hero-green hover:bg-hero-green hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-hero-green sm:px-7 sm:text-base"
            >
              <Phone size={18} aria-hidden />
              {lang === "en" ? "Call Us" : "Gọi ngay"}
            </a>
          </motion.div>
          <motion.p variants={textItem} className="mt-8 hidden border-t border-hero-green/15 pt-5 text-sm font-medium text-hero-muted sm:block">
            {lang === "en" ? "Phở · Bánh mì · Vietnamese favorites" : "Phở · Bánh mì · Hương vị Việt"}
          </motion.p>
        </motion.div>
        <motion.figure
          initial={reducedMotion ? false : { opacity: 0, x: 22 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease }}
          className="relative mx-auto w-full max-w-[21rem] sm:max-w-[30rem] lg:mr-0 lg:max-w-[34rem]"
        >
          <div className="hero-photo-frame pointer-events-none absolute -inset-2 rotate-3 bg-hero-gold/65 sm:-inset-3" aria-hidden />
          <div className="hero-photo-frame relative aspect-square overflow-hidden bg-hero-gold shadow-2xl shadow-hero-ink/15">
            <img
              src={`${import.meta.env.BASE_URL}images/gallery/food-3.webp`}
              alt={lang === "en" ? "A steaming bowl of beef phở with fresh herbs, lime, and Vietnamese accompaniments" : "Tô phở bò nóng hổi cùng rau thơm, chanh và các món ăn kèm Việt Nam"}
              width="1200"
              height="1697"
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="hero-simmer h-full w-full object-cover object-bottom"
            />
            {/* Decorative heat: a warm light over the broth and steam rising from it. Hidden for reduced motion. */}
            <div className="hero-glow" aria-hidden />
            <svg className="hero-steam" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden focusable="false">
              <defs>
                <filter id="hero-steam-wisp" x="-30%" y="-30%" width="160%" height="160%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.32" numOctaves="2" seed="7" result="noise" />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" xChannelSelector="R" yChannelSelector="G" result="frayed" />
                  <feGaussianBlur in="frayed" stdDeviation="0.32" />
                </filter>
              </defs>
              <g filter="url(#hero-steam-wisp)">
                {STEAM_PATHS.map(d => <path key={d} d={d} pathLength={100} />)}
              </g>
            </svg>
          </div>
          <figcaption className="hero-float absolute -bottom-6 -left-2 rounded-2xl bg-hero-surface px-5 py-4 shadow-xl shadow-hero-ink/10 sm:-left-5 sm:px-6">
            <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-accent-clay">
              {lang === "en" ? "A house favorite" : "Món ngon của nhà"}
            </span>
            <span className="mt-1.5 block font-serif text-xl font-bold text-hero-ink sm:text-2xl">
              {lang === "en" ? "Signature beef phở" : "Phở bò đặc biệt"}
            </span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
