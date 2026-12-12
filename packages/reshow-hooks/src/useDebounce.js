// @ts-check

import * as React from "react";
import { useEffect, useMemo, useRef } from "react";

import callFunc from "call-func";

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
const useDebounce = (func, delay, scope) => {
  /**
   * @type {React.MutableRefObject<{func: Function, delay?: number, scope?: any}>}
   */
  const lastProps = useRef({ func, delay, scope });

  /**
   * @type {React.MutableRefObject<ReturnType<typeof setTimeout> | undefined>}
   */
  const timer = useRef(undefined);

  useEffect(() => {
    lastProps.current = { func, delay, scope };
  }, [func, delay, scope]);

  return useMemo(() => {
    const run = (/** @type any[] */ ...args) => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        timer.current = undefined;
        callFunc(lastProps.current.func, args, lastProps.current.scope);
      }, lastProps.current.delay ?? 250);
    };
    /**
     * @type {Debounced}
     */
    const debounced = Object.assign(run, {
      cancel: () => {
        if (timer.current) {
          clearTimeout(timer.current);
          timer.current = undefined;
        }
      },
    });
    return debounced;
  }, []);
};

export default useDebounce;
