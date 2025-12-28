import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles, PartyPopper, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface FoldableCardProps {
  recipientName: string;
  senderName: string;
  message: string;
  theme: string;
}

export function FoldableCard({ recipientName, senderName, message, theme }: FoldableCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const toggleOpen = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);

    if (nextState) {
      // Fire confetti when opening
      const rect = cardRef.current?.getBoundingClientRect();
      if (rect) {
        const x = (rect.left + rect.width / 2) / window.innerWidth;
        const y = (rect.top + rect.height / 2) / window.innerHeight;
        
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { x, y },
          colors: theme === 'fireworks' 
            ? ['#a855f7', '#ec4899', '#3b82f6'] // purple/pink/blue
            : theme === 'cozy'
              ? ['#c2410c', '#059669', '#f59e0b'] // orange/green/amber
              : ['#dc2626', '#fcd34d', '#ffffff'] // red/gold/white
        });
      }
    }
  };

  const getThemeStyles = () => {
    switch (theme) {
      case "fireworks":
        return {
          front: "bg-gradient-to-br from-indigo-900 to-purple-900 border-indigo-800 text-white",
          inside: "bg-slate-900 text-slate-100 pattern-grid-lg",
          accent: "text-pink-400",
          pattern: "opacity-30 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-500 via-transparent to-transparent"
        };
      case "cozy":
        return {
          front: "bg-gradient-to-br from-orange-100 to-amber-100 border-orange-200 text-orange-900",
          inside: "bg-[#fffbf0] text-stone-800",
          accent: "text-emerald-600",
          pattern: "opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-300 via-transparent to-transparent"
        };
      case "festive":
      default:
        return {
          front: "bg-gradient-to-br from-red-600 to-red-800 border-red-700 text-white",
          inside: "bg-white text-stone-800",
          accent: "text-yellow-500",
          pattern: "opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-yellow-400 via-transparent to-transparent"
        };
    }
  };

  const styles = getThemeStyles();

  return (
    <div className="perspective-1000 w-full max-w-md mx-auto aspect-[3/4] relative my-12" ref={cardRef}>
      <motion.div
        className="w-full h-full relative transform-style-3d cursor-pointer"
        initial={false}
        animate={{ rotateY: isOpen ? -180 : 0 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.15 }}
        onClick={toggleOpen}
      >
        {/* FRONT COVER */}
        <div 
          className={cn(
            "absolute inset-0 backface-hidden rounded-xl shadow-2xl p-8 flex flex-col items-center justify-between border-4 overflow-hidden z-20",
            styles.front
          )}
        >
          {/* Decorative Pattern Layer */}
          <div className={cn("absolute inset-0 pointer-events-none", styles.pattern)} />
          
          <div className="relative z-10 text-center w-full">
            <div className="flex justify-between items-center w-full mb-8 opacity-80">
              <Sparkles className="w-6 h-6 animate-pulse" />
              <span className="text-sm font-medium tracking-widest uppercase">Special Delivery</span>
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            
            <h1 className="font-display text-5xl md:text-6xl font-black tracking-tight leading-tight mb-4 drop-shadow-md">
              Happy<br/>New Year<br/><span className={cn("text-6xl md:text-7xl", styles.accent)}>2025</span>
            </h1>
          </div>

          <div className="relative z-10 w-full text-center mt-auto">
            <p className="font-handwriting text-3xl opacity-90 mb-2">For</p>
            <div className="border-b-2 border-current/30 pb-2 mx-8">
              <h2 className="font-display text-3xl font-bold truncate">{recipientName}</h2>
            </div>
            <p className="text-xs uppercase tracking-widest mt-6 opacity-70">Tap to Open</p>
          </div>
        </div>

        {/* INSIDE LEFT (Back of front cover) */}
        <div 
          className={cn(
            "absolute inset-0 rounded-xl shadow-xl p-8 flex flex-col items-center justify-center transform rotate-y-180 border-4 z-10 overflow-hidden",
            theme === 'fireworks' ? 'bg-indigo-950 border-indigo-900' : 'bg-red-50 border-red-100'
          )}
          style={{ transform: "rotateY(180deg)" }}
        >
          {/* This side is often left simpler or has a pattern */}
          <div className="opacity-10 absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <PartyPopper className={cn("w-24 h-24 opacity-20", styles.accent)} />
        </div>

      </motion.div>

      {/* INSIDE RIGHT (Base of the card) - positioned absolutely behind the folding part initially */}
      <div 
        className={cn(
          "absolute inset-0 rounded-xl shadow-xl p-8 sm:p-10 flex flex-col border-2",
          styles.inside,
          theme === 'festive' ? 'border-red-100' : theme === 'cozy' ? 'border-orange-100' : 'border-indigo-900'
        )}
        style={{ zIndex: isOpen ? 25 : -10 }}
      >
         <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 relative z-50">
            <div className="w-16 h-1 bg-current opacity-10 rounded-full mx-auto" />
            
            <div className="font-handwriting text-3xl sm:text-4xl leading-relaxed max-h-[60%] overflow-y-auto w-full scrollbar-hide relative z-50">
              {message}
            </div>

            <div className="w-8 h-8 mx-auto opacity-50">
              <Heart className={cn("w-full h-full fill-current", styles.accent)} />
            </div>
         </div>

         <div className="mt-auto pt-6 text-center border-t border-current/10">
           <p className="text-xs uppercase tracking-widest opacity-50 mb-1">With love from</p>
           <p className="font-display text-2xl font-bold">{senderName}</p>
         </div>
      </div>
    </div>
  );
}
