import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import SearchBar from './components/SearchBar';
import Stats from './components/Stats';
import MenuGrid from './components/MenuGrid';
import { menuItems, categories } from './data/menuData';
import './App.css';

function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);

  const filteredItems = useMemo(() => {
    let filtered = menuItems;

    // Filtrar por categoría
    if (activeCategory !== 'all') {
      filtered = filtered.filter(item => item.category === activeCategory);
    }

    // Filtrar por término de búsqueda
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term) ||
        item.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }

    return filtered;
  }, [activeCategory, searchTerm]);

  const handleAddToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });

    // Mostrar notificación simple
    showNotification(`${item.name} agregado al carrito`);
  };

  const showNotification = (message) => {
    // Implementación simple de notificación
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.classList.add('show');
    }, 10);

    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 2000);
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app">
      <Header cartCount={totalCartItems} />
      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      <Stats
        totalItems={menuItems.length}
        filteredCount={filteredItems.length}
      />
      <main className="main-content">
        <div className="container">
          <MenuGrid
            items={filteredItems}
            onAddToCart={handleAddToCart}
          />
        </div>
      </main>
      <footer className="footer">
        <div className="container">
          <p>© 2024 Healthy Food - Comida saludable para tu bienestar</p>
          <p className="footer-stats">
            {menuItems.length} opciones saludables disponibles
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
