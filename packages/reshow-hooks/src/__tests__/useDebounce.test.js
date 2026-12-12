import { describe, expect, it, mock } from "bun:test";
import { render, sleep } from "reshow-unit";

import useDebounce from "../useDebounce";

describe("test useDebounce", () => {
  it("basic test", async () => {
    const spy = mock();
    const Comp = () => {
      const run = useDebounce(spy, 0);
      for (let i = 0; i < 5; i++) {
        run();
      }
      return null;
    };
    render(<Comp />);
    await sleep(() => {
      expect(spy.mock.calls.length > 0).toBe(true);
      expect(spy.mock.calls.length).toBeLessThanOrEqual(2);
    }, 10);
  });

  it("test this", async () => {
    const spy = mock(function () {
      expect(this).toEqual({ foo: "bar" });
    });
    const Comp = () => {
      const run = useDebounce(spy, 0, { foo: "bar" });
      for (let i = 0; i < 5; i++) {
        run();
      }
      return null;
    };
    render(<Comp />);
    await sleep(() => {
      expect(spy.mock.calls.length > 0).toBe(true);
    }, 10);
  });

  it("test pass parameter", async () => {
    const spy = mock((p1, p2) => {
      expect(p1).toBe("foo1");
      expect(p2).toBe("foo2");
    });
    const Comp = () => {
      const run = useDebounce(spy, 0);
      for (let i = 0; i < 5; i++) {
        run("foo1", "foo2");
      }
      return null;
    };
    render(<Comp />);
    await sleep(() => {
      expect(spy.mock.calls.length > 0).toBe(true);
    }, 10);
  });
});

describe("cancel", () => {
  it("drops the pending call", async () => {
    const spy = mock();
    let debounced;
    const Comp = () => {
      debounced = useDebounce(spy, 0);
      return null;
    };
    render(<Comp />);
    debounced("a");
    debounced.cancel();
    await sleep(() => {
      expect(spy.mock.calls.length).toBe(0);
    }, 10);
  });

  it("keeps only the last call", async () => {
    const spy = mock();
    let debounced;
    const Comp = () => {
      debounced = useDebounce(spy, 0);
      return null;
    };
    render(<Comp />);
    debounced("a");
    debounced("b");
    await sleep(() => {
      expect(spy.mock.calls.length).toBe(1);
      expect(spy.mock.calls[0][0]).toBe("b");
    }, 10);
  });
});
