export default function Services() {
  const services = [
    {
      icon: '🌐',
      title: 'Лендинги',
      description: 'Продающие одностраничные сайты для рекламных кампаний и быстрого старта.',
      price: 'от 30 000 ₽',
      timeline: '1-2 недели',
      features: ['Анализ целевой аудитории', 'Продающий дизайн', 'Адаптивность', 'Аналитика'],
    },
    {
      icon: '🏢',
      title: 'Корпоративные сайты',
      description: 'Многостраничные сайты для компаний, которые хотят укрепить имидж.',
      price: 'от 80 000 ₽',
      timeline: '3-6 недель',
      features: ['Прототипы', 'Уникальный дизайн', 'CMS', 'SEO-оптимизация'],
    },
    {
      icon: '🛒',
      title: 'Интернет-магазины',
      description: 'E-commerce решения с корзиной, оплатой и интеграциями.',
      price: 'от 150 000 ₽',
      timeline: '1-3 месяца',
      features: ['Каталог товаров', 'Корзина', 'Онлайн-оплата', 'Интеграция с CRM'],
    },
    {
      icon: '📱',
      title: 'Веб-приложения',
      description: 'Сложные сервисы и порталы с индивидуальной логикой.',
      price: 'от 200 000 ₽',
      timeline: '2-6 месяцев',
      features: ['Архитектура', 'REST API', 'Авторизация', 'Тестирование'],
    },
  ];

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Наши услуги</h1>
          <p>Полный спектр услуг по созданию и развитию веб-проектов</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            {services.map((service) => (
              <div
                key={service.title}
                style={{
                  display: 'flex',
                  gap: '30px',
                  background: 'var(--bg-secondary)',
                  padding: '30px',
                  borderRadius: '15px',
                  border: '1px solid var(--border)',
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={{ fontSize: '50px', flexShrink: 0 }}>
                  {service.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <h2 style={{ fontSize: '24px', marginBottom: '10px' }}>
                    {service.title}
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '15px' }}>
                    {service.description}
                  </p>
                  <ul style={{ marginBottom: '20px', paddingLeft: 0, listStyle: 'none' }}>
                    {service.features.map((feature) => (
                      <li key={feature} style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ color: '#22c55e' }}>✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: '15px',
                      borderTop: '1px solid var(--border)',
                    }}
                  >
                    <strong style={{ fontSize: '22px', color: 'var(--primary)' }}>
                      {service.price}
                    </strong>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                      ⏱ {service.timeline}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <h2>Не нашли нужную услугу?</h2>
          <p>Расскажите о вашей задаче, и мы предложим оптимальное решение.</p>
          <a href="/contact" className="btn btn--light btn--large">
            Получить консультацию
          </a>
        </div>
      </section>
    </>
  );
}