import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";
import "../styles/anime.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const nav = useNavigate();

  const count = cart.reduce((s, i) => s + (i.qty || 0), 0);

  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // cerrar menú al hacer click afuera
  useEffect(() => {
    const cb = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", cb);
    return () => document.removeEventListener("mousedown", cb);
  }, []);

  return (
    <nav className="nav-anime">
      <div className="nav-inner">

        {/* LOGO */}
        <Link to="/" className="logo">
          🌸 EL LOCO MUNDO DEL ANIME
        </Link>

        {/* MENÚ DE ESCRITORIO */}
        <div className="nav-desktop">
          <Link to="/products" className="menu-item">🛍️ Tienda</Link>

          <Link to="/cart" className="menu-item cart">
            🛒 Carrito
            {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>

          {!user && <Link to="/login" className="menu-item">🔐 Iniciar sesión</Link>}

          {user && (
            <button
              onClick={() => {
                logout();
                nav("/");
              }}
              className="btn-exit"
            >
              🚪 Salir
            </button>
          )}

          {user?.role === "admin" && (
            <Link to="/products/create" className="menu-item">⚙️Crear un nuevo producto</Link>
          )}
        </div>

        {/* HAMBURGUESA */}
        <div
          className={`hamburger ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span></span><span></span><span></span>
        </div>

        {/* PANEL MOBILE */}
        <div ref={menuRef} className={`nav-panel ${open ? "show" : ""}`}>
          <Link to="/products" onClick={() => setOpen(false)} className="menu-item">
            🛍️ Tienda
          </Link>

          <Link to="/cart" onClick={() => setOpen(false)} className="menu-item cart">
            🛒 Carrito
            {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>

          {!user && (
            <Link to="/login" onClick={() => setOpen(false)} className="menu-item">
              🔐 Iniciar sesión
            </Link>
          )}

          {user && (
            <button
              onClick={() => {
                logout();
                setOpen(false);
                nav("/");
              }}
              className="btn-exit"
            >
              🚪 Salir
            </button>
          )}

          {user?.role === "admin" && (
            <Link to="/products/create" onClick={() => setOpen(false)} className="menu-item">
              ⚙️ Admin
            </Link>
          )}
        </div>

      </div>
    </nav>
  );
}
