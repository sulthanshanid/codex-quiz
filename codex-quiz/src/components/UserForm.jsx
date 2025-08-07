import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext";

export default function UserForm() {
  const [input, setInput] = useState("");
  const { setName } = useContext(UserContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setName(input);
      navigate("/quiz");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Enter Your Name to Begin</h2>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Your name"
        required
      />
      <button type="submit">Start Quiz</button>
    </form>
  );
}
