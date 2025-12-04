import React, { createContext, useContext, useEffect, useState } from 'react';
import { toast } from "react-toastify";

const BASE = process.env.REACT_APP_API_BASE || 'https://6924fc0082b59600d721f80a.mockapi.io';

const ProductsContext = createContext();
export const useProducts = () => useContext(ProductsContext);

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const normalize = (p) => ({
    ...p,
    images: p.images || (p.image ? [p.image] : []),
    category: p.category || 'Otros'
  });

  const fetchAll = async (query = { q: '', category: '' }, setGlobal = true) => {
    setLoading(true);
    try {
      const url = new URL(`${BASE}/products`);
      if (query && query.q) url.searchParams.set('search', query.q);

      const res = await fetch(url.toString());
      if (!res.ok) throw new Error('Error cargando productos');

      let data = await res.json();
      data = data.map(normalize);

      const q = (query.q || '').toLowerCase();
      const cat = (query.category || '').toLowerCase();

      const filtered = data.filter(p => {
        const matchName = !q || (p.name || '').toLowerCase().includes(q);
        const matchCategory = !cat || (p.category || '').toLowerCase() === cat;
        const matchCategorySub = !cat || (p.category || '').toLowerCase().includes(cat);
        return matchName && (matchCategory || matchCategorySub || !query.category);
      });

      if (setGlobal) {
        setProducts(filtered);
      }

      setError(null);
      return filtered;

    } catch (e) {
      console.error(e);
      toast.error("No se pudieron cargar los productos ❌");
      setError(e.message || 'Error');

      if (setGlobal) setProducts([]);
      return [];

    } finally {
      setLoading(false);
    }
  };

  const create = async (data) => {
    try {
      const res = await fetch(`${BASE}/products`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(data)
      });

      if (!res.ok) {
        toast.error("No se pudo crear el producto ❌");
        throw new Error("Error creating");
      }

      const created = await res.json();
      setProducts(prev => [normalize(created), ...prev]);

      toast.success("Producto creado 🎉");
      return created;

    } catch (err) {
      throw err;
    }
  };

  const update = async (id, data) => {
    try {
      const res = await fetch(`${BASE}/products/${id}`, {
        method: 'PUT',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(data)
      });

      if (!res.ok) {
        toast.error("No se pudo actualizar ❌");
        throw new Error("Error updating");
      }

      const updated = await res.json();
      setProducts(prev => prev.map(p => p.id === id ? normalize(updated) : p));

      toast.success("Producto actualizado ✨");
      return updated;

    } catch (err) {
      throw err;
    }
  };

  const deleteProduct = async (id) => {
    try {
      const res = await fetch(`${BASE}/products/${id}`, { method: 'DELETE' });

      if (!res.ok) {
        toast.error("No se pudo eliminar ❌");
        throw new Error("Error deleting");
      }

      await res.json();
      setProducts(prev => prev.filter(p => p.id !== id));

      toast.warn("Producto eliminado 🗑️");
      return true;

    } catch (err) {
      throw err;
    }
  };

  const toggleFeatured = async (id) => {
    const prod = products.find(p => p.id === id);
    if (!prod) return;

    return await update(id, { ...prod, featured: !prod.featured });
  };

  useEffect(() => {
    fetchAll();
  }, []);

  return (
    <ProductsContext.Provider value={{
      products,
      loading,
      error,
      fetchAll,
      create,
      update,
      deleteProduct,
      toggleFeatured,
      setProducts
    }}>
      {children}
    </ProductsContext.Provider>
  );
}
