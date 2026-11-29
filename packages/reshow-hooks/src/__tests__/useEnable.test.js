import { afterEach, describe, expect, it } from "bun:test";
import { useEffect, useRef } from "react";
import { render, cleanIt } from "reshow-unit";

import useEnable from "../useEnable";

describe("test useEnable", () => {
  afterEach(() => {
    cleanIt();
  });

  it("basic test", () => {
    let foo1;
    let foo2;
    const Comp = () => {
      const [bOn, setOn] = useEnable(1, 0);
      const initSwitch = useRef(bOn);
      foo1 = initSwitch.current;
      useEffect(() => {
        setOn();
      }, []);
      foo2 = bOn;
      return null;
    };
    render(<Comp />);
    expect(foo1).toBe(0);
    expect(foo2).toBe(1);
  });
});
