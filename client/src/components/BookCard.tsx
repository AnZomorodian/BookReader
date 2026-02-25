import { Link } from "wouter";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import type { Book } from "@shared/schema";
import { useProgress } from "@/hooks/use-progress";

interface BookCardProps {
  book: Book;
  index: number;
}

export function BookCard({ book, index }: BookCardProps) {
  const { data: progress } = useProgress(book.id);
  
  const percentage = 
    progress && book.totalPages 
      ? Math.round((progress.currentPage / book.totalPages) * 100) 
      : 0;

  return (
    <Link href={`/read/${book.id}`} className="group block outline-none">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
        className="flex flex-col gap-4 h-full"
      >
        <div className="relative aspect-[2/3] w-full rounded-md sm:rounded-lg overflow-hidden shadow-book bg-muted/30 transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:shadow-xl group-focus-visible:ring-4 group-focus-visible:ring-primary/30">
          {/* Subtle book spine effect */}
          <div className="absolute left-0 top-0 bottom-0 w-[4%] bg-gradient-to-r from-black/20 to-transparent z-10 mix-blend-overlay" />
          
          {book.coverUrl ? (
            <img 
              src={book.coverUrl} 
              alt={`Cover of ${book.title}`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-muted to-background border border-border">
              <BookOpen className="w-12 h-12 text-muted-foreground/30 mb-4" />
              <h3 className="font-serif text-lg font-medium text-foreground/80 line-clamp-3 leading-snug">
                {book.title}
              </h3>
            </div>
          )}
          
          {/* Progress overlay */}
          {progress && progress.currentPage > 1 && (
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-black/20 backdrop-blur-sm z-20">
              <div 
                className="h-full bg-primary" 
                style={{ width: `${Math.max(2, percentage)}%` }}
              />
            </div>
          )}
        </div>
        
        <div className="flex flex-col gap-1 px-1">
          <h2 className="font-serif font-medium text-base sm:text-lg text-foreground leading-tight group-hover:text-primary transition-colors line-clamp-2">
            {book.title}
          </h2>
          <p className="text-sm text-muted-foreground tracking-wide">
            {book.author}
          </p>
          
          {progress && progress.currentPage > 1 && (
            <p className="text-xs text-muted-foreground/70 mt-1 font-medium">
              {percentage}% read
            </p>
          )}
        </div>
      </motion.div>
    </Link>
  );
}
