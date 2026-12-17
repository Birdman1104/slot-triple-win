import { align, Cell, CellScale, fit } from './grid-core';
import { Container } from 'pixi.js';
import { PixiGridDebugger } from './debugger';
export class PixiGrid extends Container {
    constructor() {
        super();
        this._debugger = new PixiGridDebugger(this);
        this._internalBuild(this.getGridConfig());
    }
    rebuild(config) {
        const cells = this.grid.getCells();
        this._internalBuild(config || this.grid.config);
        cells.forEach((cell) => cell.contents.forEach((content) => this._rebuildContent(cell.name, content)));
    }
    getCellByName(name) {
        return this.grid.getCellByName(name);
    }
    getCellByContent(content) {
        return this.grid.getCellByContent(content);
    }
    setChild(cellName, child) {
        this.addChild(child);
        child.preBuild && child.preBuild();
        this._patchChildDestroy(child);
        this._rebuildContent(cellName, child);
        child.postBuild && child.postBuild();
        this._debugger.bringToTop();
        return this;
    }
    rebuildChild(child, cellName) {
        const cell = this.getCellByContent(child);
        if (cell === undefined) {
            throw new Error(`No cell found with ${child}`);
        }
        if (cellName === undefined) {
            cellName = cell.name;
        }
        this.removeContent(child);
        this._rebuildContent(cellName, child);
        return this;
    }
    addContent(child, cell) {
        cell.contents.push(child);
    }
    removeContent(child) {
        const cell = this.getCellByContent(child);
        if (cell === undefined) {
            return;
        }
        cell.contents.splice(cell.contents.indexOf(child), 1);
    }
    _patchChildDestroy(child) {
        const childDestroy = child.destroy;
        child.destroy = (...args) => {
            childDestroy.call(child, ...args);
            this.removeContent(child);
        };
    }
    _internalBuild(config) {
        this.grid = new Cell(config);
        this._debugger.clear();
        this._debugger.draw(this.grid);
        this._debugger.bringToTop();
    }
    _rebuildContent(cellName, child) {
        const cell = this.grid.getCellByName(cellName);
        if (cell === undefined) {
            throw new Error(`No cell found with name ${cellName}`);
        }
        this.removeContent(child);
        this.addContent(child, cell);
        this._resetContent(child, cell);
        this._adjustContent(child, cell);
    }
    _adjustContent(child, cell) {
        child instanceof PixiGrid ? this._adjustGridChild(child, cell) : this._adjustChild(child, cell);
    }
    _adjustGridChild(child, cell) {
        const gridConfig = child.getGridConfig();
        gridConfig.bounds = cell.area;
        child.rebuild(gridConfig);
    }
    _adjustChild(child, cell) {
        const childBounds = child.getBounds();
        this._scaleContent(child, cell, childBounds);
        this._positionContent(child, cell, childBounds);
    }
    _scaleContent(child, cell, childBounds) {
        switch (cell.scale) {
            case CellScale.none:
                break;
            case CellScale.custom:
                if (!child.resize) {
                    throw new Error('resize() function does not implemented');
                }
                child.resize(cell.area.width, cell.area.height);
                break;
            default:
                const worldScaleX = child.worldTransform.a / child.localTransform.a;
                const worldScaleY = child.worldTransform.d / child.localTransform.d;
                const childDimensions = {
                    width: childBounds.width / worldScaleX,
                    height: childBounds.height / worldScaleY,
                };
                const scale = fit(childDimensions, cell.area, cell.scale);
                child.scale.set(scale.x, scale.y);
        }
    }
    _positionContent(child, cell, childBounds) {
        const worldScaleX = child.worldTransform.a / child.localTransform.a;
        const worldScaleY = child.worldTransform.d / child.localTransform.d;
        const childDimensions = {
            width: (childBounds.width / worldScaleX) * child.scale.x,
            height: (childBounds.height / worldScaleY) * child.scale.y,
        };
        const pos = align(childDimensions, cell.area, cell.align);
        child.position.set(pos.x, pos.y);
        child.x -= (childBounds.x / worldScaleX) * child.scale.x;
        child.y -= (childBounds.y / worldScaleY) * child.scale.y;
    }
    _resetContent(child, cell) {
        child.position.set(0, 0);
        if (cell.scale !== CellScale.none) {
            child.scale.set(1, 1);
        }
        child.updateTransform();
    }
}
