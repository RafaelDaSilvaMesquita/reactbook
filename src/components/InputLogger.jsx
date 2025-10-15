import { useState } from "react";

function InputLogger() {
  // État local pour stocker la valeur du champ texte
  const [inputValue, setInputValue] = useState("");

  // Fonction appelée à chaque frappe dans le champ
  const handleChange = (event) => {
    setInputValue(event.target.value); // met à jour l'état
    console.log(event); // affiche l'événement SyntheticEvent
  };

  return (
    <div>
      <h2>Input Logger</h2>
      <input
        type="text"
        placeholder="Tape quelque chose..."
        onChange={handleChange}
      />
      <p>Valeur actuelle : {inputValue}</p>
    </div>
  );
}

export default InputLogger;

