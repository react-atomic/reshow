import { Map, Set, fromJS, is as equal } from "immutable";
export type MapKeyType = number | string;
export type StoreObject<StateType, ActionType> = import("reshow-flux-base").StoreObject<StateType, ActionType>;
export type ActionObject = import("reshow-flux-base").ActionObject;
export type MaybeMapObject = {
    [key: MapKeyType]: any;
};
export type MaybeMapType = string | undefined | null | StateMap | MaybeMapObject;
export type ImmutableAction = ActionObject | MaybeMapType;
/**
 * @typedef {number|string} MapKeyType
 */
/**
 * @template StateType
 * @template ActionType
 *
 * @typedef {import("reshow-flux-base").StoreObject<StateType, ActionType>} StoreObject
 */
/**
 * @typedef {import("reshow-flux-base").ActionObject} ActionObject
 */
/**
 * Hack for defined this inside MaybeMapType will make null and undefined disapper
 * @typedef {{[key: MapKeyType]:any}} MaybeMapObject
 */
/**
 * @typedef {string|undefined|null|StateMap|MaybeMapObject} MaybeMapType
 */
/**
 * @typedef {ActionObject|MaybeMapType} ImmutableAction
 */
/**
 * @interface
 */
export declare class StateMap {
    /**
     * @param {MapKeyType[]} keys
     * @returns {any}
     */
    getIn(keys: MapKeyType[]): any;
    /**
     * @param {MapKeyType} key
     * @returns {any}
     */
    get(key: MapKeyType): any;
    /**
     * @param {MapKeyType} key
     * @param {any} value
     * @returns {any}
     */
    set(key: MapKeyType, value: any): any;
    /**
     * @returns {any}
     */
    toJS(): any;
    /**
     * @returns {any}
     */
    clear(): any;
}
export type StoreObjectWithMap = {
    getMap: (key: MapKeyType) => any;
};
export type ImmutableStoreObject<StateType = StateMap, ActionType = MaybeMapType> = StoreObject<StateType, ActionType> & StoreObjectWithMap;
export type ReducerTypeWithMap<StateType = StateMap, ActionType = MaybeMapType> = (state: StateType, action: ActionType) => StateType;
export type forEachCb = (Value: any, Key: any) => any;
/**
 * Why not just use immutable mergeMap?
 * Because after merge can not use === to compare
 * https://github.com/react-atomic/reshow/issues/123
 *
 * @template {StateMap} StateType
 * @param {StateType} state
 * @param {MaybeMapType} maybeMap
 * @returns {StateType}
 */
declare const mergeMap: <StateType extends StateMap>(state: StateType, maybeMap: MaybeMapType) => StateType;
/**
 * @template [StateType=StateMap]
 * @template [ActionType=MaybeMapType]
 *
 * @param {ReducerTypeWithMap<StateType, ActionType>?} [reducer]
 * @param {import("reshow-flux-base").InitStateType<StateType>} [initState]
 *
 * @returns {[ImmutableStoreObject<StateType, ActionType>, import("reshow-flux-base").DispatchFunction<StateType, ActionType>]}
 */
export default function ImmutableStore<StateType = StateMap, ActionType = MaybeMapType>(reducer?: ReducerTypeWithMap<StateType, ActionType> | null, initState?: import("reshow-flux-base").InitStateType<StateType>): [ImmutableStoreObject<StateType, ActionType>, import("reshow-flux-base").DispatchFunction<StateType, ActionType>];
export { equal, fromJS, mergeMap, Map, Set };
