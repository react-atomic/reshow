import { afterEach, expect, it, mock } from "bun:test";

import { render, act, cleanIt, fireEvent } from "../index";

afterEach(() => {
  cleanIt();
});

// react-dom checks for a DOM once, as it loads; loaded too early it falls
// back to an old-IE polyfill and these events never reach React.
it("react-dom loads after the DOM: keydown and input reach React", async () => {
  const onKeyDown = mock(() => {});
  const onChange = mock(() => {});
  const { container } = render(
    <input value="" onKeyDown={onKeyDown} onChange={onChange} />,
  );
  const input = container.querySelector("input");
  const win = input.ownerDocument.defaultView;

  await act(() => {
    input.dispatchEvent(
      new win.KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  await act(() => {
    // The prototype setter, so React's value tracker sees a user edit.
    Object.getOwnPropertyDescriptor(
      win.HTMLInputElement.prototype,
      "value",
    ).set.call(input, "a");
    input.dispatchEvent(new win.Event("input", { bubbles: true }));
  });

  expect(onKeyDown).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledTimes(1);
});

it("fireEvent reaches React handlers", () => {
  const onKeyDown = mock(() => {});
  const onChange = mock(() => {});
  const { container } = render(
    <input value="" onKeyDown={onKeyDown} onChange={onChange} />,
  );
  const input = container.querySelector("input");

  fireEvent.keyDown(input, { key: "Escape" });
  fireEvent.change(input, { target: { value: "a" } });

  expect(onKeyDown).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledTimes(1);
});
