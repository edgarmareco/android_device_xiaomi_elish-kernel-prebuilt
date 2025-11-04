import React from 'react';
import MenuCard from './MenuCard';

const MenuGrid = ({ items, onAddToCart }) => {
  if (items.length === 0) {
    return (
      <div className="no-results">
        <span className="no-results-icon">😕</span>
        <h3>No se encontraron resultados</h3>
        <p>Intenta con otra búsqueda o categoría</p>
      </div>
    );
  }

  return (
    <div className="menu-grid">
      {items.map(item => (
        <MenuCard
          key={item.id}
          item={item}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
};

export default MenuGrid;
