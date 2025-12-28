import { useEffect } from "react";
import { useRoute } from "wouter";
import { useCard } from "@/hooks/use-cards";
import { FoldableCard } from "@/components/FoldableCard";
import { Loader2, Share2, Copy, Check, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function CardView() {
  const [, params] = useRoute("/card/:id");
  const id = params?.id || "";
  const { data: card, isLoading, error } = useCard(id);
  const [copied, setCopied] = useState(false);

  // Determine theme class for background wrapper
  const themeClass = card?.theme === "fireworks" 
    ? "theme-fireworks" 
    : card?.theme === "cozy" 
      ? "theme-cozy" 
      : "theme-festive";

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground font-medium animate-pulse">Loading surprise...</p>
        </div>
      </div>
    );
  }

  if (error || !card) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4 text-center">
        <h1 className="text-3xl font-display font-bold mb-4">Card Not Found</h1>
        <p className="text-muted-foreground mb-8">This card might have gotten lost in the mail.</p>
        <Link href="/" className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:opacity-90 transition-opacity">
          Create New Card
        </Link>
      </div>
    );
  }

  return (
    <div className={cn("min-h-screen flex flex-col relative overflow-hidden transition-colors duration-500", themeClass)}>
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-background transition-colors duration-500" />
      <div className="texture-overlay" />
      
      {/* Header / Nav */}
      <header className="relative z-10 p-4 md:p-6 flex justify-between items-center max-w-5xl mx-auto w-full">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group">
          <div className="p-2 rounded-full bg-background/50 border border-border group-hover:bg-background transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </div>
          <span className="font-medium hidden sm:inline">Make your own</span>
        </Link>
        
        <button
          onClick={handleShare}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-foreground font-medium transition-all shadow-sm hover:shadow-md"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-green-500" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4" />
              <span>Share Card</span>
            </>
          )}
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 relative z-10 pb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          <FoldableCard 
            recipientName={card.recipientName}
            senderName={card.senderName}
            message={card.message}
            theme={card.theme}
          />
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-8 text-center text-muted-foreground text-sm font-medium tracking-wide uppercase opacity-70"
        >
          Tap the card to open your surprise
        </motion.p>
      </main>

      {/* Footer Branding */}
      <footer className="relative z-10 py-6 text-center text-muted-foreground/40 text-sm">
        <p>© 2025 New Year Wishes</p>
      </footer>
    </div>
  );
}
