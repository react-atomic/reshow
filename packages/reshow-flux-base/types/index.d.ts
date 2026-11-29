export type InitStateType<StateType> = import("./type").InitStateType<StateType>;
export type ReducerType<StateType, ActionType> = import("./type").ReducerType<StateType, ActionType>;
export type FluxHandler<StateType, ActionType> = import("./type").FluxHandler<StateType, ActionType>;
export type DispatchFunction<StateType, ActionType> = import("./type").DispatchFunction<StateType, ActionType>;
export type StoreObject<StateType, ActionType> = import("./type").StoreObject<StateType, ActionType>;
export type ReducerStoreAndDispatch<StateType, ActionType> = import("./type").ReducerStoreAndDispatch<StateType, ActionType>;
export type ActionObject = import("./type").ActionObject;
/**
 * @template StateType
 *
 * @typedef {import("./type").InitStateType<StateType>} InitStateType
 */
/**
 * @template StateType
 * @template ActionType
 *
 * @typedef {import("./type").ReducerType<StateType, ActionType>} ReducerType
 */
/**
 * @template StateType
 * @template ActionType
 *
 * @typedef {import("./type").FluxHandler<StateType, ActionType>} FluxHandler
 */
/**
 * @template StateType
 * @template ActionType
 *
 * @typedef {import("./type").DispatchFunction<StateType, ActionType>} DispatchFunction
 */
/**
 * @template StateType
 * @template ActionType
 *
 * @typedef {import("./type").StoreObject<StateType, ActionType>} StoreObject
 */
/**
 * @template StateType
 * @template ActionType
 *
 * @typedef {import("./type").ReducerStoreAndDispatch<StateType, ActionType>} ReducerStoreAndDispatch
 */
/**
 * @typedef {import("./type").ActionObject} ActionObject
 */
export { createReducer, refineAction, getMitt } from "./createReducer";
