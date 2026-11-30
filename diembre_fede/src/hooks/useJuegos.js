import { useState, useEffect } from "react";
import { URL_JUEGOS } from "../config.js";

export function useJuegos() {
  const [juegos, setJuegos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function obtenerJuegos() {
      try {
        const respuesta = await fetch(URL_JUEGOS);

        if (!respuesta.ok) {
          throw new Error("No se pudo conectar con el servidor de juegos");
        }

        const datos = await respuesta.json();
        setJuegos(datos);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    }

    obtenerJuegos();
  }, []);

  return { juegos, cargando, error };
}
