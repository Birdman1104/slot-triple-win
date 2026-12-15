import { COCKTAILS_MAP, SYMBOL_MAP } from "../configs/SymbolsConfig";
import { CONFIGS } from "../GameConfig";

export const mapSpinResponse = (data: SpinResponse): SpinResult => {
  const { spin_result, wins, payout } = data;

  const reels = new Array(3).fill(null).map(() => new Array(3).fill(null));
  spin_result.forEach((col: string[], colIndex: number) => {
    col.forEach((symbol: string, rowIndex: number) => {
      reels[rowIndex][colIndex] = SYMBOL_MAP[symbol as keyof typeof SYMBOL_MAP];
    });
  });

  const winningInfo = wins
    .map((win: WinInfo) => {
      const { payline_index } = win;
      if (payline_index === -1) {
        return {
          symbol: COCKTAILS_MAP[win.symbol as keyof typeof COCKTAILS_MAP],
          winAmount: win.payout,
          id: `${COCKTAILS_MAP[win.symbol as keyof typeof COCKTAILS_MAP]}`,
          multiplier: win.multiplier,
        };
      }

      const line = CONFIGS.lines[win.payline_index];
      if (!line) {
        console.warn(`Invalid payline_index: ${win.payline_index}`);
        return null;
      }

      return {
        symbol: SYMBOL_MAP[win.symbol as keyof typeof SYMBOL_MAP],
        winAmount: win.payout,
        line,
        id: `${SYMBOL_MAP[win.symbol as keyof typeof SYMBOL_MAP]}-${line.join("-")}`,
      };
    })
    .filter(Boolean) as WinningInfo[];

  return {
    reels,
    winningInfo,
    totalWin: payout,
  };
};
