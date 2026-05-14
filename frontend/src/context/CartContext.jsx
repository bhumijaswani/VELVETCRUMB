import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import API from '../utils/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [subtotal, setSubtotal] = useState(0);
  const [deliveryCharge, setDeliveryCharge] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!user) { setCart({ items: [] }); setSubtotal(0); setTotal(0); return; }
    setLoading(true);
    try {
      const res = await API.get('/cart');
      setCart(res.data.cart);
      setSubtotal(res.data.subtotal);
      setDeliveryCharge(res.data.deliveryCharge);
      setTotal(res.data.total);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  }, [user]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const addToCart = async (productId, quantity = 1) => {
    const res = await API.post('/cart/add', { productId, quantity });
    setCart(res.data.cart);
    setSubtotal(res.data.subtotal);
    setDeliveryCharge(res.data.deliveryCharge);
    setTotal(res.data.total);
  };

  const updateQuantity = async (productId, quantity) => {
    const res = await API.put('/cart/update', { productId, quantity });
    setCart(res.data.cart);
    setSubtotal(res.data.subtotal);
    setDeliveryCharge(res.data.deliveryCharge);
    setTotal(res.data.total);
  };

  const removeFromCart = async (productId) => {
    const res = await API.delete(`/cart/remove/${productId}`);
    setCart(res.data.cart);
    setSubtotal(res.data.subtotal);
    setDeliveryCharge(res.data.deliveryCharge);
    setTotal(res.data.total);
  };

  const clearCart = async () => {
    await API.delete('/cart/clear');
    setCart({ items: [] }); setSubtotal(0); setDeliveryCharge(0); setTotal(0);
  };

  const itemCount = cart?.items?.reduce((acc, i) => acc + i.quantity, 0) || 0;

  return (
    <CartContext.Provider value={{ cart, subtotal, deliveryCharge, total, loading, itemCount, addToCart, updateQuantity, removeFromCart, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
