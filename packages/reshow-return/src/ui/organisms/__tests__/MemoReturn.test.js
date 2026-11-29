import { describe, it, mock } from "bun:test";
import { useState } from "react";
import { expect } from "chai";
import { act, render } from "reshow-unit";
import MemoReturn from "../MemoReturn";
import build from "reshow-build";

describe("Test MemoReturn", () => {
  it("basic test", () => {
    const Comp = (props) => <MemoReturn>{() => "div"}</MemoReturn>;
    const wrap = render(<Comp />);
    expect(wrap.html()).to.equal("<div></div>");
  });

  it("render times test (function)", async () => {
    const spy1 = mock(() => {});
    const spy2 = mock(() => "div");
    let gSet;
    const Comp = (props) => {
      const [state, setState] = useState({});
      gSet = setState;
      spy1();
      return <MemoReturn props={state.props}>{() => spy2()}</MemoReturn>;
    };
    const wrap = render(<Comp />);
    let count1;
    let count2;
    count1 = spy1.mock.calls.length;
    count2 = spy2.mock.calls.length;
    expect(count1 === count2).to.be.true;
    await act(() => gSet({ foo: "bar" }));
    count1 = spy1.mock.calls.length;
    count2 = spy2.mock.calls.length;
    expect(count1 > count2, "1").to.be.true;
    await act(() => gSet({ props: {} }));
    expect(count2 < spy2.mock.calls.length, "2").to.be.true;
    count1 = spy1.mock.calls.length;
    count2 = spy2.mock.calls.length;
    await act(() => gSet((prev) => ({ ...prev, foo: "bar", props: {} })));
    expect(count2 < spy2.mock.calls.length, "3").to.be.true;
  });

  it("render times test (children)", async () => {
    const spy1 = mock(() => {});
    const spy2 = mock(() => "div");
    let gSet;
    const SubComp = (props) => (
      <MemoReturn props={props.props}>{props.children}</MemoReturn>
    );

    const Comp = (props) => {
      const [state, setState] = useState({});
      gSet = setState;
      spy1();
      return <SubComp props={state.props}>{spy2}</SubComp>;
    };
    const wrap = render(<Comp />);
    let count1;
    let count2;
    count1 = spy1.mock.calls.length;
    count2 = spy2.mock.calls.length;
    expect(count1 === count2).to.be.true;
    await act(() => gSet({ foo: "bar" }));
    count1 = spy1.mock.calls.length;
    count2 = spy2.mock.calls.length;
    expect(count1 > count2, "1").to.be.true;
    await act(() => gSet({ props: {} }));
    expect(count2 < spy2.mock.calls.length, "2").to.be.true;
    count1 = spy1.mock.calls.length;
    count2 = spy2.mock.calls.length;
    await act(() => gSet((prev) => ({ ...prev, foo: "bar", props: {} })));
    expect(count2 < spy2.mock.calls.length, "3").to.be.true;
  });
});
