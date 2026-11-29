import { describe, it, beforeEach, afterEach } from "bun:test";
import { expect } from "chai";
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
    expect(document.body.innerHTML).to.equal("");
  });
});

describe("Test hideConsoleError", () => {
  afterEach(() => {
    cleanIt();
  });

  it("test throw", () => {
    hideConsoleError(true);
    expect(() => console.error("foo")).to.throw("foo");
  });

  it("test spy", () => {
    let called = false;
    hideConsoleError(() => {
      called = true;
    });
    console.error("foo");
    expect(called).to.be.true;
  });
});

