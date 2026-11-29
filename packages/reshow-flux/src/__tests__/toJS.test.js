//@ts-check

import { describe, expect, it } from "bun:test";
import { Map } from "immutable";

import toJS from "../toJS";

describe("Test toJS with object", () => {
  it("without set", () => {
    const foo = { foo: "bar" };
    const foo1 = toJS(foo);
    const foo2 = toJS(foo);
    expect(foo1 === foo2).toBe(true);
  });

  it("set same value", () => {
    const foo = { foo: "bar" };
    const foo1 = toJS(foo);
    foo.foo = "bar";
    const foo2 = toJS(foo);
    expect(foo1 === foo2).toBe(true);
    expect(foo1).toEqual({ foo: "bar" });
    expect(foo2).toEqual({ foo: "bar" });
  });

  it("set different value", () => {
    const foo = { foo: "bar" };
    const foo1 = toJS(foo);
    foo.foo = "bar1";
    const foo2 = toJS(foo);
    expect(foo1 === foo2).toBe(true);
    expect(foo1).toEqual({ foo: "bar1" });
    expect(foo2).toEqual({ foo: "bar1" });
  });
});

describe("Test toJS with immuteable", () => {
  it("without set", () => {
    const foo = Map({ foo: "bar" });
    const foo1 = toJS(foo);
    const foo2 = toJS(foo);
    expect(foo1 === foo2).toBe(true);
  });

  it("set same value", () => {
    const foo = Map({ foo: "bar" });
    const foo1 = toJS(foo);
    const foo2 = toJS(foo.set("foo", "bar"));
    expect(foo1 === foo2).toBe(true);
    expect(foo1).toEqual({ foo: "bar" });
    expect(foo2).toEqual({ foo: "bar" });
  });

  it("set different value", () => {
    const foo = Map({ foo: "bar" });
    const foo1 = toJS(foo);
    const foo2 = toJS(foo.set("foo", "bar1"));
    expect(foo1 === foo2).toBe(false);
    expect(foo1).toEqual({ foo: "bar" });
    expect(foo2).toEqual({ foo: "bar1" });
  });

  it("should restore all to js object", () => {
    const foo1 = Map({ a: { foo1: "bar1" }, b: Map({ foo2: "bar2" }) });
    const foo2 = toJS(foo1);
    expect(foo2).toEqual({ a: { foo1: "bar1" }, b: { foo2: "bar2" } });
  });
});
