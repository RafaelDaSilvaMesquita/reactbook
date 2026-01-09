import { useState } from "react";

function CommentForm({ onAddComment }) {
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (comment.trim() === "") return;

    onAddComment(comment);
    setComment("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 10 }}>
      <input
        type="text"
        placeholder="Écrire un commentaire..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        style={{ padding: 6, width: "70%" }}
      />
      <button type="submit" style={{ marginLeft: 8 }}>
        Publier
      </button>
    </form>
  );
}

export default CommentForm;
