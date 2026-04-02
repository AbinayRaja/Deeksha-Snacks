import { Store, Heart } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/50 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-primary/10 text-primary p-2 rounded-xl">
              <Store className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-display font-black text-foreground">
              Deeksha <span className="text-primary">Snacks</span>
            </h2>
          </div>
          <p className="text-muted-foreground font-medium max-w-sm">
            Serving the freshest, crunchiest, and most delicious pocket-friendly snacks to satisfy your cravings.
          </p>
        </div>

        <nav className="flex gap-6 font-semibold text-muted-foreground">
           <Link href="/" className="hover:text-primary transition-colors">Home</Link>
           <Link href="/products" className="hover:text-primary transition-colors">Menu</Link>
           <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
        </nav>

        <div className="flex flex-col items-center md:items-end gap-2 text-sm text-muted-foreground font-semibold">
          <div className="flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-accent fill-accent animate-pulse" /> for snack lovers
          </div>
          <p>© {new Date().getFullYear()} Deeksha Snacks</p>
        </div>
      </div>
    </footer>
  );
}
