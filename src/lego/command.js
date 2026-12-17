var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
export class Command {
    constructor(_lego) {
        this._lego = _lego;
        this._guards = [];
        this._payloads = [];
    }
    on(event, command) {
        this._lego.event.on(event, command);
        return this;
    }
    once(event, command) {
        this._lego.event.once(event, command);
        return this;
    }
    off(event, command) {
        this._lego.event.off(event, command);
        return this;
    }
    execute(command) {
        const { _guards: guards, _payloads: payloads } = this;
        const passed = !guards.length || !guards.find((guard) => !guard(...payloads));
        this._resetGuardsAndPayloads();
        if (passed) {
            this._payloads = [command(...payloads)];
        }
        return this;
    }
    executeAsync(command) {
        return __awaiter(this, void 0, void 0, function* () {
            const { _guards: guards, _payloads: payloads } = this;
            const passed = !guards.length || !guards.find((guard) => !guard(...payloads));
            this._resetGuardsAndPayloads();
            if (passed) {
                return yield command(...payloads);
            }
            return this;
        });
    }
    payload(...args) {
        this._payloads = args;
        return this;
    }
    guard(...args) {
        this._guards = args;
        return this;
    }
    _resetGuardsAndPayloads() {
        this._guards = [];
        this._payloads = [];
    }
}
