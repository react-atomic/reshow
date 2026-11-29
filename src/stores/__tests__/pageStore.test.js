import { afterEach, describe, expect, it } from "bun:test";

import { cleanIt } from "reshow-unit";

import pageStore, { pageDispatch } from "../pageStore";

describe("Test pageStore", () => {
  afterEach(() => {
    pageStore.reset();
    cleanIt();
  });

  it("test merge empty", (done) => {
    let callCount = 0;
    const callback = (state) => {
      callCount += 1;
      expect(callCount).toBe(1);
      done();
      return state;
    };
    pageStore.addListener(callback);
    pageDispatch();
    pageDispatch({});
    pageDispatch({ foo: "bar" });
  });
});
