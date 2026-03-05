import React from 'react';
import { Mode } from '../types';
import './StartScreen.css';

interface StartScreenProps {
  onModeSelect: (mode: Mode) => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onModeSelect }) => {
  return (
    <div className="start-screen">
      {/* Left Side - Standard Mode */}
      <div className="mode-section standard-section">
        <div className="mode-content">
          <div className="mode-icon">⚡</div>
          <h1 className="mode-title">Standard Mode</h1>
          <p className="mode-description">Fast ordering experience</p>
          <p className="mode-detail">Menu grid showing many items at once</p>
          <p className="mode-detail">Designed for users who want to order quickly</p>
          <button 
            className="mode-button standard-button"
            onClick={() => onModeSelect('standard')}
            aria-label="Select Standard Mode"
          >
            Choose Standard Mode
          </button>
        </div>
      </div>

      {/* Right Side - Accessibility Mode */}
      <div className="mode-section accessibility-section">
        <div className="mode-content">
          <div className="mode-icon">♿</div>
          <h1 className="mode-title">Accessibility Mode</h1>
          <p className="mode-description">Larger text & simplified screens</p>
          <p className="mode-detail">Fewer options per screen</p>
          <p className="mode-detail">Designed for users who want a slower and easier experience</p>
          <button 
            className="mode-button accessibility-button"
            onClick={() => onModeSelect('accessibility')}
            aria-label="Select Accessibility Mode"
          >
            Choose Accessibility Mode
          </button>
        </div>
      </div>

      {/* Bottom Banner - Mode Switch Info */}
      <div className="mode-switch-banner">
        <p>💡 You can switch modes at any time from the menu</p>
      </div>
    </div>
  );
};
