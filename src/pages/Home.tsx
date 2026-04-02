import { Link } from "wouter";
import { useProducts } from "@/context/ProductContext";
import { ProductCard } from "@/components/ProductCard";
import { ArrowRight, Star, Clock, ShieldCheck, Flame } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { products } = useProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Image / Pattern */}
        <div className="absolute inset-0 -z-10">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Warm festive background" 
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm mb-6 border border-primary/20">
              <Flame className="w-4 h-4" /> Sizzling Hot Deals
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-black text-foreground mb-6 leading-tight">
              Tasty Snacks at <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Pocket Price 😋
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-medium max-w-2xl mx-auto mb-10">
              Craving something crunchy, spicy, or sweet? Deeksha Snacks brings you the best quality munchies starting at just ₹20!
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/products" 
                className="px-8 py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 hover:-translate-y-1 active:translate-y-0 transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                Shop Menu Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                href="/products" 
                className="px-8 py-4 bg-white text-foreground border-2 border-border rounded-2xl font-bold text-lg hover:border-primary hover:text-primary transition-colors active-elevate-2 w-full sm:w-auto justify-center flex"
              >
                View ₹20 Specials
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Star, title: "Premium Quality", desc: "Made with the finest ingredients for the perfect crunch." },
              { icon: ShieldCheck, title: "Hygienic prep", desc: "Prepared and packed with strict cleanliness standards." },
              { icon: Clock, title: "Always Fresh", desc: "Fresh batches made daily to ensure maximum flavor." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center p-6 rounded-3xl bg-background border border-border/50"
              >
                <div className="w-14 h-14 bg-secondary/20 text-secondary-foreground rounded-2xl flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold font-display mb-2">{feature.title}</h3>
                <p className="text-muted-foreground font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-black mb-4">Customer Favorites</h2>
              <p className="text-muted-foreground font-medium text-lg">Our most loved snacks that fly off the shelves.</p>
            </div>
            <Link 
              href="/products" 
              className="text-primary font-bold hover:underline flex items-center gap-1"
            >
              See all snacks <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
