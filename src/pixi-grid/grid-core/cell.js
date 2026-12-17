import { CellAlign, CellScale } from './types';
import { Point } from './utils/geom/Point';
import { Rect } from './utils/geom/Rect';
import { fillRect, numberToRect, rawToRect } from './utils/utils';
export class Cell {
    constructor(config) {
        const { name, bounds, cells, scale, align, padding, offset } = config;
        this._config = config;
        this._name = this._getName(name);
        this._scale = this._getScale(scale);
        this._align = this._getAlign(align);
        this._offset = this._getOffset(offset);
        this._contents = this._getContents();
        this._bounds = this._getBounds(bounds);
        this._padding = this._buildPadding(this._getPadding(padding));
        this._cells = this._buildCells(this._getCells(cells));
    }
    get config() {
        return this._config;
    }
    get name() {
        return this._name;
    }
    get cells() {
        return this._cells;
    }
    get bounds() {
        return this._bounds;
    }
    get padding() {
        return this._padding;
    }
    get scale() {
        return this._scale;
    }
    get align() {
        return this._align;
    }
    get contents() {
        return this._contents;
    }
    get area() {
        return this._padding;
    }
    get offset() {
        return this._offset;
    }
    getCells() {
        const cells = [this];
        this._cells.forEach((cell) => cells.push(...cell.getCells()));
        return cells;
    }
    getCellByName(name) {
        return this.getCells().find((cell) => cell._name === name);
    }
    getCellByContent(content) {
        return this.getCells().find((cell) => cell.contents.includes(content));
    }
    _getName(rawName) {
        return rawName;
    }
    _getScale(rawScale) {
        return rawScale || CellScale.fit;
    }
    _getAlign(rawAlign) {
        return rawAlign || CellAlign.center;
    }
    _getOffset(rawOffset) {
        return rawOffset ? new Point(rawOffset.x || 0, rawOffset.y || 0) : new Point(0, 0);
    }
    _getContents() {
        return [];
    }
    _getCells(rawCells) {
        return rawCells || [];
    }
    _getBounds(rawBounds) {
        const b = rawBounds ? rawToRect(rawBounds) : new Rect(0, 0, Cell.minSize, Cell.minSize);
        const o = this.offset;
        return new Rect(b.x + o.x, b.y + o.y, b.width, b.height);
    }
    _getPadding(rawPadding) {
        return rawPadding
            ? typeof rawPadding === 'number'
                ? numberToRect(rawPadding)
                : fillRect(rawPadding)
            : new Rect(0, 0, 1, 1);
    }
    _buildPadding(padding) {
        const { x: px, y: py, width: pw, height: ph } = padding;
        const { x: bx, y: by, width: bw, height: bh } = this._bounds;
        return new Rect(bx + px * bw, by + py * bh, bw * pw, bh * ph);
    }
    _buildCells(rawCells) {
        const cells = [];
        const { width: bw, height: bh, left: bl, top: bt } = this.area;
        for (const rawCell of rawCells) {
            const { bounds = { x: 0, y: 0, width: Cell.minSize, height: Cell.minSize } } = rawCell;
            const rawBounds = Object.assign({}, bounds);
            bounds.x = bl + bounds.x * bw;
            bounds.y = bt + bounds.y * bh;
            bounds.width = bounds.width * bw;
            bounds.height = bounds.height * bh;
            const cell = new Cell(rawCell);
            cell.config.bounds = rawBounds;
            cells.push(cell);
        }
        return cells;
    }
}
Cell.minSize = 1 / Number.MAX_SAFE_INTEGER;
