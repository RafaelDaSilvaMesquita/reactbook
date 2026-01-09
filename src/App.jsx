// src/App.jsx
import Feed from "./components/Feed";

function App() {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
      <h1 style={{ textAlign: "center", marginBottom: 30 }}>ReactBook - Mur de messages</h1>
      <Feed />
    </div>
  );
}

export default App;
