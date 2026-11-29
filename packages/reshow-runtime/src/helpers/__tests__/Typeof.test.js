import { describe, expect, it } from "bun:test";

import typeIs from "../getTypeOf";
import helperTypeof from "../typeof";

describe("Test typeof", () => {
  class FOO {}
  class t {}
  const symbol1 = Symbol();

  it("test typeIs", () => {
    expect(typeIs(symbol1)).toBe("symbol");
    expect(typeIs({})).toBe("object");
    expect(typeIs(() => {})).toBe("function");
    expect(typeIs(new FOO())).toBe("foo");
    expect(typeIs(undefined)).toBe("undefined");
    expect(typeIs(null)).toBe("null");
  });

  it("test helper typeof", () => {
    expect(helperTypeof(symbol1)).toBe("symbol");
    expect(helperTypeof({})).toBe("object");
    expect(helperTypeof(new FOO())).toBe("object");
    expect(helperTypeof(new t())).toBe("object");
    expect(helperTypeof(1)).toBe("number");
    expect(helperTypeof("1")).toBe("string");
    expect(helperTypeof(true)).toBe("boolean");
    expect(helperTypeof(() => {})).toBe("function");
    expect(helperTypeof(undefined)).toBe("undefined");
    expect(helperTypeof(null)).toBe("object");
  });

  it("test typeof array", () => {
    expect(helperTypeof([])).toBe("object");
    expect(typeIs([])).toBe("array");
  });
});
