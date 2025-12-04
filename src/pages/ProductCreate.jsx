import React, { useState } from "react";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../contexts/ProductsContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function ProductCreate() {
  const { create, fetchAll } = useProducts();
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);

  const handle = async (data) => {
    setLoading(true);
    try {
      await create(data);
      await fetchAll();
      toast.success("🌸 Producto creado");
      nav("/products");
    } catch (e) {
      toast.error("⚠️ Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-4">
      <h3>Crear producto</h3>
      <ProductForm onSubmit={handle} loading={loading} />
    </div>
  );
}
