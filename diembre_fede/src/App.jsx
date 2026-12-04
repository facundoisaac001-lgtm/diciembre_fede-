import { useState } from "react";
import { Login } from "./components/Login";
import { Home } from "./components/Home";
import "./App.css";
 

const Hola = () => {
  return <h1>HOla</h1>
}

export function App() {
  // 1. App guarda en un useState quién está logueado (empieza en null)
  const [usuario, setUsuario] = useState(null);
    
  // 2. Función que se le pasa a Login para guardar el usuario cuando entra
  const handleLogin = (nombreUsuario) => {
    setUsuario(nombreUsuario);
 decirhola = (text) => {
  
  }  
  };
  
  // 3. Función que se le pasa a Home para limpiar el usuario cuando hace clic en "Salir"
  const handleLogout = () => {
    setUsuario(null);
  };

  return (
    <div className="app-container">
      usuario 
      {/* 4. La decisión entre Login y Home se escribe con un operador ternario */}
      {usuario === null ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Home usuario={usuario} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;