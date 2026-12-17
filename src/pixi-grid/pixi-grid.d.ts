import { Cell, ICellConfig } from './grid-core';
import { Container } from 'pixi.js';
import { IContent, IPixiChild, IPixiGrid } from './types';
export declare abstract class PixiGrid extends Container implements IPixiGrid {
    grid: Cell<IContent>;
    private _debugger;
    constructor();
    rebuild(config?: ICellConfig): void;
    protected getCellByName(name: string): Cell<IContent> | undefined;
    protected getCellByContent(content: IContent): Cell<IContent> | undefined;
    protected setChild(cellName: string, child: IPixiChild): this;
    protected rebuildChild(child: IPixiChild, cellName?: string): this;
    protected addContent(child: IPixiChild, cell: Cell<IContent>): void;
    protected removeContent(child: IPixiChild): void;
    private _patchChildDestroy;
    private _internalBuild;
    private _rebuildContent;
    private _adjustContent;
    private _adjustGridChild;
    private _adjustChild;
    private _scaleContent;
    private _positionContent;
    private _resetContent;
    abstract getGridConfig(): ICellConfig;
}
