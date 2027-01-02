import { useState, useEffect } from 'react';
import { SavedLocations } from './components/mobileview/SavedLocations';
import { MobileAppView } from './components/MobileAppView';
import { AdminLogin } from './components/admin/AdminLogin';
// import { RiderLogin } from './components/rider/RiderLogin';
import { PRODUCTS } from './data/mockData';
import type { Product, CartItem, Address } from './types/grocery';
import { API_BASE_URL } from './config/api';

const StoreApp = () => {
  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const [isCartReady, setIsCartReady] = useState(false);

  // Wishlist / Saved Items
  const [savedProductIds, setSavedProductIds] = useState<string[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<Address>({
    id: 'default',
    label: 'Home',
    locality: 'Please select a delivery location',
    city: 'Greater Faridabad',
    pincode: '121002',
    isDefault: true
  });

  const refreshSelectedAddress = async () => {
    setIsCartReady(false);
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/me`, {
        credentials: 'include'
      });
      if (!response.ok) throw new Error('No active session');
      const user = await response.json();
      setCurrentUserId(user.user_id);
      setSelectedAddress({
        id: `user-${user.user_id}`,
        label: user.address_mode || 'Home',
        locality: user.address_line,
        city: 'Greater Faridabad',
        pincode: '121002',
        isDefault: true
      });
      try {
        const cartResponse = await fetch(`${API_BASE_URL}/api/cart/`, {
          credentials: 'include'
        });
        if (!cartResponse.ok) throw new Error('Could not load cart');
        const savedCart: { items: { product_id: string; quantity: number }[] } = await cartResponse.json();
        setCartItems(savedCart.items.flatMap((savedItem) => {
          const product = PRODUCTS.find((item) => item.id === savedItem.product_id);
          return product ? [{ product, quantity: savedItem.quantity }] : [];
        }));
      } catch {
        setCartItems([]);
      }
    } catch {
      setCurrentUserId(null);
      setCartItems([]);
      setSelectedAddress({
        id: 'default',
        label: 'Home',
        locality: 'Please select a delivery location',
        city: 'Greater Faridabad',
        pincode: '121002',
        isDefault: true
      });
    } finally {
      setIsCartReady(true);
    }
  };

  useEffect(() => {
    sessionStorage.removeItem('parchuno_user');
    const handleAuthChange = () => { void refreshSelectedAddress(); };

    void refreshSelectedAddress();
    window.addEventListener('auth_change', handleAuthChange);
    return () => window.removeEventListener('auth_change', handleAuthChange);
  }, []);

  useEffect(() => {
    if (!currentUserId || !isCartReady) return;

    const timer = window.setTimeout(() => {
      void fetch(`${API_BASE_URL}/api/cart/`, {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cartItems.map(({ product, quantity }) => ({
            product_id: product.id,
            quantity
          }))
        })
      });
    }, 250);

    return () => window.clearTimeout(timer);
  }, [cartItems, currentUserId, isCartReady]);

  // Address Modal State
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);

  // Cart Handlers
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => item.product.id !== productId);
      }
      return prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      );
    });
  };

  // Wishlist Handler
  const handleToggleSave = (productId: string) => {
    setSavedProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // Global Logout Handler
  const handleGlobalLogout = () => {
    setCurrentUserId(null);
    setIsCartReady(true);
    setCartItems([]);
    setSavedProductIds([]);
    window.dispatchEvent(new Event('auth_change'));
  };

  // Checkout Handler
  const handleCheckout = async (paymentMethod: string = 'cod') => {
    if (cartItems.length === 0) return;

    const subtotal = cartItems.reduce((acc, i) => acc + i.product.price * i.quantity, 0);
    const deliveryFee = subtotal > 299 ? 0 : 20;

    let userId: number;
    try {
      const userResponse = await fetch(`${API_BASE_URL}/api/users/me`, {
        credentials: 'include'
      });
      if (!userResponse.ok) return;
      userId = (await userResponse.json()).user_id;
    } catch {
      return;
    }

    const newOrderData = {
      order_id: `#GRN${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString(),
      placed_time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Confirmed' as const,
      subtotal: subtotal,
      delivery_fee: deliveryFee,
      discount: 0.0,
      total: subtotal + deliveryFee,
      items: cartItems.map((item) => ({
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity
      })),
      eta: 'In ~20 mins',
      payment_method: paymentMethod,
      user_id: userId
    };

    try {
      const response = await fetch(`${API_BASE_URL}/api/orders/`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newOrderData)
      });

      if (!response.ok) {
        console.error('Failed to create order');
      }
    } catch (error) {
      console.error('Error creating order:', error);
    }

    setCartItems([]);
  };

  if (window.location.pathname.replace(/\/+$/, '') === '/admin') {
    return <AdminLogin />;
  }

  return (
    <div className="w-full min-h-screen bg-slate-50 flex flex-col">
      <MobileAppView
        cartItems={cartItems}
        isAuthenticated={currentUserId !== null}
        savedProductIds={savedProductIds}
        selectedAddress={selectedAddress}
        onAddToCart={handleAddToCart}
        onUpdateQuantity={handleUpdateQuantity}
        onToggleSave={handleToggleSave}
        onOpenAddressModal={() => setIsAddressModalOpen(true)}
        onCheckout={handleCheckout}
        onGlobalLogout={handleGlobalLogout}
      />

      <SavedLocations
        isOpen={isAddressModalOpen}
        onClose={() => setIsAddressModalOpen(false)}
        selectedAddress={selectedAddress}
        onSelectAddress={setSelectedAddress}
      />
    </div>
  );
};

export default function App() {
  // if (window.location.pathname.replace(/\/+$/, '') === '/rider') {
  //   return <RiderLogin />;
  // }

  return <StoreApp />;
}
