import Image from 'next/image';

export default function About() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>О нас</h1>
          <p>Познакомьтесь с нашей командой</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '50px', 
            alignItems: 'center' 
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '300px',
                height: '300px',
                borderRadius: '50%',
                background: 'var(--primary)',
                margin: '0 auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '120px',
                color: '#fff',
              }}>
                👨‍💻
              </div>
              <h2 style={{ marginTop: '20px', fontSize: '28px' }}>Руслан</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '18px' }}>
                Основатель и веб-дизайнер
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: '32px', marginBottom: '20px' }}>
                Привет! Я Руслан
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '18px' }}>
                Я создаю современные и эффективные веб-сайты, которые помогают бизнесу расти.
                Моя цель — не просто сделать красивый сайт, а создать инструмент,
                который приносит реальные результаты.
              </p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '18px' }}>
                Каждый проект для меня — это возможность создать что-то уникальное
                и полезное для клиента.
              </p>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '10px', fontSize: '18px' }}>
                  ✅ Веб-дизайн и разработка
                </li>
                <li style={{ marginBottom: '10px', fontSize: '18px' }}>
                  ✅ Создание сайтов под ключ
                </li>
                <li style={{ marginBottom: '10px', fontSize: '18px' }}>
                  ✅ Поддержка и развитие проектов
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="section__title">Почему выбирают меня</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(3, 1fr)', 
            gap: '25px',
            marginTop: '40px',
          }}>
            <div style={{ 
              background: 'var(--bg)', 
              padding: '30px', 
              borderRadius: '15px',
              textAlign: 'center',
              border: '1px solid var(--border)',
            }}>
              <div style={{ fontSize: '50px', marginBottom: '15px' }}>🎯</div>
              <h3 style={{ marginBottom: '10px' }}>Индивидуальный подход</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Каждый проект уникален, я учитываю все пожелания клиента
              </p>
            </div>
            <div style={{ 
              background: 'var(--bg)', 
              padding: '30px', 
              borderRadius: '15px',
              textAlign: 'center',
              border: '1px solid var(--border)',
            }}>
              <div style={{ fontSize: '50px', marginBottom: '15px' }}>⚡</div>
              <h3 style={{ marginBottom: '10px' }}>Быстрые сроки</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Выполняю работу точно в срок, без задержек
              </p>
            </div>
            <div style={{ 
              background: 'var(--bg)', 
              padding: '30px', 
              borderRadius: '15px',
              textAlign: 'center',
              border: '1px solid var(--border)',
            }}>
              <div style={{ fontSize: '50px', marginBottom: '15px' }}>💎</div>
              <h3 style={{ marginBottom: '10px' }}>Качество</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Современные технологии и лучшие практики разработки
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <h2>Готовы создать проект вместе?</h2>
          <p>Свяжитесь со мной, и обсудим вашу идею</p>
          <a href="/contact" className="btn btn--light btn--large">
            Связаться
          </a>
        </div>
      </section>
    </>
  );
}
