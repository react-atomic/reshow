import { describe, expect, it } from "bun:test";
import iterableToArrayLimit from "../iterableToArrayLimit";

describe("Test iterableToArrayLimit", () => {
  it("basic test", () => {
    const obj = {
      a: 1,
      b: "str",
      c: true,
    };
    const arr = iterableToArrayLimit(obj, 2);
    expect(arr[0]).toBe(obj.a);
    expect(arr[1]).toBe(obj.b);
    expect(arr.length).toBe(2);
  });
});
