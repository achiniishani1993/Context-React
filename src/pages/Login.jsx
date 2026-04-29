import React from "react";
import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export const Login = () => {
  const [input, setInput] = useState("");
  const { setUsername } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    setUsername(input);
    navigate("/dashboard");
  };

  return (
    <div className="loginCard">
      <h2 className="text">Login Page</h2>

      <input 
        className="textInput"
        type="text"
        placeholder="Enter username"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
};
