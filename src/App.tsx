import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import AboutUs from './components/AboutUs';
import CoffeeShowcase from './components/CoffeeShowcase';
import PeanutButterShowcase from './components/PeanutButterShowcase';
import ContactForm from './components/ContactForm';
import OrderModal from './components/OrderModal';
import { Product, CartItem } from './types';

export default function App() {
  const [currentTab, setTab] = useState<string>('about-us'); // Default to 'about-us' as requested & in screenshots
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Load initial cart state if any
  useEffect(() => {
    const saved = localStorage.getItem('eden_cart');
    if (saved) {
      try {
        setCart(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
  }, []);

  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('eden_cart', JSON.stringify(newCart));
  };

  const addToCart = (product: Product, quantity: number, options: { [key: string]: string }) => {
    // Generate an ID based on options serialization to distinguish unique custom options
    const optionsKey = Object.entries(options)
      .map(([k, v]) => `${k}:${v}`)
      .sort()
      .join('|');
    const itemId = optionsKey ? `${product.id}-${optionsKey}` : product.id;

    const existingIndex = cart.findIndex(item => item.id === itemId);
    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += quantity;
      saveCart(updated);
    } else {
      const newItem: CartItem = {
        id: itemId,
        product,
        quantity,
        selectedOptions: options
      };
      saveCart([...cart, newItem]);
    }
  };

  const updateCartQty = (itemId: string, newQty: number) => {
    if (newQty < 1) {
      removeFromCart(itemId);
      return;
    }
    const updated = cart.map(item => 
      item.id === itemId ? { ...item, quantity: newQty } : item
    );
    saveCart(updated);
  };

  const removeFromCart = (itemId: string) => {
    const filtered = cart.filter(item => item.id !== itemId);
    saveCart(filtered);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const getCartCount = () => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  };

  const renderActiveTab = () => {
    switch (currentTab) {
      case 'home':
        return <Home setTab={setTab} addToCart={addToCart} />;
      case 'coffee':
        return <CoffeeShowcase addToCart={addToCart} />;
      case 'peanut-butter':
        return <PeanutButterShowcase addToCart={addToCart} />;
      case 'contact':
        return <ContactForm />;
      case 'about-us':
      default:
        return <AboutUs />;
    }
  };

  return (
    <div className="bg-surface text-on-surface font-sans min-h-screen flex flex-col justify-between">
      {/* Dynamic Header */}
      <Navbar 
        currentTab={currentTab} 
        setTab={setTab} 
        cartCount={getCartCount()} 
        openCart={() => setIsCartOpen(true)} 
      />

      {/* Main Viewport with Staggered animations */}
      <main className="flex-1">
        {renderActiveTab()}
      </main>

      {/* Persistent Brand Footer */}
      <footer className="border-t border-outline-variant py-16 bg-primary-container text-white" id="app-footer">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-6 md:px-16 max-w-7xl mx-auto">
          <div>
            <div className="font-serif text-xl md:text-2xl mb-6 font-bold text-white">
              Eden Coffee &amp; Peanut Butter
            </div>
            <p className="font-sans text-sm mb-6 text-on-primary-container leading-relaxed">
              Bringing the authentic flavors of Gefersa, Oromia to the global market through sustainable, artisanal, trace-forward manufacturing.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:bg-secondary hover:text-white transition-all text-on-primary-container hover:border-white"
                id="social-ig"
              >
                <span className="material-symbols-outlined text-xl">camera</span>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:bg-secondary hover:text-white transition-all text-on-primary-container hover:border-white"
                id="social-fb"
              >
                <span className="material-symbols-outlined text-xl">face_nod</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-sans text-xs font-bold uppercase mb-2 text-secondary-container tracking-wider">Explore</h4>
            {[
              { id: 'home', label: 'Home' },
              { id: 'about-us', label: 'About Us' },
              { id: 'coffee', label: 'Coffee' },
              { id: 'peanut-butter', label: 'Peanut Butter' },
              { id: 'contact', label: 'Contact' }
            ].map((link) => (
              <a 
                key={link.id}
                onClick={() => {
                  setTab(link.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`font-sans text-sm cursor-pointer hover:text-secondary-container transition-colors ${
                  currentTab === link.id ? 'font-bold text-secondary-container' : 'text-on-primary-container'
                }`}
                id={`footer-link-${link.id}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-sans text-xs font-bold uppercase mb-2 text-secondary-container tracking-wider">Legal</h4>
            <a href="#" className="font-sans text-sm text-on-primary-container hover:text-secondary-container transition-colors" id="legal-privacy">Privacy Policy</a>
            <a href="#" className="font-sans text-sm text-on-primary-container hover:text-secondary-container transition-colors" id="legal-terms">Terms of Service</a>
            
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="font-sans text-xs text-on-primary-container">
                © {new Date().getFullYear()} Eden Coffee &amp; Peanut Butter Manufacturing. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Checkout Drawer Modal */}
      <OrderModal 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        updateCartQty={updateCartQty}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />
    </div>
  );
}
