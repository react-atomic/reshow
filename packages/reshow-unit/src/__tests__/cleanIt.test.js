import { afterEach, beforeEach, describe, expect, it } from "bun:test";

import { render, screen, cleanIt, jsdom } from "../index";

describe("Test cleanIt", () => {
  beforeEach(() => {
    jsdom();
  });
  afterEach(() => {
    cleanIt();
  });

  it("basic test", () => {
    const DIV = () => <div role="dom">foo</div>;
    render(<DIV />);
    expect(screen().getByRole("dom").innerHTML).toBe("foo");
  });

  it("test attach", () => {
    const el = document.createElement("div");
    document.body.appendChild(el);
    const SPAN = () => <span />;
    render(<SPAN />, { container: el });
    expect(document.body.innerHTML).toBe("<div><span></span></div>");
    document.foo = "bar";
    cleanIt({ withoutJsdom: true });
    expect(document.body.innerHTML).toBe("");
    expect(document.foo).toBe("bar");
    cleanIt();
    expect(document.foo).toBeUndefined();
  });
});
