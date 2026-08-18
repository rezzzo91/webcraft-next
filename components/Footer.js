import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__col">
          <Link href="/" className="logo">
            WebCraft
          </Link>
          <p>Веб-студия полного цикла. Создаём сайты с 2012 года.</p>
          <div className="socials">
            <a href="#" aria-label="Telegram">📱</a>
            <a href="#" aria-label="VK">💬</a>
            <a href="#" aria-label="YouTube">▶️</a>
          </div>
        </div>
        <div className="footer__col">
          <h4>Навигация</h4>
          <ul>
            <li><Link href="/">Главная</Link></li>
            <li><Link href="/services">Услуги</Link></li>
            <li><Link href="/portfolio">Портфолио</Link></li>
            <li><Link href="/about">О нас</Link></li>
            <li><Link href="/blog">Блог</Link></li>
            <li><Link href="/contact">Контакты</Link></li>
          </ul>
        </div>
        <div className="footer__col">
          <h4>Контакты</h4>
          <ul>
            <li>📞 +7 (999) 123-45-67</li>
            <li>✉️ info@webcraft.ru</li>
            <li>📍 г. Москва, ул. Примерная, 1</li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <p>© 2025 WebCraft. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}