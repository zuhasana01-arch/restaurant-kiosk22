import React, { useState } from 'react';
import { Mode, MenuItem, OrderItem } from './types';
import { StartScreen } from './screens/StartScreen';
import { MenuScreen } from './screens/MenuScreen';
import { CustomizationScreen } from './screens/CustomizationScreen';
import { OrderSummaryScreen } from './screens/OrderSummaryScreen';
import {
  PaymentProcessingScreen,
  PaymentErrorScreen,
  PaymentRecoveryScreen
} from './screens/PaymentScreens';
import { ConfirmationScreen } from './screens/ConfirmationScreen';
import './App.css';

type ScreenType =
  | 'start'
  | 'menu'
  | 'customization'
  | 'summary'
  | 'payment-processing'
  | 'payment-error'
  | 'payment-recovery'
  | 'confirmation';

function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('start');
  const [mode, setMode] = useState<Mode>('standard');
  const [order, setOrder] = useState<OrderItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);

  // Mode Selection
  const handleModeSelect = (selectedMode: Mode) => {
    setMode(selectedMode);
    setCurrentScreen('menu');
  };

  // Menu Navigation
  const handleSelectItem = (item: MenuItem) => {
    setSelectedItem(item);
    setEditingItemId(null);
    setCurrentScreen('customization');
  };

  const handleSwitchMode = (newMode: Mode) => {
    setMode(newMode);
  };

  // Customization
  const handleAddToOrder = (customizations: string[]) => {
    if (!selectedItem) return;

    const newItem: OrderItem = {
      id: `${selectedItem.id}-${Date.now()}`,
      menuItem: selectedItem,
      customizations,
      quantity: 1
    };

    if (editingItemId) {
      setOrder(order.map(item =>
        item.id === editingItemId ? { ...item, customizations } : item
      ));
    } else {
      setOrder([...order, newItem]);
    }

    setSelectedItem(null);
    setEditingItemId(null);
    setCurrentScreen('menu');
  };

  const handleCancelCustomization = () => {
    setSelectedItem(null);
    setEditingItemId(null);
    setCurrentScreen('menu');
  };

  // Order Management
  const handleEditItem = (itemId: string) => {
    const item = order.find(o => o.id === itemId);
    if (item) {
      setSelectedItem(item.menuItem);
      setEditingItemId(itemId);
      setCurrentScreen('customization');
    }
  };

  const handleDeleteItem = (itemId: string) => {
    setOrder(order.filter(item => item.id !== itemId));
  };

  const handleBackToMenu = () => {
    setCurrentScreen('menu');
  };

  // Checkout Flow
  const handleCheckout = () => {
    setCurrentScreen('payment-processing');
    // Simulate payment processing
    setTimeout(() => {
      // Randomly succeed or fail for demo purposes
      const success = Math.random() > 0.3;
      if (success) {
        setCurrentScreen('confirmation');
      } else {
        setCurrentScreen('payment-error');
      }
    }, 2500);
  };

  const handleRetryPayment = () => {
    setCurrentScreen('payment-processing');
    setTimeout(() => {
      setCurrentScreen('confirmation');
    }, 2500);
  };

  const handleDifferentPaymentMethod = () => {
    setCurrentScreen('payment-recovery');
  };

  const handleContinueWithNewMethod = () => {
    setCurrentScreen('payment-processing');
    setTimeout(() => {
      setCurrentScreen('confirmation');
    }, 2500);
  };

  const handleCancelTransaction = () => {
    setCurrentScreen('summary');
  };

  // Reset
  const handleReset = () => {
    setCurrentScreen('start');
    setMode('standard');
    setOrder([]);
    setSelectedItem(null);
    setEditingItemId(null);
  };

  // Render Current Screen
  return (
    <div className="app">
      {currentScreen === 'start' && (
        <StartScreen onModeSelect={handleModeSelect} />
      )}

      {currentScreen === 'menu' && (
        <MenuScreen
          mode={mode}
          onSelectItem={handleSelectItem}
          onBack={handleReset}
          onSwitchMode={handleSwitchMode}
          order={order}
        />
      )}

      {currentScreen === 'customization' && selectedItem && (
        <CustomizationScreen
          item={selectedItem}
          mode={mode}
          onAddToOrder={handleAddToOrder}
          onCancel={handleCancelCustomization}
        />
      )}

      {currentScreen === 'summary' && (
        <OrderSummaryScreen
          order={order}
          mode={mode}
          onCheckout={handleCheckout}
          onEdit={handleEditItem}
          onDelete={handleDeleteItem}
          onBack={handleBackToMenu}
        />
      )}

      {currentScreen === 'payment-processing' && (
        <PaymentProcessingScreen mode={mode} />
      )}

      {currentScreen === 'payment-error' && (
        <PaymentErrorScreen
          mode={mode}
          onRetry={handleRetryPayment}
          onDifferentMethod={handleDifferentPaymentMethod}
          onCancel={handleCancelTransaction}
        />
      )}

      {currentScreen === 'payment-recovery' && (
        <PaymentRecoveryScreen
          mode={mode}
          onContinue={handleContinueWithNewMethod}
          onCancel={handleCancelTransaction}
        />
      )}

      {currentScreen === 'confirmation' && (
        <ConfirmationScreen
          order={order}
          mode={mode}
          onReset={handleReset}
        />
      )}


    </div>
  );
}

export default App;
