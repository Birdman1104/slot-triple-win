import { createSession, delay, isValidSession } from "./session";
import { evaluateSpin, generateSpinResult } from "./spinEngine";

export class MockServerError extends Error {
  public readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "MockServerError";
    this.status = status;
  }
}

export const mockInit = async (_body?: {
  player_id: string;
  game_id: string;
  currency: string;
}): Promise<InitResponse> => {
  await delay();
  return createSession();
};

export const mockBet = async (body: {
  session_id: string;
  game_name: string;
  amount: number;
}): Promise<SpinResponse> => {
  await delay();

  if (!isValidSession(body.session_id, body.game_name)) {
    throw new MockServerError(401, "Invalid or missing session");
  }

  if (typeof body.amount !== "number" || body.amount <= 0 || Number.isNaN(body.amount)) {
    throw new MockServerError(400, "Invalid bet amount");
  }

  const grid = generateSpinResult();
  return evaluateSpin(grid, body.amount);
};
