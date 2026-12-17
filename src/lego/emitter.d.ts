import EventEmitter from 'eventemitter3';
import { IAbstractEmitter, IAbstractLego } from './types';
export declare class Emitter extends EventEmitter implements IAbstractEmitter {
    private _lego;
    constructor(_lego: IAbstractLego);
    removeListenersOf(_context: unknown): void;
}
