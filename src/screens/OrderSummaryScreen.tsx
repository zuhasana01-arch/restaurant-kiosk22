import React from 'react';
import { OrderItem, Mode } from '../types';
import './OrderSummaryScreen.css';

interface OrderSummaryScreenProps {
  order: OrderItem[];
  mode: Mode;
  onCheckout: () => void;
  onEdit: (itemId: string) => void;
  onDelete: (itemId: string) => void;
  onBack: () => void;
}

export const OrderSummaryScreen: React.FC<OrderSummaryScreenProps> = ({
  order,
  mode,
  onCheckout,
  onEdit,
  onDelete,
  onBack
}) => {
  const subtotal = order.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  if (mode === 'accessibility') {
    return (
      <div className="order-summary-screen accessibility-summary">
        <div className="accessibility-summary-header">
          <h1>Your Order</h1>
          <p>Review your items before checkout</p>
        </div>

        <div className="accessibility-order-items">
          {order.map(item => (
            <div key={item.id} className="accessibility-order-item">
              <div className="item-emoji">{item.menuItem.image}</div>
              <div className="item-details">
                <h3>{item.menuItem.name}</h3>
                {item.customizations.length > 0 && (
                  <p className="customizations">
                    {item.customizations.join(', ')}
                  </p>
                )}
                <p className="price">${(item.menuItem.price * item.quantity).toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="accessibility-summary-totals">
          <div className="total-line">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="total-line">
            <span>Tax:</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="total-line final">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        <div className="accessibility-summary-actions">
          <button className="accessibility-action-btn back" onClick={onBack}>
            Back to Menu
          </button>
          <button className="accessibility-action-btn checkout" onClick={onCheckout}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="order-summary-screen">
      <div className="summary-header">
        <h1>Order Summary</h1>
        <button className="back-button" onClick={onBack}>← Back to Menu</button>
      </div>

      <div className="summary-container">
        {/* Items List */}
        <div className="items-section">
          <h2>Your Items</h2>
          {order.length === 0 ? (
            <div className="empty-order">
              <p>Your cart is empty</p>
              <button className="back-button" onClick={onBack}>Continue Shopping</button>
            </div>
          ) : (
            <div className="order-items-list">
              {order.map(item => (
                <div key={item.id} className="order-item">
                  <div className="item-image">{item.menuItem.image}</div>
                  <div className="item-info">
                    <h3 className="item-name">{item.menuItem.name}</h3>
                    {item.customizations.length > 0 && (
                      <div className="customizations">
                        {item.customizations.map((custom, idx) => (
                          <span key={idx} className="custom-tag">{custom}</span>
                        ))}
                      </div>
                    )}
                    <p className="item-price">${(item.menuItem.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <div className="item-actions">
                    <button 
                      className="action-btn edit-btn"
                      onClick={() => onEdit(item.id)}
                      title="Edit item"
                    >
                      ✎ Edit
                    </button>
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => onDelete(item.id)}
                      title="Delete item"
                    >
                      🗑 Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary Section */}
        <div className="summary-section">
          <div className="summary-box">
            <h2>Order Total</h2>
            <div className="summary-line">
              <span>Subtotal</span>
              <span className="amount">${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Tax (8%)</span>
              <span className="amount">${tax.toFixed(2)}</span>
            </div>
            <div className="summary-line total">
              <span>Total</span>
              <span className="amount">${total.toFixed(2)}</span>
            </div>

            <div className="design-note">
              <p>✓ High contrast layout</p>
              <p>✓ Clear pricing breakdown</p>
              <p>✓ No hidden fees or dark patterns</p>
            </div>

            <button 
              className="checkout-btn"
              onClick={onCheckout}
              disabled={order.length === 0}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
