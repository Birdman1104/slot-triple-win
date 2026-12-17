import { CellAlign, CellScale, IDimension, IRawBounds, IRawRect } from '../types';
import { Point } from './geom/Point';
import { Rect } from './geom/Rect';
export declare function rawToRect({ x, y, width, height }: IRawBounds): Rect;
export declare function numberToRect(value: number): Rect;
export declare function fillRect({ x, y, width, height }: IRawRect): Rect;
export declare function fit(d1: IDimension, d2: IDimension, scaleType: CellScale): Point;
export declare function align(dimension: IDimension, rect: Rect, alignType: CellAlign): Point;
