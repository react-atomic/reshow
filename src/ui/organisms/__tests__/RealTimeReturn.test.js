import { afterEach, describe, expect, it } from "bun:test";

import React, { PureComponent } from "react";

import { act, render, waitFor, cleanIt } from "reshow-unit";
import { REAL_TIME_DATA_KEY } from "reshow-constant";

import { RealTimeReturn, Return, dispatch } from "../../../index";

class TestEl extends PureComponent {
  render() {
    const props = { ...this.props };
    return <div {...props} />;
  }
}

let uFake;
class FakeComponent extends PureComponent {
  constructor(props) {
    super(props);
    uFake = this;
  }
  render() {
    const { realTimeReset } = this.props;
    return (
      <Return>
        <RealTimeReturn realTimeReset={realTimeReset}>
          <TestEl ref={(el) => (this.el = el)} />
        </RealTimeReturn>
      </Return>
    );
  }
}

describe("Test RealTimeReturn", () => {
  let uWrap;

  afterEach(() => {
    dispatch("config/reset");
    cleanIt();
  });

  it("dispatch Page State first", async () => {
    uWrap = render(<FakeComponent />);
    await act(() => dispatch({ data: "foo" }));
    await waitFor(() => expect(uFake.el.props.data).toBe("foo"));
    await act(() => {
      dispatch({
        type: "realTime",
        params: { [REAL_TIME_DATA_KEY]: { data: "bar" } },
      });
    }, 3);
    await waitFor(() => expect(uFake.el.props.data).toBe("bar"));
  });

  it("dispatch Realtime State first and not reset", async () => {
    uWrap = render(<FakeComponent />);
    await act(() =>
      dispatch({
        type: "realTime",
        params: { [REAL_TIME_DATA_KEY]: { data: "bar" } },
      }),
    );
    expect(uFake.el.props.data).toBe("bar");
    await act(() => dispatch("realTime"));
    await act(() => dispatch({ data: "foo" }));
    await act(() => {});
    await waitFor(() => expect(uFake.el.props.data).toBe("bar"));
  });

  it("test realtime reset", async () => {
    uWrap = render(<FakeComponent realTimeReset={true} />);
    await act(
      () =>
        dispatch({
          type: "realTime",
          params: { [REAL_TIME_DATA_KEY]: { data: "bar" } },
        }),
      5,
    );
    expect(uFake.el.props.data).toBe("bar");
    await act(() => dispatch("realTime"));
    await act(() => dispatch({ data: "foo" }), 5);
    await act(() => {});
    await waitFor(() => expect(uFake.el.props.data).toBeNull());
  });
});
