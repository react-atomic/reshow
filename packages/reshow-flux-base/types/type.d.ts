export type Payload = Object<string, any>;
export type RefinedAction<ActionType = ActionObject> = ActionType | ActionObject;
export type FluxHandler<StateType, ActionType> = (NextState?: StateType | undefined, Action?: RefinedAction<ActionType> | undefined, PrevState?: StateType | undefined) => any;
export type EmitterEmitCall<StateType, ActionType> = (state?: StateType | undefined, action?: RefinedAction<ActionType> | undefined, prevState?: StateType | undefined) => any;
export type EmitterResetCall<StateType, ActionType> = () => FluxHandler<StateType, ActionType>[];
export type EmitterAddCall<StateType, ActionType> = (handler: FluxHandler<StateType, ActionType>) => number;
export type EmitterRemoveCall<StateType, ActionType> = (handler: FluxHandler<StateType, ActionType>) => FluxHandler<StateType, ActionType>[];
export type <StateType> = StateType | function;
export type ReducerType<StateType, ActionType> = (ReducerState: StateType, ReducerAction: ActionType) => StateType;
export type DispatchCallback<StateType, ActionType> = (State: StateType) => ActionType;
export type DispatchAction<StateType, ActionType> = string | ActionType | DispatchCallback<StateType, ActionType>;
export type ActionObject = {
    type: string;
    params?: (Payload | null) | undefined;
};
export type Emiter<StateType, ActionType> = {
    reset: EmitterResetCall<StateType, ActionType>;
    add: EmitterAddCall<StateType, ActionType>;
    remove: EmitterRemoveCall<StateType, ActionType>;
    emit: EmitterEmitCall<StateType, ActionType>;
};
export type StoreObject<StateType, ActionType> = {
    /**
     * ():StateType} reset
     */
    : Function;
    /**
     * ():StateType} getState
     */
    : Function;
    addListener: Emiter<StateType, ActionType>["add"];
    removeListener: Emiter<StateType, ActionType>["remove"];
};
export type DispatchFunction<StateType, ActionType> = (action: DispatchAction<StateType, ActionType>, actionParams?: Payload) => StateType;
export type ReducerStoreAndDispatch<StateType, ActionType> = [StoreObject<StateType, ActionType>, DispatchFunction<StateType, ActionType>];
/**
 * @typedef {Object<string, any>} Payload
 */
/**
 * @template [ActionType = ActionObject]
 * @typedef {ActionType|ActionObject} RefinedAction
 */
/**
 * @template StateType
 * @template ActionType
 *
 * @callback FluxHandler
 * @param {StateType=} NextState
 * @param {RefinedAction<ActionType>=} Action
 * @param {StateType=} PrevState
 * @returns{any}
 */
/**
 * @template StateType
 * @template ActionType
 *
 * @callback EmitterEmitCall
 * @param {StateType=} state
 * @param {RefinedAction<ActionType>=} action
 * @param {StateType=} prevState
 */
/**
 * @template StateType
 * @template ActionType
 * @callback EmitterResetCall
 * @returns {FluxHandler<StateType, ActionType>[]}
 */
/**
 * @template StateType
 * @template ActionType
 * @callback EmitterAddCall
 * @param {FluxHandler<StateType, ActionType>} handler
 * @returns {number}
 */
/**
 * @template StateType
 * @template ActionType
 * @callback EmitterRemoveCall
 * @param {FluxHandler<StateType, ActionType>} handler
 * @returns {FluxHandler<StateType, ActionType>[]}
 */
/**
 * @template StateType
 * @typedef {StateType|function():StateType} InitStateType
 */
/**
 * @template StateType
 * @template ActionType
 *
 * @callback ReducerType
 * @param {StateType} ReducerState
 * @param {ActionType} ReducerAction
 * @returns {StateType}
 */
/**
 * @template StateType
 * @template ActionType
 *
 * @callback DispatchCallback
 * @param {StateType} State
 * @returns {ActionType}
 */
/**
 * @template StateType
 * @template ActionType
 *
 * @typedef {string|ActionType|DispatchCallback<StateType, ActionType>} DispatchAction
 */
/**
 * @typedef {object} ActionObject
 * @property {string} type
 * @property {?Payload=} params
 */
/**
 * @template StateType
 * @template ActionType
 *
 * @typedef {object} Emiter
 * @property {EmitterResetCall<StateType, ActionType>} reset
 * @property {EmitterAddCall<StateType, ActionType>} add
 * @property {EmitterRemoveCall<StateType, ActionType>} remove
 * @property {EmitterEmitCall<StateType, ActionType>} emit
 */
/**
 * @template StateType
 * @template ActionType
 *
 * @typedef {object} StoreObject
 * @property {function():StateType} reset
 * @property {function():StateType} getState
 * @property {Emiter<StateType, ActionType>["add"]} addListener
 * @property {Emiter<StateType, ActionType>["remove"]} removeListener
 */
/**
 * @template StateType
 * @template ActionType
 *
 * @callback DispatchFunction
 * @param {DispatchAction<StateType, ActionType>} action
 * @param {Payload} [actionParams]
 * @returns {StateType} endingState
 */
/**
 * @template StateType
 * @template ActionType
 * @typedef {[StoreObject<StateType, ActionType>, DispatchFunction<StateType, ActionType>]} ReducerStoreAndDispatch
 */
declare const _default: {};
export default _default;
