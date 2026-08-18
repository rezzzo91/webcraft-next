import Link from 'next/link';
import ServiceCard from '../components/ServiceCard';
import PortfolioItem from '../components/PortfolioItem';
import TestimonialSlider from '../components/TestimonialSlider';

export default function Home() {
  const services = [
    { icon: '🌐', title: 'Лендинги', description: 'Продающие одностраничные сайты.' },
    { icon: '🏢', title: 'Корпоративные сайты', description: 'Многостраничные сайты для бизнеса.' },
    { icon: '🛒', title: 'Интернет-магазины', description: 'E-commerce решения.' },
    { icon: '📱', title: 'Веб-приложения', description: 'Сложные сервисы.' },
  ];

  const projects = [
    { icon: '🛍️', category: 'Магазин', title: 'Fashion Store' },
    { icon: '⚖️', category: 'Корпоративный', title: 'Legal Partners' },
    { icon: '🎓', category: 'Лендинг', title: 'Digital Course' },
  ];

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="hero__badge">🚀 Веб-студия полного цикла</span>
            <h1 className="hero__title">
              Создаём сайты, которые <span>приносят прибыль</span>
            </h1>
            <p className="hero__text">
              Разрабатываем лендинги, корпоративные сайты и интернет-магазины.
            </p>
            <div className="hero__buttons">
              <Link href="/portfolio" className="btn btn--primary btn--large">
                Смотреть работы
              </Link>
              <Link href="/services" className="btn btn--outline btn--large">
                Узнать цены
              </Link>
            </div>
          </div>
          <div className="hero__image" style={{ textAlign: 'center', fontSize: '120px' }}>
            💻
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section__title">Наши услуги</h2>
          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section__title">Последние проекты</h2>
          <div className="portfolio-grid">
            {projects.map((project) => (
              <PortfolioItem key={project.title} {...project} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section__title">Отзывы клиентов</h2>
          <TestimonialSlider />
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <h2>Готовы начать проект?</h2>
          <Link href="/contact" className="btn btn--light btn--large">
            Связаться с нами
          </Link>
        </div>
      </section>
    </>
  );
}