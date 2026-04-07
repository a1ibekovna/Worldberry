import { useState } from 'react';
import QuickView from './QuickView.jsx';

function BerryCard({ berry, onAdd }) {
  const [showModal, setShowModal] = useState(false);

  let badgeColor = 'badge-red';

  if (berry.badge === 'Лесная') {
    badgeColor = 'badge-green'; 
  } else if (berry.badge === 'Редкая') {
    badgeColor = 'badge-orange'; 
  }

  function openModal() {
    setShowModal(true); 
  }

  function closeModal() {
    setShowModal(false); 
  }

  return (
    <>
      <div className="berry-card">
        <div className="berry-img-wrap">
          {berry.badge && <span className={`berry-badge ${badgeColor}`}>{berry.badge}</span>}
          {berry.discount && <span className="berry-discount-badge">-{berry.discount}%</span>}
          
          <img
            src={berry.image}
            alt={berry.name}
            className="berry-img"
            onClick={openModal}
          />
          
          <button className="quick-view-btn" onClick={openModal}>
            Быстрый просмотр
          </button>
        </div>

        <div className="berry-body">
          <div className="berry-name">{berry.name}</div>
          <div className="berry-weight">Вес: {berry.weight}</div>
          <div className="berry-desc">{berry.description}</div>

          <div className="berry-footer">
            <div className="berry-price">
              <span className="price-current">{berry.price} сом.</span>
              {berry.oldPrice && <span className="price-old">{berry.oldPrice} сом.</span>}
            </div>
            <button className="add-to-cart-btn" onClick={() => onAdd(berry)}>
              В корзину
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <QuickView
          berry={berry}
          onClose={closeModal}
          onAdd={onAdd}
        />
      )}
    </>
  );
}

export default BerryCard;