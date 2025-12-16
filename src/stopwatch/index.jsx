import React, { useEffect, useRef, useState } from "react";

import "./style.css";
const StopWatch = () => {
  const [time, setTime] = useState(0);

  const stopwatchRef = useRef(0);
  const intervalRef = useRef(null);

  function start() {
    stopwatchRef.current = new Date().getTime() - time;
    intervalRef.current = setInterval(() => {
      setTime(new Date().getTime() - stopwatchRef.current);
    }, 10);
  }

  //time persistace even tab changes

  useEffect(() => {
    window.addEventListener("blur", handleBlur);
    window.addEventListener("focus", handleFocus);
    return () => {
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("focus", handleFocus);
    };
  }, [time]);

  function handleBlur() {
    clearInterval(intervalRef.current);
  }

  function handleFocus() {
    start();
  }

  function stop() {
    clearInterval(intervalRef.current);
  }

  function reset() {
    clearInterval(intervalRef.current);
    setTime(0);
  }

  function formatTime() {
    const ms = Math.floor((time % 1000) / 10)
      .toString()
      .padStart(2, "0");

    const s = Math.floor((time / 1000) % 60)
      .toString()
      .padStart(2, "0");
    const m = Math.floor((time / (1000 * 60)) % 60)
      .toString()
      .padStart(2, "0");
    const h = Math.floor(time / (1000 * 60 * 60))
      .toString()
      .padStart(2, "0");

    return `${h}:${m}:${s}:${ms}`;
  }

  return (
    <div className="stopwatch">
      <span className="time">{formatTime()}</span>
      <div>
        <button onClick={start}>Start</button>
        <button onClick={stop}>Stop</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
};

export default StopWatch;
