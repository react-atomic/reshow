import { describe, expect, it, mock } from "bun:test";

import initWorker, { unregisterServiceWorker } from "../index";

const Worker = () => ({ addEventListener: () => {} });

describe("Test reshowWorker", () => {
  it("test init", () => {
    const win = { Worker, navigator: {} };
    const cb = mock();
    initWorker({ win, cb });
    expect(cb.mock.calls.length).toBe(1);
  });

  it("test import is call", () => {
    const win = { Worker };
    const cb = mock();
    initWorker({ win, cb });
    expect(cb.mock.calls.length > 0).toBe(true);
  });

  it("test unregister sw", () => {
    const fakeCb = mock();
    const win = {
      Worker,
      navigator: {
        serviceWorker: {
          getRegistrations: () => {
            return {
              then: (thenCb) => {
                thenCb([{ unregister: fakeCb }]);
              },
            };
          },
        },
      },
    };
    initWorker({ win, cb: unregisterServiceWorker });
    expect(fakeCb.mock.calls.length > 0).toBe(true);
  });
});
