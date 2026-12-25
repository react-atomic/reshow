import { afterEach, beforeEach, describe, expect, it } from "bun:test";

import React from "react";
import { render, cleanIt, jsdom, act } from "reshow-unit";
import { pageStore } from "reshow";

import ClientRoute from "../ClientRoute";
import getUrlReducer from "../../../stores/urlStore";

describe("Test ClientRoute", () => {
  const { store: urlStore } = getUrlReducer();
  beforeEach(() => {
    jsdom(null, { url: "http://localhost" });
    urlStore.reset();
    pageStore.reset();
  });

  afterEach(() => {
    cleanIt();
  });

  it("basic test", () => {
    const vDom = <ClientRoute themePath="foo" themes={{ foo: "div" }} />;
    const wrap = render(vDom);
    const actual = wrap.html();
    expect(actual).toContain("div");
  });

  it("test should reset default theme to store", async () => {
    const vDom = (
      <ClientRoute
        defaultThemePath="bar"
        themes={{ foo: "div", bar: "span" }}
      />
    );
    const wrap = render(vDom);
    const actual = wrap.html();
    await act();
    expect(actual).toContain("span");
  });
});
