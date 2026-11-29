// @ts-check

import { describe, expect, it } from "bun:test";
import * as React from "react";
const { useState, useEffect } = React;

import { render, act } from "reshow-unit";
import useTimer from "../useTimer";

describe("test useTimer", () => {
  it("basic timer", async () => {
    const Comp = () => {
      const [run] = useTimer();
      const [foo, setFoo] = useState(0);
      useEffect(() => {
        run(() => setFoo(1));
      });
      return <div>{foo}</div>;
    };
    const wrap = render(<Comp />);
    await act(() => {
      expect(wrap.html()).toBe("<div>0</div>");
    });
    await act(100);
    expect(wrap.html()).toBe("<div>1</div>");
  });
});
