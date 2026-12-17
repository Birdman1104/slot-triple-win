import { Graphics } from 'pixi.js';
export class PixiGridDebugger {
    constructor(_parent) {
        this._parent = _parent;
    }
    bringToTop() {
        this._graphics && this._parent.addChild(this._graphics);
    }
    draw(cell, lineWidth = 10, debugConfig) {
        const { x: bx, y: by, width: bw, height: bh } = cell.bounds;
        const { x: px, y: py, width: pw, height: ph } = cell.area;
        const { debug = debugConfig } = cell.config;
        if (debug) {
            if (!this._graphics) {
                this._graphics = new PixiGridDebuggerGraphics();
                this._parent.addChild(this._graphics);
            }
            const { color, fill } = debug;
            fill
                ? this._graphics.fillRect(px, py, pw, ph, lineWidth * 0.8, color)
                : this._graphics.strokeRect(px, py, pw, ph, lineWidth * 0.8, color);
            this._graphics.strokeRect(bx, by, bw, bh, lineWidth, color);
        }
        cell.cells.forEach((el) => this.draw(el, lineWidth * 0.7, debug));
    }
    clear() {
        this._graphics && this._graphics.clear();
    }
}
PixiGridDebugger.defaultColor = 0xffffff;
class PixiGridDebuggerGraphics extends Graphics {
    strokeRect(x, y, w, h, lineWidth, color = PixiGridDebugger.defaultColor) {
        this.lineStyle(lineWidth, color, 1);
        this.drawRect(x, y, w, h);
    }
    fillRect(x, y, w, h, lineWidth, color = PixiGridDebugger.defaultColor) {
        this.lineStyle(lineWidth, color, 1);
        this.beginFill(color, 0.4);
        this.drawRect(x, y, w, h);
        this.endFill();
    }
}
