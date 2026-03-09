import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import './Header.css';

interface HeaderProps {
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCartClick }) => {
  const { totalQuantity } = useSelector((state: RootState) => state.cart);

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>E-Commerce Store</h1>
        </div>
        <div className="header-actions">
          <button className="cart-button" onClick={onCartClick}>
            <span className="cart-icon">🛒</span>
            <span className="cart-text">Cart</span>
            {totalQuantity > 0 && (
              <span className="cart-badge">{totalQuantity}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;