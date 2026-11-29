// @ts-check

import callfunc from "call-func";

/**
 * @template StateType
 * @template ActionType
 * @typedef {import("reshow-flux-base").StoreObject<StateType, ActionType>} StoreObject
 */

/**
 * @template StateType
 * @template ActionType
 * @param {{store?: StoreObject<StateType, ActionType>}} props
 * @returns {StoreObject<StateType, ActionType>|undefined}
 */
const storeLocator = (props) => props?.store;

/**
 * @param {{props: object, options: any}} input
 * @returns {any}
 */
const getStore = ({ props, options }) => {
  const allProps = { ...options, ...props };
  const store = callfunc(options?.storeLocator || storeLocator, [allProps]);
  if (!store) {
    const msg = "Need defined store. such as store={your-store}";
    console.warn(msg);
    throw msg;
  }
  allProps.store = store;
  return allProps;
};

export default getStore;
