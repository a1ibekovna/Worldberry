import { useState, useEffect } from 'react';

let addToastFn;

export function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    addToastFn = function(message) {
      const id = Date.now();
      setToasts(prev => [...prev, { id, message }]);

      setTimeout(() => {
        setToasts(prev => prev.map(t => t.id === id ? { ...t, fading: true } : t));
        setTimeout(() => {
          setToasts(prev => prev.filter(t => t.id !== id));
        }, 300);
      }, 2200);
    };
  }, []);

  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.fading ? 'fade-out' : ''}`}>
          {t.message}
        </div>
      ))}
    </div>
  );
}

export function showToast(message) {
  if (addToastFn) {
    addToastFn(message);
  }
}
