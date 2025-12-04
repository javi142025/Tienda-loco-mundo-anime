import React, { useState, useEffect } from "react";

const CATEGORIES = [
  "Figuras",
  "Peluches",
  "Posters",
  "Accesorios",
  "Ropa",
  "Coleccionables",
  "Otros",
];

export default function ProductForm({ initial = {}, onSubmit, loading }) {
  const [name, setName] = useState(initial.name || "");
  const [price, setPrice] = useState(initial.price || "");
  const [description, setDescription] = useState(initial.description || "");
  const [images, setImages] = useState(initial.images || []);
  const [newImageURL, setNewImageURL] = useState("");
  const [category, setCategory] = useState(initial.category || "Otros");

useEffect(() => {
  if (!initial) return;

  setName(initial.name ?? "");
  setPrice(initial.price ?? "");
  setDescription(initial.description ?? "");
  setImages(Array.isArray(initial.images) ? initial.images : []);
  setCategory(initial.category ?? "Otros");
}, [
  initial?.name,
  initial?.price,
  initial?.description,
  initial?.category,
  JSON.stringify(initial?.images),
]);


  const addImage = () => {
    if (!newImageURL.trim()) return;
    setImages([...images, newImageURL.trim()]);
    setNewImageURL("");
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      name,
      price: Number(price),
      description,
      images,
      category,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3">

      {/* Nombre */}
      <div className="mb-3">
        <label className="form-label">Nombre</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="form-control"
          required
        />
      </div>

      {/* Precio */}
      <div className="mb-3">
        <label className="form-label">Precio</label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="form-control"
          required
        />
      </div>

      {/* Categoría */}
      <div className="mb-3">
        <label className="form-label">Categoría</label>
        <select
          className="form-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Descripción */}
      <div className="mb-3">
        <label className="form-label">Descripción</label>
        <textarea
          className="form-control"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      {/* Imagenes */}
      <div className="mb-3">
        <label className="form-label">Agregar URL de imagen</label>
        <div className="d-flex gap-2">
          <input
            value={newImageURL}
            onChange={(e) => setNewImageURL(e.target.value)}
            className="form-control"
            placeholder="https://..."
          />
          <button
            type="button"
            className="btn btn-secondary"
            onClick={addImage}
          >
            Agregar
          </button>
        </div>

        {/* Previsualización */}
        {images.length > 0 && (
          <div className="d-flex flex-wrap gap-3 mt-3">
            {images.map((img, i) => (
              <div key={i} style={{ position: "relative" }}>
                <img
                  src={img}
                  alt=""
                  style={{
                    width: 80,
                    height: 80,
                    objectFit: "cover",
                    borderRadius: 6,
                  }}
                />
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  style={{ position: "absolute", right: -8, top: -8 }}
                  onClick={() => removeImage(i)}
                >
                  X
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Botón */}
      <button className="btn btn-primary" disabled={loading}>
        {loading ? "Guardando..." : "Guardar"}
      </button>
    </form>
  );
}
