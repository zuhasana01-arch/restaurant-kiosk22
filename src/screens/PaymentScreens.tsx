import React, { useEffect } from 'react';
import { Mode } from '../types';
import './PaymentScreens.css';

interface PaymentProcessingScreenProps {
  mode: Mode;
}

export const PaymentProcessingScreen: React.FC<PaymentProcessingScreenProps> = ({ mode }) => {
  if (mode === 'accessibility') {
    return (
      <div className="payment-screen accessibility-payment">
        <div className="accessibility-payment-content">
          <div className="loading-spinner large"></div>
          <h1>Processing Your Payment</h1>
          <p>Please wait while we process your order...</p>
          <p className="processing-note">Do not close this screen</p>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-screen processing-screen">
      <div className="processing-content">
        <div className="loading-spinner"></div>
        <h1>Processing your payment…</h1>
        <p>Please wait while we securely process your order.</p>
        <div className="security-badge">
          <span>🔒</span>
          <p>Your payment is secure</p>
        </div>
      </div>
    </div>
  );
};

interface PaymentErrorScreenProps {
  mode: Mode;
  onRetry: () => void;
  onDifferentMethod: () => void;
  onCancel: () => void;
}

export const PaymentErrorScreen: React.FC<PaymentErrorScreenProps> = ({
  mode,
  onRetry,
  onDifferentMethod,
  onCancel
}) => {
  if (mode === 'accessibility') {
    return (
      <div className="payment-screen accessibility-payment error-screen">
        <div className="accessibility-error-content">
          <div className="error-icon">❌</div>
          <h1>Payment Declined</h1>
          <p>Unfortunately, your payment could not be processed.</p>
          <p className="error-note">Your order has been saved.</p>

          <div className="accessibility-error-actions">
            <button className="accessibility-error-btn retry" onClick={onRetry}>
              Try Again
            </button>
            <button className="accessibility-error-btn different" onClick={onDifferentMethod}>
              Use Different Payment Method
            </button>
            <button className="accessibility-error-btn cancel" onClick={onCancel}>
              Cancel Transaction
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-screen error-screen">
      <div className="error-content">
        <div className="error-icon">❌</div>
        <h1>Payment Declined</h1>
        <p>Unfortunately, your payment could not be processed.</p>
        <p className="important-note">✓ Your order has been saved</p>

        <div className="error-reasons">
          <h3>Common reasons:</h3>
          <ul>
            <li>Insufficient funds</li>
            <li>Card expired or invalid</li>
            <li>Incorrect card details</li>
            <li>Transaction limit exceeded</li>
          </ul>
        </div>

        <div className="error-actions">
          <button className="error-btn retry-btn" onClick={onRetry}>
            Try Again
          </button>
          <button className="error-btn different-btn" onClick={onDifferentMethod}>
            Use Different Payment Method
          </button>
          <button className="error-btn cancel-btn" onClick={onCancel}>
            Cancel Transaction
          </button>
        </div>
      </div>
    </div>
  );
};

interface PaymentRecoveryScreenProps {
  mode: Mode;
  onContinue: () => void;
  onCancel: () => void;
}

export const PaymentRecoveryScreen: React.FC<PaymentRecoveryScreenProps> = ({
  mode,
  onContinue,
  onCancel
}) => {
  if (mode === 'accessibility') {
    return (
      <div className="payment-screen accessibility-payment recovery-screen">
        <div className="accessibility-recovery-content">
          <div className="recovery-icon">💳</div>
          <h1>Select Payment Method</h1>
          <p>Choose a different payment method to continue</p>

          <div className="accessibility-payment-methods">
            <button className="accessibility-payment-method">
              💳 Credit Card
            </button>
            <button className="accessibility-payment-method">
              📱 Mobile Payment
            </button>
            <button className="accessibility-payment-method">
              💰 Cash
            </button>
          </div>

          <div className="accessibility-recovery-actions">
            <button className="accessibility-recovery-btn continue" onClick={onContinue}>
              Continue with New Method
            </button>
            <button className="accessibility-recovery-btn cancel" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-screen recovery-screen">
      <div className="recovery-content">
        <div className="recovery-icon">💳</div>
        <h1>Select a Different Payment Method</h1>
        <p>Your order is saved. Choose another payment method to continue.</p>

        <div className="payment-methods">
          <button className="payment-method-btn">
            <span className="method-icon">💳</span>
            <span className="method-name">Credit Card</span>
          </button>
          <button className="payment-method-btn">
            <span className="method-icon">📱</span>
            <span className="method-name">Mobile Payment</span>
          </button>
          <button className="payment-method-btn">
            <span className="method-icon">💰</span>
            <span className="method-name">Cash</span>
          </button>
        </div>

        <div className="recovery-actions">
          <button className="recovery-btn cancel-btn" onClick={onCancel}>
            Cancel
          </button>
          <button className="recovery-btn continue-btn" onClick={onContinue}>
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};
