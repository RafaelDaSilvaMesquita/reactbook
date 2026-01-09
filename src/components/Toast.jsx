// src/components/Toast.jsx
function Toast({ message, type }) {
  if (!message) return null;

  const backgroundColors = {
    success: "#4CAF50",
    error: "#F44336",
    info: "#2196F3"
  };

  return (
    <div
      className="toast"
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        padding: "12px 20px",
        color: "white",
        backgroundColor: backgroundColors[type] || "#333",
        borderRadius: 6,
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        zIndex: 1000,
        animation: "slideIn 0.3s ease"
      }}
    >
      {message}
    </div>
  );
}

export default Toast;
