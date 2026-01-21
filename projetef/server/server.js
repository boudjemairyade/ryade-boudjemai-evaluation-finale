import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import tasksRoutes from "./routes/tasks.js";
import "./db.js"; // Initialiser la connexion à la base de données

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tasks", tasksRoutes);

app.listen(process.env.PORT || 5000, () =>
  console.log("Backend lancé sur http://localhost:5000")
);
