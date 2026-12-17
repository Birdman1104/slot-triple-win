import type { IAbstractCommand, IAbstractLego, ICommand, IGuard } from "./types";

export class Command implements IAbstractCommand {
  private _guards: IGuard[] = [];
  private _payloads: unknown[] = [];

  constructor(private _lego: IAbstractLego) {}

  on(event: string, command: ICommand): this {
    this._lego.event.on(event, command);
    return this;
  }

  once(event: string, command: ICommand): this {
    this._lego.event.once(event, command);
    return this;
  }

  off(event: string, command: ICommand): this {
    this._lego.event.off(event, command);
    return this;
  }

  execute(command: ICommand): this {
    const { _guards: guards, _payloads: payloads } = this;
    const passed = !guards.length || guards.every((guard) => guard(...payloads));
    this._resetGuardsAndPayloads();
    if (passed) {
      this._payloads = [command(...payloads)];
    }
    return this;
  }

  async executeAsync(command: ICommand): Promise<unknown> {
    const { _guards: guards, _payloads: payloads } = this;
    const passed = !guards.length || guards.every((guard) => guard(...payloads));
    this._resetGuardsAndPayloads();
    if (passed) {
      return await command(...payloads);
    }
    return this;
  }

  payload(...args: unknown[]): this {
    this._payloads = args;
    return this;
  }

  guard(...args: IGuard[]): this {
    this._guards = args;
    return this;
  }

  private _resetGuardsAndPayloads(): void {
    this._guards = [];
    this._payloads = [];
  }
}
