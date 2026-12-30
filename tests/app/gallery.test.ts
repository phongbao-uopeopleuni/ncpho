import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { GALLERY_ITEMS, gallerySrcSet } from "../../src/data/gallery";
import { featuredDishes } from "../../src/data/featured";
import { dishArtwork } from "../../src/data/dishArtwork";
import { menuCategories, priceNumber } from "../../src/data/menu";

test("every gallery srcset candidate exists in public/", () => {
  for (const item of GALLERY_ITEMS) {
    const candidates = gallerySrcSet(item).split(", ").map((candidate) => candidate.split(" "));
    assert.deepEqual(candidates.map(([, width]) => width), ["360w", "720w", "1200w"], item.id);
    for (const [url] of candidates) {
      // Missing files mean scripts/optimize-special-meals.py was not re-run after adding a photo.
      assert.ok(existsSync(new URL(`../../public/${url.replace(/^\/+/, "")}`, import.meta.url)), `${item.id}: ${url}`);
    }
  }
});

test("signature cards use six real dishes, matching catalogue prices and gallery photographs in both languages", () => {
  const en = featuredDishes("en");
  const vi = featuredDishes("vi");
  assert.equal(en.length, 6);
  assert.equal(new Set(en.map(d => d.id)).size, 6);
  assert.deepEqual(en.map(d => [d.id, d.category, d.image]), vi.map(d => [d.id, d.category, d.image]));
  assert.equal(en.find(d => d.id === "p18")?.price, "from $15.50");
  assert.equal(en.find(d => d.id === "a8")?.price, "$8.90");
  for (const lang of ["en", "vi"] as const) for (const card of featuredDishes(lang)) {
    const category = menuCategories(lang).find(c => c.id === card.category);
    const dish = category?.items.find(i => i.id === card.id);
    assert.ok(dish && "name" in dish);
    assert.equal(card.menuName, dish.name);
    assert.ok(GALLERY_ITEMS.some(item => item.image === card.image));
    const prices = Object.values(dish.variations || {}).map(priceNumber).filter((n): n is number => n !== undefined);
    const expected = prices.length ? `$${Math.min(...prices).toFixed(2)}` : dish.price;
    assert.ok(expected && card.price?.endsWith(expected), card.id);
  }
});

test("approved dish art uses existing responsive photos and bounded SVG contours", () => {
  for (const dish of featuredDishes("en")) {
    for (const path of [dish.stageImage, dish.thumbnailImage]) {
      assert.ok(existsSync(new URL(`../../public/${path.replace(/^\/+/, "")}`, import.meta.url)));
    }
    const { path, viewBox } = dishArtwork(dish.id);
    assert.match(path, /^M [-0-9. ]+(?: C [-0-9. ]+)+ Z$/);
    const bounds = viewBox.split(" ").map(Number);
    assert.equal(bounds.length, 4);
    assert.ok(bounds.every(Number.isFinite) && bounds[2] > 0 && bounds[3] > 0);
  }
});
