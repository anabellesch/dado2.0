import Die from "./Die.jsx";

function DiceContainer({ dices }) {
  return (
    <div className="dice-container">
      {dices.map((die, index) => (
        <Die key={index} num={die} />
      ))}
    </div>
  );
}

export default DiceContainer;