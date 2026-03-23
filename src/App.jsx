import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import HomePage from "./components/HomePage";
import CategoryPage from "./components/CategoryPage";
import CartPage from "./components/CartPage";
import CartSidebar from "./components/CartSidebar";

import { products } from "./data/products";
function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const addToCart = (product) => {
    const existing = cart.find(i => i.id === product.id);
    if (existing) {
      setCart(cart.map(i =>
        i.id === product.id
          ? { ...i, quantity: i.quantity + 1 }
          : i
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(i => i.id !== id));
  };

  const updateQuantity = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
    } else {
      setCart(cart.map(i =>
        i.id === id ? { ...i, quantity: qty } : i
      ));
    }
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const getTotalItems = () => {
    return cart.reduce((t, i) => t + i.quantity, 0);
  };

  return (
    <BrowserRouter>
      <Header 
        cartItemCount={getTotalItems()} 
        onCartClick={toggleCart}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <Routes>
        <Route path="/" element={
          <HomePage 
            products={products}
            onAddToCart={addToCart}
            searchTerm={searchTerm}
          />
        } />

        <Route path="/category/:category" element={
          <CategoryPage 
            products={products}
            onAddToCart={addToCart}
          />
        } />

        <Route path="/cart" element={
          <CartPage 
            cart={cart}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeFromCart}
          />
        } />
      </Routes>

      <CartSidebar 
        isOpen={isCartOpen}
        onClose={toggleCart}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
      />
    </BrowserRouter>
  );
}

export default App;
