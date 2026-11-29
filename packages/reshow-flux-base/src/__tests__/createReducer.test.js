// @ts-check
/**
 * @typedef {import("../type").ActionObject} ActionObject
 */

import { beforeEach, describe, expect, it } from "bun:test";
import { mock } from "bun:test";
import { createReducer, getMitt } from "../createReducer";

describe("Test createReducer", () => {
  let reducer;
  beforeEach(() => {
    reducer = createReducer((state, action) => state && action, {});
  });

  describe("Test dispatch", () => {
    it("basic dispatch", () => {
      const [store, dispatch] = reducer;
      const action = { aaa: "bbb" };
      dispatch(action);
      expect(store.getState()).toEqual(action);
    });
    it("dispatch empty", () => {
      const [store, dispatch] = reducer;
      dispatch();
      expect(store.getState()).toBeEmpty();
    });
    it("could support text dispatch", () => {
      const [store, dispatch] = reducer;
      dispatch("xxx");
      expect(store.getState()).toEqual({ type: "xxx" });
    });
    it("it could dispatch with function", () => {
      const [store, dispatch] = reducer;
      dispatch(() => "xxx");
      expect(store.getState()).toEqual("xxx");
      dispatch((/** @type any*/ prev) => prev + "yyy");
      expect(store.getState()).toEqual("xxxyyy");
    });
    it("it could dispatch boolean", () => {
      const [store, dispatch] = createReducer(
        (_state, action) => ({ foo: action }),
        { foo: true },
      );
      expect(store.getState()).toEqual({ foo: true });
      dispatch(false);
      expect(store.getState()).toEqual({ foo: false });
      dispatch(true);
      expect(store.getState()).toEqual({ foo: true });
    });
  });

  describe("Test dispatch more type", () => {
    it("dispatch with number also could include string", () => {
      const [store, dispatch] = createReducer(
        (_state, /**@type number*/ action) => ({ foo: action }),
        { foo: 1 },
      );
      expect(store.getState()).toEqual({ foo: 1 });
      dispatch("");
      expect(store.getState()).toEqual({ foo: { type: "" } });
    });
    it("dispatch with string", () => {
      const [store, dispatch] = createReducer(
        (_state, /**@type ActionObject*/ action) => {
          return { foo: action.type };
        },
        { foo: "bar" },
      );
      expect(store.getState()).toEqual({ foo: "bar" });
      dispatch("");
      expect(store.getState()).toEqual({ foo: "" });
    });
  });

  describe("Test emit reduce", () => {
    it("test merge string", () => {
      const uMitt = getMitt();
      uMitt.add((state) => state + 1);
      uMitt.add((state) => state + 2);
      const actual = uMitt.emit("foo")();
      expect(actual).toBe("foo12");
    });
  });

  it("Emit with custom event", async () => {
    const [store, dispatch] = reducer;
    const callback = mock(() => null);
    store.addListener(callback);
    dispatch();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(callback.mock.calls.length > 0).toBe(true);
  });

  it("Test lazy initState with number", () => {
    const [store, dispatch] = createReducer(
      (state, action) => state && action && 111,
      () => 111,
    );
    dispatch(null);
    expect(store.getState()).toBe(111);
  });

  it("Test lazy initState with object", () => {
    const [store, dispatch] = createReducer(
      (state, action) => state && action,
      () => ({ foo: "bar" }),
    );
    dispatch(null);
    expect(store.getState()).toEqual({});
  });

  it("Test reset", () => {
    const [store, dispatch] = createReducer(() => "bar", "foo");
    dispatch(null);
    expect(store.getState()).toBe("bar");
    store.reset();
    expect(store.getState()).toBe("foo");
  });

  it("Test reset event", async () => {
    const [store, dispatch] = reducer;
    const callback = mock(() => null);
    store.addListener(callback);
    dispatch();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(callback.mock.calls.length).toBe(1);
    store.reset();
    dispatch();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(callback.mock.calls.length).toBe(1);
  });
});
