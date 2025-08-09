import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import {
  increment,
  decrement,
  reload,
  addValue,
  subValue,
  mulValue,
  divValue,
  squareValue
} from './store/counterSlice.js';
import {
  addNote,
  clearNotes
} from './store/notesSlice.js';

import './App.css';

function App() {

  const count = useSelector((state) => state.counterValue.count);
  const notes = useSelector((state) => state.noteValues.notes);
  const dispatch = useDispatch();

  const [value, setValue] = useState(0);

  function inc(){
    dispatch(increment());
  }

  function dec(){
    dispatch(decrement());
  }

  function add(){
    const rez = getNumOrZero(value);
    dispatch(addValue(rez));
  }

  function sub(){
    const rez = getNumOrZero(value);
    dispatch(subValue(rez));
  }

  function mul(){
    const rez = getNumOrZero(value);
    dispatch(mulValue(rez));
  }

  function div(){
    const rez = getNumOrZero(value);
    dispatch(divValue(rez));
  }

  function square(){
    const rez = getNumOrZero(value);
    dispatch(squareValue(rez));
  }

  function addString(){
    dispatch(addNote(value));
  }

  function getNumOrZero(str){
    const val = Number(str);
    return isNaN(val) ? 0 : val;
  }



  return (
    <div className="container">
      <div>
        <h3>{count}</h3>
        <button onClick={inc}>INC</button>
        <button onClick={dec}>DEC</button>
      </div>
      <div>
        <button onClick={() => {dispatch(reload())}}>RESET</button>
      </div>
      <div>
        <input type="text" value={value} 
        onChange={el => setValue(el.target.value)} />
      </div>
      <div>
        <button onClick={add}>PLUS VALUE</button>
      </div>
      <div>
        <button onClick={sub}>MINUS VALUE</button>
      </div>
      <div>
        <button onClick={mul}>MUL VALUE</button>
      </div>
      <div>
        <button onClick={div}>DIV VALUE</button>
      </div>
      <div>
        <button onClick={square}>SQUARE VALUE</button>
      </div>
      <div>
        <button onClick={addString}>ADD STRING</button>
      </div>
      <div>
        <button onClick={() => {dispatch(clearNotes())}}>CLEAR STRINGS</button>
      </div>
      <div>
        <ul>
          {notes.map(note => <li key={uuidv4()}>{note}</li>)}
        </ul>  
      </div>
    </div>
  );
}

export default App;
