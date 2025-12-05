document.addEventListener("DOMContentLoaded", () => {
  mostrarLibros();

  // Evitar que el form recargue la página
  const form = document.getElementById("form-libro");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    agregarLibro();
  });
});

const API_URL = "https://<tu-backend-en-render>.onrender.com/books";

// Obtener libros del backend
async function obtenerLibros() {
  const res = await fetch(API_URL);
  const data = await res.json();
  return data;
}

// Mostrar libros
async function mostrarLibros() {
  const contenedor = document.getElementById("lista-libros");
  contenedor.innerHTML = "";

  const libros = await obtenerLibros();

  libros.forEach((libro) => {
    const div = document.createElement("div");
    div.classList.add("libro");
    div.innerHTML = `
      <h3>${libro.title}</h3>
      <p><strong>Autor:</strong> ${libro.author}</p>
      <p><strong>Año:</strong> ${libro.year}</p>
      <button onclick="eliminarLibro(${libro.id})">Eliminar</button>
    `;
    contenedor.appendChild(div);
  });
}

// Agregar libro
async function agregarLibro() {
  const titulo = document.getElementById("titulo").value;
  const autor = document.getElementById("autor").value;
  const anio = document.getElementById("anio").value;

  if (!titulo || !autor || !anio) return alert("Por favor llena todos los campos");

  const nuevoLibro = { title: titulo, author: autor, year: parseInt(anio), description: "" };

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nuevoLibro),
  });

  const data = await res.json();
  console.log("Libro agregado:", data);

  // Limpiar inputs
  document.getElementById("titulo").value = "";
  document.getElementById("autor").value = "";
  document.getElementById("anio").value = "";

  mostrarLibros();
}

// Eliminar libro
async function eliminarLibro(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  mostrarLibros();
}

