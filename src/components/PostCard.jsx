// src/components/PostCard.jsx
import React, { useState } from "react";

/**
 * PostCard
 * Props :
 *  - author: string (nom de l'auteur)
 *  - content: string (texte du post)
 *  - initialLikes: number (nombre de likes initial)
 */
export default function PostCard({ author, content, initialLikes = 0 }) {
  // useState pour gérer le nombre de likes local au composant
  const [likes, setLikes] = useState(initialLikes);

  // Incrémente le nombre de likes en utilisant la forme fonctionnelle
  const handleLike = () => {
    // Utiliser la forme fonctionnelle garantit que l'on part de la valeur
    // la plus récente de l'état (important en cas d'appels rapides / concurrents).
    setLikes(prevLikes => prevLikes + 1);
  };

  // Remet l'état likes à la valeur initiale fournie via la prop
  const handleReset = () => {
    setLikes(initialLikes);
  };

  return (
    <article className="post-card" style={{
      border: "1px solid #ddd",
      borderRadius: 8,
      padding: 12,
      marginBottom: 12,
      background: "white"
    }}>
      <header>
        <strong>{author}</strong>
      </header>

      <p style={{ margin: "8px 0" }}>{content}</p>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {/* Affiche le nombre de likes */}
        <span>Likes : {likes}</span>

        {/* Bouton J'aime */}
        <button onClick={handleLike} aria-label={`J'aime ${author}`}>
          J’aime ♡
        </button>

        {/* Bouton Réinitialiser */}
        <button onClick={handleReset}>
          Réinitialiser
        </button>
      </div>
    </article>
  );
}
