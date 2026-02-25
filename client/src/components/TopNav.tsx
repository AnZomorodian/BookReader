import { Link } from "wouter";
import { BookMarked } from "lucide-react";
import { motion } from "framer-motion";

export function TopNav() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full glass-panel border-x-0 border-t-0"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="flex items-center gap-3 group outline-none rounded-md focus-visible:ring-2 focus-visible:ring-primary/50 p-1 -ml-1">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
              <BookMarked className="w-4 h-4" />
            </div>
            <span className="font-serif text-xl sm:text-2xl font-medium tracking-tight">
              Lumina
            </span>
          </Link>
          
          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">Library</Link>
            <Link href="/collections" className="hover:text-foreground transition-colors">Collections</Link>
            <Link href="/settings" className="hover:text-foreground transition-colors">Settings</Link>
          </nav>
        </div>
      </div>
    </motion.header>
  );
}
