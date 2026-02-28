import { useState } from "react";
import "./App.css";

function App() {
  const [targetNumber, setTargetNumber] = useState(
    Math.floor(Math.random() * 100) + 1
  );
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [previousGuesses, setPreviousGuesses] = useState([]);

  const handleGuess = () => {
    if (!guess) return;

    const num = parseInt(guess);
    setAttempts(attempts + 1);
    setPreviousGuesses([...previousGuesses, num]);

    if (num === targetNumber) {
      setMessage(`🎉 Correct! The number was ${targetNumber}`);
    } else if (num < targetNumber) {
      setMessage("⬆️ Too low! Try again.");
    } else {
      setMessage("⬇️ Too high! Try again.");
    }

    setGuess("");
  };

  const resetGame = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
    setGuess("");
    setMessage("");
    setAttempts(0);
    setPreviousGuesses([]);
  };

  return (
    <>
      {/* 🔥 Top Left Logo + Name */}
      <div className="top-logo">
        <img src="/game2.png" alt="logo" className="small-logo" />
        <span className="site-title">Number Guessing Game</span>
      </div>

      <div className="container">
        <h1>🎯 Number Guessing Game</h1>
        <p>Guess a number between 1 and 100</p>

        <input
          type="number"
          className="input"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          placeholder="Enter your guess"
        />

        <button className="button" onClick={handleGuess}>
          Submit Guess
        </button>

        <p className="message">{message}</p>

        <p>
          <strong>Attempts:</strong> {attempts}
        </p>

        <p>
          <strong>Previous guesses:</strong> {previousGuesses.join(", ")}
        </p>

        <button className="reset-button" onClick={resetGame}>
          Reset Game
        </button>
      </div>
    </>
  );
}

export default App;
