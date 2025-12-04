import React, { useState } from 'react';

const CATEGORIES = ["","Figuras","Peluches","Posters","Accesorios","Ropa","Coleccionables","Otros"];

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');

  const handleQ = (e) => {
    const val = e.target.value;
    setQ(val);
    onSearch && onSearch({ q: val, category });
  };

  const handleCategory = (e) => {
    const val = e.target.value;
    setCategory(val);
    onSearch && onSearch({ q, category: val });
  };

  return (
    <div className="d-flex align-items-center gap-2">
      <select className="form-control" value={category} onChange={handleCategory} style={{width:200}}>
        {CATEGORIES.map(c=> <option key={c} value={c}>{c || 'Todas las categorías'}</option>)}
      </select>
      <input
        className="form-control"
        placeholder="Buscar por nombre o categoría..."
        value={q}
        onChange={handleQ}
        style={{width:300}}
      />
    </div>
  );
}
