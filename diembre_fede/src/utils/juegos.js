
// filter deja los que cumplen; minúsculas en AMBOS lados porque includes distingue mayúsculas.
// Con texto vacío includes("") es true, así que devuelve todos.
export const buscarPorTitulo = (juegos, texto) => {
  const buscado = texto.toLowerCase();
  return juegos.filter((juego) => juego.titulo.toLowerCase().includes(buscado));
};

// Con "Todos" devuelve el array tal cual; si no, filter por género exacto.
export const filtrarPorGenero = (juegos, genero) =>
  genero === "Todos" ? juegos : juegos.filter((juego) => juego.genero === genero);

// find devuelve el objeto (o undefined); filter devolvería un array.
// String() en ambos lados: funciona si el id llega como número (3) o como string ("3").
export const buscarPorId = (juegos, id) =>
  juegos.find((juego) => String(juego.id) === String(id));

// some: true si AL MENOS UNO no está disponible.
export const hayNoDisponibles = (juegos) =>
  juegos.some((juego) => juego.disponible === false);

// every: true si TODOS cumplen. Ojo: [].every(...) da true (la trampa de la Parte 3).
export const todosConPuntajeMinimo = (juegos, minimo) =>
  juegos.every((juego) => juego.puntaje >= minimo);

// Array nuevo (push está bien, no toca "juegos"): agrego el género solo si todavía no está.
export const obtenerGeneros = (juegos) => {
  const generos = [];
  for (const juego of juegos) {
    if (!generos.includes(juego.genero)) {
      generos.push(juego.genero);
    }
  }
  return generos;
};

// Desestructura titulo y anio en el parámetro y arma el string con template.
export const formatearJuego = ({ titulo, anio }) => `${titulo} (${anio})`;
