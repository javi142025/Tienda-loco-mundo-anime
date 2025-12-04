import { toast } from "react-toastify";
import React from 'react';
import { useProducts } from '../contexts/ProductsContext';
import { Link } from 'react-router-dom';
import { formatPrice } from "../utils/formatPrice";  // ⭐ agregado

export default function AdminPanel() {

  const { products, remove } = useProducts();

  const handleRemove = async(id) => {
    if(!window.confirm('¿Seguro que quieres borrar este producto?')) return;

    try { 
      await remove(id); 
      toast.success('Producto borrado'); 
    } catch(e) { 
      toast.error('Error al borrar'); 
    }
  };

  return (
    <div className="container my-4">
      <h3>Panel Admin</h3>

      <div className="mb-3">
        <Link className="btn btn-primary" to="/products/create">Crear producto</Link>
      </div>

      <div className="row g-3">
        {products.map(p => (
          <div key={p.id} className="col-12 col-md-6">

            <div className="card p-3 d-flex align-items-center">
              <div style={{display:'flex',alignItems:'center',gap:12,width:'100%'}}>

                <img 
                  src={p.image || p.images?.[0] || ''} 
                  alt={p.name} 
                  style={{width:80,height:80,objectFit:'cover',borderRadius:8}} 
                />

                <div style={{flex:1}}>
                  <h5 className="mb-1">{p.name}</h5>

                  {/* ⭐ PRECIO FORMATEADO */}
                  <p className="mb-0 text-muted">
                    {formatPrice(p.price)}
                  </p>
                </div>

                <div>
                  <Link 
                    to={`/products/edit/${p.id}`} 
                    className="btn btn-sm btn-outline-secondary me-2"
                  >
                    Editar
                  </Link>

                  <button 
                    className="btn btn-sm btn-danger" 
                    onClick={() => handleRemove(p.id)}
                  >
                    Borrar
                  </button>
                </div>

              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
