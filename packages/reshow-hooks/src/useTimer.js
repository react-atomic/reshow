//@ts-check

import { T_UNDEFINED } from "reshow-constant";
import { useEffect, useRef, useCallback, useMemo } from "react";
import callfunc from "call-func";

/**
 * @callback RunType
 * @param {function} func
 * @param {number} [delay]
 */

/**
 * @param {boolean} [interval]
 * @returns {[RunType, function]}
 */
const useTimer = (interval) => {
  const timer = useRef(T_UNDEFINED);
  const act = useMemo(
    () =>
      interval
        ? { run: setInterval, stop: clearInterval }
        : { run: setTimeout, stop: clearTimeout },
    [],
  );

  const stop = useCallback(() => {
    if (timer.current) {
      callfunc(act.stop, [timer.current]);
      timer.current = T_UNDEFINED;
    }
  }, []);

  useEffect(() => () => stop(), []);

  const run = useCallback(
    /**
     * @param {function} func
     * @param {number} [delay]
     */
    (func, delay) => {
      stop();
      timer.current = callfunc(act.run, [func, delay]);
    },
    [],
  );

  return [run, stop];
};

export default useTimer;
