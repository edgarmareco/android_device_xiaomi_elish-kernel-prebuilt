import React from 'react';

const Header = ({ cartCount }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">🥗</span>
            <h1>Healthy Food</h1>
          </div>
          <nav className="nav">
            <button className="cart-button">
              🛒 Carrito ({cartCount})
            </button>
          </nav>
        </div>
        <p className="tagline">Más de 100 opciones saludables para tu bienestar</p>
      </div>
    </header>
  );
};

export default Header;
