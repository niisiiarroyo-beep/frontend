// src/components/Products.js
import React, { useEffect, useState } from "react";
import { apiFetch } from "../api";

function ProductForm({ productToEdit, onSaved }) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [existencia, setExistencia] = useState("");

  useEffect(() => {
    if (productToEdit) {
      setNombre(productToEdit.nombre || "");
      setDescripcion(productToEdit.descripcion || "");
      setPrecio(productToEdit.precio || "");
      setExistencia(productToEdit.existencia || 0);
    } else {
      setNombre(""); setDescripcion(""); setPrecio(""); setExistencia("");
    }
  }, [productToEdit]);

  const submit = async (e) => {
    e.preventDefault();
    const body = { nombre, descripcion, precio: Number(precio), existencia: Number(existencia) };
    if (productToEdit) {
      await apiFetch(`/productos/${productToEdit._id}`, { method: "PUT", body });
      alert("Producto actualizado");
    } else {
      await apiFetch("/productos", { method: "POST", body });
      alert("Producto creado");
    }
    onSaved();
  };

  return (
    <form onSubmit={submit} style={{ marginBottom: 16 }}>
      <h3>{productToEdit ? "Editar producto" : "Crear producto"}</h3>
      <input placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} required />
      <input placeholder="Descripción" value={descripcion} onChange={e => setDescripcion(e.target.value)} />
      <input placeholder="Precio" type="number" value={precio} onChange={e => setPrecio(e.target.value)} required />
      <input placeholder="Existencia" type="number" value={existencia} onChange={e => setExistencia(e.target.value)} required />
      <button type="submit">{productToEdit ? "Guardar" : "Crear"}</button>
    </form>
  );
}

export default function Products() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    const data = await apiFetch("/productos");
    setProducts(Array.isArray(data) ? data : []);
  };
  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!window.confirm("Eliminar producto?")) return;
    await apiFetch(`/productos/${id}`, { method: "DELETE" });
    await load();
  };

  return (
    <div>
      <ProductForm productToEdit={editing} onSaved={() => { setEditing(null); load(); }} />
      <h3>Lista de productos</h3>
      <table border="1" cellPadding="6">
        <thead><tr><th>Nombre</th><th>Precio</th><th>Existencia</th><th>Acciones</th></tr></thead>
        <tbody>
          {products.map(p => (
            <tr key={p._id}>
              <td>{p.nombre}</td><td>{p.precio}</td><td>{p.existencia}</td>
              <td>
                <button onClick={() => setEditing(p)}>Editar</button>
                <button onClick={() => remove(p._id)} style={{ marginLeft: 8 }}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
