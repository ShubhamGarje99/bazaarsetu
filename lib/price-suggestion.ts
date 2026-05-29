export type PricingStrategy = "Economic" | "Competitive" | "Premium";

export interface PriceSuggestion {
  suggestedPrice: number;
  projectedMargin: number;
  potentialProfit: number;
  reasoning: string;
  competitorBenchmark: string;
}

const categoryMargins: Record<string, Record<PricingStrategy, number>> = {
  "Grocery & Dairy": { Economic: 0.15, Competitive: 0.25, Premium: 0.35 },
  Bakery: { Economic: 0.2, Competitive: 0.35, Premium: 0.5 },
  "Fresh Produce": { Economic: 0.2, Competitive: 0.3, Premium: 0.4 },
  Pharmacy: { Economic: 0.1, Competitive: 0.18, Premium: 0.25 },
  "Electronics & General": { Economic: 0.15, Competitive: 0.25, Premium: 0.35 },
  default: { Economic: 0.15, Competitive: 0.25, Premium: 0.35 },
};

export function suggestPrice(
  costPrice: number,
  category: string,
  strategy: PricingStrategy
): PriceSuggestion {
  const margins = categoryMargins[category] || categoryMargins.default;
  const margin = margins[strategy];
  const suggestedPrice = Math.round(costPrice * (1 + margin));
  const projectedMargin = Math.round(margin * 100);
  const potentialProfit = suggestedPrice - costPrice;

  const reasonings: Record<PricingStrategy, string> = {
    Economic:
      "Lower margin strategy to drive volume and attract price-sensitive local customers.",
    Competitive:
      "Balanced pricing aligned with local market rates for steady turnover.",
    Premium:
      "Premium positioning leverages local trust and quality perception for higher margins.",
  };

  const benchmarks: Record<string, string> = {
    "Grocery & Dairy": `Local kirana stores price around ₹${Math.round(costPrice * 1.2)}–₹${Math.round(costPrice * 1.4)}`,
    Bakery: `Home bakers in Indiranagar charge ₹${Math.round(costPrice * 1.5)}–₹${Math.round(costPrice * 2.2)}`,
    "Fresh Produce": `Farm-fresh vendors price at ₹${Math.round(costPrice * 1.3)}–₹${Math.round(costPrice * 1.6)}`,
    Pharmacy: `Pharmacy margins are regulated; typical is ₹${Math.round(costPrice * 1.15)}–₹${Math.round(costPrice * 1.25)}`,
    "Electronics & General": `Market rate for accessories is ₹${Math.round(costPrice * 1.3)}–₹${Math.round(costPrice * 1.5)}`,
    default: `Market benchmark around ₹${Math.round(costPrice * 1.3)}`,
  };

  return {
    suggestedPrice,
    projectedMargin,
    potentialProfit,
    reasoning: reasonings[strategy],
    competitorBenchmark: benchmarks[category] || benchmarks.default,
  };
}
