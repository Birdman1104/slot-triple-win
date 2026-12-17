import { Lego } from './lego';
import { IDebugConfig } from './types';
export declare class Logger {
    private _event;
    private _command;
    private _config;
    private _gap;
    start(lego: Lego, debugConfig?: IDebugConfig): void;
    private _patchNot;
    private _patchEvents;
    private _patchCommands;
    private _getStyle;
    private _debugEmit;
    private _debugGuards;
    private _debugCommand;
    private _getSpace;
    private _log;
    private _getConfig;
}
