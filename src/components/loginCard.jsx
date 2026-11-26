import { useState } from "react";

export const LoginCard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
  }

  const handleChange = (even) => {
    setMessage(even.target.value);
  }

  return (
    <>
      <button onClick={handleLogin}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>

      <br /><br />

      <input type="text" placeholder="Enter a value" onChange={handleChange} value={message} />
      <p>{message ? message : "Default Message"}</p>
    </>
  )
}