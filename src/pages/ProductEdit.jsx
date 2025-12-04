import React, { useEffect, useState } from "react";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../contexts/ProductsContext";
import { useParams, useNavigate } from "react-router-dom";
import { getProduct } from "../api/api";
import { toast } from "react-toastify";

export default function ProductEdit() {
  const { id } = useParams();
  const { update } = useProducts();
  const navigate = useNavigate();

  const [initial, setInitial] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const prod = await getProduct(id);
        if (!prod.images) prod.images = prod.image ? [prod.image] : [];
        if (mounted) setInitial(prod);
      } catch (e) {
        toast.error("Error al cargar el producto");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      await update(id, data);
      toast.success("Producto actualizado");
      navigate("/products");
    } catch {
      toast.error('⚠️ Error al actualizar');
    }
  };

  if (loading) return <div className="container">Cargando...</div>;

  return (
    <div className="container my-4">
      <h3>Editar producto</h3>
      <ProductForm initial={initial} onSubmit={handleSubmit} loading={loading} />
    </div>
  );
}
