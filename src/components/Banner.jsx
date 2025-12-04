
import React from 'react';
import '../styles/anime.css';
import { Link } from 'react-router-dom';

export default function Banner(){
  return (
    <div className="container my-4">
      <div className="banner-soft">
        <div className="left">
          <h1 className="anime-title-large">eL LoCo MuNdO DeL AnImE</h1>
          <p className="anime-sub">Figuras, cartas y coleccionables, figuras y merch kawaii para verdaderos fans del anime.</p>
          <Link className="btn btn-primary" to="/products">Ir a la tienda</Link>
        </div>
        <div className="right">
          <img className="banner-img" src={process.env.PUBLIC_URL + "/banner-soft.png"} alt="banner soft anime" />
        </div>
      </div>
    </div>
  );
}
