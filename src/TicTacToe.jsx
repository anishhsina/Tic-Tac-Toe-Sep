import { useState } from 'react';
import './TicTacToe.css'; // Import the CSS file

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [gameOver, setGameOver] = useState(false);

  const checkWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (board[index] || winner || gameOver) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
      setGameOver(true);
    } else if (newBoard.every(square => square !== null)) {
      setGameOver(true);
    } else {
      setIsXNext(!isXNext);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setGameOver(false);
  };

  const getStatus = () => {
    if (winner) {
      return `Winner: ${winner}`;
    } else if (gameOver) {
      return "It's a draw!";
    } else {
      return `Next player: ${isXNext ? 'X' : 'O'}`;
    }
  };

  const Square = ({ value, onClick, index }) => (
    <button
      className={`square ${value === 'X' ? 'x' : value === 'O' ? 'o' : ''}`}
      onClick={() => onClick(index)}
      disabled={value || winner || gameOver}
    >
      {value}
    </button>
  );

  return (
    <div className="game-container">
      <div className="game-board">
        <h1 className="game-title">Tic Tac Toe</h1>
        
        <div className="game-status">
          {getStatus()}
        </div>
        
        <div className="board-grid">
          {board.map((square, index) => (
            <Square
              key={index}
              value={square}
              onClick={handleClick}
              index={index}
            />
          ))}
        </div>
        
        <button onClick={resetGame} className="new-game-btn">
          New Game
        </button>
        
        <div className="game-instructions">
          <p>Click on any empty square to make your move</p>
        </div>
      </div>
    </div>
  );
};

export default TicTacToe;