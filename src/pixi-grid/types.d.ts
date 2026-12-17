import { ICellConfig } from './grid-core';
import { Container } from 'pixi.js';
export declare type IPixiChild = Container & {
    destroy(...args: unknown[]): void;
    resize?(width: number, height: number): void;
    preBuild?(): void;
    postBuild?(): void;
};
export declare type IPixiGrid = IPixiChild & {
    getGridConfig(): ICellConfig;
    rebuild(config?: ICellConfig): void;
};
export declare type IContent = IPixiChild | IPixiGrid;
