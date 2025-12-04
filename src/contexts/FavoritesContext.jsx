import React, { createContext, useContext, useState, useEffect } from 'react';
const FavoritesContext = createContext();

export function FavoritesProvider({ children }){
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('favorites')||'[]'); } catch { return []; }
  });
  useEffect(()=> { localStorage.setItem('favorites', JSON.stringify(favorites)); }, [favorites]);
  const toggle = (p) => {
    setFavorites(prev => {
      if(prev.find(x=>x.id===p.id)) return prev.filter(x=>x.id!==p.id);
      return [...prev, p];
    });
  };
  const isFav = (id) => favorites.find(x=>x.id===id);
  return <FavoritesContext.Provider value={{ favorites, toggle, isFav }}>{children}</FavoritesContext.Provider>;
}
export const useFavorites = () => useContext(FavoritesContext);
