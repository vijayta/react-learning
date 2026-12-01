import React, { useReducer } from 'react';
import styles from './common.module.css';

const initialCount = 0;

const countReducer = (state, action) => {
  switch (action) {
    case "increment":
      return (state + 1);
    case "decrement":
      return state - 1;
    case "reset":
      return initialCount;
    default:
      return state;
  }
}

export const init = (initialValue) => {
  console.log("initialValue function called and run only once");

  const SavedCount = localStorage.getItem("count");

  if (SavedCount != null) {
    console.log("SavedCount", SavedCount);
    return parseInt(SavedCount);
  }

  console.log("no Saved count found, using initial value", initialValue);
  return initialValue;
}

export const CounterWithInit = () => {

  const [count, dispatch] = useReducer(countReducer, initialCount, init);

  return (
    <div>
      <h1>Counter With Reducer HOOK</h1>
      <p>Count: {count}</p>
      <div className={styles.counterWithReducerContainer}>
        <button onClick={() => dispatch("increment")}>Increment</button>
        <button onClick={() => dispatch("decrement")}>Decrement</button>
        <button onClick={() => dispatch("reset")}>Reset</button>
      </div>
    </div>
  )
}