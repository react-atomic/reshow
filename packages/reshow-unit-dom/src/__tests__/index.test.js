import { afterEach, beforeEach, describe, expect, it } from "bun:test";
import { cleanIt, jsdom, hideConsoleError } from "../index";

describe("Test reshow-unit-dom", () => {
  beforeEach(() => {
    jsdom();
  });
  afterEach(() => {
    cleanIt();
  });

  it("basic test", () => {
    /*your test code*/
    cleanIt();
    expect(document.body.innerHTML).toBe("");
  });
});

describe("Test hideConsoleError", () => {
  afterEach(() => {
    cleanIt();
  });

  it("test throw", () => {
    hideConsoleError(true);
    expect(() => console.error("foo")).toThrow("foo");
  });

  it("test spy", () => {
    let called = false;
    hideConsoleError(() => {
      called = true;
    });
    console.error("foo");
    expect(called).toBe(true);
  });
});

