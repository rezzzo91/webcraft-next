export default function About() {
  return (
    <section className="page-header">
      <div className="container">
        <h1>О нас</h1>
        <img 
          src="/images/RusDes.jpg" 
          alt="Руслан"
          style={{
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            objectFit: 'cover',
            margin: '20px auto',
            display: 'block',
          }}
        />
        <h2>Руслан</h2>
        <p>Основатель и веб-дизайнер</p>
      </div>
    </section>
  );
}
