import React, { useState } from 'react';
import { MenuItem, Mode, OrderItem } from '../types';
import { menuItems, categories } from '../data/menuItems';
import './MenuScreen.css';

interface MenuScreenProps {
  mode: Mode;
  onSelectItem: (item: MenuItem) => void;
  onBack: () => void;
  onSwitchMode: (mode: Mode) => void;
  order: OrderItem[];
}

export const MenuScreen: React.FC<MenuScreenProps> = ({
  mode,
  onSelectItem,
  onBack,
  onSwitchMode,
  order
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Burgers');
  
  const filteredItems = menuItems.filter(item => item.category === selectedCategory);

  if (mode === 'accessibility') {
    return (
      <div className="menu-screen accessibility-menu">
        <div className="accessibility-header">
          <h1>What would you like to order?</h1>
          <p>Choose one item to continue</p>
        </div>

        <div className="accessibility-items">
          {filteredItems.slice(0, 3).map(item => (
            <button
              key={item.id}
              className="accessibility-item-button"
              onClick={() => onSelectItem(item)}
              aria-label={`${item.name} - $${item.price.toFixed(2)}`}
            >
              <div className="accessibility-item-image">{item.image}</div>
              <div className="accessibility-item-name">{item.name}</div>
              <div className="accessibility-item-price">${item.price.toFixed(2)}</div>
            </button>
          ))}
        </div>

        <div className="accessibility-navigation">
          <button className="nav-button" onClick={() => onBack()}>
            Back to Mode Selection
          </button>
          <button className="nav-button" onClick={() => onSwitchMode('standard')}>
            Switch to Standard Mode
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="menu-screen">
      {/* Header */}
      <div className="menu-header">
        <div className="header-left">
          <h1>Menu</h1>
          <p>Select items to order</p>
        </div>
        <div className="header-right">
          <button className="mode-switch-btn" onClick={() => onSwitchMode('accessibility')}>
            🔄 Switch to Accessibility Mode
          </button>
          <button className="back-btn" onClick={() => onBack()}>
            ← Back
          </button>
        </div>
      </div>

      <div className="menu-container">
        {/* Left Sidebar - Categories */}
        <div className="category-sidebar">
          <h3>Categories</h3>
          <div className="category-list">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content - Food Grid */}
        <div className="menu-grid-container">
          <h2 className="category-title">{selectedCategory}</h2>
          <div className="food-grid">
            {filteredItems.map(item => (
              <div
                key={item.id}
                className="food-card"
                onClick={() => onSelectItem(item)}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onSelectItem(item);
                  }
                }}
              >
                <div className="food-image">{item.image}</div>
                <div className="food-info">
                  <h3 className="food-name">{item.name}</h3>
                  <p className="food-price">${item.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Order Summary Badge */}
      {order.length > 0 && (
        <div className="order-badge">
          <span className="badge-count">{order.length}</span>
          <span className="badge-text">items in cart</span>
        </div>
      )}
    </div>
  );
};
