import { afterEach, beforeEach, describe, expect, it, jest } from "bun:test";

import { useState } from "react";
import { render, screen, act, jsdom, cleanIt } from "../index";

describe("Test Act", () => {
  beforeEach(() => {
    jsdom();
  });
  afterEach(() => {
    cleanIt();
  });
  it("basic test", async () => {
    let change;
    const Foo = (props) => {
      const [state, setState] = useState();
      change = setState;
      return <div role="dom">{state}</div>;
    };
    render(<Foo />);
    expect(screen().getByRole("dom").outerHTML).toBe(`<div role="dom"></div>`);
    setTimeout(() => console.log(1), 1);
    setTimeout(() => console.log(2), 5);
    setTimeout(() => console.log(3), 9);
    await act(() => change("foo"), 10, true);
    expect(screen().getByRole("dom").outerHTML).toBe(
      `<div role="dom">foo</div>`,
    );
  });
  it("support async callback with options object", async () => {
    let change;
    const Foo = (props) => {
      const [state, setState] = useState();
      change = setState;
      return <div role="dom">{state}</div>;
    };
    render(<Foo />);
    await act(
      async () => {
        change("foo");
      },
      { ms: 0 },
    );
    expect(screen().getByRole("dom").outerHTML).toBe(
      `<div role="dom">foo</div>`,
    );
  });

  it("async cb without ms waits for cb to finish (a)", async () => {
    let change;
    const Foo = (props) => {
      const [state, setState] = useState();
      change = setState;
      return <div role="dom">{state}</div>;
    };
    render(<Foo />);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 50));
      change("foo");
    });
    expect(screen().getByRole("dom").outerHTML).toBe(
      `<div role="dom">foo</div>`,
    );
  });

  it("async cb with explicit ms: ms is a min total wait, not added after the promise (b)", async () => {
    let change;
    const Foo = (props) => {
      const [state, setState] = useState();
      change = setState;
      return <div role="dom">{state}</div>;
    };
    render(<Foo />);
    const start = Date.now();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 50));
      change("foo");
    }, 10);
    // 50ms already covers the 10ms min-wait, so no extra 10ms is added.
    expect(Date.now() - start).toBeLessThan(58);
    expect(screen().getByRole("dom").outerHTML).toBe(
      `<div role="dom">foo</div>`,
    );
  });

  it("sync cb with ms (c)", async () => {
    let change;
    const Foo = (props) => {
      const [state, setState] = useState();
      change = setState;
      return <div role="dom">{state}</div>;
    };
    render(<Foo />);
    setTimeout(() => change("foo"), 5);
    await act(() => {}, 10);
    expect(screen().getByRole("dom").outerHTML).toBe(
      `<div role="dom">foo</div>`,
    );
  });

  it("act() with no args (d)", async () => {
    await act();
  });

  it("act(cb, { ms, debug }) object form (e)", async () => {
    let change;
    const Foo = (props) => {
      const [state, setState] = useState();
      change = setState;
      return <div role="dom">{state}</div>;
    };
    render(<Foo />);
    await act(() => change("foo"), { ms: 0, debug: false });
    expect(screen().getByRole("dom").outerHTML).toBe(
      `<div role="dom">foo</div>`,
    );
  });

  it("explicit ms waits at least ms in total (f)", async () => {
    const start = Date.now();
    await act(async () => {}, 30);
    expect(Date.now() - start).toBeGreaterThanOrEqual(29);
  });

  it("options object without ms keeps the default wait (g)", async () => {
    // async cb default is 0ms (no sleep), not the explicit fallback of 1ms.
    // Count real sleeps instead of measuring time, which is flaky at ms edges.
    const delays = [];
    const origSetTimeout = globalThis.setTimeout;
    const origLog = console.log;
    globalThis.setTimeout = (fn, delay, ...rest) => {
      delays.push(delay);
      return origSetTimeout(fn, delay, ...rest);
    };
    console.log = () => {};
    try {
      await act(async () => {}, { debug: true });
    } finally {
      globalThis.setTimeout = origSetTimeout;
      console.log = origLog;
    }
    expect(delays.filter((d) => d > 0)).toEqual([]);
  });

  it("debug logs even when no sleep happens (h)", async () => {
    const logs = [];
    const origLog = console.log;
    console.log = (...a) => logs.push(a);
    try {
      await act(() => {}, 0, true);
    } finally {
      console.log = origLog;
    }
    expect(logs.length).toBe(1);
    expect(logs[0][0].debug).toBe(true);
  });

  it("resolves with the callback's return value (i)", async () => {
    expect(await act(() => 1)).toBe(1);
    expect(await act(async () => "a")).toBe("a");
    expect(await act()).toBeUndefined();
  });

  it("does not hang under fake timers (j)", async () => {
    jest.useFakeTimers();
    try {
      let change;
      const Foo = () => {
        const [state, setState] = useState();
        change = setState;
        return <div role="dom">{state}</div>;
      };
      render(<Foo />);
      await act(() => change("foo"), 1000);
      expect(screen().getByRole("dom").outerHTML).toBe(
        `<div role="dom">foo</div>`,
      );
    } finally {
      jest.useRealTimers();
    }
  }, 500);
});
