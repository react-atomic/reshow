// @ts-check
import { describe, expect, it } from "bun:test";
import { SimpleMap } from "../SimpleMap";

describe("Test SimpleMap", () => {
  it("test init object", () => {
    const oMap = new SimpleMap({ foo: "bar" });
    expect(oMap.toJS()).toEqual({ foo: "bar" });
  });

  it("test get single value", () => {
    const oMap = new SimpleMap({ foo: "bar" });
    expect(oMap.get("foo")).toBe("bar");
  });

  it("test get map", () => {
    const oMap = new SimpleMap({ foo: { aaa: "bbb" } });
    expect(oMap.get("foo").toJS()).toEqual({ aaa: "bbb" });
  });

  it("test set", () => {
    const oMap = new SimpleMap({ foo: { aaa: "bbb" } });
    expect(oMap.set("foo", { ccc: "ddd" }).toJS()).toEqual({
      foo: { ccc: "ddd" },
    });
  });

  it("test set with map", () => {
    const oMap = new SimpleMap({ foo: { aaa: "bbb" } });
    expect(oMap.set("foo", new SimpleMap({ eee: "fff" })).toJS()).toEqual(
      { foo: { eee: "fff" } },
    );
  });

  it("test delete", () => {
    const oMap = new SimpleMap({ a: "b", c: "d", e: "f" });
    expect(oMap.delete("c").toJS()).toEqual({ a: "b", e: "f" });
  });

  it("test merge", () => {
    const oMap = new SimpleMap({ foo: "bar" });
    expect(oMap.merge({ bar: "foo" }).toJS()).toEqual({
      foo: "bar",
      bar: "foo",
    });
  });

  it("test forEach", () => {
    const data = { a: "aa", b: "bb" };
    const oMap = new SimpleMap(data);
    oMap.forEach((v, k) => {
      expect(v).toBe(data[k]);
    });
  });
});
