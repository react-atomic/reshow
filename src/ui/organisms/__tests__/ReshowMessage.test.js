import { afterEach, describe, expect, it } from "bun:test";

import { act, render, getRoleHtml, cleanIt, waitFor } from "reshow-unit";

import {  PopupPool } from "organism-react-popup";

import ReshowMessage from "../ReshowMessage";
import { dispatch } from "../../../index";

describe("Test ReshowMessage", () => {
  afterEach(() => {
    cleanIt();
  });

  it("simple test", async () => {
    const wrap = render(<ReshowMessage />);
    await act(() => {}, 100);
    expect(wrap.html()).toContain("div");
  });

  it("test dialog", async () => {
    const VDom = () => (
      <div role="udom">
        <ReshowMessage />
        <PopupPool />
      </div>
    );
    let wrap;
    await act(() => {
      wrap = render(<VDom />);
      dispatch("dialog/start", { dialog: "how are u" });
    }, 5);
    await waitFor(() => {
      expect(getRoleHtml("udom")).toContain("dialog");
    });
    wrap.unmount();
  });
});
