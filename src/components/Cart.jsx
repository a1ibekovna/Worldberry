import React from 'react';

function Cart({ cart, onClose, onUpdateQty, onRemove, onCheckout }) {
  let totalPrice = 0;
  let totalItems = 0;

  for (let i = 0; i < cart.length; i++) {
    totalPrice = totalPrice + (cart[i].price * cart[i].qty);
    totalItems = totalItems + cart[i].qty;
  }

  return (
    <>
      <div className="cart-overlay" onClick={onClose}></div>
      <div className="cart-sidebar">
        <div className="cart-header">
          <h2 className="cart-title">
            Корзина {totalItems > 0 && `(${totalItems})`}
          </h2>
          <button className="cart-close" onClick={onClose}>✕</button>
        </div>

        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <p className="cart-empty-text">Корзина пуста</p>
            </div>
          ) : (
            cart.map(function(item) {
              return (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-price">{item.price * item.qty} сом.</div>
                  </div>
                  <div className="cart-item-controls">
                    <button className="qty-btn" onClick={() => onUpdateQty(item.id, item.qty - 1)}>−</button>
                    <span className="qty-num">{item.qty}</span>
                    <button className="qty-btn" onClick={() => onUpdateQty(item.id, item.qty + 1)}>+</button>
                  </div>
                  <button className="remove-btn" onClick={() => onRemove(item.id)}>✕</button>
                </div>
              );
            })
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total">
            <span className="cart-total-label">Итого:</span>
            <span className="cart-total-value">{totalPrice} сом.</span>
          </div>
          <button 
            className="checkout-btn" 
            onClick={onCheckout} 
            disabled={cart.length === 0}
          >
            Оформить заказ
          </button>
        </div>
      </div>
    </>
  );
}

export default Cart;