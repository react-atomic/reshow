// @ts-check

import * as React from "react";
const { createElement, cloneElement } = React;
import { describe, expect, it } from "bun:test";
import { render } from "reshow-unit";

import build from "../index";

describe("Test build react", () => {
  it("test with null props", () => {
    const wrap = render(
      /**@type React.ReactElement*/ (build("div")(null, <span />)),
    );
    expect(wrap.html()).toBe("<div><span></span></div>");
  });
  it("test with undefined props", () => {
    const wrap = render(
      /**@type React.ReactElement*/ (build("div")(undefined, <span />)),
    );
    expect(wrap.html()).toBe("<div><span></span></div>");
  });
  it("should have same behavior with createElement", () => {
    expect(
      render(/**@type React.ReactElement*/ (build("div")(null, "span"))).html(),
    ).toBe(render(createElement("div", null, "span")).html());
  });
  it("should have same behavior with cloneElement", () => {
    expect(
      render(
        /**@type React.ReactElement*/ (build(<div />)(null, "span")),
      ).html(),
    ).toBe(render(cloneElement(<div />, undefined, "span")).html());
  });
});
