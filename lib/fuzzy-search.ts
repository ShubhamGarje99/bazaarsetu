import { products } from "./mock-data";
import { Product } from "./types";

const synonymMap: Record<string, string[]> = {
  dahi: ["curd", "yogurt"],
  curd: ["dahi", "yogurt"],
  yogurt: ["dahi", "curd"],
  atta: ["flour", "wheat flour"],
  flour: ["atta", "wheat flour"],
  "wheat flour": ["atta", "flour"],
  aloo: ["potato"],
  potato: ["aloo"],
  doodh: ["milk"],
  milk: ["doodh"],
  pyaz: ["onion"],
  onion: ["pyaz"],
  tamatar: ["tomato"],
  tomato: ["tamatar"],
  dhaniya: ["coriander"],
  coriander: ["dhaniya"],
  bread: ["pav", "bun", "sourdough"],
  pav: ["bread", "bun", "sourdough"],
  bun: ["bread", "pav", "sourdough"],
  sourdough: ["bread", "pav", "bun"],
  "laptop bag": ["notebook carry case", "laptop sleeve"],
  "notebook carry case": ["laptop bag", "laptop sleeve"],
  "laptop sleeve": ["laptop bag", "notebook carry case"],
};

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}

function normalizeToken(token: string): string {
  return token.toLowerCase().trim().replace(/[^a-z0-9\s]/g, "");
}

function getSynonyms(token: string): string[] {
  return synonymMap[normalizeToken(token)] || [];
}

function tokenScore(queryToken: string, textToken: string): number {
  const q = normalizeToken(queryToken);
  const t = normalizeToken(textToken);
  if (q === t) return 1.0;
  if (t.includes(q) || q.includes(t)) return 0.9;
  const dist = levenshtein(q, t);
  if (dist <= 2 && q.length > 3) return 0.75;
  if (getSynonyms(q).includes(t)) return 0.85;
  if (getSynonyms(t).includes(q)) return 0.85;
  return 0;
}

function productScore(product: Product, queryTokens: string[]): number {
  const textTokens: string[] = [
    ...product.name.split(/\s+/),
    ...product.tags,
    ...product.description.split(/\s+/),
  ].map(normalizeToken);

  let score = 0;
  for (const qt of queryTokens) {
    let best = 0;
    for (const tt of textTokens) {
      const s = tokenScore(qt, tt);
      if (s > best) best = s;
    }
    score += best;
  }
  return score / queryTokens.length;
}

export function searchProducts(query: string, allProducts = products): { results: Product[]; smartMatch: boolean } {
  const q = query.trim();
  if (!q) return { results: allProducts, smartMatch: false };

  const queryTokens = q.split(/\s+/).map(normalizeToken).filter(Boolean);
  let smartMatch = false;

  const scored = allProducts.map((p) => {
    const score = productScore(p, queryTokens);
    return { product: p, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const results = scored.filter((s) => s.score > 0.15).map((s) => s.product);

  // Check if any synonym or typo correction was used
  for (const qt of queryTokens) {
    for (const p of results) {
      const textTokens = [...p.name.split(/\s+/), ...p.tags].map(normalizeToken);
      for (const tt of textTokens) {
        if (qt !== tt && tokenScore(qt, tt) > 0 && tokenScore(qt, tt) < 1) {
          smartMatch = true;
        }
      }
    }
  }

  return { results, smartMatch };
}
