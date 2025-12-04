import React from 'react';
import { useCart } from '../contexts/CartContext';
import toast from 'react-hot-toast';

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, cartTotal } = useCart();
  const [paying, setPaying] = React.useState(false);

  const handlePay = () => {
    setPaying(true);

    setTimeout(() => {
      toast.success('✅ Pago realizado con éxito');
      clearCart();
      setPaying(false);
    }, 2000);
  };

  return (
    <div className="container my-4">
      <h3>Carrito</h3>

      {cart.length === 0 && <p>No hay productos.</p>}

      {cart.map(item => (
        <div key={item.id} className="card p-3 mb-2 d-flex flex-row align-items-center">
          
          <img 
            src={item.images?.[0] || ''} 
            alt={item.name} 
            style={{ width: 90, height: 90, objectFit: 'cover', borderRadius: 8 }}
          />

          <div className="ms-3" style={{ flex: 1 }}>
            <h5>{item.name}</h5>
            <p>${item.price}</p>

            <input
              type="number"
              value={item.qty}
              min="1"
              onChange={(e) => updateQty(item.id, Number(e.target.value))}
              style={{ width: 80 }}
            />
          </div>

          <button 
            className="btn btn-danger" 
            onClick={() => removeFromCart(item.id)}
          >
            Quitar
          </button>
        </div>
      ))}

      {cart.length > 0 && (
        <div className="mt-3">
          <h4>Total: ${cartTotal}</h4>

          <button 
            className="btn btn-success mt-2" 
            onClick={handlePay} 
            disabled={paying}
          >
            {paying ? "Procesando..." : "Pagar"}
          </button>
        </div>
      )}
    </div>
  );
}
