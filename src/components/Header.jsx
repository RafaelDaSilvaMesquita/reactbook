// src/components/Header.jsx
import React from "react";

/**
 * Header
 * Ce composant reçoit une fonction en props (onAddPost) depuis Feed.
 * Il appelle cette fonction lorsqu'on clique sur le bouton "Ajouter un Post".
 */
export default function Header({ onAddPost }) {
  return (
    <header style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20
    }}>
      <h1>ReactBook</h1>
      <button onClick={onAddPost}>Ajouter un Post</button>
    </header>
  );
}

