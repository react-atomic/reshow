export type Emitter = {
    current?: any;
};
export type FluxHandler<StateType, ActionType> = import("reshow-flux-base").FluxHandler<StateType, ActionType>;
export type StoreObject<StateType, ActionType> = import("reshow-flux-base").StoreObject<StateType, ActionType>;
/**
 * @typedef {object} Emitter
 * @property {any} [current]
 */
/**
 * @template StateType
 * @template ActionType
 * @typedef {import("reshow-flux-base").FluxHandler<StateType, ActionType>} FluxHandler
 */
/**
 * @template StateType
 * @template ActionType
 * @typedef {import("reshow-flux-base").StoreObject<StateType, ActionType>} StoreObject
 */
/**
 * How to use?
 *
 *  import { useEffect } from "react";
 *  import { useStore, ImmutableStore } from "reshow-flux";
 *  const [store, dispatch] = ImmutableStore();
 *  const Comp = props => {
 *    const state = useStore(store);
 *    useEffect(()=>dispatch({foo: "bar"}), []);
 *    return <div>{state.get("foo")}</div>;
 *  }
 *
 * @template StateType
 * @template ActionType
 * @param {StoreObject<StateType, ActionType>} store
 * @param {(emit: Emitter) => any} [heeding]
 * @returns {StateType}
 */
declare const useStore: <StateType, ActionType>(store: StoreObject<StateType, ActionType>, heeding?: (emit: Emitter) => any) => StateType;
export default useStore;
