import { useState } from "react";
export default function player({ initialName, symbol, isActive, onChangeName }) {

  const [playerName, setPlayerName] =   useState(initialName);

    const [isEditing, setIsEditing] = useState(false);
    function buttonSelected() {
        setIsEditing(editing => !editing);

        if(isEditing)
        {
            onChangeName(symbol, playerName);
        }    
    }

    function handleChange(event)
    {
        console.log(event);
        setPlayerName(event.target.value)
    }


   let editName =  <span className="player-name">{playerName}</span>
   //let buttonName = 'Edit';

   if(isEditing === true)
   {
        editName =( <input type="text" required value={playerName} onChange={handleChange} /> );


        //buttonName = 'Save';
   }
    return (

        <li className={isActive ?'active' : undefined}>

            <span className="player">
               {editName}
                <span className="player-symbol">{symbol}</span>

            </span>
            <button onClick={buttonSelected}>{isEditing ? 'Save' : 'Edit'  }</button>

        </li>

    );
}