import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";
import { useProducts } from "../contexts/ProductsContext";
import { formatPrice } from "../utils/formatPrice";  // ⭐ agregado
import "./ProductCard.css";

export default function ProductCard({ product }) {

  const { user } = useAuth();
  const { addToCart, cart } = useCart();
  const { deleteProduct, toggleFeatured } = useProducts();

  const qty = cart.find(p => String(p.id) === String(product.id))?.qty || 0;

  return (
    <motion.div 
      className="anime-card" 
      initial={{opacity:0,y:8}} 
      animate={{opacity:1,y:0}} 
      whileHover={{scale:1.02}}
    >

      {qty > 0 && <div className="anime-qty-badge">{qty}</div>}

      {product.images?.[0] ? (
        <img 
          className="product-image" 
          src={product.images[0]} 
          alt={product.name} 
        />
      ) : (
        <div style={{height:200,background:'#1b0630'}}></div>
      )}

      <div className="p-3">

        <h5 style={{color:'#000'}}>{product.name}</h5>
        <p className="text-muted small">{product.description?.slice(0,90)}</p>

        <div className="d-flex justify-content-between align-items-center">

          {/* ⭐ PRECIO FORMATEADO */}
          <strong className="text-success">
            {formatPrice(product.price)}
          </strong>

          {user?.role === 'admin' && (
            <button 
              onClick={() => toggleFeatured(product.id)} 
              className="btn btn-sm btn-warning"
            >
              {product.featured ? "Quitar destacado" : "Destacar"}
            </button>
          )}

          <div style={{display:'flex',gap:8}}>
            <button 
              className="btn btn-sm btn-success" 
              onClick={() => addToCart(product)}
            >
              Agregar
            </button>

            <Link 
              className="btn btn-sm btn-outline-primary" 
              to={`/producto/${product.id}`}
            >
              Ver
            </Link>
          </div>
        </div>

        {user?.role === 'admin' && (
          <div className="mt-2 d-flex" style={{gap:8}}>
            <Link 
              className="btn btn-sm btn-outline-secondary"
              to={`/products/edit/${product.id}`}
            >
              Editar
            </Link>

            <button 
              className="btn btn-sm btn-danger"
              onClick={()=>{
                if (window.confirm("¿Seguro que quieres eliminar este producto?")) {
                  deleteProduct(product.id);
                }
              }}
            >
              Eliminar
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
