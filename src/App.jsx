import { useState } from 'react';

const screens = ['Customer', 'Seller'];

export default function App() {
  const [activeScreen, setActiveScreen] = useState('Customer');

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="ATT Store home">
          <span className="brand-mark" aria-hidden="true">A</span>
          <span>ATT Store</span>
        </a>
        <span className="status-pill"><span aria-hidden="true" /> Store setup</span>
      </header>

      <section className="welcome">
        <p className="eyebrow">A simpler way to shop</p>
        <h1>Your next favorite<br />is just around the corner.</h1>
        <p className="intro">Browse the collection or sign in to manage your store.</p>
      </section>

      <nav className="screen-switch" aria-label="Choose a view">
        {screens.map((screen) => (
          <button
            className={activeScreen === screen ? 'switch-button active' : 'switch-button'}
            key={screen}
            onClick={() => setActiveScreen(screen)}
            type="button"
            aria-pressed={activeScreen === screen}
          >
            {screen}
          </button>
        ))}
      </nav>

      <section className="content-card" aria-live="polite">
        <div className="card-icon" aria-hidden="true">{activeScreen === 'Customer' ? '✦' : '↗'}</div>
        <p className="eyebrow">{activeScreen} view</p>
        <h2>{activeScreen === 'Customer' ? 'The storefront is taking shape.' : 'Your seller space starts here.'}</h2>
        <p className="card-copy">
          {activeScreen === 'Customer'
            ? 'Products will appear here once the store is set up.'
            : 'Seller registration and product management will be added after the secure storage design is in place.'}
        </p>
        <span className="coming-soon">Coming soon</span>
      </section>

      <footer className="footer">Made for a better mobile shopping experience.</footer>
    </main>
  );
}
