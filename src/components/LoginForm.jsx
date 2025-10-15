import { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);

  // Fonction appelée quand le formulaire est soumis
  const handleSubmit = (event) => {
    event.preventDefault(); // empêche le rechargement de la page
    console.log({ email, password }); // affiche les valeurs dans la console

    // On affiche un message de succès pendant 3 secondes
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div>
      <h2>Connexion</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email :</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ex: alice@mail.com"
            required
          />
        </div>

        <div>
          <label>Mot de passe :</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
            required
          />
        </div>

        <button type="submit">Se connecter</button>
      </form>

      {/* Message de succès affiché temporairement */}
      {success && <p>Connexion réussie ! 🎉</p>}
    </div>
  );
}

export default LoginForm;
