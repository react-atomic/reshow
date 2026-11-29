// @ts-check

import { afterEach, describe, it, mock } from "bun:test";
import * as React from "react";
const { useState } = React;
import { expect } from "chai";
import { render, act, waitFor, cleanIt } from "reshow-unit";

import usePrevious from "../usePrevious";

describe("test usePrevious", () => {
  afterEach(() => cleanIt());

  it("basic test", async () => {
    /** @type {import("bun:test").Mock<(...args: any[]) => void>} */
    const myspy = mock(/** @type {any} */ (() => {}));
    let i = 0;
    const expectedPrev = [undefined, "foo", "foo", "bar"];

    const FOO = (/** @type {any}*/ props) => {
      const prev = usePrevious(props.v);
      expect(prev).to.equal(expectedPrev[i++]);
      if (prev !== props.v) {
        myspy(prev, props.v);
      }
      return null;
    };

    /** @type {any} */ let gSet;
    const Comp = (/** @type {any}*/ _props) => {
      const [state, setState] = useState("foo");
      gSet = setState;
      return <FOO v={state} />;
    };

    render(<Comp />);
    await act(() => {
      gSet("bar");
    });
    await waitFor(() => {
      expect(myspy.mock.calls).to.deep.equal([
        [undefined, "foo"],
        ["foo", "bar"],
      ]);
    });
  });

  it("onlyDiff (true) test", async () => {
    /** @type {import("bun:test").Mock<(...args: any[]) => void>} */
    const myspy = mock(/** @type {any} */ (() => {}));
    const FOO = (/** @type {any}*/ props) => {
      const prev = usePrevious(props.v, undefined, { onlyDiff: true });
      myspy(prev, props.v);
      return null;
    };

    /** @type {any} */ let gSet;
    const Comp = (/** @type {any}*/ _props) => {
      const [state, setState] = useState("foo");
      gSet = setState;
      return <FOO v={state} />;
    };
    render(<Comp />);
    await act(() => gSet("bar"));
    await act(() => gSet("bar"));
    await act(() => gSet("foo1"));
    await waitFor(() => {
      expect(myspy.mock.calls).to.deep.equal([
        [undefined, "foo"],
        [undefined, "foo"],
        ["foo", "bar"],
        ["foo", "bar"],
        ["bar", "foo1"],
        ["bar", "foo1"],
      ]);
    });
  });

  it("onlyDiff (false) test", async () => {
    /** @type {import("bun:test").Mock<(...args: any[]) => void>} */
    const myspy = mock(/** @type {any} */ (() => {}));
    const FOO = (/** @type {any}*/ props) => {
      const prev = usePrevious(props.v, undefined, { onlyDiff: false });
      myspy(prev, props.v);
      return null;
    };

    /** @type {any} */ let gSet;
    const Comp = (/** @type {any}*/ _props) => {
      const [state, setState] = useState("foo");
      gSet = setState;
      return <FOO v={state} />;
    };
    render(<Comp />);
    await act(() => gSet("bar"));
    await act(() => gSet("bar"));
    await act(() => gSet("foo1"));
    await waitFor(() => {
      expect(myspy.mock.calls).to.deep.equal([
        [undefined, "foo"],
        ["foo", "foo"],
        ["foo", "bar"],
        ["bar", "bar"],
        ["bar", "foo1"],
        ["foo1", "foo1"],
      ]);
    });
  });

  it("test call times", async () => {
    const spy = mock();
    const FOO = (/** @type {any} */ { v }) => {
      const prev = usePrevious(v);
      if (v !== prev) {
        spy();
      }
      return null;
    };

    /** @type {any} */ let gSet;
    const Comp = (/** @type {any}*/ _props) => {
      const [state, setState] = useState("foo");
      gSet = setState;
      return <FOO v={state} />;
    };

    render(<Comp />);
    expect(spy.mock.calls.length <= 2).to.be.true;
    await act(() => {
      gSet("bar");
    });
    expect(spy.mock.calls.length <= 3).to.be.true;
  });

  it("test call times with init", async () => {
    const spy = mock();
    const FOO = (/** @type {any} */ { v }) => {
      const prev = usePrevious(v, "foo");
      if (v !== prev) {
        spy();
      }
      return null;
    };

    const Comp = (/** @type {any}*/ _props) => {
      const [state] = useState("foo");
      return <FOO v={state} />;
    };

    render(<Comp />);
    expect(spy.mock.calls.length === 0).to.be.true;
  });
});
