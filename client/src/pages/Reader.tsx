import { useState, useEffect, useRef, useMemo } from "react";
import { useRoute } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Document, Page, pdfjs } from "react-pdf";
import { useDebounceCallback } from "usehooks-ts";
import { 
  ChevronLeft, 
  ChevronRight, 
  ArrowLeft, 
  Settings, 
  List, 
  Maximize2,
  Loader2
} from "lucide-react";

import { useBook } from "@/hooks/use-books";
import { useProgress, useUpdateProgress } from "@/hooks/use-progress";
import { Link } from "wouter";

// IMPORTANT: Setup PDF worker using a stable CDN
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// Import minimal CSS for text selection layer
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';

export default function Reader() {
  const [, params] = useRoute("/read/:id");
  const bookId = params?.id;
  
  const { data: book, isLoading: isBookLoading } = useBook(bookId || "");
  const { data: progress, isLoading: isProgressLoading } = useProgress(bookId || "");
  const updateProgress = useUpdateProgress();
  
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [containerWidth, setContainerWidth] = useState<number>(800);
  const [showControls, setShowControls] = useState(true);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout>();

  // Sync initial progress once loaded
  useEffect(() => {
    if (progress?.currentPage && progress.currentPage > 0 && pageNumber === 1) {
      setPageNumber(progress.currentPage);
    }
  }, [progress, pageNumber]);

  // Handle responsive resize for the PDF
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        // Leave some padding
        setContainerWidth(Math.min(containerRef.current.clientWidth - 32, 1000));
      }
    };
    
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // Auto-hide controls
  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => setShowControls(false), 3000);
  };

  useEffect(() => {
    handleMouseMove();
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, []);

  // Debounced progress mutation to avoid spamming the backend
  const debouncedUpdateProgress = useDebounceCallback((newPage: number) => {
    if (bookId) {
      updateProgress.mutate({ bookId, currentPage: newPage });
    }
  }, 1000);

  const changePage = (offset: number) => {
    setPageNumber(prevPageNumber => {
      const newPage = prevPageNumber + offset;
      if (newPage >= 1 && (numPages ? newPage <= numPages : true)) {
        debouncedUpdateProgress(newPage);
        return newPage;
      }
      return prevPageNumber;
    });
  };

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "Space") changePage(1);
      if (e.key === "ArrowLeft") changePage(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [numPages]);

  if (isBookLoading || isProgressLoading) {
    return (
      <div className="min-h-screen bg-[#fdfbf7] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary/50" />
      </div>
    );
  }

  if (!book || !book.pdfUrl) {
    return (
      <div className="min-h-screen bg-[#fdfbf7] flex flex-col items-center justify-center p-4 text-center">
        <h2 className="font-serif text-2xl text-foreground mb-4">Book not found or missing PDF</h2>
        <Link href="/" className="text-primary hover:underline underline-offset-4 font-medium">
          Return to Library
        </Link>
      </div>
    );
  }

  const readingPercentage = numPages ? Math.round((pageNumber / numPages) * 100) : 0;

  return (
    <div 
      className="min-h-screen bg-[#fdfbf7] dark:bg-[#1a1918] text-foreground flex flex-col overflow-hidden relative selection:bg-primary/20"
      onMouseMove={handleMouseMove}
      onClick={handleMouseMove}
    >
      {/* Top Controls */}
      <AnimatePresence>
        {showControls && (
          <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute top-0 left-0 right-0 z-50 glass-panel border-x-0 border-t-0 p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-4 flex-1">
              <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div className="truncate">
                <h1 className="font-serif text-lg font-medium leading-none truncate">{book.title}</h1>
                <p className="text-xs text-muted-foreground mt-1 truncate">{book.author}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-muted-foreground">
              <button className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-all hover:scale-110 active:scale-95 text-primary border border-primary/20 bg-primary/5 shadow-sm">
                <List className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-all hover:scale-110 active:scale-95 text-primary border border-primary/20 bg-primary/5 shadow-sm">
                <Settings className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-all hover:scale-110 active:scale-95 text-primary border border-primary/20 bg-primary/5 shadow-sm" onClick={() => document.documentElement.requestFullscreen().catch(()=>{})}>
                <Maximize2 className="w-5 h-5" />
              </button>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Main Reading Area */}
      <main 
        ref={containerRef}
        className="flex-1 flex justify-center overflow-y-auto overflow-x-hidden pt-12 pb-24 sm:pt-20 sm:pb-24 scroll-smooth"
        onClick={(e) => {
          // Click zones for pagination (left 20%, right 20%)
          const x = e.clientX;
          const width = window.innerWidth;
          if (x < width * 0.2) changePage(-1);
          else if (x > width * 0.8) changePage(1);
        }}
      >
        <div className="shadow-book bg-white dark:bg-[#e4e2dd] my-auto transition-transform duration-300">
          <Document
            file={book.pdfUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            loading={
              <div className="w-full h-[60vh] flex items-center justify-center text-muted-foreground">
                <Loader2 className="w-6 h-6 animate-spin" />
              </div>
            }
            error={
              <div className="p-8 text-destructive text-center">
                Failed to load PDF document. Please try again.
              </div>
            }
            className="flex flex-col items-center"
          >
            <Page 
              pageNumber={pageNumber} 
              width={containerWidth}
              renderTextLayer={true}
              renderAnnotationLayer={true}
              className="transition-opacity duration-300"
              loading={<div className="h-[800px] w-full bg-black/5 animate-pulse" />}
            />
          </Document>
        </div>
      </main>

      {/* Bottom Controls */}
      <AnimatePresence>
        {showControls && (
          <motion.footer
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute bottom-0 left-0 right-0 z-50 glass-panel border-x-0 border-b-0"
          >
            {/* Reading Progress Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-muted/50 -translate-y-full">
              <div 
                className="h-full bg-primary transition-all duration-300 ease-out" 
                style={{ width: `${readingPercentage}%` }}
              />
            </div>
            
            <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
              <button 
                onClick={(e) => { e.stopPropagation(); changePage(-1); }}
                disabled={pageNumber <= 1}
                className="p-3 rounded-full hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-foreground"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <div className="flex flex-col items-center">
                <span className="font-mono text-sm font-medium tracking-widest">
                  {pageNumber} <span className="text-muted-foreground mx-1">/</span> {numPages || "-"}
                </span>
                {numPages && (
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1 font-medium">
                    {readingPercentage}% Read
                  </span>
                )}
              </div>
              
              <button 
                onClick={(e) => { e.stopPropagation(); changePage(1); }}
                disabled={numPages ? pageNumber >= numPages : false}
                className="p-3 rounded-full hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-foreground"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </motion.footer>
        )}
      </AnimatePresence>
    </div>
  );
}
