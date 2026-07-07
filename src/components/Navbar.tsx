import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  currentTab: string;
  setTab: (tab: string) => void;
  cartCount: number;
  openCart: () => void;
}

export default function Navbar({ currentTab, setTab, cartCount, openCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about-us', label: 'About Us' },
    { id: 'coffee', label: 'Coffee' },
    { id: 'peanut-butter', label: 'Peanut Butter' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-outline-variant transition-all duration-300">
      <nav className="flex justify-between items-center px-6 md:px-16 h-20 max-w-7xl mx-auto">
        {/* Brand Logo */}
        <div 
          onClick={() => setTab('home')}
          className="font-serif text-xl md:text-2xl font-bold text-primary cursor-pointer tracking-tight"
          id="nav-logo"
        >
          Eden Coffee &amp; Peanut Butter
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              onClick={() => {
                setTab(link.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-body-md cursor-pointer transition-all duration-200 pb-1 ${
                currentTab === link.id
                  ? 'text-secondary font-bold border-b-2 border-secondary'
                  : 'text-on-surface-variant hover:text-secondary'
              }`}
              id={`nav-link-${link.id}`}
            >
              {link.label}
            </a>
          ))}

          {/* Cart Button */}
          <button
            onClick={openCart}
            className="relative p-2 text-primary hover:text-secondary transition-colors"
            aria-label="Shopping Cart"
            id="nav-cart-btn"
          >
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse shadow">
                {cartCount}
              </span>
            )}
          </button>

          {/* Call to Action */}
          <button 
            onClick={() => {
              setTab('coffee');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-6 py-2.5 bg-primary-container text-on-primary rounded-lg font-sans font-semibold text-sm hover:bg-tertiary transition-all duration-200 shadow-sm"
            id="nav-order-btn"
          >
            Order Now
          </button>
        </div>

        {/* Mobile Toggle & Cart */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={openCart}
            className="relative p-2 text-primary hover:text-secondary transition-colors"
            aria-label="Shopping Cart"
            id="mobile-cart-btn"
          >
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-primary hover:text-secondary transition-colors"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-b border-outline-variant px-6 py-6 space-y-4 animate-fadeIn shadow-lg">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                onClick={() => {
                  setTab(link.id);
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-body-lg cursor-pointer py-1.5 px-3 rounded-lg transition-colors ${
                  currentTab === link.id
                    ? 'bg-secondary-container text-on-secondary-container font-semibold'
                    : 'text-on-surface hover:bg-surface-container'
                }`}
                id={`mobile-nav-link-${link.id}`}
              >
                {link.label}
              </a>
            ))}
            
            <button
              onClick={() => {
                setTab('coffee');
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-2 w-full py-3 bg-primary-container text-on-primary rounded-lg font-sans font-semibold text-center hover:bg-tertiary transition-all"
              id="mobile-order-btn"
            >
              Order Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
