export type StoreObject<StateType, ActionType> = import("reshow-flux-base").StoreObject<StateType, ActionType>;
/**
 * @param {{props: object, options: any}} input
 * @returns {any}
 */
declare const getStore: ({ props, options }: {
    props: object;
    options: any;
}) => any;
export default getStore;
