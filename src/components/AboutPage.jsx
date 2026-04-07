function AboutPage() {
    return (
        <div className="about-page">

            <div className="about-hero">
                <div className="about-hero-content">
                    <span className="hero-tag">С 2018 года</span>
                    <h1 className="about-title">
                        Мы выращиваем ягоды<br />с любовью к природе
                    </h1>
                    <p className="about-subtitle">
                        WorldBerry — семейная компания из Чуйской долины Кыргызстана.
                        Мы не просто продаём ягоды — мы сами их выращиваем.
                    </p>
                </div>
                <div className="about-hero-img">
                    <img
                        src="https://png.pngtree.com/png-vector/20250519/ourmid/pngtree-ripe-red-strawberries-cut-open-showing-seeds-sweet-juicy-fruit-png-image_16311116.png"
                        alt="image"
                    /></div>
            </div>

            <div className="about-section">
                <h2 className="about-section-title">Наша история</h2>
                <div className="about-cards">

                    <div className="about-card">
                        <div className="about-card-year">2018</div>
                        <div className="about-card-text">
                            <h3>Всё началось с одного поля</h3>
                            <p>
                                Основатель компании Айбек Базарчиев начал выращивать клубнику
                                на небольшом участке в Кеминском районе Чуйской области.
                                Первый урожай разошёлся за один день на местном рынке —
                                и это подтолкнуло к большой идее.
                            </p>
                        </div>
                    </div>

                    <div className="about-card">
                        <div className="about-card-year">2020</div>
                        <div className="about-card-text">
                            <h3>Расширение садов</h3>
                            <p>
                                К команде присоединились местные фермеры из сёл Кант и Токмок.
                                Площадь плантаций выросла до 12 гектаров. Добавились малина,
                                смородина и голубика. Появилась своя система полива без химикатов.
                            </p>
                        </div>
                    </div>

                    <div className="about-card">
                        <div className="about-card-year">2022</div>
                        <div className="about-card-text">
                            <h3>Запуск доставки</h3>
                            <p>
                                Мы запустили онлайн-заказы и доставку по всему Бишкеку.
                                Свежие ягоды прямо с нашей фермы — без посредников.
                                От грядки до вашего стола за один день.
                            </p>
                        </div>
                    </div>

                    <div className="about-card">
                        <div className="about-card-year">2024</div>
                        <div className="about-card-text">
                            <h3>WorldBerry сегодня</h3>
                            <p>
                                В нашей команде 35 человек, плантации занимают 28 гектаров.
                                Мы поставляем ягоды в рестораны Бишкека, кондитерские и
                                частным покупателям. Каждый год — новые сорта и новые радости.
                            </p>
                        </div>
                    </div>

                </div>
            </div>

            <div className="about-section about-section-colored">
                <h2 className="about-section-title">Чем мы занимаемся</h2>
                <div className="about-features">

                    <div className="about-feature">
                        <h3>Выращиваем сами</h3>
                        <p>Все ягоды растут на наших полях в Чуйской долине. Никаких посредников — от земли прямо к вам.</p>
                    </div>

                    <div className="about-feature">
                        <h3>Без химии</h3>
                        <p>Мы не используем пестициды. Только натуральные методы — как делали наши деды.</p>
                    </div>

                    <div className="about-feature">
                        <h3>Свежесть гарантирована</h3>
                        <p>После сбора ягоды хранятся в холодильных камерах и доставляются в тот же день. Никакой заморозки.</p>
                    </div>

                    <div className="about-feature">
                        <h3>Чуйская долина</h3>
                        <p>Наши сады у подножия Тянь-Шаня. Чистый воздух, горная вода и плодородная почва — лучшие условия.</p>
                    </div>

                    <div className="about-feature">
                        <h3>Местные рабочие места</h3>
                        <p>Мы даём работу жителям сёл Кант, Токмок и Кемин. 35 семей кормятся с нашей фермы.</p>
                    </div>

                    <div className="about-feature">
                        <h3>Оптовые поставки</h3>
                        <p>Поставляем ягоды в рестораны, кафе и кондитерские Бишкека. Для опта — отдельные условия.</p>
                    </div>

                </div>
            </div>

            <div className="about-section">
                <h2 className="about-section-title">WorldBerry в цифрах</h2>
                <div className="about-numbers">
                    <div className="about-number">
                        <span className="about-number-big">28</span>
                        <span className="about-number-label">гектаров плантаций</span>
                    </div>
                    <div className="about-number">
                        <span className="about-number-big">7</span>
                        <span className="about-number-label">видов ягод</span>
                    </div>
                    <div className="about-number">
                        <span className="about-number-big">35</span>
                        <span className="about-number-label">человек в команде</span>
                    </div>
                    <div className="about-number">
                        <span className="about-number-big">6</span>
                        <span className="about-number-label">лет на рынке</span>
                    </div>
                </div>
            </div>

            <div className="about-section about-section-colored">
                <h2 className="about-section-title">Наши контакты</h2>
                <div className="about-contacts">
                    <div className="about-contact-item">
                        <div>
                            <strong>Адрес фермы</strong>
                            <p>Кеминский район, Чуйская область, Кыргызстан</p>
                        </div>
                    </div>
                    <div className="about-contact-item">
                        <div>
                            <strong>Пункт самовывоза</strong>
                            <p>г. Бишкек, ул. Ягодная 1, пн–вс 8:00–18:00</p>
                        </div>
                    </div>
                    <div className="about-contact-item">
                        <div>
                            <strong>Телефон</strong>
                            <p>+996 220 169 188</p>
                        </div>
                    </div>
                    <div className="about-contact-item">
                        <div>
                            <strong>Email</strong>
                            <p>hello@worldberry.kg</p>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d93570.75523305178!2d74.39408504335941!3d42.871026799999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389ec977aa4e5d91%3A0xc80f1c6c4081e21a!2z0JfQtdC70LXQvdGL0Lkg0YHQsNC0!5e0!3m2!1sru!2skg!4v1774690902691!5m2!1sru!2skg"
                    width="100%"
                    height="450"
                    style={{ border:0, borderRadius: 15, display: 'block' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="WorldBerry Map"
                />
            </div>
        </div>
    );
}

export default AboutPage;