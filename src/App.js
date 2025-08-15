import React from 'react';
import './App.css';

const showcaseItems = [
  {
    id: 1,
    title: 'Splenty',
    description: 'Top #1. \nLa imagen es su cara',
    type: 'image',
    src: 'https://tinyurl.com/2s44e4ap',
  },
  {
    id: 2,
    title: 'Peloraje',
    description: 'Top #2 por siempre',
    type: 'image',
    src: '/images/peloraje.webp', 
  },
  {
    id: 3,
    title: 'Stunna',
    description: 'Top #3 \n "Queres ser amigos en la vida real?"',
    type: 'video',
    src: '/videos/this_is_tomyo_ishibashi.mp4',
  },
];

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>OPY HALL OF FAME </h1>
        <p>Top 3 petes de OPY</p>
      </header>
      <div className="spacer"></div> {/* Dead space after header */}
      <main className="showcase-grid">
        {showcaseItems.map(item => (
          <div key={item.id} className="showcase-card">
            {item.type === 'image' ? (
              <img src={item.src} alt={item.title} />
            ) : (
              <video
                width="100%"
                height="200"
                src={item.src}
                controls
                title={item.title}
              >
                Your browser does not support the video tag.
              </video>
            )}
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </div>
        ))}
      </main>
      <div className="spacer"></div> {/* Dead space after grid */}
      <section className="honorable-mention">
        <h2>Honorable Mention</h2>
        <p>Gerson "baatyy" Parra</p>
        <img 
          src="/images/silla.jpg" 
          alt="Honorable Mention Banner" 
          className="banner-image" 
        />
      </section>
      <div className="spacer"></div> {/* Little space before Discord logo */}
      <footer className="Discord">
        <a href="https://discord.gg/nHgPrcBGVd" target="_blank" rel="noopener noreferrer">
          <img 
            src="/images/opy_logo.png" 
            alt="Join our Discord" 
            className="discord-logo" 
          />
        </a>
      </footer>
    </div>
  );
}

export default App;