import { useState, useEffect } from "react";

function UserProfile() {
  // 🧠 États pour stocker les données et le chargement
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // ⚙️ useEffect : s'exécute au montage du composant
  useEffect(() => {
    // On définit une fonction asynchrone pour la requête
    const fetchUser = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
        const data = await response.json();
        setUser(data); // On stocke les infos dans l’état
      } catch (error) {
        console.error("Erreur lors du chargement :", error);
      } finally {
        setIsLoading(false); // Fin du chargement
      }
    };

    fetchUser();
  }, []); // <- dépendances vides : s’exécute une seule fois au montage

  // ⏳ Pendant le chargement
  if (isLoading) return <p>Chargement...</p>;

  // ✅ Quand les données sont prêtes
  return (
    <div className="user-profile">
      <h2>Profil utilisateur</h2>
      <p><strong>Nom :</strong> {user.name}</p>
      <p><strong>Email :</strong> {user.email}</p>
      <p><strong>Entreprise :</strong> {user.company.name}</p>
    </div>
  );
}

export default UserProfile;

