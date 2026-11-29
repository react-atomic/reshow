// @ts-check

import build from "../index";
import { describe, expect, it } from "bun:test";
import { render } from "reshow-unit";

describe("Test build Empty", () => {
  [null, undefined].forEach((input) => {
    it(`Test ${input}`, () => {
      const actual = build(input)();
      expect(actual).toBeNull();
    });
  });
  [[], "", true, false].forEach((input) => {
    it(`Test ${JSON.stringify(input)}`, () => {
      const actual = /**@type React.ReactElement*/ (build(true)());
      const wrap = render(actual);
      expect(wrap.html()).toBe("<span></span>");
    });
  });
});
