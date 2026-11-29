// @ts-check
import { describe, it, jest, mock } from "bun:test";
import * as React from "react";
import { expect } from "chai";
import useLongPress from "../useLongPress";
import { render, waitFor, act } from "reshow-unit";

describe("test useLongPress", () => {
  it("test run", async () => {
    const thisCallback = mock(() => {});
    let handles;
    const Dom = () => {
      handles = useLongPress(thisCallback);
      return <div />;
    };
    try {
      render(<Dom />);
      jest.useFakeTimers();
      handles.onMouseDown();
      jest.advanceTimersByTime(501);
    } finally {
      // waitFor relies on real timers, restore before awaiting it
      jest.useRealTimers();
    }
    await waitFor(() => {
      expect(thisCallback.mock.calls.length > 0).to.be.true;
    });
  });

  it("test cancel", async () => {
    const thisCallback = mock(() => {});
    const Dom = () => {
      const handlers = useLongPress(thisCallback);
      handlers.onMouseDown();
      handlers.onMouseUp();
      return <div />;
    };
    render(<Dom />);
    await act(() => {
      expect(thisCallback.mock.calls.length > 0).to.be.false;
    });
  });
});
