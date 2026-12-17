import type { IAbstractLego, IAbstractObserve } from "./types";

function adjustEventName(str: string): string {
  const clean = str.replace(/[^0-9a-z-A-Z]/g, "").replace(/ +/, " ");
  return `${clean.charAt(0).toUpperCase()}${clean.slice(1)}`;
}

export class Observe implements IAbstractObserve {
  constructor(private _lego: IAbstractLego) {}

  makeObservable(obj: unknown & { uuid?: unknown }, ...props: string[]): void {
    if (!props.length) {
      props = Object.keys(obj as object);
    }
    for (const prop of props) {
      const value = (obj as Record<string, unknown>)[prop];
      if (delete (obj as Record<string, unknown>)[prop]) {
        this.createObservable(obj, prop, value);
      }
    }
  }

  removeObservable(obj: unknown, ...props: string[]): void {
    if (!props.length) {
      props = Object.keys(obj as object);
    }
    for (const prop of props) {
      const value = (obj as Record<string, unknown>)[prop];
      if (delete (obj as Record<string, unknown>)[prop]) {
        Object.defineProperty(obj, prop, {
          configurable: true,
          enumerable: true,
          writable: true,
          value,
        });
      }
    }
  }

  createObservable(obj: unknown & { uuid?: unknown; __name__?: string }, prop: string, value: unknown): void {
    const eventName = `${obj.__name__}${adjustEventName(prop)}Update`;
    let oldValue = value;
    let newValue = oldValue;
    Object.defineProperty(obj, prop, {
      configurable: true,
      enumerable: true,
      get: () => {
        return newValue;
      },
      set: (val) => {
        if (val === newValue) {
          return;
        }
        oldValue = newValue;
        newValue = val;
        this._lego.event.emit(eventName, newValue, oldValue, obj.uuid);
      },
    });
  }
}
