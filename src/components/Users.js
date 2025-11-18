// src/components/Users.js
import React, { useEffect, useState } from "react";
import { apiFetch } from "../api";

function UserForm({ userToEdit, onSaved }) {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (userToEdit) {
      setNombre(userToEdit.nombre || "");
      setEmail(userToEdit.email || "");
      setPassword("");
    } else {
      setNombre(""); setEmail(""); setPassword("");
    }
  }, [userToEdit]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (userToEdit) {
        await apiFetch(`/usuarios/${userToEdit._id}`, { method: "PUT", body: { nombre, email, password } });
        alert("Usuario actualizado");
      } else {
        await apiFetch("/usuarios", { method: "POST", body: { nombre, email, password } });
        alert("Usuario creado");
      }
      onSaved();
    } catch (err) { console.error(err); alert("Error"); }
  };

  return (
    <form onSubmit={submit} style={{ marginBottom: 16 }}>
      <h3>{userToEdit ? "Editar usuario" : "Crear usuario"}</h3>
      <input placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} required />
      <input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required={!userToEdit} />
      <button type="submit">{userToEdit ? "Guardar cambios" : "Crear"}</button>
    </form>
  );
}

export default function Users() {
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    const data = await apiFetch("/usuarios");
    setUsers(Array.isArray(data) ? data : []);
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!window.confirm("Eliminar usuario?")) return;
    await apiFetch(`/usuarios/${id}`, { method: "DELETE" });
    await load();
  };

  return (
    <div>
      <UserForm userToEdit={editing} onSaved={() => { setEditing(null); load(); }} />
      <h3>Lista de usuarios</h3>
      <table border="1" cellPadding="6">
        <thead><tr><th>Nombre</th><th>Email</th><th>Acciones</th></tr></thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.nombre}</td><td>{u.email}</td>
              <td>
                <button onClick={() => setEditing(u)}>Editar</button>
                <button onClick={() => remove(u._id)} style={{ marginLeft: 8 }}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
