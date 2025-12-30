import StopWatch from "./stopwatch";
import "./App.css";
import DigitalClock from "./digital-clock";
import UseState from "./HOOKS/useState";
import UseState2 from "./HOOKS/useState2";
import { default as UseEffect } from "./HOOKS/useEffect";
import UseEffect2 from "./HOOKS/useEffect2";
import UseReducer from "./HOOKS/useReducer/useReducer";
import UseRef1 from "./HOOKS/useRef/useRef1";
import UseRef2 from "./HOOKS/useRef/useRef2";
import MemoHook1 from "./HOOKS/useMemo/MemoHook1";
function App() {
  return (
    <div className="app">
      {/* <StopWatch /> */}
      {/* <DigitalClock /> */}
      {/* <UseState2 /> */}
      {/* <UseEffect /> */}
      {/* <UseEffect2 /> */}
      {/* <UseReducer />   */}
      {/* <UseRef1 /> */}
      {/* <UseRef2 /> */}
      <MemoHook1 />
    </div>
  );
}

export default App;
