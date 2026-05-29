import { products, stores } from "./mock-data";
import { Product } from "./types";

export function getRecommendations(
  viewedProductIds: string[] = [],
  wishlistIds: string[] = [],
  cartProductIds: string[] = []
): Product[] {
  const seen = new Set<string>([...viewedProductIds, ...wishlistIds, ...cartProductIds]);
  const scored = products
    .filter((p) => !seen.has(p.id))
    .map((p) => {
      let score = 0;
      const store = stores.find((s) => s.id === p.storeId);

      // Same category boost
      for (const vp of viewedProductIds) {
        const vProd = products.find((x) => x.id === vp);
        if (vProd && vProd.category === p.category) score += 2;
      }

      // Closer store boost
      if (store && store.distance <= 1) score += 3;
      else if (store && store.distance <= 3) score += 1.5;

      // Top rated boost
      if (p.rating >= 4.7) score += 2;
      else if (p.rating >= 4.5) score += 1;

      // Stock availability
      if (p.stock > 20) score += 0.5;

      return { product: p, score };
    });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 8).map((s) => s.product);
}
