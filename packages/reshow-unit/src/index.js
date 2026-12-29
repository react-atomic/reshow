//@ts-check

import * as React from "react";

import {
  jsdom,
  cleanIt as domCleanIt,
  hideConsoleError,
  hideConsoleWarn,
  sleep,
} from "reshow-unit-dom";
import { doc } from "win-doc";
import { getTimestamp } from "get-random-id";
import { getDefault } from "get-object-value";

import {
  waitFor,
  waitForElementToBeRemoved,
  getQueriesForElement,
  queries,
} from "@testing-library/dom";

import userEvent from "@testing-library/user-event";
import build from "reshow-build";
import { StrictMode, act as rtlAct } from "react";

/**
 * WORKAROUND: react-dom checks for a DOM once, as it loads. Bun runs a
 * statically imported CommonJS module (react-dom, via @testing-library/react)
 * before the ESM reshow-unit-dom import above creates the DOM, so load it here.
 * Proper fix: create the DOM in a Bun test `preload`, then import statically.
 */
const {
  render: rtlRender,
  cleanup,
  fireEvent,
} = await import("@testing-library/react");

const envStrictMode = /** @type {string} */ (
  /** @type {any} */ (globalThis).process?.env?.STRICT_MODE
);
const STRICT_MODE =
  -1 !== "|true|false|null|0|".indexOf(envStrictMode)
    ? JSON.parse(envStrictMode)
    : envStrictMode;

if (STRICT_MODE) {
  console.log("STRICT_MODE: on");
}

/**
 * Fix!!
 * `The current testing environment is not configured to support act(…)`
 *
 * @see https://github.com/testing-library/react-testing-library/issues/1025
 * @see https://reactjs.org/blog/2022/03/08/react-18-upgrade-guide.html
 */
/** @type {any} */ (globalThis).IS_REACT_ACT_ENVIRONMENT = true;

// https://testing-library.com/docs/queries/about/#screen
const screen = () => getQueriesForElement(doc()?.body, queries);

/**
 * @param {string} role
 * @returns {string}
 */
const getRoleHtml = (role) => screen().getByRole(role).outerHTML;

/**
 * @param {{withoutJsdom?: boolean, debug?: any}} [props]
 */
const cleanIt = (props) => {
  const { withoutJsdom } = props || {};
  cleanup();
  if (!withoutJsdom) {
    domCleanIt(props);
  }
};

/**
 * Detect fake timers (jest modern/legacy, sinon, bun:test `jest.useFakeTimers`).
 * Same heuristic as @testing-library/dom `jestFakeTimersAreEnabled`.
 *
 * @returns {boolean}
 */
const fakeTimersAreEnabled = () => {
  const st = /** @type {any} */ (setTimeout);
  return (
    st?._isMockFunction === true ||
    Object.prototype.hasOwnProperty.call(st, "clock")
  );
};

/**
 * Wait `delay` ms. Under fake timers a real wait would hang, so skip it and
 * leave the clock to the test (e.g. `jest.advanceTimersByTime`).
 *
 * @param {number} delay
 */
const waitMs = async (delay) => {
  if (fakeTimersAreEnabled()) {
    return;
  }
  await sleep(null, delay);
};

/**
 * @typedef {{milliseconds?: number, ms?: number, debug?: boolean}} ActOptions
 */

/**
 * Wrap state updates in `act(...)` so React flushes them before assertions.
 *
 * - `act()` / `act(cb)`: sync cb waits 1ms; async cb only awaits its promise.
 * - `act(cb, ms)` or `act(cb, { ms })`: wait at least `ms` in total, measured
 *   from the start of act(). A callback slower than `ms` does not wait again.
 * - `debug` (positional or in options) logs the elapsed time once act ends.
 * - Under fake timers no real wait happens (see `waitMs`).
 *
 * Resolves with the callback's (awaited) return value, like React's `act`.
 *
 * @template T
 * @param {() => (T | PromiseLike<T>)} [cb]
 * @param {number | ActOptions} [milliseconds]
 * @param {boolean} [debug]
 * @returns {Promise<T>}
 */
const act = async (cb, milliseconds, debug = false) => {
  /** @type {number | undefined} undefined means "use the default" */
  let msValue;
  if (milliseconds && typeof milliseconds === "object") {
    msValue = milliseconds.milliseconds ?? milliseconds.ms;
    if (typeof milliseconds.debug === "boolean") {
      debug = milliseconds.debug;
    }
  } else if (typeof milliseconds === "number") {
    msValue = milliseconds;
  }

  const run =
    typeof cb === "function" ? cb : () => /** @type {T} */ (undefined);

  const start = getTimestamp();
  /** @type {T} */
  let value = /** @type {T} */ (undefined);
  await rtlAct(async () => {
    const result = run();
    const isThenable =
      !!result &&
      (typeof result === "object" || typeof result === "function") &&
      typeof (/** @type {any} */ (result).then) === "function";

    // A non-finite explicit ms (NaN, Infinity) falls back to 1.
    const ms =
      msValue === undefined
        ? isThenable
          ? 0
          : 1
        : Number.isFinite(msValue)
          ? msValue
          : 1;

    value = await result;

    const remaining = ms - (getTimestamp() - start);
    if (remaining > 0) {
      await waitMs(remaining);
    }
  });
  if (debug) {
    const now = getTimestamp();
    console.log({ during: now - start, debug, start, now });
  }
  return value;
};

/**
 * @typedef {Object} RenderResult
 * @property {function} html
 * @property {function} instance
 */

/**
 * @typedef {import("@testing-library/react").RenderOptions & {
 *   instance?: boolean|((el: React.ReactElement) => void),
 * }} CustomRenderOptions
 */

/**
 * rtl-render: https://github.com/testing-library/react-testing-library/blob/main/src/pure.js
 *
 * @param {React.ReactElement} OrigDom
 * @param {CustomRenderOptions} [options]
 * @returns {import("@testing-library/react").RenderResult & RenderResult}
 */
const render = (OrigDom, options = {}) => {
  let instance = options?.instance;
  let Dom = OrigDom;
  /** @type {any} */
  let uInstance;
  if (instance) {
    if (true === instance) {
      /**
       * @param {React.ReactElement} el
       */
      instance = (el) => (uInstance = el);
    }
    Dom = /** @type React.ReactElement*/ (build(OrigDom)({ ref: instance }));
  }
  if (STRICT_MODE) {
    Dom = /** @type React.ReactElement*/ (build(StrictMode)(undefined, Dom));
  }
  const result = {
    ...rtlRender(Dom, options),
    html: () => result.container.innerHTML,
    instance: () => uInstance,
  };
  return result;
};

/**
 * react-dom/server marks each context whose provider it renders and, unlike
 * react-dom/client, never clears the mark. Bun runs every test file in one
 * process, so a later client render of that provider logs "Detected multiple
 * renderers concurrently rendering the same context provider". Call this
 * between the server render and the client render.
 *
 * @param {...React.Context<any>} contexts
 */
const clearRendererStamp = (...contexts) => {
  contexts.forEach((context) => {
    /** @type {any} */ (context)._currentRenderer = null;
  });
};

// https://testing-library.com/docs/user-event/intro
/**
 * @param {ConstructorParameters<any>} p
 */
const simulateEvent = (...p) => {
  return getDefault(userEvent).setup(...p);
};

export {
  waitFor,
  waitForElementToBeRemoved,
  act,
  render,
  screen,
  simulateEvent,
  sleep,
  getRoleHtml,
  cleanIt,
  clearRendererStamp,
  fireEvent,
  jsdom,
  hideConsoleError,
  hideConsoleWarn,
};
