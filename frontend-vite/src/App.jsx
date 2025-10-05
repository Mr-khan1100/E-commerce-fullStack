import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import CartPage from './components/CartPage';
import Orders from './components/Orders';
import { useDispatch } from 'react-redux';
import { fetchCart } from './store/cartSlice';
import { fetchOrders } from './store/ordersSlice';

function App(){
  const dispatch = useDispatch();
  useEffect(()=>{ dispatch(fetchCart('default')); dispatch(fetchOrders()); }, [dispatch]);
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/cart' element={<CartPage/>} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </div>
  );
}

export default App;
