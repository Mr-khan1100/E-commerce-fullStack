import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import Button from '../sharedComponent/Button';

export default function ProductCard({ product }){
  const [adding, setAdding] = useState(false);
  const dispatch = useDispatch();
  async function onAdd(){
    setAdding(true);
    try{
      await dispatch(addToCart({ productId: product.id, quantity: 1, cartId: 'default' })).unwrap();
    }catch(err){
      console.error('Add to cart failed', err);
    }finally{ setAdding(false); }
  }

  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <div className="card-body">
      <div>
        <h4>{product.name}</h4>
        <p className="desc">{product.description}</p>
      </div>

      <div className="row">
        <strong>₹{product.price}</strong>
        <Button
          label={adding ? '+' : 'Add to Cart'}
          onClick={onAdd}
          loading={adding}
          variant="primary"
        />
      </div>
    </div>
    </div>
  );
}
