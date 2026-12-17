import { IAbstractCommand, IAbstractEmitter, IAbstractLego, IAbstractObserve } from './types';
export declare class Lego implements IAbstractLego {
    readonly observe: IAbstractObserve;
    readonly event: IAbstractEmitter;
    readonly command: IAbstractCommand;
    constructor();
    not(fn: (...args: unknown[]) => boolean): (...args: unknown[]) => boolean;
}
