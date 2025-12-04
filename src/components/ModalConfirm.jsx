
import React from 'react';
export default function ModalConfirm({show, title, message, onConfirm, onCancel}){
  if(!show) return null;
  return (
    <div style={{position:'fixed',inset:0,display:'flex',alignItems:'center',justifyContent:'center',zIndex:1050}}>
      <div style={{background:'#fff',padding:20,borderRadius:8}}>
        <h5>{title}</h5>
        <p>{message}</p>
        <div className="d-flex justify-content-end gap-2">
          <button className="btn btn-outline-secondary" onClick={onCancel}>Cancelar</button>
          <button className="btn btn-danger" onClick={onConfirm}>Eliminar</button>
        </div>
      </div>
    </div>
  );
}
