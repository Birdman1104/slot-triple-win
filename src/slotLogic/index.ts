import { GLOBALS } from "../configs/constants";
import { mockBet, mockInit, MockServerError } from "../mockServer";
import { updatePageTitle } from "../utils/Utils";
import { mapSpinResponse } from "./mapSpinResponse";

export { BETS, DEFAULT_BALANCE, DEFAULT_BET, getDefaultPlayerData } from "./playerDefaults";

export class SpinError extends Error {
  public readonly errorCode: number;
  public readonly errorText: string;

  constructor(errorCode: number, errorText: string) {
    super(errorText);
    this.name = "SpinError";
    this.errorCode = errorCode;
    this.errorText = errorText;
  }

  toErrorResult(): ErrorResult {
    return {
      errorCode: this.errorCode,
      errorText: this.errorText,
    };
  }
}

export const spin = async (bet: number): Promise<SpinResult> => {
  try {
    const data = await mockBet({
      session_id: sessionStorage.getItem(GLOBALS.sessionIdKey) || "",
      game_name: GLOBALS.gameName,
      amount: bet,
    });

    if (!data.spin_result || !Array.isArray(data.wins)) {
      throw new SpinError(500, "Invalid response from server");
    }

    return mapSpinResponse(data);
  } catch (error) {
    if (error instanceof SpinError) throw error;
    if (error instanceof MockServerError) {
      throw new SpinError(error.status, error.message);
    }
    throw error;
  }
};

export const sendInitRequest = async (): Promise<boolean> => {
  const data = await mockInit({
    player_id: "dummy",
    game_id: "1",
    currency: "amd",
  });

  const { session_id, game_name } = data;

  GLOBALS.sessionIdKey = `${game_name}_session_id`;
  sessionStorage.setItem(GLOBALS.sessionIdKey, session_id);

  const formattedGameName = game_name
    .split("_")
    .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  updatePageTitle(formattedGameName);
  GLOBALS.gameName = game_name;

  return true;
};
