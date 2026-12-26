export interface Product {
  id: string;
  name: string;
  category: string;
  weight: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: string;
  inStock: boolean;
  isBestSeller?: boolean;
  description: string;
  origin?: string;
  badges?: string[];
  imageUrl: string;
  visualType?: 'tomato' | 'banana' | 'milk' | 'bread' | 'rice' | 'eggs' | 'apple' | 'carrot' | 'onion' | 'potato' | 'juice' | 'detergent' | 'croissant';
  colorTheme?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  itemCount: number;
  iconType: 'all' | 'fruits-veg' | 'dairy' | 'snacks' | 'beverages' | 'household' | 'personal' | 'baby' | 'bakery' | 'frozen' | 'health';
  bgColor: string;
  accentColor: string;
  imageUrl: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Address {
  id: string;
  label: string;
  locality: string;
  city: string;
  pincode: string;
  isDefault?: boolean;
}

export interface Order {
  id: string;
  date: string;
  placedTime: string;
  status: 'Confirmed' | 'Preparing' | 'Out for Delivery' | 'Delivered';
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  items: CartItem[];
  riderName: string;
  riderVehicle: string;
  riderPhone: string;
  eta: string;
  user_id?: number;
}