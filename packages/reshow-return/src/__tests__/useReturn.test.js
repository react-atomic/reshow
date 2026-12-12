// @ts-check

import { describe, expect, it } from "bun:test";
import * as React from "react";
import { render } from "reshow-unit";
import { Map, fromJS } from "reshow-flux";
import { createReducer } from "reshow-flux-base";

import useReturn from "../useReturn";

describe("Test useReturn", () => {
  it("basic test", () => {
    const [store] = createReducer((_state, action) => action, {
      foo: "bar",
    });
    const Dom = () => {
      const state = useReturn(["foo"], store);
      return state.foo;
    };
    const wrap = render(<Dom />);
    expect(wrap.html()).toBe("bar");
  });

  it("test default immutable", () => {
    const [store] = createReducer(
      (_state, action) => action,
      fromJS({ m: {} }),
    );
    const Dom = () => {
      const state = useReturn(["m"], store);
      expect(Map.isMap(state.m)).toBe(true);
      return null;
    };
    render(<Dom />);
  });

  it("test default is not immutable", () => {
    const [store] = createReducer(
      (_state, action) => action,
      fromJS({ m: {} }),
    );
    const Dom = () => {
      const state = useReturn(["m"], store, { immutable: false });
      expect(Map.isMap(state.m)).toBe(false);
      return null;
    };
    render(<Dom />);
  });
});
