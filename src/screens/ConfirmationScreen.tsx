import React, { useEffect, useState } from 'react';
import { OrderItem, Mode } from '../types';
import './ConfirmationScreen.css';

interface ConfirmationScreenProps {
  order: OrderItem[];
  mode: Mode;
  onReset: () => void;
}

export const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({
  order,
  mode,
  onReset
}) => {
  const [countdown, setCountdown] = useState(30);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onReset();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onReset]);

  const subtotal = order.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  if (mode === 'accessibility') {
    return (
      <div className="confirmation-screen accessibility-confirmation">
        <div className="accessibility-confirmation-content">
          <div className="success-icon">✓</div>
          <h1>Order Confirmed!</h1>
          <p>Thank you for your order</p>

          <div className="accessibility-confirmation-details">
            <div className="detail-section">
              <h3>Order Summary</h3>
              {order.map(item => (
                <div key={item.id} className="detail-item">
                  <span>{item.menuItem.name}</span>
                  <span>${(item.menuItem.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="detail-section totals">
              <div className="detail-item">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="detail-item">
                <span>Tax:</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="detail-item total">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="accessibility-confirmation-message">
            <p className="reset-message">This kiosk will reset in {countdown} seconds</p>
            <p className="privacy-message">Session Cleared – Your data is protected</p>
          </div>

          <button className="accessibility-reset-btn" onClick={onReset}>
            Start New Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="confirmation-screen">
      <div className="confirmation-content">
        <div className="success-animation">
          <div className="success-icon">✓</div>
        </div>

        <h1>Order Confirmed!</h1>
        <p className="confirmation-message">Thank you for your order</p>

        <div className="confirmation-details">
          <div className="receipt-section">
            <h2>Receipt</h2>
            <div className="receipt-items">
              {order.map(item => (
                <div key={item.id} className="receipt-item">
                  <div className="receipt-item-name">{item.menuItem.name}</div>
                  <div className="receipt-item-price">
                    ${(item.menuItem.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="receipt-totals">
              <div className="receipt-line">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="receipt-line">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="receipt-line total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="confirmation-info">
            <div className="info-box">
              <h3>🔒 Data Protection</h3>
              <p>Your session has been cleared. This kiosk will reset in <strong>{countdown} seconds</strong>.</p>
            </div>

            <div className="info-box">
              <h3>📋 What's Next?</h3>
              <p>Your order will be prepared. Please wait for your number to be called at the counter.</p>
            </div>

            <div className="info-box">
              <h3>✓ Privacy Assured</h3>
              <p>All personal and payment information has been securely cleared from this device.</p>
            </div>
          </div>
        </div>

        <button className="reset-button" onClick={onReset}>
          Start New Order
        </button>
      </div>
    </div>
  );
};
