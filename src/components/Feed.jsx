// src/components/Feed.jsx
import { useState, useEffect } from "react";
import Header from "./Header.jsx";
import PostCard from "./PostCard.jsx";
import Toast from "./Toast.jsx";

export default function Feed() {
  const [posts, setPosts] = useState([
    { id: 1, author: "Alice", content: "Bonjour React !", initialLikes: 2 },
    { id: 2, author: "Bob", content: "Premier post avec useEffect", initialLikes: 5 },
    { id: 3, author: "Claire", content: "Hooks are awesome 💡", initialLikes: 1 }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [notification, setNotification] = useState(null);

  // Ajouter un post
  const handleAddPost = () => {
    const newPost = {
      id: Date.now(),
      author: "Nouvel utilisateur",
      content: "Nouveau post ajouté",
      initialLikes: 0
    };
    setPosts(prev => [...prev, newPost]);
    showNotification("Post publié avec succès ✅", "success");
  };

  // Notification
  const showNotification = (message, type = "info") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Filtrer les posts
  const filteredPosts = posts.filter(post =>
    post.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Titre de la page
  useEffect(() => {
    document.title = `ReactBook | ${filteredPosts.length} Posts`;
  }, [filteredPosts.length]);

  return (
    <div>
      {/* Toast */}
      <Toast message={notification?.message} type={notification?.type} />

      {/* Header */}
      <Header onAddPost={handleAddPost} />

      <h2 style={{ marginBottom: 10 }}>Flux des publications</h2>

      {/* Barre de recherche */}
      <input
        type="text"
        placeholder="Rechercher un post..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          marginBottom: 20,
          padding: 10,
          width: "100%",
          borderRadius: 8,
          border: "1px solid #ccc"
        }}
      />

      <p>Posts affichés : {filteredPosts.length}</p>

      {/* Affichage des posts filtrés */}
      {filteredPosts.map(post => (
        <PostCard
          key={post.id}
          author={post.author}
          content={post.content}
          initialLikes={post.initialLikes}
          onNotify={showNotification}
        />
      ))}
    </div>
  );
}
