'use client';

import { useState, useEffect } from 'react';

const testimonials = [
  {
    text: 'Отличная работа! Сайт получился именно таким, как мы хотели.',
    author: 'Анна Смирнова',
    position: 'Директор ООО «ТехноПлюс»',
    initials: 'АС',
  },
  {
    text: 'Всё работает чётко, поддержка отвечает мгновенно.',
    author: 'Игорь Петров',
    position: 'Основатель «StyleShop»',
    initials: 'ИП',
  },
  {
    text: 'Очень понравился подход: сначала аналитика, потом прототип.',
    author: 'Мария Иванова',
    position: 'Маркетолог',
    initials: 'МИ',
  },
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const testimonial = testimonials[current];

  return (
    <div className="slider">
      <div className="slide">
        <p className="slide__text">«{testimonial.text}»</p>
        <div className="slide__author">
          <div
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              background: 'var(--primary)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '18px',
              flexShrink: 0,
            }}
          >
            {testimonial.initials}
          </div>
          <div>
            <strong>{testimonial.author}</strong>
            <span>{testimonial.position}</span>
          </div>
        </div>
      </div>
      <div className="slider__dots">
        {testimonials.map((_, index) => (
          <button
            key={index}
            className={`slider__dot ${index === current ? 'active' : ''}`}
            onClick={() => setCurrent(index)}
            aria-label={`Слайд ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}