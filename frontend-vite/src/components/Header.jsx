import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import shopLogo from '../../assets/logo/shop-icon.avif';
import cartlogo from '../../assets/logo/cart-logo.png';
import orderLogo from '../../assets/logo/order-icon.jpg';

export default function Header(){
  const items = useSelector(s => s.cart.items);
  const orders = useSelector(s => s.orders.orders);
  const cartCount = items.reduce((s, it) => s + it.quantity, 0);

  return (
    <header className="header">
      <div className="container">
        <h1 className="brand"><Link to="/"><img src={shopLogo} alt='Shop icon' className='logoImage'/>TinyShop</Link></h1>
        <nav className='nav-links'>
          <Link to="/cart" className="cart-btn"><img src={cartlogo} alt='cart icon' className='cartLogo'/>({cartCount})</Link>
          <Link
            to="/orders"
            className={"orders-btn"}
          >
            <img src={orderLogo} alt='cart icon' className='cartLogo'/>
            ({orders.length})
          </Link>
        </nav>
      </div>
    </header>
  );
}
