import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Reader from "@/pages/Reader";
import Login from "@/pages/Login";
import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { Loader2 } from "lucide-react";
import { AnimatePresence } from "framer-motion";

function Router() {
  const { data: user, isLoading } = useQuery({
    queryKey: [api.auth.me.path],
    queryFn: async () => {
      try {
        const res = await fetch(api.auth.me.path);
        if (!res.ok) return null;
        return res.json();
      } catch (e) {
        return null;
      }
    },
    retry: false
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdfbf7]">
        <Loader2 className="w-8 h-8 animate-spin text-primary/50" />
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <Switch>
        <Route path="/login" component={Login} />
        <Route path="/">
          {!user ? <Login /> : <Home />}
        </Route>
        <Route path="/read/:id">
          {(params) => (!user ? <Login /> : <Reader />)}
        </Route>
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
