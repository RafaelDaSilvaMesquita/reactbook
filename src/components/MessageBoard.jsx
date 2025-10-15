import { useState } from "react";
import MessageForm from "./MessageForm";

function MessageBoard() {
  const [messages, setMessages] = useState([]);

  // fonction appelée par l'enfant pour ajouter un message
  const addMessage = (newMessage) => {
    setMessages((prev) => [...prev, newMessage]);
  };

  console.log("render MessageBoard");

  return (
    <div>
      <h2>Mur de Messages</h2>
      <MessageForm onAddMessage={addMessage} />

      <ul>
        {messages.map((msg, index) => (
          <li key={index}>{msg}</li>
        ))}
      </ul>
    </div>
  );
}

export default MessageBoard;

