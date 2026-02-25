import { TopNav } from "@/components/TopNav";
import { BookCard } from "@/components/BookCard";
import { useBooks } from "@/hooks/use-books";
import { Loader2, Library } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: books, isLoading, error } = useBooks();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-12 sm:mb-16 max-w-2xl"
        >
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-foreground mb-4 sm:mb-6 leading-tight">
            Your Reading <br/><span className="text-muted-foreground italic">Sanctuary</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            A quiet place to immerse yourself in stories, essays, and ideas. 
            Pick up exactly where you left off.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="py-24 flex flex-col items-center justify-center text-muted-foreground">
            <Loader2 className="w-8 h-8 animate-spin mb-4 text-primary/50" />
            <p className="text-sm font-medium tracking-widest uppercase">DUSTING SHELVES...</p>
          </div>
        ) : error ? (
          <div className="py-24 flex flex-col items-center justify-center text-destructive">
            <p>Failed to load your library. Please try again.</p>
          </div>
        ) : !books || books.length === 0 ? (
          <div className="py-24 flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed border-border rounded-2xl bg-muted/10">
            <Library className="w-12 h-12 mb-4 opacity-50" />
            <h3 className="text-lg font-serif mb-2 text-foreground">Your library is empty</h3>
            <p className="text-sm text-center max-w-sm">
              Books added to your database will appear here beautifully formatted.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-12 sm:gap-x-8 sm:gap-y-16">
            {books.map((book, i) => (
              <BookCard key={book.id} book={book} index={i} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
