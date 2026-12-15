/**
 * Mock paytable — multipliers are relative to bet amount.
 * Exact RTP of the original server is unknown; values target frequent small
 * line wins with rarer cocktail bonuses.
 */

export type ServerSymbolCode = "LE" | "CH" | "AP" | "ST" | "BB" | "WA" | "VO" | "GI" | "WH";

/** Weight for RNG picks — fruits common; spirits rare so cocktails stay special. */
export const SYMBOL_WEIGHTS: { code: ServerSymbolCode; weight: number }[] = [
  { code: "LE", weight: 18 },
  { code: "CH", weight: 18 },
  { code: "AP", weight: 16 },
  { code: "ST", weight: 14 },
  { code: "BB", weight: 14 },
  { code: "WA", weight: 14 },
  { code: "VO", weight: 3 },
  { code: "GI", weight: 3 },
  { code: "WH", weight: 3 },
];

/** When recipe ingredients are on the grid, chance to award that cocktail. */
export const COCKTAIL_TRIGGER_CHANCE = 0.22;

/** Line win: 3 matching symbols on a payline → bet × multiplier. */
export const LINE_MULTIPLIERS: Record<ServerSymbolCode, number> = {
  LE: 2,
  CH: 2,
  AP: 3,
  ST: 4,
  BB: 4,
  WA: 5,
  VO: 8,
  GI: 10,
  WH: 12,
};

export type CocktailRecipe = {
  name: string;
  symbols: [ServerSymbolCode, ServerSymbolCode];
  multiplier: number;
};

/** Cocktail wins when both recipe symbols appear anywhere on the grid. */
export const COCKTAIL_RECIPES: CocktailRecipe[] = [
  { name: "Mojito", symbols: ["LE", "VO"], multiplier: 4 },
  { name: "Whiskey Gin Sour", symbols: ["WH", "GI"], multiplier: 11 },
  { name: "Blueberry Gin Fizz", symbols: ["BB", "GI"], multiplier: 3 },
  { name: "Strawberry Gin Smash", symbols: ["ST", "GI"], multiplier: 14 },
  { name: "Cherry Caipiroska", symbols: ["CH", "VO"], multiplier: 26 },
];
