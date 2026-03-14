import React, { useState } from "react";
import "./App.css";

function App() {
  const [current, setCurrent] = useState("0");
  const [previous, setPrevious] = useState("");
  const [operator, setOperator] = useState("");

  function handleNumber(value) {
    if (current === "0") {
      setCurrent(value);
    } else {
      setCurrent(current + value);
    }
  }

  function handleDecimal() {
    if (!current.includes(".")) {
      setCurrent(current + ".");
    }
  }

  function handleOperator(op) {
    if (current === "") return;
    setPrevious(current);
    setOperator(op);
    setCurrent("");
  }

  function calculate() {
    const prev = Number(previous);
    const curr = Number(current);

    if (!previous || !current || !operator) return;

    let result = 0;

    switch (operator) {
      case "+":
        result = prev + curr;
        break;
      case "-":
        result = prev - curr;
        break;
      case "×":
        result = prev * curr;
        break;
      case "÷":
        if (curr === 0) {
          alert("Cannot divide by zero");
          return;
        }
        result = prev / curr;
        break;
      default:
        return;
    }

    setCurrent(String(result));
    setPrevious("");
    setOperator("");
  }

  function clearAll() {
    setCurrent("0");
    setPrevious("");
    setOperator("");
  }

  function clearCurrent() {
    setCurrent("0");
  }

  function deleteLast() {
    if (current.length === 1) {
      setCurrent("0");
    } else {
      setCurrent(current.slice(0, -1));
    }
  }

  function toggleSign() {
    if (current === "0") return;
    setCurrent(String(Number(current) * -1));
  }

  return (
    <div className="app">
      <div className="calculator">
        <div className="brand">
          <span className="aj">Calculator</span> 
        </div>

        <div className="display">
          <div className="expression">
            {previous} {operator} {current !== "0" ? current : ""}
          </div>
          <div className="result">{current}</div>
        </div>

        <div className="buttons">
          <button className="btn top" onClick={deleteLast}>⌫</button>
          <button className="btn top" onClick={clearCurrent}>C</button>
          <button className="btn top" onClick={clearAll}>AC</button>
          <button className="btn top" onClick={toggleSign}>±</button>

          <button className="btn number" onClick={() => handleNumber("7")}>7</button>
          <button className="btn number" onClick={() => handleNumber("8")}>8</button>
          <button className="btn number" onClick={() => handleNumber("9")}>9</button>
          <button className="btn operator" onClick={() => handleOperator("÷")}>÷</button>

          <button className="btn number" onClick={() => handleNumber("4")}>4</button>
          <button className="btn number" onClick={() => handleNumber("5")}>5</button>
          <button className="btn number" onClick={() => handleNumber("6")}>6</button>
          <button className="btn operator" onClick={() => handleOperator("×")}>×</button>

          <button className="btn number" onClick={() => handleNumber("1")}>1</button>
          <button className="btn number" onClick={() => handleNumber("2")}>2</button>
          <button className="btn number" onClick={() => handleNumber("3")}>3</button>
          <button className="btn operator" onClick={() => handleOperator("-")}>-</button>

          <button className="btn number" onClick={() => handleNumber("0")}>0</button>
          <button className="btn number" onClick={handleDecimal}>.</button>
          <button className="btn operator" onClick={() => handleOperator("+")}>+</button>
          <button className="btn equal" onClick={calculate}>=</button>
        </div>
      </div>
    </div>
  );
}

export default App;