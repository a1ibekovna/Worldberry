import { useState, useEffect, useRef } from 'react';
import { berries, discounts } from './data/berries.js';
import BerryCard from './components/BerryCard.jsx';
import Cart from './components/Cart.jsx';
import Checkout from './components/Checkout.jsx';
import AboutPage from './components/AboutPage.jsx';
import { ToastContainer, showToast } from './components/Toast.jsx';
import yagody from "./images/yagody.png";
import straw from "./images/straw.jpg";

const FILTERS = [
  { key: 'all', label: 'Все ягоды' },
  { key: 'popular', label: 'Популярные' },
  { key: 'sale', label: 'Со скидкой' },
  { key: 'forest', label: 'Лесные' },
];

function loadCart() {
  try {
    const saved = localStorage.getItem('wb_cart');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function App() {
  const [cart, setCart] = useState(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderDone, setOrderDone] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const [page, setPage] = useState('home');

  const catalogRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('wb_cart', JSON.stringify(cart));
  }, [cart]);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const filteredBerries = berries.filter(berry => {
    const matchSearch = berry.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || berry.category === filter;
    return matchSearch && matchFilter;
  });

  function handleAddToCart(berry) {
    setCart(prev => {
      const existingItem = prev.find(item => item.id === berry.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === berry.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...berry, qty: 1 }];
    });
    showToast(berry.name + ' добавлена в корзину');
  }

  function handleUpdateQty(id, newQty) {
    if (newQty <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCart(prev => prev.map(item => item.id === id ? { ...item, qty: newQty } : item));
  }

  function handleRemoveItem(id) {
    setCart(prev => prev.filter(item => item.id !== id));
    showToast('Товар удалён из корзины');
  }

  function handleGoToCheckout() {
    setCartOpen(false);
    setCheckoutOpen(true);
  }

  function handleOrderSuccess() {
    setCart([]);
    setCheckoutOpen(false);
    setOrderDone(true);
  }

  function scrollToCatalog() {
    setPage('home');
    setTimeout(() => {
      catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }

  function goHome() {
    setPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goAbout() {
    setPage('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <div className="logo" onClick={goHome}>
            <span className="logo-text">World<span>Berry</span></span>
          </div>

          <nav className="header-nav">
            <button
              className={`nav-btn ${page === 'home' ? 'nav-btn-active' : ''}`}
              onClick={goHome}
            >
              Главная
            </button>
            <button className="nav-btn" onClick={scrollToCatalog}>
              Каталог
            </button>
            <button
              className={`nav-btn ${page === 'about' ? 'nav-btn-active' : ''}`}
              onClick={goAbout}
            >
              О нас
            </button>
          </nav>

          <button className="cart-btn" onClick={() => setCartOpen(true)}>
            <span className="cart-btn-label">Корзина</span>
            {totalItems > 0 && (
              <span className="cart-count">{totalItems}</span>
            )}
          </button>
        </div>
      </header>
      <nav class="bottom-nav">
        <a class="bottom-nav-item" onClick={goHome}>
          <span class="bottom-nav-label active">Главная</span>
        </a>
        <a class="bottom-nav-item" onClick={scrollToCatalog}>
          <span class="bottom-nav-label ">Каталог</span>
        </a>
        <a class="bottom-nav-item" onClick={goAbout}>
          <span class="bottom-nav-label">О нас</span>
        </a>
      </nav>

      {page === 'about' && (
        <main className="page">
          <AboutPage />
        </main>
      )}

      {page === 'home' && (
        <>
          <div className="search-wrap">
            <div className="search-inner">
              <input
                type="text"
                className="search-input"
                placeholder="Найти ягоду..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button className="search-clear" onClick={() => setSearch('')}>
                  Очистить
                </button>
              )}
            </div>
          </div>

          <main className="page">

            {!search && (
              <section className="hero">
                <div className="hero-content">
                  <span className="hero-tag">Свежие ягоды</span>
                  <h1 className="hero-title">
                    Мир ягод прямо<br />к вашему столу
                  </h1>
                  <p className="hero-subtitle">
                    Отборные свежие ягоды из садов Чуйской долины Кыргызстана.
                    Доставим в день заказа — вкус природы без лишних усилий.
                  </p>
                  <button className="hero-btn" onClick={scrollToCatalog}>
                    Перейти в каталог
                  </button>
                </div>
                <div className="hero-images">
                  <img src={yagody} alt="ягоды" className="hero-img hero-img-main" />
                </div>
              </section>
            )}

            {!search && (
              <section className="discounts-section">
                <div className="section-header">
                  <h2 className="section-title">Специально для вас</h2>
                </div>
                <div className="discounts-list">
                  {discounts.map(discount => (
                    <div
                      key={discount.id}
                      className="discount-card"
                      style={{ background: discount.bg }}
                    >
                      <img
                        src={discount.image}
                        alt={discount.title}
                        className="discount-img"
                      />
                      <div className="discount-info">
                        <h3 style={{ color: discount.color }}>{discount.title}</h3>
                        <p>{discount.subtitle}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="catalog-section" ref={catalogRef}>
              <div className="section-header">
                <h2 className="section-title">
                  {search
                    ? `Результаты поиска: "${search}" — ${filteredBerries.length} шт.`
                    : 'Каталог ягод'
                  }
                </h2>
              </div>

              {!search && (
                <div className="filters">
                  {FILTERS.map(f => (
                    <button
                      key={f.key}
                      className={`filter-btn ${filter === f.key ? 'active' : ''}`}
                      onClick={() => setFilter(f.key)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="berries-wrap">
                {filteredBerries.length > 0 ? (
                  filteredBerries.map(berry => (
                    <BerryCard
                      key={berry.id}
                      berry={berry}
                      onAdd={handleAddToCart}
                    />
                  ))
                ) : (
                  <div className="empty-state">
                    <img src={straw} alt="не найдено" className="empty-img" />
                    <h3>Ничего не найдено</h3>
                    <p>Попробуйте другое название ягоды</p>
                  </div>
                )}
              </div>
            </section>
          </main>
        </>
      )}

      <footer className="footer">
        <div className="footer-inner">

          <div className="footer-col footer-col-brand">
            <div className="footer-logo">World<span>Berry</span></div>
            <p className="footer-desc">
              Свежие ягоды из Чуйской долины Кыргызстана.
              Выращиваем сами, доставляем быстро. С 2018 года.
            </p>
            <div className="footer-socials">
              <a href="https://wa.me/996228905699" target="_blank" className="footer-social">WhatsApp</a>
              <a href="https://t.me/yagodatmn" target="_blank" rel="noopener noreferrer" className="footer-social">Telegram</a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">WorldBerry</h4>
            <div className="footer-links">
              <button className="footer-link" onClick={goHome}>Главная</button>
              <button className="footer-link" onClick={scrollToCatalog}>Каталог</button>
              <button className="footer-link" onClick={goAbout}>О компании</button>
              <button className="footer-link" onClick={goAbout}>Контакты</button>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Контакты</h4>
            <div className="footer-links">
              <span className="footer-link-text">Номер: +996 220 169 188</span>
              <span className="footer-link-text">Почта: hello@worldberry.kg</span>
              <span className="footer-link-text">Адрес: ул. Ягодная 1, Бишкек</span>
              <span className="footer-link-text">Время: Пн–Вс 8:00–18:00</span>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <span>© 2026 <strong>WorldBerry</strong>. Все права защищены.</span>
          <span>Выращено в Кыргызстане 🇰🇬</span>
        </div>
      </footer>

      {cartOpen && (
        <Cart
          cart={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemoveItem}
          onCheckout={handleGoToCheckout}
        />
      )}

      {checkoutOpen && (
        <Checkout
          cart={cart}
          onClose={() => setCheckoutOpen(false)}
          onSuccess={handleOrderSuccess}
        />
      )}

      {orderDone && (
        <div className="order-modal" onClick={() => setOrderDone(false)}>
          <div className="order-card" onClick={(e) => e.stopPropagation()}>
            <img src={straw} alt="успех" className="order-img" />
            <h2>Заказ оформлен!</h2>
            <p>
              Спасибо за покупку! Ваши ягоды уже готовятся к доставке.
              Детали заказа придут в Telegram от @WorldBerry_bot.
            </p>
            <button className="order-close-btn" onClick={() => setOrderDone(false)}>
              Отлично!
            </button>
          </div>
        </div>
      )}

      <ToastContainer />
    </>
  );
}

export default App;