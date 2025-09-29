import './App.css';
import { Title } from './components/Title';
import { useState } from 'react';
import DiceInput from './components/DiceInput';
import DiceContainer from './components/DiceContainer';

function App() {
  const [dices, setDices] = useState([]);
  const [numberOfDice, setNumberOfDice] = useState(3);

function rollDice() {
  const num = parseInt(numberOfDice);
  const validNum = Math.max(1, num);
  
  const newDices = [];
  for (let i = 0; i < validNum; i++) {
    newDices.push(Math.floor(Math.random() * 6));
  }
  setDices(newDices);
}

  return (
    <>
      <Title />
      
      <DiceInput 
        value={numberOfDice}
        onChange={setNumberOfDice}
        onSubmit={rollDice}
      />
      
      {dices.length > 0 && (
        <>
          <DiceContainer dices={dices} />
          <p className="total">
            Total: {dices.reduce((sum, die) => sum + die + 1, 0)}
          </p>
        </>
      )}
    </>
  );
}

export default App;