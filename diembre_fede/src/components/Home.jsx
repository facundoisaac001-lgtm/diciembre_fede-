import { useJuegos } from "../hooks/useJuegos"

export function Home() {
  const {juegos} = useJuegos()
const juegosFiltrados = juegos;
  return (
    {
      juegosFiltrados.map((juego) => (
                <div key={juego.id} className="juego-card">
                  <div className="juego-icono-container">
                    {/* Mostramos el emoji que viene en la propiedad icono del db.json */}
                    <span className="juego-icono">{juego.icono}</span>
                  </div>
                  <div className="juego-info">
                    <h3>{juego.titulo}</h3>
                    {juego.genero && <span className="badge">🕹️ {juego.genero}</span>}
                    {juego.anio && <p>📅 Año: {juego.anio}</p>}
                    {juego.puntaje !== undefined && (
                      <p className="precio">⭐ Puntaje: {juego.puntaje}</p>
                    )}
                  </div>
                </div>
              ))}

)
}
