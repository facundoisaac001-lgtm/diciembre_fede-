import {
  buscarPorTitulo,
  filtrarPorGenero,
  buscarPorId,
  hayNoDisponibles,
  todosConPuntajeMinimo,
  obtenerGeneros,
  formatearJuego,
} from "./juegos.js";

const juegos = [
  { id: "1", titulo: "Minecraft", genero: "Sandbox", anio: 2011, puntaje: 9.2, disponible: true, icono: "🧱" },
  { id: "2", titulo: "Tetris", genero: "Puzzle", anio: 1984, puntaje: 8.8, disponible: true, icono: "🟦" },
  { id: "3", titulo: "Hollow Knight", genero: "Plataformas", anio: 2017, puntaje: 9.0, disponible: true, icono: "🦋" },
  { id: "4", titulo: "Celeste", genero: "Plataformas", anio: 2018, puntaje: 8.9, disponible: false, icono: "🍓" },
  { id: "5", titulo: "Stardew Valley", genero: "Simulación", anio: 2016, puntaje: 9.1, disponible: true, icono: "🌾" },
  { id: "6", titulo: "Among Us", genero: "Multijugador", anio: 2018, puntaje: 7.4, disponible: true, icono: "🚀" },
  { id: "7", titulo: "Rocket League", genero: "Deportes", anio: 2015, puntaje: 8.2, disponible: false, icono: "⚽" },
  { id: "8", titulo: "FIFA 23", genero: "Deportes", anio: 2022, puntaje: 6.9, disponible: true, icono: "🏆" },
  { id: "9", titulo: "Portal 2", genero: "Puzzle", anio: 2011, puntaje: 9.5, disponible: true, icono: "🌀" },
  { id: "10", titulo: "Hades", genero: "Acción", anio: 2020, puntaje: 9.3, disponible: false, icono: "🔥" },
  { id: "11", titulo: "Elden Ring", genero: "Acción", anio: 2022, puntaje: 9.4, disponible: true, icono: "🗡️" },
  { id: "12", titulo: "Terraria", genero: "Sandbox", anio: 2011, puntaje: 8.6, disponible: true, icono: "🌳" },
];

// Congelado: si alguna función muta el array, explota
const congelado = Object.freeze([...juegos]);

console.log("buscarPorTitulo Todos:", buscarPorTitulo(congelado, "RING"));
console.log("buscarPorTitulo vacío:", buscarPorTitulo(congelado, "").length); // 12
console.log("buscarPorTitulo xyz:", buscarPorTitulo(congelado, "xyz"));       // []
console.log("filtrarPorGenero Todos:",  filtrarPorGenero(congelado, "Puzzle").length); // 2
console.log("filtrarPorGenero Todos:", filtrarPorGenero(congelado, "Todos").length);   // 12
console.log("buscarPorId '4':", buscarPorId(congelado, "4"));       // Hollow Knight
console.log("buscarPorId '999':", buscarPorId(congelado, "999"));   // undefined
console.log("hayNoDisponibles:", hayNoDisponibles(congelado));      // true
console.log("todosConPuntajeMinimo 4:", todosConPuntajeMinimo(congelado, 8)); // false
console.log("todosConPuntajeMinimo [] :", todosConPuntajeMinimo([], 8));      // true (la trampa)
console.log("obtenerGeneros:", obtenerGeneros(congelado));          // 7 géneros
console.log("formatearJuego:", formatearJuego(congelado[0]));       // Minecraft (2011)
