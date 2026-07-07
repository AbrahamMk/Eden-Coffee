import { useState } from 'react';
import { motion } from 'motion/react';
import { Sliders, Check, ShoppingCart, ShieldCheck } from 'lucide-react';
import { products } from '../data';
import { Product } from '../types';

interface PeanutButterShowcaseProps {
  addToCart: (product: Product, quantity: number, options: { [key: string]: string }) => void;
}

export default function PeanutButterShowcase({ addToCart }: PeanutButterShowcaseProps) {
  const pbProducts = products.filter(p => p.category === 'peanut-butter');

  const [selectedOptions, setSelectedOptions] = useState<{ [productId: string]: { [optionName: string]: string } }>({});
  const [quantities, setQuantities] = useState<{ [productId: string]: number }>({});
  const [successMsg, setSuccessMsg] = useState<{ [productId: string]: string | null }>({});

  const handleOptionChange = (productId: string, optionName: string, value: string) => {
    setSelectedOptions(prev => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [optionName]: value
      }
    }));
  };

  const handleQuantityChange = (productId: string, val: number) => {
    if (val < 1) return;
    setQuantities(prev => ({ ...prev, [productId]: val }));
  };

  const getProductPrice = (product: Product) => {
    let basePrice = product.price;
    const sizeOption = selectedOptions[product.id]?.['Jar Size'];
    if (sizeOption && sizeOption.includes('Family Size')) {
      basePrice += 5.00;
    }
    return basePrice;
  };

  const handleAddToCart = (product: Product) => {
    const qty = quantities[product.id] || 1;
    
    // Build options
    const options: { [key: string]: string } = {};
    product.options?.forEach(opt => {
      options[opt.name] = selectedOptions[product.id]?.[opt.name] || opt.choices[0];
    });

    // Make a modified product reflecting final price for family size if selected
    const finalPrice = getProductPrice(product);
    const modifiedProduct = { ...product, price: finalPrice };

    addToCart(modifiedProduct, qty, options);

    setSuccessMsg(prev => ({ ...prev, [product.id]: `Added ${qty} to cart!` }));
    setTimeout(() => {
      setSuccessMsg(prev => ({ ...prev, [product.id]: null }));
    }, 2500);
  };

  return (
    <div className="pt-20 min-h-screen pb-24">
      {/* Intro Header */}
      <section className="bg-surface-container-low border-b border-outline-variant py-16 px-6 md:px-16 text-center relative overflow-hidden">
        <div className="texture-overlay absolute inset-0"></div>
        <div className="max-w-3xl mx-auto relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-widest bg-secondary-container px-3 py-1 rounded-full text-on-secondary-container">
            <span className="material-symbols-outlined text-sm">nutrition</span> 100% Pure Grind
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-semibold text-primary">
            The Stone-Ground Peanut Butter Collection
          </h1>
          <p className="font-sans text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
            Milled slowly for over 8 hours on heavy stone grinders to lock in absolute creamy goodness. Free of emulsifiers, refined sugar, and hydrogenated trans fats.
          </p>
        </div>
      </section>

      {/* Main Catalog Showcase */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 py-16 space-y-16">
        {pbProducts.map((product, idx) => {
          const isEven = idx % 2 === 0;
          const currentQty = quantities[product.id] || 1;
          const currentSuccess = successMsg[product.id];
          const displayedPrice = getProductPrice(product);

          return (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-16 border-b border-outline-variant last:border-b-0 last:pb-0`}
              id={`pb-item-${product.id}`}
            >
              {/* Image side */}
              <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'} relative`}>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-outline-variant bg-surface-container">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                {/* Visual Accent */}
                <div className="absolute top-4 left-4 bg-primary text-white px-4 py-1.5 rounded-full text-xs font-serif font-semibold tracking-wider flex items-center gap-1.5 shadow-md">
                  <span className="material-symbols-outlined text-sm text-secondary-container" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span> Milled in Gefersa
                </div>
              </div>

              {/* Interaction Details side */}
              <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'} space-y-6`}>
                <div>
                  <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">{product.origin}</span>
                  <h2 className="font-serif text-2xl md:text-3.5xl text-primary font-semibold mt-1">{product.name}</h2>
                  <p className="font-serif text-2xl font-bold text-secondary mt-2">${displayedPrice.toFixed(2)}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-primary tracking-wider uppercase">ARTISANAL MILLING</h4>
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                    {product.longDescription}
                  </p>
                  <p className="text-xs bg-surface-container px-3 py-1.5 rounded-lg border border-outline-variant text-primary inline-block font-semibold mt-2">
                    Profile: {product.profile}
                  </p>
                </div>

                {/* Technical Specifications */}
                <div className="grid grid-cols-2 gap-4 bg-surface-container-low p-4 rounded-xl border border-outline-variant text-xs">
                  {product.attributes.map((attr) => (
                    <div key={attr.label}>
                      <span className="text-on-surface-variant font-medium block">{attr.label}</span>
                      <span className="text-primary font-bold">{attr.value}</span>
                    </div>
                  ))}
                </div>

                {/* Customizable Options Form */}
                {product.options && (
                  <div className="space-y-4 pt-2">
                    <h4 className="text-xs font-bold text-primary tracking-wider uppercase flex items-center gap-1">
                      <Sliders className="w-3.5 h-3.5" /> Select Container Size
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {product.options.map((option) => (
                        <div key={option.name} className="space-y-1.5">
                          <label className="text-xs font-semibold text-on-surface-variant block">{option.name}</label>
                          <select
                            value={selectedOptions[product.id]?.[option.name] || option.choices[0]}
                            onChange={(e) => handleOptionChange(product.id, option.name, e.target.value)}
                            className="w-full bg-surface border border-outline-variant rounded-lg p-2.5 text-xs text-primary font-medium focus:ring-1 focus:ring-secondary focus:border-secondary outline-none transition"
                          >
                            {option.choices.map((choice) => (
                              <option key={choice} value={choice}>{choice}</option>
                            ))}
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions Bar */}
                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-outline-variant">
                  {/* Quantity selector */}
                  <div className="flex items-center border border-outline-variant rounded-lg bg-surface">
                    <button
                      onClick={() => handleQuantityChange(product.id, currentQty - 1)}
                      className="px-3.5 py-2.5 text-on-surface hover:bg-surface-container font-semibold transition"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 font-semibold text-sm text-primary w-12 text-center select-none">
                      {currentQty}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(product.id, currentQty + 1)}
                      className="px-3.5 py-2.5 text-on-surface hover:bg-surface-container font-semibold transition"
                    >
                      +
                    </button>
                  </div>

                  {/* Add to Cart button */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="flex-1 min-w-[180px] py-3 bg-secondary hover:bg-tertiary text-white rounded-lg font-sans font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow"
                  >
                    <ShoppingCart className="w-4 h-4" /> Add to Order
                  </button>
                </div>

                {currentSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-1.5 text-xs font-bold text-secondary text-right"
                  >
                    <Check className="w-4 h-4" /> {currentSuccess}
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </section>
    </div>
  );
}
