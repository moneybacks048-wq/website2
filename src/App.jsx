import React from 'react';
import profileImage from './1.jpg';
import backgroundImage from './2.jpg';

function App() {
  const person = {
    name: 'brad russell simpson',
    title: 'work as flooring and after work as sissy whore 2 person',
    location: '20 Victoria St, Bunbury WA 6230, Australia',
    bio: '37 old please if you are from same area please contact me for free sissy blowjob i love men im the older son of my family but after work i love make other men happy ',
    email: 'simmolord@gmail.com',
    phone: '+610415338882',
    abn: '52 701 812 83',
    socials: [
      { label: 'Twitter', url: 'https://x.com/bradsimpson200?lang=ar' },
      { label: 'Instagram', url: 'https://instagram.com' },
      { label: 'LinkedIn', url: 'https://linkedin.com' },
      { label: 'Portfolio', url: 'https://example.com' },
    ],
    photos: [
      { id: 1, alt: 'after work i do my full makeup and dress up as a sissy whore', src: profileImage },
      { id: 2, alt: 'i was going to work act like man in my work in fornt of my co worker ', src: './src/2.jpg' },
      { id: 3, alt: 'Landscape during golden hour', src: './src/3.jpg' },
      { id: 4, alt: 'my fake tites is great i hope my family know', src: './src/4.jpg' },
      { id: 5, alt: 'you love my cock sucker tattos ?', src: './src/5.jpg' },
      { id: 6, alt: 'my new id for night blowjob for men work', src: './src/6.jpg' },
    ],
  };

  return (
    <div className="page" style={{ '--bg-image': `url(${backgroundImage})` }}>
      <header className="hero">
        <div className="hero__profile">
          <div className="hero__avatar">
            <img
              src={profileImage}
              alt={`${person.name} portrait`}
            />
          </div>
          <div className="hero__text">
            <h1>{person.name}</h1>
            <p className="hero__title">{person.title}</p>
            <p className="hero__location">{person.location}</p>
            <p className="hero__email">
              <a href={`mailto:${person.email}`}>{person.email}</a>
            </p>
            <p className="hero__bio">{person.bio}</p>
            <div className="hero__actions">
              <a href={`mailto:${person.email}`} className="btn btn--primary">
                Contact Me
              </a>
              <a href="#gallery" className="btn btn--ghost">
                View Gallery
              </a>
            </div>
          </div>
        </div>
        <div className="hero__info">
          <div className="info-card">
            <h2>Contact</h2>
            <p>
              <strong>Email:</strong>{' '}
              <a href={`mailto:${person.email}`}>{person.email}</a>
            </p>
            <p>
              <strong>Phone:</strong> {person.phone}
            </p>
            <p>
              <strong>ABN:</strong> {person.abn}
            </p>
          </div>
          <div className="info-card">
            <h2>Social</h2>
            <ul className="social-list">
              {person.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.url} target="_blank" rel="noreferrer">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <main>
        <section id="gallery" className="section">
          <div className="section__header">
            <h2>Featured Photos</h2>
            <p>A selection of recent work across portraits, events, and travel.</p>
          </div>
          <div className="gallery">
            {person.photos.map((photo) => (
              <figure key={photo.id} className="gallery__item">
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <figcaption>{photo.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} {person.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

