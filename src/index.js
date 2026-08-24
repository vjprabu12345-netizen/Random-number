import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

function RandomNumberGenerator() {
  const [number, setNumber] = useState(null);

  const MIN = 1;
  const MAX = 100;

  const handleGenerate = () => {
    const randomNum = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
    setNumber(randomNum);
  };

  return (
    <div className="rng-container">
      <h1>Random Number Generator</h1>
      <p className="range-label">Range: {MIN} - {MAX}</p>

      <div className="number-display">
        {number !== null ? number : "No number generated yet"}
      </div>

      <button className="generate-btn" onClick={handleGenerate}>
        Generate Random Number
      </button>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <RandomNumberGenerator />
  </React.StrictMode>
);