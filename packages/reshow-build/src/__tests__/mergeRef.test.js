import { useRef, PureComponent, forwardRef, useImperativeHandle } from "react";
import { describe, expect, it } from "bun:test";
import { render } from "reshow-unit";

import { mergeRef } from "../mergeRef";

describe("Test merge ref", () => {
  it("test hook", () => {
    const CompRoot = forwardRef((props, ref) => {
      const lastEl = useRef();
      const expose = {
        el: () => lastEl.current,
      };
      useImperativeHandle(ref, () => expose, []);
      return <Comp refCb={lastEl} {...props} />;
    });
    let childRef;
    const Comp = (props) => {
      const lastEl = useRef();
      childRef = lastEl;
      return <div ref={(el) => mergeRef(el, [lastEl, props.refCb])} />;
    };
    const wrap = render(<CompRoot />, { instance: true });
    expect(wrap.instance().el().nodeName).toBe("DIV");
    expect(childRef.current.nodeName).toBe("DIV");
  });

  it("test callback", () => {
    class CompRoot extends PureComponent {
      handleRefCb = (el) => (this.el = el);

      render() {
        return <Comp refCb={this.handleRefCb} />;
      }
    }
    let childRef;
    const Comp = (props) => {
      return (
        <span
          ref={(el) => mergeRef(el, [(el) => (childRef = el), props.refCb])}
        />
      );
    };
    const wrap = render(<CompRoot />, { instance: true });
    expect(wrap.instance().el.nodeName).toBe("SPAN");
    expect(childRef.nodeName).toBe("SPAN");
  });
});
