import StopWatch from "./stopwatch";
import "./App.css";
import DigitalClock from "./digital-clock";
import UseState from "./HOOKS/useState";
import UseState2 from "./HOOKS/useState2";
import { default as UseEffect } from "./HOOKS/useEffect";
function App() {
  return (
    <div className="app">
      {/* <StopWatch /> */}
      {/* <DigitalClock /> */}
      {/* <UseState2 /> */}
      <UseEffect />
    </div>
  );
}

export default App;
