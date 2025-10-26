import React, { useState, useEffect } from 'react';
import Board from './components/Board';
import './styles/App.scss';

function App() {
  const [board, setBoard] = useState(Array(25).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [isAITurn, setIsAITurn] = useState(false);

  // Проверка победителя
  const calculateWinner = (squares) => {
    const lines = [
      // Горизонтали
      [0, 1, 2, 3, 4], [5, 6, 7, 8, 9], [10, 11, 12, 13, 14],
      [15, 16, 17, 18, 19], [20, 21, 22, 23, 24],
      // Вертикали
      [0, 5, 10, 15, 20], [1, 6, 11, 16, 21], [2, 7, 12, 17, 22],
      [3, 8, 13, 18, 23], [4, 9, 14, 19, 24],
      // Диагонали
      [0, 6, 12, 18, 24], [4, 8, 12, 16, 20]
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c, d, e] = lines[i];
      if (squares[a] && squares[a] === squares[b] &&
        squares[a] === squares[c] &&
        squares[a] === squares[d] &&
        squares[a] === squares[e]) {
        return squares[a];
      }
    }

    return null;
  };

  // Проверка ничьей
  const isDraw = (squares) => {
    return squares.every(square => square !== null) && !calculateWinner(squares);
  };

  // Простой ИИ для хода компьютера
  const getAIMove = (currentBoard) => {
    // Проверяем, может ли компьютер выиграть в следующем ходу
    for (let i = 0; i < 25; i++) {
      if (currentBoard[i] === null) {
        const testBoard = [...currentBoard];
        testBoard[i] = 'O';
        if (calculateWinner(testBoard) === 'O') {
          return i;
        }
      }
    }

    // Проверяем, может ли игрок выиграть в следующем ходу и блокируем его
    for (let i = 0; i < 25; i++) {
      if (currentBoard[i] === null) {
        const testBoard = [...currentBoard];
        testBoard[i] = 'X';
        if (calculateWinner(testBoard) === 'X') {
          return i;
        }
      }
    }

    // Если центр свободен, занимаем его
    if (currentBoard[12] === null) {
      return 12;
    }

    // Ищем лучшие углы
    const corners = [0, 4, 20, 24];
    const availableCorners = corners.filter(i => currentBoard[i] === null);
    if (availableCorners.length > 0) {
      return availableCorners[Math.floor(Math.random() * availableCorners.length)];
    }

    // Если ничего не найдено, выбираем случайную позицию
    const emptySquares = [];
    for (let i = 0; i < 25; i++) {
      if (currentBoard[i] === null) {
        emptySquares.push(i);
      }
    }

    return emptySquares.length > 0 ?
      emptySquares[Math.floor(Math.random() * emptySquares.length)] : -1;
  };

  // Обработчик хода игрока
  const handlePlayerMove = (index) => {
    if (board[index] !== null || winner || isAITurn) {
      return;
    }

    const newBoard = [...board];
    newBoard[index] = 'X';
    setBoard(newBoard);

    const newWinner = calculateWinner(newBoard);
    if (newWinner) {
      setWinner(newWinner);
    } else if (isDraw(newBoard)) {
      setWinner('Ничья');
    } else {
      setIsAITurn(true);
    }
  };

  // Ход ИИ
  useEffect(() => {
    if (isAITurn && !winner) {
      const timer = setTimeout(() => {
        const aiMove = getAIMove(board);
        if (aiMove !== -1) {
          const newBoard = [...board];
          newBoard[aiMove] = 'O';
          setBoard(newBoard);

          const newWinner = calculateWinner(newBoard);
          if (newWinner) {
            setWinner(newWinner);
          } else if (isDraw(newBoard)) {
            setWinner('Ничья');
          } else {
            setIsAITurn(false);
          }
        }
      }, 500); // Задержка для имитации "думания" ИИ

      return () => clearTimeout(timer);
    }
  }, [isAITurn, board, winner]);

  // Сброс игры
  const resetGame = () => {
    setBoard(Array(25).fill(null));
    setIsXNext(true);
    setWinner(null);
    setIsAITurn(false);
  };

  return (
    <div className="game">
      <div className="game-info">
        <h2>Крестики-нолики 5x5</h2>
        <div className="status">
          {winner ? (
            <span className="winner">
              {winner === 'Ничья' ? 'Ничья!' : `Победитель: ${winner}`}
            </span>
          ) : (
            <span>Ход: {isAITurn ? 'Компьютер (O)' : 'Игрок (X)'}</span>
          )}
        </div>
        <button className="reset-button" onClick={resetGame}>
          Новая игра
        </button>
      </div>

      <div className="game-board">
        <Board
          squares={board}
          onClick={handlePlayerMove}
          winner={winner}
        />
      </div>

      <div className="game-info-bottom">
        <p>Вы играете за крестики (X), компьютер играет за нолики (O)</p>
        <p>Победа достигается 5 в ряд по горизонтали, вертикали или диагонали</p>
      </div>
    </div>
  );
}

export default App;
