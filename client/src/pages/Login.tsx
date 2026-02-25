import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, BookOpen, Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const authMutation = useMutation({
    mutationFn: async () => {
      const path = isSignUp ? api.auth.signup.path : api.auth.login.path;
      const res = await fetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Authentication failed");
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.auth.me.path] });
      toast({ 
        title: isSignUp ? "Welcome!" : "Welcome back!", 
        description: isSignUp ? "Account created successfully." : "Successfully logged in." 
      });
      setLocation("/");
    },
    onError: (error: Error) => {
      toast({ 
        variant: "destructive", 
        title: isSignUp ? "Sign up failed" : "Login failed", 
        description: error.message 
      });
    },
  });

  return (
    <div className="min-h-screen bg-[#fdfbf7] flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg border-primary/10">
        <CardHeader className="space-y-1 flex flex-col items-center">
          <div className="p-3 rounded-2xl bg-primary/10 mb-2">
            <BookOpen className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-2xl font-serif text-center">Reader Library</CardTitle>
          <p className="text-sm text-muted-foreground text-center">
            {isSignUp ? "Create an account to start your collection" : "Sign in to access your collection"}
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Input
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-primary/5 border-primary/10 focus-visible:ring-primary/20"
            />
          </div>
          <div className="relative space-y-2">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-primary/5 border-primary/10 focus-visible:ring-primary/20 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-0 h-10 flex items-center text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button 
            className="w-full font-medium" 
            onClick={() => authMutation.mutate()}
            disabled={authMutation.isPending}
          >
            {authMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            {isSignUp ? "Create Account" : "Sign In"}
          </Button>
          <button 
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-sm text-primary hover:underline"
          >
            {isSignUp ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
          </button>
        </CardFooter>
        <div className="px-6 pb-6 text-center">
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
            {isSignUp ? "Join our library today" : "Demo Credentials: admin / password"}
          </p>
        </div>
      </Card>
    </div>
  );
}
