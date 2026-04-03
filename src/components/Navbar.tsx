import { Link, useRoute } from "wouter";
import { ShoppingBag, Menu, X, Store, Search } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useProducts } from "@/context/ProductContext";

export function Navbar() {
  const { totalCount } = useCart();
  const { products } = useProducts();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isHome] = useRoute("/");
  const [isProducts] = useRoute("/products");
  const [isContact] = useRoute("/contact");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const searchResults = searchQuery.trim().length > 1
    ? products.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
    : [];

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "glass-panel py-3 shadow-sm shadow-black/5" : "bg-transparent py-5"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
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

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {[
                { href: "/", label: "Home", active: isHome },
                { href: "/products", label: "Menu", active: isProducts },
                { href: "/contact", label: "Contact", active: isContact },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-semibold transition-colors hover:text-primary relative group ${item.active ? "text-primary" : "text-foreground/80"
                    }`}
                >
                  {item.label}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary rounded-full transition-all duration-300 ${item.active ? "w-full" : "w-0 group-hover:w-full"}`} />
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <div className="relative hidden md:block">
                <AnimatePresence>
                  {searchOpen && (
                    <motion.div
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 240, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <input
                        ref={searchRef}
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onBlur={() => { if (!searchQuery) setSearchOpen(false); }}
                        placeholder="Search snacks..."
                        className="w-full pl-4 pr-4 py-2 bg-white border-2 border-primary/20 rounded-xl font-medium text-sm focus:outline-none focus:border-primary transition-all"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Search results dropdown */}
                <AnimatePresence>
                  {searchResults.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute top-full mt-2 left-0 w-64 bg-white rounded-2xl shadow-xl border border-border overflow-hidden z-50"
                    >
                      {searchResults.map((p) => (
                        <Link
                          key={p.id}
                          href="/products"
                          onClick={() => { setSearchQuery(""); setSearchOpen(false); }}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors"
                        >
                          <span className="text-2xl">{p.emoji}</span>
                          <div>
                            <p className="font-semibold text-sm text-foreground">{p.name}</p>
                            <p className="text-xs text-primary font-bold">₹{p.price}</p>
                          </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="hidden md:flex p-2 text-foreground/70 hover:text-primary transition-colors rounded-lg hover:bg-primary/5"
              >
                {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
              </button>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative p-2 text-foreground/80 hover:text-primary transition-colors group"
              >
                <ShoppingBag className="w-6 h-6" />
                <AnimatePresence>
                  {totalCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-0 right-0 bg-accent text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm"
                    >
                      {totalCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-foreground/80"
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
            className="fixed inset-0 z-40 bg-background/97 backdrop-blur-xl md:hidden pt-24 pb-8 px-6 flex flex-col"
          >
            {/* Mobile Search */}
            <div className="relative mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search snacks..."
                className="w-full pl-11 pr-4 py-3.5 bg-muted/50 border-2 border-border rounded-2xl font-medium focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <nav className="flex flex-col gap-2">
              {[
                { href: "/", label: "🏠 Home" },
                { href: "/products", label: "🍿 Our Menu" },
                { href: "/cart", label: "🛒 Cart" },
                { href: "/contact", label: "📞 Contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="text-xl font-display font-bold px-4 py-4 rounded-2xl hover:bg-primary/10 hover:text-primary transition-all flex items-center justify-between group"
                >
                  {item.label}
                  {item.href === "/cart" && totalCount > 0 && (
                    <span className="bg-primary text-white text-sm px-3 py-1 rounded-full">
                      {totalCount} items
                    </span>
                  )}
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-8 border-t border-border text-center">
              <p className="text-sm font-semibold text-muted-foreground">Tasty Snacks at Pocket Price 😋</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}