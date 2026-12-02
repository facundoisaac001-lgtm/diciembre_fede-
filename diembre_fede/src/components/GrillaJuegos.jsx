import { TarjetaJuego } from "./TarjetaJuego";

export function GrillaJuegos({ juegos }) {
  if (juegos.length === 0) {
    return <p>No hay juegos que coincidan</p>;
  }

  return (
    <div className="juegos-grilla">
      {juegos.map((juego) => (
        <TarjetaJuego key={juego.id} {...juego} />
      ))}
    </div>
  );
}