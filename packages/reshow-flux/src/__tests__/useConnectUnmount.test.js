//@ts-check
import * as React from "react";
const { PureComponent } = React;

import { afterEach, beforeEach, describe, it, mock } from "bun:test";
import { expect } from "chai";
import { render, act } from "reshow-unit";
import { createReducer } from "reshow-flux-base";

import useConnect from "../useConnect";

describe("useConnect Unmount Test", () => {
  let reducer;
  let spiedStore;
  let originalRemoveListener;
  beforeEach(() => {
    reducer = createReducer((_state, action) => action, {});
  });

  afterEach(() => {
    if (spiedStore && originalRemoveListener) {
      spiedStore.removeListener = originalRemoveListener;
      spiedStore = undefined;
      originalRemoveListener = undefined;
    }
  });

  it("basic test", async () => {
    const [store, dispatch] = reducer;
    const Foo = (/**@type any*/ props) => {
      const state = useConnect({
        storeLocator: () => store,
        calculateState: () => {
          return store.getState();
        },
      })(props);
      return <div className={state.foo} />;
    };

    const oFake = {};

    class FakeComponent extends PureComponent {
      state = { show: true };
      constructor(/**@type any*/ props) {
        super(props);
        oFake.set = (/**@type any*/ k, /**@type any*/ v) => {
          // @ts-ignore
          this.setState({ [k]: v });
        };
      }

      render() {
        if (this.state.show) {
          return <Foo />;
        } else {
          return null;
        }
      }
    }

    render(<FakeComponent />);
    spiedStore = store;
    originalRemoveListener = store.removeListener;
    store.removeListener = mock(originalRemoveListener);
    console.log("before unmount", store.removeListener.mock.calls.length);
    expect(store.removeListener.mock.calls.length).to.equal(0);
    await act(() => oFake.set("show", false));
    expect(store.removeListener.mock.calls.length).to.equal(1);
    console.log("after unmount", store.removeListener.mock.calls.length);
    dispatch({});
  });
});
