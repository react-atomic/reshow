import { afterEach, describe, it, mock } from "bun:test";
import { expect } from "chai";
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
    expect(spy.mock.calls[0][0]).to.be.false;
    expect(spy.mock.lastCall[0]).to.be.true;
  });
});
