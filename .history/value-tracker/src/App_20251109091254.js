import React, { useState } from "react";
import ValueDisplay from "./ValueDisplay";
import "./App.css";

function App() {
  const [value, setValue] = useState("");

  return (
    <div className="app-container">
      <h1>Текущее и предыдущее значения</h1>

      <input
        type="text"
        placeholder="Введите что-нибудь..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="input"
      />

      <ValueDisplay value={value} />
    </div>
  );
}

export default App;
