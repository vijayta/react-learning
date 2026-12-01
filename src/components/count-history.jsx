import { useState } from "react";

export const CountHistory = () => {
  const [countHistory, setCountHistory] = useState(
    () => JSON.parse(localStorage.getItem('historyCounter')) || []
  );
  const [lastCountBeforeReload] = useState(countHistory.at(-1) || 0);
  const count = countHistory.at(-1) || 0;

  const handleClick = () => {
    const nextHistory = [...countHistory, count + 1];
    setCountHistory(nextHistory);
    localStorage.setItem('historyCounter', JSON.stringify(nextHistory));

    fetch('http://localhost:5001/api/history', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ countHistory: nextHistory }),
    }).catch(() => {});
  }

  return (
    <div>
      <h1>Counter:  {count}</h1>
      <p>Count before last reload: {lastCountBeforeReload}</p>
      <button onClick={handleClick}>Increase Count</button>
      <p>Count history: {countHistory.join(', ')}</p>
    </div>
  )
}
