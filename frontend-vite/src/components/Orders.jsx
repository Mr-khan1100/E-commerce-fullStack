import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders, deleteOrder } from "../store/ordersSlice";

export default function Orders() {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((s) => s.orders);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      dispatch(deleteOrder(id));
    }
  };

  if (loading) return <p>Loading orders...</p>;

  return (
    <div className="orders-page">
      <h2>All Orders</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <h4>
                #{order.id} - {order.firstName} {order.lastName}
              </h4>
              <p>Address: {order.address}</p>
              <p>Total: ₹{order.total.toFixed(2)}</p>
              <div className="order-items">
                {order.items.map((it) => (
                  <div key={it.product.id} className="order-item">
                    <img src={it.product.image} alt={it.product.name} />
                    <div>
                      <p>{it.product.name}</p>
                      <span>
                        {it.quantity} × ₹{it.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="delete-btn" onClick={() => handleDelete(order.id)}>
                Delete Order
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
