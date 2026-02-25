import { TopNav } from "@/components/TopNav";
import { motion } from "framer-motion";
import { Settings as SettingsIcon } from "lucide-react";

export default function Settings() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="py-24 flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed border-border rounded-2xl bg-muted/10"
        >
          <SettingsIcon className="w-12 h-12 mb-4 opacity-50 text-primary" />
          <h1 className="text-2xl font-serif mb-2 text-foreground">Settings</h1>
          <p className="text-sm max-w-sm">
            Customize your reading experience, typography, and library display.
            Personalize your quiet place soon.
          </p>
        </motion.div>
      </main>
    </div>
  );
}
