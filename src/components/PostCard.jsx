import { useState } from "react";
import CommentForm from "./CommentForm";
import CommentList from "./CommentList";

export default function PostCard({ author, content, initialLikes = 0 }) {
  const [likes, setLikes] = useState(initialLikes);
  const [comments, setComments] = useState([]);

  // 👍 Likes
  const handleLike = () => {
    setLikes(prev => prev + 1);
  };

  const handleReset = () => {
    setLikes(initialLikes);
  };

  // 💬 Commentaires
  const addComment = (newComment) => {
    setComments(prev => [...prev, newComment]);
  };

  const deleteComment = (indexToDelete) => {
    setComments(prev =>
      prev.filter((_, index) => index !== indexToDelete)
    );
  };

  return (
    <article style={{
      border: "1px solid #ddd",
      borderRadius: 8,
      padding: 12,
      marginBottom: 16,
      background: "white"
    }}>
      <strong>{author}</strong>
      <p>{content}</p>

      <div style={{ display: "flex", gap: 8 }}>
        <span>Likes : {likes}</span>
        <button onClick={handleLike}>J’aime ♡</button>
        <button onClick={handleReset}>Réinitialiser</button>
      </div>

      <hr />

      <h4>Commentaires ({comments.length})</h4>

      <CommentForm onAddComment={addComment} />
      <CommentList
        comments={comments}
        onDeleteComment={deleteComment}
      />
    </article>
  );
}
