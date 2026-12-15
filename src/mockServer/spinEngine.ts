import { CONFIGS } from "../GameConfig";
import {
  COCKTAIL_RECIPES,
  COCKTAIL_TRIGGER_CHANCE,
  LINE_MULTIPLIERS,
  SYMBOL_WEIGHTS,
} from "./paytable";
import type { ServerSymbolCode } from "./paytable";

const TOTAL_WEIGHT = SYMBOL_WEIGHTS.reduce((sum, s) => sum + s.weight, 0);

const pickSymbol = (): ServerSymbolCode => {
  let roll = Math.random() * TOTAL_WEIGHT;
  for (const { code, weight } of SYMBOL_WEIGHTS) {
    roll -= weight;
    if (roll <= 0) return code;
  }
  return SYMBOL_WEIGHTS[SYMBOL_WEIGHTS.length - 1].code;
};

/** Build a fresh 3×3 grid as columns of 3 symbols (server `spin_result` shape). */
export const generateSpinResult = (): ServerSymbolCode[][] => {
  return Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => pickSymbol()));
};

const symbolAt = (grid: ServerSymbolCode[][], col: number, row: number): ServerSymbolCode => {
  return grid[col][row];
};

const evaluatePaylines = (grid: ServerSymbolCode[][], bet: number): WinInfo[] => {
  const wins: WinInfo[] = [];

  CONFIGS.lines.forEach((line, paylineIndex) => {
    const symbols = line.map((row, col) => symbolAt(grid, col, row));
    const first = symbols[0];
    if (symbols.every((s) => s === first)) {
      wins.push({
        payline_index: paylineIndex,
        symbol: first,
        payout: bet * LINE_MULTIPLIERS[first],
      });
    }
  });

  return wins;
};

const evaluateCocktails = (grid: ServerSymbolCode[][], bet: number): WinInfo[] => {
  const present = new Set<ServerSymbolCode>();
  grid.forEach((col) => col.forEach((s) => present.add(s)));

  const eligible = COCKTAIL_RECIPES.filter(
    ({ symbols }) =>
      symbols.every((s) => present.has(s)) && Math.random() < COCKTAIL_TRIGGER_CHANCE,
  );

  // At most one cocktail win per spin — pick the highest multiplier match.
  if (eligible.length === 0) return [];
  const best = eligible.reduce((a, b) => (b.multiplier > a.multiplier ? b : a));
  return [
    {
      payline_index: -1,
      symbol: best.name,
      payout: bet * best.multiplier,
      multiplier: best.multiplier,
    },
  ];
};

export const evaluateSpin = (grid: ServerSymbolCode[][], bet: number): SpinResponse => {
  const wins = [...evaluatePaylines(grid, bet), ...evaluateCocktails(grid, bet)];
  const payout = wins.reduce((sum, w) => sum + w.payout, 0);

  return {
    spin_result: grid,
    wins,
    payout,
  };
};
