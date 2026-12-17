import EventEmitter from "eventemitter3";
import type { IAbstractEmitter, IAbstractLego } from "./types";

export class Emitter extends EventEmitter implements IAbstractEmitter {
  constructor(private _lego: IAbstractLego) {
    super();
    void this._lego;
  }

  removeListenersOf(_context: unknown): void {
    const events = (this as unknown as { _events: Record<string, unknown> })._events;
    Object.keys(events).forEach((event) => {
      const entry = events[event];
      const ee = Array.isArray(entry) ? entry : [entry];
      ee.forEach(({ context, fn, once }: { context: unknown; fn: (...args: any[]) => void; once: boolean }) => {
        if (context === _context) {
          this.removeListener(event, fn, context, once);
        }
      });
    });
  }
}
