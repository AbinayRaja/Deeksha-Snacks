import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Plus, Minus, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const { items, addToCart, updateQuantity } = useCart();
  
  const cartItem = items.find((item) => item.id === product.id);
  const quantity = cartItem?.quantity || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="bg-card rounded-3xl p-4 shadow-lg shadow-black/5 border border-border/50 hover:shadow-xl hover:border-primary/20 hover:-translate-y-1 transition-all duration-300 flex flex-col group h-full"
    >
      <div className="relative h-44 w-full overflow-hidden rounded-t-2xl rounded-b-xl mb-5 bg-muted group-hover:scale-[1.02] transition-transform duration-300">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            target.nextElementSibling?.classList.remove('hidden');
          }}
        />
        <div className={`hidden absolute inset-0 flex items-center justify-center text-6xl ${product.colorClass}`}>
          {product.emoji}
        </div>
      </div>
      
      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <span className={`text-[10px] uppercase font-black tracking-widest px-2 py-1 rounded-md bg-primary/10 text-primary`}>
            {product.category}
          </span>
        </div>
        
        <h3 className="font-display font-bold text-lg text-foreground leading-tight mb-2">
          {product.name}
        </h3>
        
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="font-display font-black text-2xl text-primary">
            ₹{product.price}
          </span>
          
          {quantity > 0 ? (
            <div className="flex items-center gap-3 bg-secondary/10 px-2 py-1.5 rounded-xl border border-secondary/20">
              <button
                onClick={() => updateQuantity(product.id, quantity - 1)}
                className="w-7 h-7 flex items-center justify-center bg-white rounded-lg text-secondary-foreground shadow-sm hover:bg-secondary hover:text-white transition-colors active-elevate-2"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-bold w-4 text-center">{quantity}</span>
              <button
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="w-7 h-7 flex items-center justify-center bg-white rounded-lg text-secondary-foreground shadow-sm hover:bg-secondary hover:text-white transition-colors active-elevate-2"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => addToCart(product)}
              className="w-10 h-10 flex items-center justify-center bg-primary text-white rounded-xl shadow-md shadow-primary/25 hover:bg-primary/90 hover:scale-105 transition-all active-elevate-2 group-hover:w-full group-hover:justify-between group-hover:px-4"
            >
              <span className="hidden group-hover:block font-bold whitespace-nowrap overflow-hidden">Add</span>
              <ShoppingCart className="w-5 h-5 flex-shrink-0" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
