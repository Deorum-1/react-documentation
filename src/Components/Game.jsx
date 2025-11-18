import React, { use, useState } from "react";
import Board from "./Board";

const Game = () => {
  const [xIsNext, setXisNext] = useState(true);
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const currentSquares = history[history.length - 1]; //counting from behind.

  function handlePlay(nextSquares) {
    setHistory([...history, nextSquares]);
    setXisNext(!xIsNext);
  }
  return (
    <div className="game">
      <div>
        <Board xIsNext={xIsNext} squares={currentSquares} onplay={handlePlay} />
      </div>
      <div className="game-info">
        <ol></ol>
      </div>
    </div>
  );
};

export default Game;
