import { beforeEach, describe, expect, it } from "bun:test";
import { resolve } from "path";

import isUseEsm, { pkgType } from "../isUseEsm";
import { getDirName } from "../../../util/getDirName";

const dir = resolve(
  getDirName(),
  "../../../../../src/webpack/refresh/utils/__tests__/",
);

describe("Test isUseEsm", () => {
  beforeEach(() => (pkgType.current = null));
  it("test file extensions (mjs)", () => {
    const acture = isUseEsm("xxx.mjs");
    expect(acture).toBe(true);
  });
  it("test file extensions (cjs)", () => {
    const acture = isUseEsm("xxx.cjs");
    expect(acture).toBe(false);
  });
  it("test package.json not exists", () => {
    const acture = isUseEsm("xxx.js");
    expect(pkgType.current).toBeNull();
    expect(acture).toBe(false);
  });
  it("test package.json not contain type", () => {
    const acture = isUseEsm("xxx.js", `${dir}/resources`);
    expect(pkgType.current).toBe(false);
    expect(acture).toBe(false);
  });
  it("test package.json has type module", () => {
    const acture = isUseEsm("xxx.js", `${dir}/resources.type`);
    expect(pkgType.current != null).toBe(true);
    expect(acture).toBe(true);
  });
});
