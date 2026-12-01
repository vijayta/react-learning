import { useState } from "react"
import { Counter } from "./counter"
import { LoginCard } from "./loginCard"

const Timer = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  setInterval(() => {
    setTime(new Date().toLocaleTimeString());
  }, 1000);

  return <h1>Timer: {time}</h1>;
}

export const StateDemo = () => {
  return (
    <div>
      This is a state demo
      <br /><br />
      <Counter />
      <br /><br />
      <Counter />
      <br /><br />
      <LoginCard />    
      <br /><br />
      <Timer />
    </div>
  )
}