import { useState } from "react";
import { Login } from "./components/Login.jsx";
import { Home } from "./components/Home.jsx";
import "./App.css";

export function App() {
  const [usuario, setUsuario] = useState(null);

  return (
    <>
      {usuario === null ? (
        <Login onLogin={(nombre) => setUsuario(nombre)} />
      ) : (
        <Home usuario={usuario} onLogout={() => setUsuario(null)} />
      )}
    </>
  );
}

export default App;
