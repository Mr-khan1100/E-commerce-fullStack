import makeRequest from './axiosInstance';

export const api = {
  getCategories: () => makeRequest({ url: '/categories' }).then(r => r.data),
  getProducts: (category) => makeRequest({ url: '/products', params: category ? { category } : {} }).then(r => r.data),
  getProduct: (id) => makeRequest({ url: `/products/${id}` }).then(r => r.data),

  getCart: (cartId = 'default') => makeRequest({ url: '/cart', params: { cartId } }).then(r => r.data),
  addToCart: (productId, quantity = 1, cartId = 'default') => makeRequest({ method: 'post', url: '/cart', data: { cartId, productId, quantity } }).then(r => r.data),
  updateCart: (productId, quantity, cartId = 'default') => makeRequest({ method: 'patch', url: '/cart', data: { cartId, productId, quantity } }).then(r => r.data),
  removeFromCart: (productId, cartId = 'default') => makeRequest({ method: 'delete', url: `/cart/${productId}`, params: { cartId } }).then(r => r.data),

  placeOrder: ({ cartId = 'default', firstName, lastName, address }) => makeRequest({ method: 'post', url: '/order', data: { cartId, firstName, lastName, address } }).then(r => r.data),
  getOrders: () =>
    makeRequest({ method: 'get', url: '/order' }).then(r => r.data),

  getOrder: (id) =>
    makeRequest({ method: 'get', url: `/order/${id}` }).then(r => r.data),

  deleteOrder: (id) =>
    makeRequest({ method: 'delete', url: `/order/${id}` }).then(r => r.data),
};
