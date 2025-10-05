import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart, updateCartQuantity, removeFromCart } from '../store/cartSlice';
import { placeOrder } from '../store/ordersSlice';
import Button from '../sharedComponent/Button';

export default function CartPage(){
  const dispatch = useDispatch();
  const cart = useSelector(s => s.cart.items);
  const loading = useSelector(s => s.cart.loading);
  const [form, setForm] = useState({ firstName: '', lastName: '', address: '' });
  const [message, setMessage] = useState(null);

  useEffect(()=>{ dispatch(fetchCart('default')); }, [dispatch]);

  function onQtyChange(productId, qty){
    if (qty < 1) return;
    dispatch(updateCartQuantity({ productId, quantity: qty, cartId: 'default' }));
  }

  function onRemove(productId){
    dispatch(removeFromCart({ productId, cartId: 'default' }));
  }

  const total = cart.reduce((s, it) => s + it.product.price * it.quantity, 0);

  async function onPlace(e){
    e.preventDefault();
    setMessage(null);
    if (!form.firstName || !form.lastName || !form.address){ setMessage('Please fill all required fields'); return; }
    try{
      const res = await dispatch(placeOrder({ cartId: 'default', ...form })).unwrap();
      setMessage('Order placed! Order id: ' + (res.orderId || 'N/A'));
      setForm({ firstName:'', lastName:'', address:'' });
      dispatch(fetchCart('default'));
    }catch(err){ setMessage('Failed to place order'); console.error(err); }
  }

  return (
    <div className="container cart-page">
      <h2>Your Cart</h2>
      {loading ? <p>Loading...</p> : (
        <div className="cart-grid">
          <div className="cart-items">
            {cart.length===0 ? <p>No items in cart</p> : cart.map(it => (
          
              <div key={it.product.id} className="cart-item">
                <img src={it.product.image} alt={it.product.name} />

                <div className="cart-item-body">
                  <h4 className="cart-item-title">{it.product.name}</h4>

                  <div className="qty-control">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => onQtyChange(it.product.id, Math.max(1, it.quantity - 1))}
                      aria-label={`Decrease quantity of ${it.product.name}`}
                    >
                      −
                    </button>

                    <input
                      type="number"
                      min="1"
                      value={it.quantity}
                      onChange={(e) => {
                        const v = Number(e.target.value) || 1;
                        onQtyChange(it.product.id, Math.max(1, v));
                      }}
                      className="qty-input"
                      aria-label={`Quantity for ${it.product.name}`}
                    />

                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => onQtyChange(it.product.id, it.quantity + 1)}
                      aria-label={`Increase quantity of ${it.product.name}`}
                    >
                      +
                    </button>
                  </div>

                  <div className="cart-item-bottom">
                    <p className="price">₹{(it.product.price * it.quantity).toFixed(2)}</p>
                   
                    <Button
                      label={'Remove'}
                      onClick={() => onRemove(it.product.id)}
                      variant={"danger"}
                      className={"remove-btn"}
                      />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="checkout">
            <div className="checkout-inner">
              <h3 className="checkout-title">Order Summary</h3>

              <div className="checkout-total">
                <span className="checkout-total-label">Total</span>
                <span className="checkout-total-amount">₹{total.toFixed(2)}</span>
              </div>

              <form className="checkout-form" onSubmit={onPlace} noValidate>
                <div className="field">
                  <label htmlFor="firstName">First name *</label>
                  <input
                    id="firstName"
                    name="firstName"
                    value={form.firstName}
                    onChange={e=>setForm({...form, firstName: e.target.value})}
                    required
                    aria-required="true"
                  />
                </div>

                <div className="field">
                  <label htmlFor="lastName">Last name *</label>
                  <input
                    id="lastName"
                    name="lastName"
                    value={form.lastName}
                    onChange={e=>setForm({...form, lastName: e.target.value})}
                    required
                    aria-required="true"
                  />
                </div>

                <div className="field">
                  <label htmlFor="address">Address *</label>
                  <textarea
                    id="address"
                    name="address"
                    rows="4"
                    value={form.address}
                    onChange={e=>setForm({...form, address: e.target.value})}
                    required
                    aria-required="true"
                  />
                </div>

                <div className="form-actions">
                  <Button type={'submit'} className="btn btn-primary" label={'Place Order'} />
                </div>
              </form>

              {message && <p className={`message ${message.startsWith('Order') ? 'message--success' : 'message--error'}`}>{message}</p>}
            </div>
          </aside>

        </div>
      )}
    </div>
  );
}
