import { useState } from "react";





export default function GameBoard({onSelectSquare, board}) {

   

// const [gameBoard, setGameboard] = useState(initialGameboard);

// function handleSelectSquare(rowIndex, colIndex)
// {
//     setGameboard((previousGameBoard) => {


//         const updatedGameBoard = [...previousGameBoard.map(innerArray => [...innerArray])];
//        updatedGameBoard [rowIndex] [colIndex] = activePlayerSymbol;
//         return updatedGameBoard;
//     });

//     onSelectSquare();
// }
    return (
        <ol id="game-board">

            {board.map((row, rowIndex) => <li key={rowIndex}>
                <ol>
                    {row.map((playerSymbol, colIndex) => <li key={colIndex}>
                        
                        
                        <button onClick={() => onSelectSquare(rowIndex, colIndex)} disabled={playerSymbol!==null}>{playerSymbol}</button>
                        </li>)}
                </ol>




            </li>)}

        </ol>

    );

}