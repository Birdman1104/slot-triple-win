import { IAbstractCommand, IAbstractLego, ICommand, IGuard } from './types';
export declare class Command implements IAbstractCommand {
    private _lego;
    private _guards;
    private _payloads;
    constructor(_lego: IAbstractLego);
    on(event: string, command: ICommand): this;
    once(event: string, command: ICommand): this;
    off(event: string, command: ICommand): this;
    execute(command: ICommand): this;
    executeAsync(command: ICommand): Promise<unknown>;
    payload(...args: unknown[]): this;
    guard(...args: IGuard[]): this;
    private _resetGuardsAndPayloads;
}
