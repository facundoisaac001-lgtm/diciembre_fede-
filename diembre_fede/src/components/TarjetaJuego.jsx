export function TarjetaJuego({ titulo, genero, anio, puntaje, disponible, icono }) {
  return (
    <div className="juego-card">
      <div className="tarjeta-icono">{icono}</div>
      <h3>{titulo}</h3>
      <span className="tarjeta-genero">{genero}</span>
      <p>Año: {anio}</p>
      <p>Puntaje: {puntaje}</p>
      {disponible ? (
        <span className="badge-stock">En stock</span>
      ) : (
        <span className="badge-sin-stock">Sin stock</span>
      )}
    </div>
  );
}