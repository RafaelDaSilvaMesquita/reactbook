function CommentList({ comments, onDeleteComment }) {
  if (comments.length === 0) {
    return <p>Aucun commentaire</p>;
  }

  return (
    <ul style={{ marginTop: 10 }}>
      {comments.map((comment, index) => (
        <li key={index} style={{ marginBottom: 6 }}>
          {comment}
          <button
            onClick={() => onDeleteComment(index)}
            style={{ marginLeft: 10 }}
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
}

export default CommentList;
