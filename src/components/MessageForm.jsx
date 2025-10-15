import { useState } from "react";

function MessageForm({ onAddMessage }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // empêche le rechargement de la page

    if (message.trim() === "") return; // on évite d'envoyer un message vide

    // on appelle la fonction du parent avec le message
    onAddMessage(message);

    // on vide le champ après l'envoi
    setMessage("");
  };

  console.log("render MessageForm");

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Écris un message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button type="submit">Publier</button>
    </form>
  );
}

export default MessageForm;

