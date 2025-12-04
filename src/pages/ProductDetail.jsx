import React, { useState, useEffect } from "react";
import "./ProductDetail.css";
import { useParams, Link } from "react-router-dom";
import { useProducts } from "../contexts/ProductsContext";
import { useCart } from "../contexts/CartContext";
import { toast } from "react-toastify";
import { formatPrice } from "../utils/formatPrice";

export default function ProductDetail() {

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const { id } = useParams();
  const { products } = useProducts();
  const { addToCart } = useCart();

  const product = products.find((p) => String(p.id) === String(id));

  if (!product) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>Cargando producto...</h2>
        <p>O el producto no existe.</p>
      </div>
    );
  }

  const images = product.images ?? [];
  const [selected, setSelected] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!images.length) return;
    const interval = setInterval(() => {
      setSelected((p) => (p + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const handleMouseMove = (e) => {
    const rect = e.target.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <div>

      <div className="top-controls">
        <Link to="/" className="back-link">← Volver</Link>
      </div>

      <div className="product-detail-container">

        <div className="product-gallery">
          <div className="product-thumbnails">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                onClick={() => setSelected(i)}
                className={selected === i ? "selected" : ""}
              />
            ))}
          </div>

          <div
            className="zoom-container"
            onMouseEnter={() => setZoom(true)}
            onMouseLeave={() => setZoom(false)}
            onMouseMove={handleMouseMove}
          >
            <img
              src={images[selected]}
              alt={product.name}
              className="product-image-main"
            />

            {zoom && (
              <div
                className="zoom-lens"
                style={{
                  backgroundImage: `url(${images[selected]})`,
                  backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                }}
              ></div>
            )}
          </div>
        </div>

        <div className="product-info">

          <h1>{product.name}</h1>
          <p className="product-desc">{product.description}</p>

          <div className="product-price">
            {formatPrice(product.price)}
          </div>

          <button
            className="add-to-cart-box"
            onClick={() => {
              addToCart(product);
              toast.success("Agregado al carrito 🛒");
            }}
          >
            Agregar al carrito
          </button>

        </div>
      </div>
    </div>
  );
}
