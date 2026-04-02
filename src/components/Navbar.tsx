import { Link, useRoute } from "wouter";
import { ShoppingBag, Search, Menu, X, Store } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const { totalCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isHome] = useRoute("/");
  const [isProducts] = useRoute("/products");
  const [isContact] = useRoute("/contact");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "glass-panel py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-primary text-white p-2 rounded-xl group-hover:scale-105 transition-transform shadow-md shadow-primary/20">
                <Store className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-display font-black text-foreground leading-none">
                  Deeksha <span className="text-primary">Snacks</span>
                </h1>
                <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground hidden sm:block">
                  Pocket Price 😋
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="/"
                className={`font-semibold transition-colors hover:text-primary ${
                  isHome ? "text-primary" : "text-foreground/80"
                }`}
              >
                Home
              </Link>
              <Link
                href="/products"
                className={`font-semibold transition-colors hover:text-primary ${
                  isProducts ? "text-primary" : "text-foreground/80"
                }`}
              >
                Menu
              </Link>
              <Link
                href="/contact"
                className={`font-semibold transition-colors hover:text-primary ${
                  isContact ? "text-primary" : "text-foreground/80"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <Link
                href="/cart"
                className="relative p-2 text-foreground/80 hover:text-primary transition-colors active-elevate-2 group"
              >
                <ShoppingBag className="w-6 h-6" />
                <AnimatePresence>
                  {totalCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-0 right-0 bg-accent text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm group-hover:animate-pulse"
                    >
                      {totalCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
              
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-foreground/80 active-elevate-2"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl md:hidden pt-24 pb-8 px-4 flex flex-col"
          >
            <nav className="flex flex-col gap-6 text-2xl font-display font-bold text-center mt-12">
              <Link href="/" onClick={closeMenu} className="hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/products" onClick={closeMenu} className="hover:text-primary transition-colors">
                Our Menu
              </Link>
              <Link href="/contact" onClick={closeMenu} className="hover:text-primary transition-colors">
                Contact
              </Link>
              <Link href="/cart" onClick={closeMenu} className="hover:text-primary transition-colors flex items-center justify-center gap-2">
                Cart
                {totalCount > 0 && (
                  <span className="bg-primary text-white text-sm px-3 py-1 rounded-full">
                    {totalCount} items
                  </span>
                )}
              </Link>
            </nav>
            
            <div className="mt-auto pt-8 border-t border-border flex justify-center">
              <p className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                Tasty Snacks at Pocket Price 😋
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
