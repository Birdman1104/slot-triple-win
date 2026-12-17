import { Cell, IDebug } from './grid-core';
import { Container } from 'pixi.js';
import { IContent } from './types';
export declare class PixiGridDebugger {
    private _parent;
    static readonly defaultColor: number;
    private _graphics;
    constructor(_parent: Container);
    bringToTop(): void;
    draw(cell: Cell<IContent>, lineWidth?: number, debugConfig?: IDebug): void;
    clear(): void;
}
