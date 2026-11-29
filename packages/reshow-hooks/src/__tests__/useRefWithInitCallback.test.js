// @ts-check
import { describe, expect, it, mock } from "bun:test";
import { render, act, waitFor } from "reshow-unit";

import * as React from "react";
const { useEffect } = React;
import useRefWithInitCallback from "../useRefWithInitCallback";

describe("test useRefInitCallback", () => {
  it("basic test", async () => {
    const myspy = mock(() => "");
    const effectSpy = mock(() => "");
    const Comp = () => {
      const last = useRefWithInitCallback(myspy);
      useEffect(() => {
        if (!last.current) {
          effectSpy();
        }
        last.current = true;
      });
      return <div>{last.current}</div>;
    };
    render(<Comp />);
    await act();
    await waitFor(() => {
      expect(myspy.mock.calls.length).toBe(2);
      expect(effectSpy.mock.calls.length).toBe(1);
    });
  });
});
