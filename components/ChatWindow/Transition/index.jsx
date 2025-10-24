import { useEffect, useMemo, useState } from "react";

export default (props) => {
  const [show, setShow] = useState(false);
  const [styles, setStyles] = useState({});

  const timer = useMemo(() => {
    let t = null;

    const start = (seconds) =>
      new Promise((resolve) => {
        stop();
        t = setTimeout(() => {
          resolve();
        }, seconds);
      });

    const stop = () => {
      clearTimeout(t);
      t = null;
    };

    return {
      t,
      start,
      stop,
    };
  }, []);

  useEffect(() => {
    if (show) {
      timer.start(16).then(() => setStyles(props.enter));
    }
  }, [show]);

  useEffect(() => {
    if (props.open) {
      setStyles(props.out);
      setShow(true);
    } else {
      setStyles(props.out);
      timer.start(300).then(() => setShow(false));
    }
  }, [props.open]);

  return show ? (
    <div
      style={{
        ...styles,
        display: "block",
        transition: "all .3s",
        transitionTimingFunction: "cubic-bezier(0.2, 0, 0.4, 1)",
      }}
    >
      {props.children}
    </div>
  ) : null;
};
