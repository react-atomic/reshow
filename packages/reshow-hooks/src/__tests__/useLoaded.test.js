import { afterEach, describe, expect, it, mock } from "bun:test";
import { render, cleanIt } from "reshow-unit";

import useLoaded from "../useLoaded";

describe("test useLoaded", () => {
  afterEach(() => {
    cleanIt();
  });

  it("basic test", async () => {
    const spy = mock();
    const Comp = () => {
      const hello = useLoaded(spy);
      return <div>{hello ? "hello" : null}</div>;
    };
    render(<Comp />);
    expect(spy.mock.calls[0][0]).toBe(false);
    expect(spy.mock.lastCall[0]).toBe(true);
  });
});
