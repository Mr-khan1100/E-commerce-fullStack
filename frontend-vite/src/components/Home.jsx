import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../store/categoriesSlice';
import { fetchProducts } from '../store/productsSlice';
import { selectCategory } from '../store/categoriesSlice';
import ProductList from './ProductList';

export default function Home(){
  const dispatch = useDispatch();
  const categories = useSelector(s => s.categories.items);
  const selected = useSelector(s => s.categories.selected);
  const products = useSelector(s => s.products.items);

  useEffect(()=>{ dispatch(fetchCategories()); dispatch(fetchProducts()); }, [dispatch]);

  function onSelect(cat){
    dispatch(selectCategory(cat));
    dispatch(fetchProducts(cat));
  }

  return (
    <div className="container home">
      <aside className="categories">
        <h3>Categories</h3>
        <ul>
          <li onClick={()=>onSelect(null)} className={!selected ? 'active':''}>All</li>
          {categories.map(c => (
            <li key={c} onClick={()=>onSelect(c)} className={selected===c? 'active':''}>{c}</li>
          ))}
        </ul>
      </aside>

      <main className="products">
        <ProductList products={products} />
      </main>
    </div>
  );
}
