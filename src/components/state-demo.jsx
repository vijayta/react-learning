import { Counter } from "./counter"
import { LoginCard } from "./loginCard"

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
    </div>
  )
}