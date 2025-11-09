import React, { useState } from "react";
import ValueDisplay from "./ValueDisplay";
import "./App.css";

function App() {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // не перезавантажувати сторінку
    alert("You pressed Enter!"); // тут можна замінити на будь-яку дію
  };

  return (
    <div className="app-container">
      <h1>Current and Previous Value</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Type something..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="input"
        />
      </form>

      <ValueDisplay value={value} />
    </div>
  );
}

export default App;
