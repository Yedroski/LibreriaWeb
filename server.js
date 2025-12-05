import express from "express";
import cors from "cors";
import { pool, createTable } from "./database.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Crear tabla al iniciar
createTable().then(() => console.log("Tabla books lista"));

// GET - Obtener todos los libros
app.get("/books", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM books ORDER BY id ASC");
  res.json(rows);
});

// POST - Agregar libro
app.post("/books", async (req, res) => {
  const { title, author, year, description } = req.body;
  const { rows } = await pool.query(
    "INSERT INTO books (title, author, year, description) VALUES ($1, $2, $3, $4) RETURNING *",
    [title, author, year, description]
  );
  res.json(rows[0]);
});

// PUT - Editar libro
app.put("/books/:id", async (req, res) => {
  const { id } = req.params;
  const { title, author, year, description } = req.body;
  const { rows } = await pool.query(
    "UPDATE books SET title=$1, author=$2, year=$3, description=$4 WHERE id=$5 RETURNING *",
    [title, author, year, description, id]
  );
  res.json(rows[0]);
});

// DELETE - Eliminar libro
app.delete("/books/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM books WHERE id=$1", [id]);
  res.json({ message: "Libro eliminado", id });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
