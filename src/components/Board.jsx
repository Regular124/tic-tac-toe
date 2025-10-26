import React from 'react';

const Board = ({ squares, onClick, winner }) => {
    const renderSquare = (index) => {
        const isWinningSquare = winner &&
            (winner !== 'Ничья') &&
            squares[index] === winner;

        return (
            <button
                key={index}
                className={`square ${isWinningSquare ? 'win' : ''}`}
                onClick={() => onClick(index)}
                disabled={winner || squares[index] !== null}
            >
                {squares[index]}
            </button>
        );
    };

    const renderRow = (start) => {
        return (
            <div key={start} className="board-row">
                {Array(5).fill().map((_, i) => renderSquare(start + i))}
            </div>
        );
    };

    // Создаем строки доски
    const rows = Array.from({ length: 5 }, (_, i) => renderRow(i * 5));

    return <div className="board">{rows}</div>;
};

export default Board;
