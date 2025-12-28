import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertCardSchema, type InsertCard } from "@shared/schema";
import { useCreateCard } from "@/hooks/use-cards";
import { ThemeSelector } from "@/components/ThemeSelector";
import { Loader2, Sparkles, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [, setLocation] = useLocation();
  const { mutate, isPending } = useCreateCard();
  const [selectedTheme, setSelectedTheme] = useState("festive");

  const form = useForm<InsertCard>({
    resolver: zodResolver(insertCardSchema),
    defaultValues: {
      recipientName: "",
      senderName: "",
      message: "Wishing you a year filled with new adventures, joy, and success! Happy 2025!",
      theme: "festive",
    },
  });

  const onSubmit = (data: InsertCard) => {
    mutate(
      { ...data, theme: selectedTheme },
      {
        onSuccess: (card) => {
          setLocation(`/card/${card.id}`);
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white dark:from-slate-900 dark:to-slate-950 p-4 md:p-8 flex items-center justify-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
      <div className="texture-overlay" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl bg-card rounded-3xl shadow-2xl border border-border/50 overflow-hidden relative z-10"
      >
        <div className="bg-primary/5 p-8 text-center border-b border-border/50">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4"
          >
            <Sparkles className="w-6 h-6" />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
            Create a New Year Card
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Design a beautiful, interactive 3D card for your friends and family.
          </p>
        </div>

        <div className="p-6 md:p-10">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Theme Selection */}
            <div className="space-y-4">
              <label className="text-sm font-semibold tracking-wide text-foreground uppercase">
                Choose a Style
              </label>
              <ThemeSelector 
                selectedTheme={selectedTheme} 
                onSelect={(theme) => {
                  setSelectedTheme(theme);
                  form.setValue("theme", theme);
                }} 
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Recipient */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Who is it for?</label>
                <input
                  {...form.register("recipientName")}
                  placeholder="e.g. Sarah"
                  className="w-full px-4 py-3 rounded-xl bg-muted/50 border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                />
                {form.formState.errors.recipientName && (
                  <p className="text-sm text-destructive font-medium">{form.formState.errors.recipientName.message}</p>
                )}
              </div>

              {/* Sender */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">From who?</label>
                <input
                  {...form.register("senderName")}
                  placeholder="e.g. Mike"
                  className="w-full px-4 py-3 rounded-xl bg-muted/50 border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                />
                {form.formState.errors.senderName && (
                  <p className="text-sm text-destructive font-medium">{form.formState.errors.senderName.message}</p>
                )}
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Your Message</label>
              <textarea
                {...form.register("message")}
                rows={4}
                placeholder="Write your heartfelt wish here..."
                className="w-full px-4 py-3 rounded-xl bg-muted/50 border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none font-handwriting text-xl leading-relaxed"
              />
              {form.formState.errors.message && (
                <p className="text-sm text-destructive font-medium">{form.formState.errors.message.message}</p>
              )}
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isPending}
                className="w-full py-4 rounded-xl font-bold text-lg bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 active:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 group"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Creating Magic...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    Create Card
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
