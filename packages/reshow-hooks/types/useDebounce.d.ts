export type Debounced = ((...args: any[]) => void) & {
    cancel: () => void;
};
/**
 * A debounced function that also carries a `cancel()` method.
 *
 * @typedef {((...args: any[]) => void) & { cancel: () => void }} Debounced
 */
/**
 * Debounce a function for a component.
 *
 * The returned function is stable across renders and carries a `cancel()`
 * method that drops the pending call. The latest `func`, `delay` and `scope`
 * are always used.
 *
 * Props are kept in a ref updated in an effect, never during render: writing
 * a ref while rendering is against React's rules and reads stale under
 * concurrent rendering. Call `cancel()` on unmount if you need to drop a
 * pending call.
 *
 * @param {Function} func
 * @param {number=} delay
 * @param {any=} scope
 * @returns {Debounced}
 */
declare const useDebounce: (func: Function, delay?: number | undefined, scope?: any | undefined) => Debounced;
export default useDebounce;
