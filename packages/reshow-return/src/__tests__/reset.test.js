import { describe, expect, it } from "bun:test";

import options from "../connectOptions";
const { reset } = options;

describe("Test reset", () => {
  it("basic test", () => {
    const a = {
      immutable: true,
      "data-foo": "bar",
    };
    reset(a);
    expect(a.immutable).toBeUndefined();
  });
});
