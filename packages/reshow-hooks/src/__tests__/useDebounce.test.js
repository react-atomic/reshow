import { describe, it, mock } from "bun:test";
import { expect } from "chai";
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
      expect(spy.mock.calls.length > 0).to.be.true;
      expect(spy.mock.calls.length).lessThanOrEqual(2);
    }, 10);
  });

  it("test this", async () => {
    const spy = mock(function () {
      expect(this).to.deep.equal({ foo: "bar" });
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
      expect(spy.mock.calls.length > 0).to.be.true;
    }, 10);
  });

  it("test pass parameter", async () => {
    const spy = mock((p1, p2) => {
      expect(p1).to.equal("foo1");
      expect(p2).to.equal("foo2");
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
      expect(spy.mock.calls.length > 0).to.be.true;
    }, 10);
  });
});
