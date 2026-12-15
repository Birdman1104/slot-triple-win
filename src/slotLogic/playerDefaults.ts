export const BETS = [1, 2, 3, 4, 5, 10, 20, 50, 100, 200, 250, 500, 1000, 2000];
export const DEFAULT_BET = 1;
export const DEFAULT_BALANCE = 1000;

export const getDefaultPlayerData = async (): Promise<PlayerData> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        balance: Math.random() * 1000 - 500 + DEFAULT_BALANCE,
        bet: DEFAULT_BET,
        id: Math.random() * 1000,
      });
    }, 100);
  });
};
