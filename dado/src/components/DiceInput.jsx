function DiceInput({ value, onChange, onSubmit }) {
  return (
    <div className="dice-input">
      <input
        type="number"
        min="1"
        max="20"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Número de dados"
        className="number-input"
      />
      <button onClick={onSubmit}>Lanzar Dados</button>
    </div>
  );
}

export default DiceInput;