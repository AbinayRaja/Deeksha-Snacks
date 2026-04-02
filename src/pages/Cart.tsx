import { Link, useLocation } from "wouter";
import { useCart } from "@/context/CartContext";
import { Plus, Minus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice, totalCount } = useCart();
  const [, setLocation] = useLocation();

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4 flex flex-col items-center justify-center bg-gray-50/50">
        <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-12 h-12 text-primary" />
        </div>
        <h2 className="text-3xl font-display font-black text-foreground mb-4">Your cart is empty</h2>
        <p className="text-muted-foreground font-medium mb-8 text-center max-w-md">
          Looks like you haven't added any snacks to your cart yet. Let's fix that!
        </p>
        <Link 
          href="/products"
          className="px-8 py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 active-elevate-2"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-display font-black text-foreground">Your Cart</h1>
          <span className="bg-primary/10 text-primary font-bold px-4 py-1.5 rounded-full">
            {totalCount} Items
          </span>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-border overflow-hidden">
          <div className="p-6 sm:p-8">
            <div className="space-y-6">
              {items.map((item, index) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 sm:gap-6 pb-6 border-b border-border last:border-0 last:pb-0"
                >
                  <div className={`w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-2xl flex items-center justify-center text-4xl ${item.colorClass}`}>
                    {item.emoji}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold font-display text-foreground truncate mb-1">
                      {item.name}
                    </h3>
                    <p className="text-primary font-black text-lg">₹{item.price}</p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-end sm:items-center gap-4">
                    <div className="flex items-center gap-3 bg-secondary/10 px-3 py-2 rounded-xl border border-secondary/20">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center bg-white rounded-lg text-secondary-foreground shadow-sm hover:bg-secondary hover:text-white transition-colors active-elevate-2"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-bold w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center bg-white rounded-lg text-secondary-foreground shadow-sm hover:bg-secondary hover:text-white transition-colors active-elevate-2"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors active-elevate-2"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="bg-gray-50/80 p-6 sm:p-8 border-t border-border">
            <div className="flex justify-between items-center mb-2">
              <span className="text-muted-foreground font-semibold text-lg">Subtotal</span>
              <span className="font-bold text-lg text-foreground">₹{totalPrice}</span>
            </div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-muted-foreground font-semibold">Delivery</span>
              <span className="text-green-600 font-bold">Free</span>
            </div>
            <div className="flex justify-between items-center pt-6 border-t border-border mb-8">
              <span className="text-2xl font-display font-black">Total</span>
              <span className="text-3xl font-display font-black text-primary">₹{totalPrice}</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setLocation("/order")}
                className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary/25 hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 transition-all flex justify-center items-center gap-2"
              >
                Proceed to Checkout <ArrowRight className="w-5 h-5" />
              </button>
              <Link
                href="/products"
                className="flex-1 py-4 bg-white text-foreground border-2 border-border rounded-2xl font-bold text-lg hover:border-foreground/30 transition-colors flex justify-center items-center active-elevate-2"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
