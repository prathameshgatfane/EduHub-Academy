import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { GraduationCap, LogIn } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const StudentLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  const handleLogin = (e) => {
    e.preventDefault();
    // Placeholder logic for future authentication
    toast({ 
      title: "Coming Soon!", 
      description: "Student portal is under development. Please check back later.",
    });
  };

  return (
    <div className="min-h-[70vh] bg-muted flex items-center justify-center py-16 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="w-full max-w-md"
      >
        <Card className="p-8 border-0 shadow-lg rounded-xl">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-heading font-bold text-2xl text-foreground">Student Login</h1>
            <p className="text-muted-foreground text-sm mt-1">Access your dashboard and resources</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Input 
                type="email" 
                placeholder="Email Address" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
                className="rounded-md" 
              />
            </div>
            <div className="space-y-2">
              <Input 
                type="password" 
                placeholder="Password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
                className="rounded-md" 
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full bg-edu-pink hover:bg-edu-pink/90 text-primary-foreground rounded-md h-11 transition-all"
            >
              <LogIn className="w-4 h-4 mr-2" /> Sign In
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-muted text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <a href="/contact" className="text-primary font-medium hover:underline">
                Contact Admin
              </a>
            </p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default StudentLogin;