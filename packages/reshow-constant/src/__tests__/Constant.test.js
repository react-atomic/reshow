//@ts-check

import { describe, expect, it } from "bun:test";

import {
  UNDEFINED,
  FUNCTION,
  OBJECT,
  STRING,
  SYMBOL,
  DEFAULT,
  SCRIPT,
  TYPE_ERROR,
  T_UNDEFINED,
  T_NULL,
  T_TRUE,
  T_FALSE,
  KEYS,
  IS_ARRAY,
  OBJ_SIZE,
  NEW_OBJ,
  HAS,
  REAL_TIME_URL,
  REAL_TIME_DATA_KEY,
} from "../index";

describe("Test Constant", () => {
  it("test default", () => {
    expect(DEFAULT).toBe("default");
  });

  it("test script", () => {
    expect(SCRIPT).toBe("script");
  });

  it("test TYPE_ERROR", () => {
    expect(TYPE_ERROR).toBe("TypeError");
  });
});

describe("Test Basic Type", () => {
  it("test undefined", () => {
    expect(UNDEFINED).toBe("undefined");
  });

  it("test function", () => {
    expect(FUNCTION).toBe("function");
  });

  it("test object", () => {
    expect(OBJECT).toBe("object");
  });

  it("test string", () => {
    expect(STRING).toBe("string");
  });

  it("test symbol", () => {
    expect(SYMBOL).toBe("symbol");
  });
});

describe("Test Type", () => {
  it("test type undefined", () => {
    expect(T_UNDEFINED).toBeUndefined();
  });

  it("test type null", () => {
    expect(T_NULL).toBeNull();
  });

  it("test type true", () => {
    expect(T_TRUE).toBe(true);
  });

  it("test type false", () => {
    expect(T_FALSE).toBe(false);
  });
});

describe("Test FUNCTION", () => {
  it("test keys", () => {
    const a = { foo: "bar" };
    expect(KEYS(a)).toEqual(["foo"]);
  });

  describe("Test IS_ARRAY", () => {
    it("test isArray to true", () => {
      const a = ["foo"];
      expect(IS_ARRAY(a)).toBe(true);
    });

    it("test is not Array", () => {
      const a = { foo: "bar" };
      expect(IS_ARRAY(a)).toBe(false);
    });
  });

  describe("Test OBJ_SIZE", () => {
    it("test is empty obj", () => {
      expect(OBJ_SIZE(null)).toBe(0);
    });

    it("test is empty obj length", () => {
      expect(OBJ_SIZE({})).toBe(0);
    });

    it("test is not empty obj", () => {
      expect(OBJ_SIZE({ foo: "bar" })).toBe(1);
    });
  });

  describe("Test NEW_OBJ", () => {
    it("basic", () => {
      expect(NEW_OBJ()).toEqual({});
    });
  });

  describe("Test HAS", () => {
    it("test hasOwnProperty", () => {
      expect(HAS({ foo: "bar" }, "foo")).toBe(true);
    });
    it("test Object.create(null)", () => {
      const foo = Object.create(null);
      foo.prop = "exists";
      expect(HAS(foo, "prop")).toBe(true);
    });
    it("test null or undefined", () => {
      expect(HAS(null)).toBe(false);
      expect(HAS(undefined)).toBe(false);
    });
    it("test key is null  or undefined", () => {
      expect(HAS({}, null)).toBe(false);
      expect(HAS({}, undefined)).toBe(false);
    });
  });
});

describe("Test Reshow Specific", () => {
  it("test REAL_TIME_URL", () => {
    expect(REAL_TIME_URL).toBe("--rtime-url--");
  });
  it("test REAL_TIME_DATA_KEY", () => {
    expect(REAL_TIME_DATA_KEY).toBe("--rtime-data--");
  });
});
