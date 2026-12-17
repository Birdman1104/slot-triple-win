import { Command } from "./command";
import { Emitter } from "./emitter";
import { Observe } from "./observe";
import type { IAbstractCommand, IAbstractEmitter, IAbstractLego, IAbstractObserve } from "./types";

export class Lego implements IAbstractLego {
  readonly observe: IAbstractObserve;
  readonly event: IAbstractEmitter;
  readonly command: IAbstractCommand;

  constructor() {
    this.event = new Emitter(this);
    this.command = new Command(this);
    this.observe = new Observe(this);
  }

  not(fn: (...args: unknown[]) => boolean): (...args: unknown[]) => boolean {
    return (...args) => !fn(...args);
  }
}
