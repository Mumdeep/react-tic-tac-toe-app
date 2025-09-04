import React,{useState} from 'react'
import Square from './Square'

function Board() {
    const [state,setState] = useState(Array(9).fill(null));
    const [isXTurn,setIsXTurn] = useState(true);

    const checkWinner = () =>{
        const winnerLogic = [
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6],

        ];
        for(let logic of winnerLogic){
            const[a,b,c]=logic;
            if(state[a] !== null && state[a] === state[b] && state[a] === state[c]){
                return state[a];
            }
        }
        return false;
    };

    const isWinner = checkWinner();

    const handleclick = (index) => {
        const copystate = [...state];
        copystate[index]= isXTurn ? "X" : "0";
        setState(copystate);
        setIsXTurn(!isXTurn);
     };

     const handleReset = () =>{
        setState(Array(9).fill(null));
     };
  return (
    <div className="board-container">
        {isWinner ? (
           <>  
           <h1 className='h1-board'>{isWinner} won the game</h1>
           <button className='button-board' onClick= {handleReset}>Play Again</button>
           </> 
         ) : (
        <>
        <div className="board-row">
            <Square onClick={()=>handleclick(0)} value={state[0]}/>
            <Square onClick={()=>handleclick(1)} value={state[1]}/>
            <Square onClick={()=>handleclick(2)} value={state[2]}/>
        </div>
        <div className="board-row">
            <Square onClick={()=>handleclick(3)} value={state[3]}/>
            <Square onClick={()=>handleclick(4)} value={state[4]}/>
            <Square onClick={()=>handleclick(5)} value={state[5]}/>
        </div>
        <div className="board-row">
            <Square onClick={()=>handleclick(6)} value={state[6]}/>
            <Square onClick={()=>handleclick(7)} value={state[7]}/>
            <Square onClick={()=>handleclick(8)} value={state[8]}/>
        </div>
        </>
  )}
    </div>
  )
}

export default Board