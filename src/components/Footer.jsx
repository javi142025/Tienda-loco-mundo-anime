import { Link } from "react-router-dom";
import "../styles/footer.css";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="footer">
      
      <div className="footer-content container">

        {/* LOGO + DESCRIPCIÓN */}
        <div className="footer-section">
          <h3 className="footer-logo">🌸 Anime Store</h3>
          <p className="footer-text">
            Figuras, accesorios y coleccionables del mundo del anime.  
            Envíos a todo el país 📦✨
          </p>
        </div>

        {/* MENÚ DE NAVEGACIÓN */}
        <div className="footer-section">
          <h4 className="footer-title">Navegación</h4>
          <ul className="footer-links">
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/products">Tienda</Link></li>
            <li><Link to="/cart">Carrito</Link></li>
            <li><Link to="/login">Ingresar</Link></li>
          </ul>
        </div>

        {/* CONTACTO */}
        <div className="footer-section">
          <h4 className="footer-title">Contacto</h4>
          <ul className="footer-links">
            <li><MdEmail /> contacto@animestore.com</li>
            <li><FaFacebookF /> /AnimeStore</li>
            <li><FaInstagram /> @anime.store</li>
            <li><FaTiktok /> @animestore</li>
          </ul>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} Anime Store — Todos los derechos reservados.
      </div>

    </footer>
  );
}
