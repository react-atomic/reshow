import { afterEach, beforeEach, describe, expect, it } from "bun:test";

import { PureComponent } from "react";
import { render, getRoleHtml, jsdom, cleanIt } from "../index";

describe("Test Render", () => {
  beforeEach(() => {
    jsdom();
  });
  afterEach(() => {
    cleanIt();
  });
  it("basic test", () => {
    const Foo = (props) => <div>bar</div>;
    const wrap = render(<Foo />);
    expect(wrap.html()).toBe("<div>bar</div>");
  });

  it("test unmount", () => {
    const Foo = (props) => <div>bar</div>;
    const wrap = render(<Foo />);
    expect(document.body.innerHTML).toContain("bar");
    wrap.unmount();
    expect(document.body.innerHTML).not.toContain("bar");
  });

  it("Test get role html", () => {
    const Foo = (props) => <div role="dom">bar</div>;
    render(<Foo />);
    expect(getRoleHtml("dom")).toBe(`<div role="dom">bar</div>`);
  });

  it("Test get instance", () => {
    class Foo extends PureComponent {
      bar() {
        return "foo";
      }
      render() {
        return <div />;
      }
    }
    const wrap = render(<Foo />, { instance: true });
    expect(wrap.instance().bar()).toBe("foo");
  });

  it("Test get instance with callback", () => {
    class Foo extends PureComponent {
      bar() {
        return "foo";
      }
      render() {
        return <div />;
      }
    }
    let myEl;
    const wrap = render(<Foo />, { instance: (el) => (myEl = el) });
    expect(myEl.bar()).toBe("foo");
  });
});
