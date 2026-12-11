import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import { increment, decrement, incrementByAmount, resetValue } from '../features/counter/counterSlice';

export default function Counter() {
  const [amount, setAmount] = useState(0);

  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const handleIncrement = () => {
    dispatch(increment());
   
  }
  const handleDecrement = () => {
    dispatch(decrement());
  }
  const handleIncrementByAmount = () => {
    dispatch(incrementByAmount(10));
  }
  const handleReset = () => {
    dispatch(resetValue());
  }
  const handleIncrementByAmountInput = () => {
    dispatch(incrementByAmount(amount));
  }
  return (
    <div>
        <h1>Counter</h1>
        <button onClick={handleIncrement}>Increment</button>&nbsp;&nbsp;&nbsp;
        <span style={{ fontSize: '20px', fontWeight: 'bold', width: '200px', textAlign: 'center', display: 'inline-block' }}>Count: {count}</span>&nbsp;&nbsp;&nbsp;
        <button onClick={handleDecrement}>Decrement</button>&nbsp;&nbsp;&nbsp;
        <button onClick={handleIncrementByAmount}>Increment by 10</button>&nbsp;&nbsp;&nbsp;
        <button onClick={handleReset}>Reset</button>&nbsp;&nbsp;&nbsp;

        <br /><br />
        <input type="number" value={amount} placeholder="Enter amount" onChange={(e) => setAmount(e.target.value)}/>
        <button onClick={handleIncrementByAmountInput}>Increment by {amount}</button>&nbsp;&nbsp;&nbsp;
        
    </div>
  );
}