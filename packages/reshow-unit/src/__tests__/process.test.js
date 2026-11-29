import { afterEach, beforeEach, describe, expect, it } from "bun:test";


describe("Test Process", () => {
  it("basic test", () => {
    expect(process.env.STRICT_MODE).toBeOneOf(["1", "on"]);
  });
});
