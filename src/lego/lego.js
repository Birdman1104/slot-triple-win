import { Command } from './command';
import { Emitter } from './emitter';
import { Observe } from './observe';
export class Lego {
    constructor() {
        this.event = new Emitter(this);
        this.command = new Command(this);
        this.observe = new Observe(this);
    }
    not(fn) {
        return (...args) => !fn(...args);
    }
}
