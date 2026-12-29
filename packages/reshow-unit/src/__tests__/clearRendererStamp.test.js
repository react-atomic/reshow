import { afterEach, beforeEach, describe, expect, it, spyOn } from "bun:test";
import { createContext } from "react";
import { renderToReadableStream } from "react-dom/server";

import { render, cleanIt, clearRendererStamp, jsdom } from "../index";

const MULTIPLE_RENDERERS = "Detected multiple renderers";

const serverRender = async (el) =>
  new Response(await renderToReadableStream(el)).text();

const multipleRendererErrors = (spy) =>
  spy.mock.calls.filter((args) => String(args[0]).includes(MULTIPLE_RENDERERS));

describe("Test clearRendererStamp", () => {
  let errorSpy;
  beforeEach(() => {
    jsdom();
    errorSpy = spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    errorSpy.mockRestore();
    cleanIt();
  });

  const renderBoth = async (clear) => {
    const Ctx = createContext("default");
    const el = <Ctx.Provider value="v">foo</Ctx.Provider>;
    await serverRender(el);
    if (clear) {
      clearRendererStamp(Ctx);
    }
    render(el);
  };

  it("server stamp makes the client warn", async () => {
    await renderBoth(false);
    expect(multipleRendererErrors(errorSpy).length).toBe(1);
  });

  it("clearing the stamp stops the warning", async () => {
    await renderBoth(true);
    expect(multipleRendererErrors(errorSpy).length).toBe(0);
  });
});
