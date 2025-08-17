import { useState } from "react";

export default function FormularioLogin() {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const habilitarBoton = usuario.trim() !== "" && password.trim() !== "";

  return (
    <form>
      <input 
        type="text"
        placeholder="Usuario"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
        />
        <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        />
        <button disabled={!habilitarBoton}>Login</button>
    </form>
  );
}