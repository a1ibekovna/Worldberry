import { useState } from 'react';
import emailjs from '@emailjs/browser';

function Checkout({ cart, onClose, onSuccess }) {

  function formatCardNumber(value) {
    const digits = value.replace(/\D/g, '');
    const groups = digits.match(/.{1,4}/g) || [];
    return groups.join(' ').substring(0, 19);
  }

  function formatExpiry(value) {
    const digits = value.replace(/\D/g, '');
    if (digits.length >= 2) {
      return digits.substring(0, 2) + '/' + digits.substring(2, 4);
    }
    return digits.substring(0, 4);
  }

  const [formData, setFormData] = useState({
    name: '', phone: '', email: '',
    city: '', address: '', apartment: '',
    deliveryType: 'delivery',
    cardNumber: '', cardName: '', cardExpiry: '', cardCvv: '',
    paymentType: 'card', comment: '',
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);

  function handleChange(field, value) {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  }

  function validateStep(stepNumber) {
    let currentErrors = {};

    if (stepNumber === 1) {
      if (!formData.name.trim()) currentErrors.name = 'Введите имя';
      if (!formData.phone.trim()) currentErrors.phone = 'Введите телефон';
      if (!formData.email.includes('@')) currentErrors.email = 'Некорректный email';
    }

    if (stepNumber === 2 && formData.deliveryType === 'delivery') {
      if (!formData.city.trim()) currentErrors.city = 'Введите город';
      if (!formData.address.trim()) currentErrors.address = 'Введите адрес';
    }

    if (stepNumber === 3 && formData.paymentType === 'card') {
      if (formData.cardNumber.replace(/\s/g, '').length < 16) currentErrors.cardNumber = 'Нужно 16 цифр карты';
      if (!formData.cardName) currentErrors.cardName = 'Введите имя на карте';
      if (formData.cardCvv.length < 3) currentErrors.cardCvv = 'Введите 3 цифры CVV';
    }

    setErrors(currentErrors);
    return Object.keys(currentErrors).length === 0;
  }

  function goNextStep() {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryCost = formData.deliveryType === 'delivery' && total < 1000 ? 199 : 0;

  function handleSubmit() {
    if (!validateStep(3)) return;

    setIsLoading(true);

    const orderItems = cart
      .map(item => `${item.name} x${item.qty} — ${(item.price * item.qty).toLocaleString('ru-RU')} сом.`)
      .join('\n');

    const templateParamsShop = {
      customer_name:    formData.name,
      customer_phone:   formData.phone,
      customer_email:   formData.email,
      delivery_type:    formData.deliveryType === 'delivery' ? 'Курьер' : 'Самовывоз',
      delivery_address: formData.deliveryType === 'delivery'
        ? `${formData.city}, ${formData.address}, кв. ${formData.apartment}`
        : 'Самовывоз',
      payment_type:     formData.paymentType === 'card' ? 'Банковская карта' : 'Наличными',
      comment:          formData.comment || 'Нет',
      order_items:      orderItems,
      total:            `${(total + deliveryCost).toLocaleString('ru-RU')} сом.`,
    };

    // Письмо покупателю — подтверждение заказа
    const templateParamsCustomer = {
      to_email:         formData.email,
      customer_name:    formData.name,
      customer_phone:   formData.phone,
      delivery_type:    formData.deliveryType === 'delivery' ? 'Курьер' : 'Самовывоз',
      delivery_address: formData.deliveryType === 'delivery'
        ? `${formData.city}, ${formData.address}, кв. ${formData.apartment}`
        : 'г. Бишкек, ул. Ягодная 1, пн–вс 8:00–18:00',
      payment_type:     formData.paymentType === 'card' ? 'Банковская карта' : 'Наличными',
      comment:          formData.comment || 'Нет',
      order_items:      orderItems,
      total:            `${(total + deliveryCost).toLocaleString('ru-RU')} сом.`,
    };

    // Отправляем оба письма параллельно
    Promise.all([
      emailjs.send(
        'service_9nmf8mq',
        'template_u46bcno',
        templateParamsShop,
        'C8_nBmfE9VUzaqxd2'
      ),
      emailjs.send(
        'service_9nmf8mq',
        'template_customer_confirm',
        templateParamsCustomer,
        'C8_nBmfE9VUzaqxd2'
      ),
    ])
      .then(() => {
        setIsLoading(false);
        onSuccess();
      })
      .catch((error) => {
        setIsLoading(false);
        alert('Ошибка отправки заказа. Попробуйте ещё раз.');
        console.error('EmailJS error:', error);
      });
  }

  return (
    <div className="checkout-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="checkout-modal">

        <div className="checkout-header">
          <h2 className="checkout-title">Оформление заказа</h2>
          <button className="checkout-close" onClick={onClose}>✕</button>
        </div>

        <div className="checkout-steps">
          <div className={`checkout-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'done' : ''}`}>
            <span className="step-num">1</span>
            <span className="step-label">Личные данные</span>
          </div>
          <div className="step-line"></div>
          <div className={`checkout-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'done' : ''}`}>
            <span className="step-num">2</span>
            <span className="step-label">Доставка</span>
          </div>
          <div className="step-line"></div>
          <div className={`checkout-step ${step >= 3 ? 'active' : ''}`}>
            <span className="step-num">3</span>
            <span className="step-label">Оплата</span>
          </div>
        </div>

        <div className="checkout-body">
          <div className="checkout-form">

            {step === 1 && (
              <div className="form-section">
                <h3 className="form-section-title">Личные данные</h3>

                <div className="form-group">
                  <label className="form-label">Имя и фамилия *</label>
                  <input
                    type="text"
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                    placeholder="Клубника Ягодович"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Номер телефона *</label>
                  <input
                    type="tel"
                    className={`form-input ${errors.phone ? 'input-error' : ''}`}
                    placeholder="+996220169188"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                  />
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    className={`form-input ${errors.email ? 'input-error' : ''}`}
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                  <span className="form-hint">На этот адрес придёт подтверждение заказа</span>
                </div>

                <div className="form-group">
                  <label className="form-label">Комментарий к заказу</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Например: позвонить за 30 минут"
                    value={formData.comment}
                    onChange={(e) => handleChange('comment', e.target.value)}
                    rows={3}
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="form-section">
                <h3 className="form-section-title">Способ доставки</h3>

                <div className="delivery-options">
                  <label className={`delivery-option ${formData.deliveryType === 'delivery' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="delivery"
                      value="delivery"
                      checked={formData.deliveryType === 'delivery'}
                      onChange={() => handleChange('deliveryType', 'delivery')}
                    />
                    <div className="delivery-option-info">
                      <span className="delivery-option-title">Доставка курьером</span>
                      <span className="delivery-option-desc">1–2 дня, от 199 сом. (бесплатно от 1499 сом.)</span>
                    </div>
                  </label>

                  <label className={`delivery-option ${formData.deliveryType === 'pickup' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="delivery"
                      value="pickup"
                      checked={formData.deliveryType === 'pickup'}
                      onChange={() => handleChange('deliveryType', 'pickup')}
                    />
                    <div className="delivery-option-info">
                      <span className="delivery-option-title">Самовывоз</span>
                      <span className="delivery-option-desc">Бесплатно, ул. Ягодная 1, пн–вс 8:00–18:00</span>
                    </div>
                  </label>
                </div>

                {formData.deliveryType === 'delivery' && (
                  <>
                    <div className="form-group">
                      <label className="form-label">Город *</label>
                      <input
                        type="text"
                        className={`form-input ${errors.city ? 'input-error' : ''}`}
                        placeholder="Бишкек"
                        value={formData.city}
                        onChange={(e) => handleChange('city', e.target.value)}
                      />
                      {errors.city && <span className="error-text">{errors.city}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Улица и дом *</label>
                      <input
                        type="text"
                        className={`form-input ${errors.address ? 'input-error' : ''}`}
                        placeholder="ул. 7 Апреля, д. 3"
                        value={formData.address}
                        onChange={(e) => handleChange('address', e.target.value)}
                      />
                      {errors.address && <span className="error-text">{errors.address}</span>}
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Квартира</label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="42"
                          value={formData.apartment}
                          onChange={(e) => handleChange('apartment', e.target.value)}
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="form-section">
                <h3 className="form-section-title">Способ оплаты</h3>

                <div className="payment-options">
                  <label className={`payment-option ${formData.paymentType === 'card' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={formData.paymentType === 'card'}
                      onChange={() => handleChange('paymentType', 'card')}
                    />
                    <span>Банковская карта</span>
                  </label>

                  <label className={`payment-option ${formData.paymentType === 'cash' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="cash"
                      checked={formData.paymentType === 'cash'}
                      onChange={() => handleChange('paymentType', 'cash')}
                    />
                    <span>Наличными курьеру</span>
                  </label>
                </div>

                {formData.paymentType === 'card' && (
                  <div className="card-form">
                    <div className="form-group">
                      <label className="form-label">Номер карты *</label>
                      <input
                        type="text"
                        className={`form-input card-input ${errors.cardNumber ? 'input-error' : ''}`}
                        placeholder="0000 0000 0000 0000"
                        value={formData.cardNumber}
                        maxLength={19}
                        onChange={(e) => handleChange('cardNumber', formatCardNumber(e.target.value))}
                      />
                      {errors.cardNumber && <span className="error-text">{errors.cardNumber}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Имя держателя карты *</label>
                      <input
                        type="text"
                        className={`form-input ${errors.cardName ? 'input-error' : ''}`}
                        placeholder="Клубника Ягодович"
                        value={formData.cardName}
                        onChange={(e) => handleChange('cardName', e.target.value.toUpperCase())}
                      />
                      {errors.cardName && <span className="error-text">{errors.cardName}</span>}
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Срок действия *</label>
                        <input
                          type="text"
                          className={`form-input ${errors.cardExpiry ? 'input-error' : ''}`}
                          placeholder="MM/YY"
                          value={formData.cardExpiry}
                          maxLength={5}
                          onChange={(e) => handleChange('cardExpiry', formatExpiry(e.target.value))}
                        />
                        {errors.cardExpiry && <span className="error-text">{errors.cardExpiry}</span>}
                      </div>

                      <div className="form-group">
                        <label className="form-label">CVV *</label>
                        <input
                          type="password"
                          className={`form-input ${errors.cardCvv ? 'input-error' : ''}`}
                          placeholder="123"
                          value={formData.cardCvv}
                          maxLength={3}
                          onChange={(e) => handleChange('cardCvv', e.target.value.replace(/\D/g, ''))}
                        />
                        {errors.cardCvv && <span className="error-text">{errors.cardCvv}</span>}
                      </div>
                    </div>

                    <p className="card-secure-note">
                      Оплата защищена шифрованием SSL. Данные карты не сохраняются.
                    </p>
                  </div>
                )}

                {formData.paymentType === 'cash' && (
                  <p className="cash-note">
                    Оплата наличными при получении. Подготовьте точную сумму.
                  </p>
                )}
              </div>
            )}

            <div className="checkout-nav">
              {step > 1 && (
                <button className="btn-back" onClick={() => setStep(step - 1)}>
                  Назад
                </button>
              )}
              {step < 3 && (
                <button className="btn-next" onClick={goNextStep}>
                  Далее
                </button>
              )}
              {step === 3 && (
                <button
                  className="btn-order"
                  onClick={handleSubmit}
                  disabled={isLoading}
                >
                  {isLoading ? 'Оформляем заказ...' : `Оплатить ${(total + deliveryCost).toLocaleString('ru-RU')} сом.`}
                </button>
              )}
            </div>
          </div>

          <div className="checkout-summary">
            <h3 className="summary-title">Ваш заказ</h3>

            <div className="summary-items">
              {cart.map(item => (
                <div key={item.id} className="summary-item">
                  <img src={item.image} alt={item.name} className="summary-item-img" />
                  <div className="summary-item-info">
                    <span className="summary-item-name">{item.name}</span>
                    <span className="summary-item-qty">{item.qty} шт.</span>
                  </div>
                  <span className="summary-item-price">
                    {(item.price * item.qty).toLocaleString('ru-RU')} сом.
                  </span>
                </div>
              ))}
            </div>

            <div className="summary-totals">
              <div className="summary-row">
                <span>Товары</span>
                <span>{total.toLocaleString('ru-RU')} сом.</span>
              </div>
              <div className="summary-row">
                <span>Доставка</span>
                <span>{deliveryCost === 0 ? 'Бесплатно' : `${deliveryCost} сом.`}</span>
              </div>
              <div className="summary-row summary-total-row">
                <span>Итого</span>
                <span>{(total + deliveryCost).toLocaleString('ru-RU')} сом.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
