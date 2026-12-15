const GAME_NAME = "triple_win";
const NETWORK_DELAY_MS = 150;

let activeSessionId: string | null = null;

export const delay = (ms = NETWORK_DELAY_MS): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const createSession = (): InitResponse => {
  activeSessionId = `mock_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  return {
    session_id: activeSessionId,
    game_name: GAME_NAME,
  };
};

export const isValidSession = (sessionId: string, gameName: string): boolean => {
  return Boolean(sessionId) && sessionId === activeSessionId && gameName === GAME_NAME;
};

export const getGameName = (): string => GAME_NAME;
