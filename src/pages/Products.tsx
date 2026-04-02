import { useState, useMemo } from "react";
import { Category } from "@/data/products";
import { useProducts } from "@/context/ProductContext";
import { ProductCard } from "@/components/ProductCard";
import { Search, SlidersHorizontal, ArrowDownAZ, ArrowUpZA } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Products() {
  const { products, categories } = useProducts();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | null>(null);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortOrder === "asc") {
      result = result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "desc") {
      result = result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [searchQuery, activeCategory, sortOrder]);

  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      {/* Page Header */}
      <div className="bg-primary/5 py-12 mb-8 border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-black text-foreground mb-4">
            Our Menu
          </h1>
          <p className="text-muted-foreground font-medium text-lg max-w-2xl mx-auto">
            Discover our full range of crispy, crunchy, and flavor-packed snacks.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row gap-6 mb-10 items-start lg:items-center justify-between">
          
          {/* Search Bar */}
          <div className="relative w-full lg:w-96 flex-shrink-0">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <input
              type="text"
              placeholder="Search for a snack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 bg-white border-2 border-border rounded-2xl text-foreground font-medium focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full justify-end">
            {/* Sort Dropdown */}
            <div className="relative flex-shrink-0 w-full sm:w-auto">
               <select
                 value={sortOrder || ""}
                 onChange={(e) => setSortOrder(e.target.value as any || null)}
                 className="appearance-none w-full sm:w-auto px-5 py-3.5 bg-white border-2 border-border rounded-2xl text-foreground font-bold focus:outline-none focus:border-primary transition-all cursor-pointer shadow-sm pr-10"
               >
                 <option value="">Sort by Relevance</option>
                 <option value="asc">Price: Low to High</option>
                 <option value="desc">Price: High to Low</option>
               </select>
               <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                 {sortOrder === 'asc' ? <ArrowDownAZ className="w-5 h-5 text-muted-foreground" /> : sortOrder === 'desc' ? <ArrowUpZA className="w-5 h-5 text-muted-foreground" /> : <SlidersHorizontal className="w-5 h-5 text-muted-foreground" />}
               </div>
            </div>

            {/* Categories */}
            <div className="flex items-center gap-2 overflow-x-auto w-full pb-2 sm:pb-0 scrollbar-hide">
              <button
                onClick={() => setActiveCategory("All")}
                className={`flex-shrink-0 px-5 py-3 rounded-xl font-bold transition-all border-2 ${
                  activeCategory === "All"
                    ? "bg-primary text-white border-primary shadow-md shadow-primary/20"
                    : "bg-white text-foreground border-border hover:border-primary/50"
                }`}
              >
                All
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`flex-shrink-0 px-5 py-3 rounded-xl font-bold transition-all border-2 ${
                    activeCategory === category
                      ? "bg-primary text-white border-primary shadow-md shadow-primary/20"
                      : "bg-white text-foreground border-border hover:border-primary/50"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="text-center py-20 bg-white rounded-3xl border border-border shadow-sm max-w-2xl mx-auto"
          >
            <span className="text-7xl mb-6 block drop-shadow-md">😔</span>
            <h3 className="text-3xl font-display font-bold text-foreground mb-3">No snacks found</h3>
            <p className="text-muted-foreground font-medium text-lg mb-8 px-6">We couldn't find any snacks matching your search. Try a different search term or category!</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
                setSortOrder(null);
              }}
              className="px-8 py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-primary/90 hover:-translate-y-1 transition-all shadow-lg shadow-primary/20 active-elevate-2"
            >
              Clear all filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}