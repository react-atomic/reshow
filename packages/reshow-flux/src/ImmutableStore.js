// @ts-check

import { forEachMap } from "get-object-value";
import { Map, Set, fromJS, is as equal } from "immutable";
import { createReducer } from "reshow-flux-base";
import callfunc from "call-func";
import toJS from "./toJS";
import { STRING } from "reshow-constant";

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
export class StateMap {
  /**
   * @param {MapKeyType[]} keys
   * @returns {any}
   */
  getIn(keys) {}
  /**
   * @param {MapKeyType} key
   * @returns {any}
   */
  get(key) {}
  /**
   * @param {MapKeyType} key
   * @param {any} value
   * @returns {any}
   */
  set(key, value) {}
  /**
   * @returns {any}
   */
  toJS() {}
  /**
   * @returns {any}
   */
  clear() {}
}

/**
 * @typedef {object} StoreObjectWithMap
 * @property {(key: MapKeyType) => any} getMap
 */

/**
 * @template [StateType=StateMap]
 * @template [ActionType=MaybeMapType]
 *
 * @typedef {StoreObject<StateType, ActionType>&StoreObjectWithMap} ImmutableStoreObject
 */

/**
 * @template [StateType=StateMap]
 * @template [ActionType=MaybeMapType]
 *
 * @callback ReducerTypeWithMap
 * @param {StateType} state
 * @param {ActionType} action
 * @returns {StateType}
 */

/**
 * @callback forEachCb
 * @param {any} Value
 * @param {any} Key
 * @returns {any}
 */

/**
 * @param {any} state
 * @param {MapKeyType} k
 * @returns {object}
 */
const getMap = (state, k) => {
  if (state && state.get) {
    return toJS(state.get(k));
  } else {
    return {};
  }
};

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
const mergeMap = (state, maybeMap) => {
  if (STRING === typeof maybeMap) {
    state = state.set("type", maybeMap);
  } else {
    try {
      forEachMap(
        maybeMap,
        /**
         * @param {any} v
         * @param {MapKeyType} k
         */
        (v, k) => {
          state = state.set(k, v);
        },
      );
    } catch (e) {}
  }
  return state;
};

/**
 * @type {(state: StateMap, action: MaybeMapType) => StateMap}
 */
const defaultReducer = (state, action) => mergeMap(state, action);

/**
 * @template [StateType=StateMap]
 * @template [ActionType=MaybeMapType]
 *
 * @param {ReducerTypeWithMap<StateType, ActionType>?} [reducer]
 * @param {import("reshow-flux-base").InitStateType<StateType>} [initState]
 *
 * @returns {[ImmutableStoreObject<StateType, ActionType>, import("reshow-flux-base").DispatchFunction<StateType, ActionType>]}
 */
export default function ImmutableStore(reducer, initState) {
  const nextReducer = /**@type ReducerTypeWithMap<StateType, ActionType>*/ (
    reducer || defaultReducer
  );
  const stateMap = /**@type StateMap*/ (mergeMap(Map(), callfunc(initState)));
  const [store, dispatch] = createReducer(
    nextReducer,
    /**@type StateType*/ (stateMap),
  );

  /**
   * @type ImmutableStoreObject<StateType, ActionType>
   */
  const nextStore = {
    ...store,
    getMap: (/** @type MapKeyType */ k) => getMap(store.getState(), k),
  };
  return [nextStore, dispatch];
}

export { equal, fromJS, mergeMap, Map, Set };
