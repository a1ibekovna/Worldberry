import React from 'react';

function QuickView({ berry, onClose, onAdd }) {
  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) {
      onClose();
    }
  }

  function handleAddToCart() {
    onAdd(berry);
    onClose();
  }

  return (
    <div className="quickview-overlay" onClick={handleBackdropClick}>
      <div className="quickview-modal">
        <button className="quickview-close" onClick={onClose}>✕</button>

        <div className="quickview-left">
          <img src={berry.image} alt={berry.name} className="quickview-img" />
          {berry.badge && <span className="quickview-badge">{berry.badge}</span>}
        </div>

        <div className="quickview-right">
          <h2 className="quickview-name">{berry.name}</h2>
          <div className="quickview-weight">Вес упаковки: {berry.weight}</div>

          <div className="quickview-price-block">
            <span className="quickview-price">{berry.price} сом.</span>
            {berry.oldPrice && (
              <>
                <span className="quickview-old-price">{berry.oldPrice} сом.</span>
                <span className="quickview-discount-tag">-{berry.discount}%</span>
              </>
            )}
          </div>

          <button className="quickview-add-btn" onClick={handleAddToCart}>
            В корзину
          </button>

          <div className="quickview-description">
            <h4>Описание</h4>
            <p>{berry.description}</p>
          </div>

          <div className="quickview-info">
            <div className="quickview-info-row">
              <span className="quickview-info-label">Срок хранения</span>
              <span className="quickview-info-value">3–5 суток</span>
            </div>
            <div className="quickview-info-row">
              <span className="quickview-info-label">Категория</span>
              <span className="quickview-info-value">Свежие ягоды</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuickView;