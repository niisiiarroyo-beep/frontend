// src/pages/Register.js
import React, { useState } from "react";
import { apiFetch } from "../api";

export default function Register() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const res = await apiFetch("/auth/register", { method: "POST", body: { nombre, email, password }});
    if (res.msg && res.msg.toLowerCase().includes("registr")) {
      alert("Registrado correctamente");
      setNombre(""); setEmail(""); setPassword("");
    } else {
      alert(res.msg || "Error al registrar");
    }
  };

  return (
    <form onSubmit={submit}>
      <h3>Registrar usuario</h3>
      <input placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} required />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input placeholder="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
      <button type="submit">Registrar</button>
    </form>
  );
}
