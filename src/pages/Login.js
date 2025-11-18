// src/pages/Login.js
import React, { useState } from "react";
import { apiFetch } from "../api";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch("/auth/login", { method: "POST", body: { email, password }});
      if (res.msg && res.msg.includes("Login")) {
        alert("Login exitoso");
        onLogin(res.usuario);
      } else {
        alert(res.msg || "Error autenticación");
      }
    } catch (err) { console.error(err); alert("Error en login"); }
  };

  return (
    <form onSubmit={submit}>
      <h3>Iniciar sesión</h3>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input placeholder="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
      <button type="submit">Entrar</button>
    </form>
  );
}
