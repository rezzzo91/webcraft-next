'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Пожалуйста, заполните все обязательные поля.');
      return;
    }
    setStatus('Спасибо! Ваша заявка отправлена.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Контакты</h1>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px' }}>
          <div>
            <h2>Свяжитесь с нами</h2>
            <ul style={{ marginTop: '20px' }}>
              <li style={{ marginBottom: '15px' }}>📞 +7 (999) 123-45-67</li>
              <li style={{ marginBottom: '15px' }}>✉️ info@webcraft.ru</li>
              <li style={{ marginBottom: '15px' }}>📍 г. Москва, ул. Примерная, 1</li>
              <li style={{ marginBottom: '15px' }}>🕐 Пн–Пт: 9:00–19:00</li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} style={{ background: 'var(--bg-secondary)', padding: '30px', borderRadius: '15px' }}>
            <h3 style={{ marginBottom: '20px' }}>Оставить заявку</h3>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Имя *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}
                required
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}
                required
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Сообщение *</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}
                rows="4"
                required
              />
            </div>
            <button type="submit" className="btn btn--primary btn--large">
              Отправить
            </button>
            {status && <p style={{ marginTop: '15px', textAlign: 'center', color: status.includes('Спасибо') ? 'green' : 'red' }}>{status}</p>}
          </form>
        </div>
      </section>
    </>
  );
}