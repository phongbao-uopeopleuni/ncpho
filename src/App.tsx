/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DishTicker from "./components/DishTicker";
import About from "./components/About";
import MenuSection from "./components/MenuSection";
import MenuPage from "./components/MenuPage";
import LazyBlogPage from "./components/LazyBlogPage";
import { menuPath, pathLanguage, siteUrl, translatedPath } from "./site";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import NotFound from "./components/NotFound";
import GalleryPage from "./components/GalleryPage";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsOfService from "./components/TermsOfService";
import SEO from "./components/SEO";
import { BRAND_INFO, GOOGLE_MAPS_URL, Language, ORDER_ONLINE_URL } from "./constants";

function Home({ lang }: { lang: Language }) {
  return (
    <>
      <SEO
        title={lang === "en" ? "Vietnamese Restaurant & Hot Soup in Washington, NC" : "Phở Việt và súp nóng tại Washington, NC"}
        titleBrand="NC PHO"
        description={
          lang === "en"
            ? "Find NC PHO in Washington, NC for Vietnamese phở, hot soup and fresh favorites when searching for food near me or a restaurant near me."
            : "Thưởng thức phở Việt, súp nóng và các món ngon tại NC PHO, Washington, NC. Ghé nhà hàng tại 1507 Carolina Ave để trải nghiệm hương vị Việt."
        }
        lang={lang}
      />
      <Hero lang={lang} />
      <DishTicker lang={lang} />
      <MenuSection lang={lang} />
      <About lang={lang} />
      <Contact lang={lang} />
    </>
  );
}

export default function App() {
  const { pathname, hash, search, key } = useLocation();
  // Menu and blog URLs carry their language (/vi/...); other pages follow the visitor's last choice.
  const urlLang = pathLanguage(pathname);
  const [preferredLang, setPreferredLang] = useState<Language>(() => urlLang ?? "en");
  const navigate = useNavigate();
  const lang: Language = urlLang ?? preferredLang;
  const setLang = (next: Language) => {
    setPreferredLang(next);
    if (urlLang) navigate({ pathname: translatedPath(pathname, next), search, hash });
  };

  useEffect(() => {
    if (urlLang) setPreferredLang(urlLang);
  }, [urlLang]);

  useEffect(() => {
    document.documentElement.lang = lang === "vi" ? "vi" : "en";
  }, [lang]);

  // Home section links scroll on click; menu categories filter in place.
  useEffect(() => {
    // Menu category links filter in place; moving the whole page makes the sidebar jump.
    if ((pathname === "/menu" || pathname === "/vi/menu") && hash) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    if (!hash) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const id = hash.slice(1);
    const run = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior, block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior });
      }
    };
    let frame = requestAnimationFrame(() => { frame = requestAnimationFrame(run); });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  return (
    <div className="app-shell flex flex-col min-h-screen" itemScope itemType="https://schema.org/Restaurant" itemID={siteUrl("/#restaurant")}>
      <meta itemProp="name" content={BRAND_INFO.name} />
      <meta itemProp="url" content={siteUrl()} />
      <meta itemProp="hasMenu" content={siteUrl(`${menuPath(lang)}#restaurant-menu`)} />
      <Navbar lang={lang} setLang={setLang} />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home lang={lang} />} />
          <Route path="/menu" element={<MenuPage lang="en" />} />
          <Route path="/vi/menu" element={<MenuPage lang="vi" />} />
          <Route path="/blog" element={<LazyBlogPage page="index" lang="en" />} />
          <Route path="/vi/blog" element={<LazyBlogPage page="index" lang="vi" />} />
          <Route path="/blog/:slug" element={<LazyBlogPage page="post" lang="en" />} />
          <Route path="/vi/blog/:slug" element={<LazyBlogPage page="post" lang="vi" />} />
          <Route path="/gallery" element={<GalleryPage lang={lang} />} />
          <Route path="/privacy" element={<PrivacyPolicy lang={lang} />} />
          <Route path="/terms" element={<TermsOfService lang={lang} />} />
          <Route path="*" element={<NotFound lang={lang} />} />
        </Routes>
      </main>

      <nav className="mobile-quick-actions" aria-label={lang === "en" ? "Quick actions" : "Thao tác nhanh"}>
        {ORDER_ONLINE_URL && <a href={ORDER_ONLINE_URL} target="_blank" rel="noopener noreferrer" className="quick-action-order">{lang === "en" ? "Order online" : "Đặt món"}</a>}
        <a href={`tel:${BRAND_INFO.phoneTel}`} className="quick-action-call" aria-label={lang === "en" ? `Call to order, ${BRAND_INFO.phone}` : `Gọi đặt món, ${BRAND_INFO.phone}`}>
          <Phone size={18} aria-hidden />{lang === "en" ? "Call to order" : "Gọi đặt món"}
        </a>
        <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="quick-action-directions">
          <MapPin size={18} aria-hidden />{lang === "en" ? "Directions" : "Chỉ đường"}
        </a>
      </nav>

      <Footer lang={lang} />
    </div>
  );
}
