export const categories = [
  { id: 1, name: 'Laptops', icon: 'Laptop' },
  { id: 2, name: 'Smartphones', icon: 'Smartphone' },
  { id: 3, name: 'Headphones', icon: 'Headphones' },
  { id: 4, name: 'Smart Watches', icon: 'Watch' },
  { id: 5, name: 'Accessories', icon: 'Mouse' },
];

export const products = [
  {
    id: 1,
    name: "MacBook Pro M3",
    price: 1599.99,
    originalPrice: 1799.99,
    rating: 4.9,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600",
    isNew: true,
    isSale: true,
    discount: 11,
    brand: "Apple"
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra",
    price: 1299.99,
    rating: 4.8,
    category: "Smartphones",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=600",
    isNew: true,
    brand: "Samsung"
  },
  {
    id: 3,
    name: "Sony WH-1000XM5",
    price: 349.99,
    originalPrice: 399.99,
    rating: 4.9,
    category: "Headphones",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600",
    isSale: true,
    discount: 12,
    brand: "Sony"
  },
  {
    id: 4,
    name: "Apple Watch Ultra 2",
    price: 799.00,
    rating: 4.7,
    category: "Smart Watches",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600",
    isNew: true,
    brand: "Apple"
  },
  {
    id: 5,
    name: "Logitech MX Master 3S",
    price: 99.00,
    rating: 4.8,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=600",
    brand: "Logitech"
  },
  {
    id: 6,
    name: "Dell XPS 15",
    price: 1899.99,
    rating: 4.6,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=600",
    brand: "Dell"
  },
  {
    id: 7,
    name: "Bose QuietComfort Ultra",
    price: 429.00,
    rating: 4.8,
    category: "Headphones",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=600",
    isNew: true,
    brand: "Bose"
  },
  {
    id: 8,
    name: "iPhone 15 Pro",
    price: 999.00,
    originalPrice: 1099.00,
    rating: 4.9,
    category: "Smartphones",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=600",
    isSale: true,
    discount: 9,
    brand: "Apple"
  }
];

export const reviews = [
  {
    id: 1,
    name: "Alex Johnson",
    rating: 5,
    comment: "Best electronics shop I've ever used. The delivery was lightning fast!",
    avatar: "https://i.pravatar.cc/150?u=alex"
  },
  {
    id: 2,
    name: "Sarah Miller",
    rating: 5,
    comment: "High-quality products and excellent customer service. Highly recommend!",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    id: 3,
    name: "David Chen",
    rating: 4,
    comment: "Great selection of gadgets. The website is very easy to navigate.",
    avatar: "https://i.pravatar.cc/150?u=david"
  }
];
