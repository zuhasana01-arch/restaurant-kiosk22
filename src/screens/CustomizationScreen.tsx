import React, { useState } from 'react';
import { MenuItem, Mode } from '../types';
import './CustomizationScreen.css';

interface CustomizationScreenProps {
  item: MenuItem;
  mode: Mode;
  onAddToOrder: (customizations: string[]) => void;
  onCancel: () => void;
}

export const CustomizationScreen: React.FC<CustomizationScreenProps> = ({
  item,
  mode,
  onAddToOrder,
  onCancel
}) => {
  const [removedIngredients, setRemovedIngredients] = useState<Set<string>>(new Set());
  const [addedIngredients, setAddedIngredients] = useState<Set<string>>(new Set());

  const toggleRemove = (ingredient: string) => {
    const newSet = new Set(removedIngredients);
    if (newSet.has(ingredient)) {
      newSet.delete(ingredient);
    } else {
      newSet.add(ingredient);
    }
    setRemovedIngredients(newSet);
  };

  const toggleAdd = (ingredient: string) => {
    const newSet = new Set(addedIngredients);
    if (newSet.has(ingredient)) {
      newSet.delete(ingredient);
    } else {
      newSet.add(ingredient);
    }
    setAddedIngredients(newSet);
  };

  const customizations = Array.from(removedIngredients).map(ing => `Remove ${ing}`)
    .concat(Array.from(addedIngredients).map(ing => `Add ${ing}`));

  const handleAddToOrder = () => {
    onAddToOrder(customizations);
  };

  if (mode === 'accessibility') {
    return (
      <div className="customization-screen accessibility-customization">
        <div className="accessibility-custom-header">
          <h1>Customize Your Order</h1>
          <p>Choose what you want to change</p>
        </div>

        <div className="accessibility-custom-item">
          <div className="accessibility-item-emoji">{item.image}</div>
          <h2>{item.name}</h2>
          <p className="price">${item.price.toFixed(2)}</p>
        </div>

        <div className="accessibility-custom-options">
          <div className="accessibility-option-group">
            <h3>Remove Ingredients</h3>
            {item.ingredients.slice(0, 3).map(ingredient => (
              <button
                key={`remove-${ingredient}`}
                className={`accessibility-custom-button ${removedIngredients.has(ingredient) ? 'selected' : ''}`}
                onClick={() => toggleRemove(ingredient)}
              >
                <span className="checkbox">{removedIngredients.has(ingredient) ? '✓' : ''}</span>
                Remove {ingredient}
              </button>
            ))}
          </div>

          <div className="accessibility-option-group">
            <h3>Add Extras</h3>
            {['Extra Cheese', 'Bacon', 'Sauce'].map(ingredient => (
              <button
                key={`add-${ingredient}`}
                className={`accessibility-custom-button ${addedIngredients.has(ingredient) ? 'selected' : ''}`}
                onClick={() => toggleAdd(ingredient)}
              >
                <span className="checkbox">{addedIngredients.has(ingredient) ? '✓' : ''}</span>
                Add {ingredient}
              </button>
            ))}
          </div>
        </div>

        <div className="accessibility-custom-actions">
          <button className="accessibility-action-button confirm" onClick={handleAddToOrder}>
            Add to Order
          </button>
          <button className="accessibility-action-button cancel" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="customization-overlay">
      <div className="customization-modal">
        <button className="close-btn" onClick={onCancel}>✕</button>

        <div className="customization-content">
          {/* Left - Item Image & Details */}
          <div className="customization-left">
            <div className="item-display">
              <div className="item-emoji">{item.image}</div>
              <h2 className="item-name">{item.name}</h2>
              <p className="item-price">${item.price.toFixed(2)}</p>
            </div>

            {/* Visual Representation */}
            <div className="ingredient-visual">
              <div className="visual-label">Your {item.name}:</div>
              <div className="visual-ingredients">
                {item.ingredients.map(ing => (
                  <div
                    key={ing}
                    className={`ingredient-tag ${removedIngredients.has(ing) ? 'removed' : ''}`}
                  >
                    {ing}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Customization Options */}
          <div className="customization-right">
            <h3 className="options-title">Customize Your Order</h3>

            {/* Remove Options */}
            <div className="option-group">
              <h4 className="group-title">Remove Ingredients</h4>
              <div className="options-list">
                {item.ingredients.slice(0, 4).map(ingredient => (
                  <label key={`remove-${ingredient}`} className="option-item">
                    <input
                      type="checkbox"
                      checked={removedIngredients.has(ingredient)}
                      onChange={() => toggleRemove(ingredient)}
                    />
                    <span className="option-label">Remove {ingredient}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Add Options */}
            <div className="option-group">
              <h4 className="group-title">Add Extras</h4>
              <div className="options-list">
                {['Extra Cheese', 'Bacon', 'Sauce'].map(ingredient => (
                  <label key={`add-${ingredient}`} className="option-item">
                    <input
                      type="checkbox"
                      checked={addedIngredients.has(ingredient)}
                      onChange={() => toggleAdd(ingredient)}
                    />
                    <span className="option-label">{ingredient}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Summary */}
            {customizations.length > 0 && (
              <div className="customization-summary">
                <h4>Your Changes:</h4>
                <ul>
                  {customizations.map((custom, idx) => (
                    <li key={idx}>{custom}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="customization-actions">
          <button className="action-btn cancel-btn" onClick={onCancel}>
            Cancel
          </button>
          <button className="action-btn add-btn" onClick={handleAddToOrder}>
            Add to Order
          </button>
        </div>
      </div>
    </div>
  );
};
