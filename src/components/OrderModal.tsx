import { motion } from 'motion/react';
import { X, Trash2, ShieldCheck, ShoppingCart, Loader2, Sparkles, PhoneCall } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { CartItem, OrderDetails } from '../types';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  updateCartQty: (itemId: string, newQty: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
}

export default function OrderModal({
  isOpen,
  onClose,
  cart,
  updateCartQty,
  removeFromCart,
  clearCart
}: OrderModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [notes, setNotes] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [invoice, setInvoice] = useState<OrderDetails & { orderId: string; date: string; grandTotal: number } | null>(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? 3.50 : 0; // standard delivery fee
  const grandTotal = subtotal + deliveryFee;

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!customerName || !customerPhone || !deliveryAddress) return;

    setIsSubmitting(true);

    // Simulate luxury packing and order logging
    setTimeout(() => {
      const simulatedOrder = {
        orderId: `EDN-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        items: [...cart],
        customerName,
        customerPhone,
        customerEmail,
        deliveryAddress,
        paymentMethod,
        notes,
        grandTotal
      };

      setInvoice(simulatedOrder);
      setIsSubmitting(false);
      clearCart();
    }, 2000);
  };

  const handleCloseInvoice = () => {
    setInvoice(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/55 backdrop-blur-xs flex justify-end">
      {/* Sliding Dialog container */}
      <div className="w-full max-w-2xl bg-surface border-l border-outline-variant min-h-screen shadow-2xl relative flex flex-col justify-between">
        <div className="texture-overlay absolute inset-0 pointer-events-none"></div>

        {/* Invoice Page (Checkout Success) */}
        {invoice ? (
          <div className="p-8 md:p-12 space-y-8 relative z-10 flex flex-col justify-between h-full overflow-y-auto">
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-secondary-container rounded-full text-secondary mb-2">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </div>
                <h2 className="font-serif text-3xl text-primary font-bold">Your Order Is Sown!</h2>
                <p className="font-sans text-xs text-on-surface-variant">Order Serial: <strong className="text-primary">{invoice.orderId}</strong> • {invoice.date}</p>
              </div>

              {/* Invoice Specs */}
              <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-6 space-y-4 text-xs">
                <div className="border-b border-outline-variant pb-3 flex justify-between items-center">
                  <span className="font-bold text-primary text-sm">Receipt Breakdown</span>
                  <span className="text-secondary font-bold font-mono text-sm">${invoice.grandTotal.toFixed(2)}</span>
                </div>

                <div className="space-y-3">
                  {invoice.items.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <div>
                        <span className="font-bold text-primary">{item.product.name}</span>
                        <span className="text-on-surface-variant block mt-0.5">
                          Qty: {item.quantity} • {Object.entries(item.selectedOptions).map(([k, v]) => `${k}: ${v}`).join(', ')}
                        </span>
                      </div>
                      <span className="font-semibold text-primary font-mono">${(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-outline-variant pt-3 space-y-2 text-[11px] text-on-surface-variant">
                  <div className="flex justify-between">
                    <span>Milling Subtotal</span>
                    <span className="font-mono">${(invoice.grandTotal - 3.50).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Local Delivery</span>
                    <span className="font-mono">$3.50</span>
                  </div>
                  <div className="flex justify-between font-bold text-primary text-xs pt-1 border-t border-dotted border-outline-variant">
                    <span>Grand Total</span>
                    <span className="font-mono">${invoice.grandTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Delivery info */}
              <div className="bg-surface-container p-6 rounded-2xl border border-outline-variant text-xs space-y-3">
                <h4 className="font-serif text-sm font-bold text-primary">Delivery &amp; Courier Logistics</h4>
                <div className="grid grid-cols-2 gap-4 text-on-surface-variant">
                  <div>
                    <span className="font-semibold block text-primary">Consignee</span>
                    <span>{invoice.customerName}</span>
                  </div>
                  <div>
                    <span className="font-semibold block text-primary">Telephone</span>
                    <span>{invoice.customerPhone}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="font-semibold block text-primary">Destination Address</span>
                    <span>{invoice.deliveryAddress}</span>
                  </div>
                  <div>
                    <span className="font-semibold block text-primary">Payment Type</span>
                    <span>{invoice.paymentMethod}</span>
                  </div>
                </div>
              </div>

              <div className="text-center p-4 bg-secondary-container/50 border border-secondary/20 rounded-xl flex items-center gap-3 text-xs text-on-secondary-container">
                <PhoneCall className="w-5 h-5 text-secondary shrink-0" />
                <p className="text-left">
                  Our Gefersa fulfillment crew is preparing your artisanal package. A courier will call your telephone <strong className="text-primary">{invoice.customerPhone}</strong> to confirm dispatch shortly!
                </p>
              </div>
            </div>

            <button
              onClick={handleCloseInvoice}
              className="mt-6 w-full py-4 bg-secondary hover:bg-tertiary text-white rounded-xl font-sans font-semibold text-sm transition shadow"
            >
              Back To Store
            </button>
          </div>
        ) : (
          /* Normal Cart & Checkout Page */
          <div className="flex flex-col h-screen relative z-10">
            {/* Header */}
            <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-secondary" />
                <h2 className="font-serif text-xl font-semibold text-primary">Your Selected Items</h2>
                <span className="bg-secondary text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                  {cart.length}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-on-surface-variant hover:text-primary transition rounded-full hover:bg-surface-container"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main content split */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center mx-auto text-on-surface-variant">
                    <ShoppingCart className="w-6 h-6" />
                  </div>
                  <p className="font-sans text-sm text-on-surface-variant">Your order sheet is currently empty.</p>
                  <button
                    onClick={onClose}
                    className="px-6 py-2 bg-secondary text-white font-semibold text-xs rounded-lg uppercase tracking-wider hover:bg-tertiary transition"
                  >
                    Select Products
                  </button>
                </div>
              ) : (
                <>
                  {/* Cart List */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-primary tracking-wider uppercase border-b border-outline-variant pb-2">Order Summary</h3>
                    
                    {cart.map((item) => (
                      <div 
                        key={item.id} 
                        className="flex gap-4 p-4 bg-surface-container-low rounded-xl border border-outline-variant relative group"
                      >
                        <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-surface-container border border-outline-variant">
                          <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                        </div>
                        
                        <div className="flex-1 space-y-1 pr-6">
                          <h4 className="font-serif text-sm font-bold text-primary leading-tight">{item.product.name}</h4>
                          <p className="text-[11px] text-on-surface-variant leading-relaxed">
                            {Object.entries(item.selectedOptions).map(([k, v]) => `${k}: ${v}`).join(', ')}
                          </p>
                          <div className="flex items-center justify-between pt-1">
                            <span className="font-bold text-secondary font-mono text-sm">${(item.product.price * item.quantity).toFixed(2)}</span>
                            
                            {/* Quantity buttons */}
                            <div className="flex items-center border border-outline-variant rounded-md bg-surface text-xs">
                              <button
                                onClick={() => updateCartQty(item.id, item.quantity - 1)}
                                className="px-2 py-1 text-on-surface hover:bg-surface-container font-semibold"
                              >
                                -
                              </button>
                              <span className="px-2.5 font-semibold text-primary select-none">{item.quantity}</span>
                              <button
                                onClick={() => updateCartQty(item.id, item.quantity + 1)}
                                className="px-2 py-1 text-on-surface hover:bg-surface-container font-semibold"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Delete button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="absolute top-4 right-4 text-on-surface-variant hover:text-error transition p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Pricing Overview */}
                  <div className="bg-surface-container p-5 rounded-2xl border border-outline-variant text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Selected Items Subtotal</span>
                      <span className="font-bold text-primary font-mono">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Estimated Delivery Courier</span>
                      <span className="font-bold text-primary font-mono">${deliveryFee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-primary pt-2 border-t border-outline-variant">
                      <span>Grand Total</span>
                      <span className="font-mono text-secondary">${grandTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Checkout Form */}
                  <form onSubmit={handleCheckout} className="space-y-4 pt-4 border-t border-outline-variant">
                    <h3 className="text-xs font-bold text-primary tracking-wider uppercase">Fulfillment Details</h3>
                    
                    <div className="space-y-3 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-on-surface-variant font-semibold">Your Full Name *</label>
                          <input
                            type="text"
                            required
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="e.g. Almaz Tolossa"
                            className="w-full bg-surface border border-outline-variant rounded-lg p-3 text-primary placeholder-outline outline-none focus:border-secondary transition"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-on-surface-variant font-semibold">Telephone Number *</label>
                          <input
                            type="tel"
                            required
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            placeholder="e.g. 0911251346"
                            className="w-full bg-surface border border-outline-variant rounded-lg p-3 text-primary placeholder-outline outline-none focus:border-secondary transition"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-on-surface-variant font-semibold">Email Address (Optional)</label>
                        <input
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="e.g. almaz@gmail.com"
                          className="w-full bg-surface border border-outline-variant rounded-lg p-3 text-primary placeholder-outline outline-none focus:border-secondary transition"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-on-surface-variant font-semibold">Delivery Destination Address *</label>
                        <input
                          type="text"
                          required
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="e.g. Bole Subcity, Atlas Area, Addis Ababa"
                          className="w-full bg-surface border border-outline-variant rounded-lg p-3 text-primary placeholder-outline outline-none focus:border-secondary transition"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-on-surface-variant font-semibold">Payment Method</label>
                          <select
                            value={paymentMethod}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="w-full bg-surface border border-outline-variant rounded-lg p-3 text-primary font-medium outline-none focus:border-secondary transition"
                          >
                            <option value="Cash on Delivery">Cash on Delivery</option>
                            <option value="CBE Birr Wallet">CBE Birr Wallet</option>
                            <option value="Telebirr Transfer">Telebirr Transfer</option>
                            <option value="Direct Bank Wire">Direct Bank Wire</option>
                          </select>
                        </div>
                        
                        <div className="space-y-1">
                          <label className="text-on-surface-variant font-semibold">Special Notes (Optional)</label>
                          <input
                            type="text"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="e.g. Leave with security guard"
                            className="w-full bg-surface border border-outline-variant rounded-lg p-3 text-primary placeholder-outline outline-none focus:border-secondary transition"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-secondary hover:bg-tertiary disabled:bg-outline text-white rounded-xl font-sans font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow mt-4"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Verifying Crops &amp; Dispatching...
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="w-4 h-4" /> Place Artisanal Order
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
