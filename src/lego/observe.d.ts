import { IAbstractLego, IAbstractObserve } from './types';
export declare class Observe implements IAbstractObserve {
    private _lego;
    constructor(_lego: IAbstractLego);
    makeObservable(obj: unknown & {
        uuid: unknown;
    }, ...props: string[]): void;
    removeObservable(obj: unknown, ...props: string[]): void;
    createObservable(obj: unknown & {
        uuid: unknown;
    }, prop: string, value: unknown): void;
}
