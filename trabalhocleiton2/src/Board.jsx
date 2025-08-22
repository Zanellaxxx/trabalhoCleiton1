import React from 'react';
import './Board.css';

const Board = () => {
  const size = 8;
  const squares = [];

  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      const isDark = (i + j) % 2 === 1;
      squares.push(
        <div
          key={`${i}-${j}`}
          className={`square ${isDark ? 'dark' : 'light'}`}
        />
      );
    }
  }

  return (
    <div className="board">
      {squares}
    </div>
  );
};

export default Board;