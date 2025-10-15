// src/components/Feed.jsx
import React, { useState, useEffect } from "react";
import Header from "./Header.jsx";
import PostCard from "./PostCard.jsx";

/**
 * Feed
 * Ce composant est le parent principal du flux ("Feed") de ReactBook.
 * Il gère la liste des posts et communique avec Header via des props.
 */
export default function Feed() {
  // État pour suivre le nombre de posts affichés
  const [postCount, setPostCount] = useState(3);

  // Callback passée au Header (sera appelée lors du clic sur "Ajouter un post")
  const handleAddPost = () => {
    console.log("Ouverture du formulaire");
    // Simuler l’ajout d’un post : on incrémente le compteur
    setPostCount(prev => prev + 1);
  };

  // useEffect : met à jour le titre de la page selon le nombre de posts
  useEffect(() => {
    document.title = `ReactBook | ${postCount} Posts`;

    // return optionnel pour le nettoyage (ici pas utile mais à titre d'exemple)
    return () => {
      console.log("Nettoyage avant le prochain rendu ou démontage");
    };
  }, [postCount]); // ✅ dépend de postCount

  return (
    <div style={{ padding: 20 }}>
      {/* Communication parent → enfant : passage de la fonction au Header */}
      <Header onAddPost={handleAddPost} />

      <h2>Flux des publications</h2>
      <p>Nombre total de posts : {postCount}</p>

      {/* Exemple d'affichage de plusieurs PostCard */}
      <PostCard author="Alice" content="Bonjour React !" initialLikes={2} />
      <PostCard author="Bob" content="Premier post avec useEffect" initialLikes={5} />
      <PostCard author="Claire" content="Hooks are awesome 💡" initialLikes={1} />
    </div>
  );
}
