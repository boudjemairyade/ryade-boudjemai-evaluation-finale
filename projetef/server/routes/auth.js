import express from "express";
import { db } from "../db.js";
const router = express.Router();

router.post("/login", (req, res) => {
  const { email, password } = req.body;
  
  console.log("Tentative de connexion:", { email, password: password ? "***" : "vide" });

  if (!email || !password) {
    return res.status(400).json({ message: "Email et mot de passe requis" });
  }

  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
  db.query(sql, [email, password], (err, results) => {
    if (err) {
      console.error("Erreur SQL:", err);
      return res.status(500).json({ message: "Erreur serveur", error: err.message });
    }
    
    console.log("Résultats de la requête:", results.length, "utilisateur(s) trouvé(s)");
    
    if (results.length === 0) {
      return res.status(401).json({ message: "Identifiants invalides" });
    }
    
    // renvoyer uniquement id et email
    const user = { id: results[0].id, email: results[0].email };
    console.log("Connexion réussie pour:", user.email);
    res.json({ message: "Connexion réussie", user });
  });
});

export default router;
