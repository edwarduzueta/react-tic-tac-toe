import { useState } from 'react';
import './index.css';

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board() {
  const [squares] = useState(Array(9).fill(null));
  const status = 'Next player: X';
  return (
    <>
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => {}} />
        <Square value={squares[1]} onSquareClick={() => {}} />
        <Square value={squares[2]} onSquareClick={() => {}} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => {}} />
        <Square value={squares[4]} onSquareClick={() => {}} />
        <Square value={squares[5]} onSquareClick={() => {}} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => {}} />
        <Square value={squares[7]} onSquareClick={() => {}} />
        <Square value={squares[8]} onSquareClick={() => {}} />
      </div>
    </>
  );
}

export default function Game() {
  return (
    <div className="game">
      <div className="game-board">
        <Board />
      </div>
      <div className="game-info">
        <ol></ol>
      </div>
    </div>
  );
}
