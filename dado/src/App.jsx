import './App.css'
import { Title } from './components/Title'
import Die from './components/Die.jsx'
import { useEffect, useState } from 'react';
import RollButton from './components/RollButton';

function App() {
  const [dices, setDice] = useState([]);

  useEffect(() => {
    rollDice();
  }, []);


  function rollDice(numberOfDice = 3) {
  const dicesAux = [];
  
  for (let i = 0; i < numberOfDice; i++) {
    dicesAux.push(Math.floor(Math.random() * 6));
  }
  setDice(dicesAux);
  }

  return (
    <>
      <Title />
      {dices.map((die, index) => (
        <Die key={index} num={die} />
      ))}
    </>
  )
}

export default App
