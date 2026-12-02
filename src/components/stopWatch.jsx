import { useState, useRef } from "react";

export const StopWatch = () => {
  const [time, setTime] = useState(0);
  const intervalRef = useRef(null);
  
  const start = () => {
    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  }

  const stop = () => {
    clearInterval(intervalRef.current);
  } 

  const reset = () => {
    setTime(0);
    clearInterval(intervalRef.current);
  }


  return (
    <div>
      <h1>Stop Watch</h1>
      <p>Timer: {time}</p>
      <button onClick={start}>Start</button>&nbsp;&nbsp;
      <button onClick={stop}>Stop</button>&nbsp;&nbsp;
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export const FocusInput = () => {
  const InputRef = useRef(null);

  const HandleFocus = () => {
    InputRef.current.focus();
  }

  return (
    <div>
      <input type="text" ref={InputRef} placeholder="Enter your name" />&nbsp;&nbsp;
      <button onClick={HandleFocus}>Focus Input</button>
    </div>
  );
}

export const UseRefDemo = () => {
  return (
    <div>
      <h1>UseRef Demo</h1>
      <StopWatch />
      <br />
      <br />
      <FocusInput />
    </div>
  );
}