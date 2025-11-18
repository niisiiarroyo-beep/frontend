// src/App.js
import React, { useState } from "react";
import "./App.css";
import Users from "./components/Users";
import Products from "./components/Products";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [view, setView] = useState("login"); // login | register | users | products
  const [user, setUser] = useState(null); // logged user

  const onLogin = (u) => {
    setUser(u);
    setView("users");
  };

  return (
    <div style={{ padding: 20 }}>
      <header style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <h2 style={{ margin: 0 }}>Mi App - Usuarios & Productos</h2>
        <div style={{ marginLeft: "auto" }}>
          {!user ? (
            <>
              <button onClick={() => setView("login")}>Login</button>
              <button onClick={() => setView("register")}>Register</button>
            </>
          ) : (
            <>
              <button onClick={() => setView("users")}>Usuarios</button>
              <button onClick={() => setView("products")}>Productos</button>
              <button onClick={() => { setUser(null); setView("login"); }}>Cerrar sesión</button>
            </>
          )}
        </div>
      </header>

      <main>
        {view === "login" && <Login onLogin={onLogin} />}
        {view === "register" && <Register />}
        {view === "users" && <Users />}
        {view === "products" && <Products />}
      </main>
    </div>
  );
}

export default App;
