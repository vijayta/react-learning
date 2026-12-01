import React, { useReducer } from 'react';
import styles from './common.module.css';

const initialState = 0;

const countReducer = (state, action) => {
  switch (action) {
    case "increment":
      return (state + 1);
    case "decrement":
      return state - 1;
    case "reset":
      return initialState;
    default:
      return state;
  }
}

export const CounterWithReducer = () => {

  const [count, dispatch] = useReducer(countReducer, initialState);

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