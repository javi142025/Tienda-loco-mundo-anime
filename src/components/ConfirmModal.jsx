import React from 'react';

export default function ConfirmModal({ show=false, title='Confirmar', message='', onConfirm, onCancel }) {
  if(!show) return null;
  return (
    <div className="modal d-block" tabIndex="-1" role="dialog" style={{ background: 'rgba(0,0,0,0.3)' }}>
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header"><h5 className="modal-title">{title}</h5></div>
          <div className="modal-body"><p>{message}</p></div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onCancel}>Cancelar</button>
            <button className="btn btn-danger" onClick={onConfirm}>Eliminar</button>
          </div>
        </div>
      </div>
    </div>
  );
}
