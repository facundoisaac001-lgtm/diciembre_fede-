import { useEffect, useRef, useState } from "react";
import { validarLogin } from "../auth.js";
import './Login.css';
export function Login({ onLogin }) {
  // useRef: guarda una referencia al <input>. Cambiarla NO vuelve a renderizar.
  const usuarioRef = useRef(null);
  const claveRef = useRef(null);

  // useState solo para el error: cuando cambia, la pantalla tiene que actualizarse.
  const [error, setError] = useState(false);

  // En el primer render el <input> todavía no existe (ref.current es null).
  // useEffect corre DESPUÉS de que React lo pintó, así que ahí ya podemos hacer focus.
  // El [] hace que corra una sola vez.
  useEffect(() => {
    usuarioRef.current.focus();
  }, []);

  const manejarIngreso = () => {
    const usuario = usuarioRef.current.value;
    const clave = claveRef.current.value;
    console.log("Usuario ingresado:", usuario);
    console.log("Contraseña ingresada:", clave);
    if (validarLogin(usuario, clave)) {
      console.log("¡Login exitoso! Entrando a la app...");
      onLogin(usuario);
    } else {
      console.log("Error: Usuario o contraseña incorrectos.");
      setError(true);
    }
  };
  return (
    <div className="login-pantalla">
      <div className="login-caja">
        <h2>Iniciar sesión</h2>

        <div className="login-campo">
          <label htmlFor="usuario">Usuario</label>
          <input id="usuario" type="text" ref={usuarioRef} />
        </div>

        <div className="login-campo">
          <label htmlFor="clave">Contraseña</label>
          <input id="clave" type="password" ref={claveRef} />
        </div>

        {error && <p className="login-error">Usuario o contraseña incorrectos</p>}

        <button type="button" className="login-boton" onClick={manejarIngreso}>
          Ingresar
        </button>
      </div>
    </div>
  );
}
export default Login;
