import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface ThemeOption {
  id: string;
  name: string;
  colors: {
    bg: string;
    primary: string;
    accent: string;
  };
}

const THEMES: ThemeOption[] = [
  { 
    id: "festive", 
    name: "Classic Festive", 
    colors: { bg: "bg-red-50", primary: "bg-red-700", accent: "bg-yellow-400" } 
  },
  { 
    id: "fireworks", 
    name: "Midnight Fireworks", 
    colors: { bg: "bg-slate-900", primary: "bg-purple-600", accent: "bg-pink-500" } 
  },
  { 
    id: "cozy", 
    name: "Warm & Cozy", 
    colors: { bg: "bg-orange-50", primary: "bg-orange-700", accent: "bg-emerald-600" } 
  },
];

interface ThemeSelectorProps {
  selectedTheme: string;
  onSelect: (theme: string) => void;
}

export function ThemeSelector({ selectedTheme, onSelect }: ThemeSelectorProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {THEMES.map((theme) => {
        const isSelected = selectedTheme === theme.id;
        return (
          <button
            key={theme.id}
            onClick={() => onSelect(theme.id)}
            type="button"
            className={cn(
              "relative group overflow-hidden rounded-xl border-2 transition-all duration-200 p-4 text-left h-32 flex flex-col justify-end",
              isSelected 
                ? "border-primary ring-2 ring-primary/20 scale-[1.02]" 
                : "border-border hover:border-primary/50 hover:shadow-lg"
            )}
          >
            {/* Preview background */}
            <div className={cn("absolute inset-0 opacity-20 transition-opacity", theme.colors.bg, isSelected && "opacity-100")} />
            
            {/* Color swatches */}
            <div className="absolute top-3 right-3 flex gap-1.5">
              <div className={cn("w-4 h-4 rounded-full shadow-sm", theme.colors.primary)} />
              <div className={cn("w-4 h-4 rounded-full shadow-sm", theme.colors.accent)} />
            </div>

            {/* Checkmark indicator */}
            {isSelected && (
              <div className="absolute top-3 left-3 bg-primary text-primary-foreground rounded-full p-0.5 shadow-sm">
                <Check className="w-3 h-3" />
              </div>
            )}

            {/* Label */}
            <span className={cn(
              "relative font-medium text-lg z-10",
              isSelected ? "text-foreground font-bold" : "text-muted-foreground group-hover:text-foreground"
            )}>
              {theme.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
