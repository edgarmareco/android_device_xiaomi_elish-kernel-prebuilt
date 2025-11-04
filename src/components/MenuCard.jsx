import React from 'react';

const MenuCard = ({ item, onAddToCart }) => {
  return (
    <div className="menu-card">
      <div className="menu-card-header">
        <span className="menu-card-icon">{item.image}</span>
        <span className="menu-card-calories">{item.calories} cal</span>
      </div>

      <div className="menu-card-body">
        <h3 className="menu-card-title">{item.name}</h3>
        <p className="menu-card-description">{item.description}</p>

        <div className="menu-card-tags">
          {item.tags.slice(0, 3).map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>
      </div>

      <div className="menu-card-footer">
        <span className="menu-card-price">${item.price.toFixed(2)}</span>
        <button
          className="add-to-cart-btn"
          onClick={() => onAddToCart(item)}
        >
          Agregar +
        </button>
      </div>
    </div>
  );
};

export default MenuCard;
