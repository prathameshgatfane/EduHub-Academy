import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { 
  Table, 
  TableHeader, 
  TableRow, 
  TableHead, 
  TableBody, 
  TableCell 
} from "@/components/ui/table";
import { Shield, LogIn, Trash2, Users, Mail, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ADMIN_PASS = "eduhub2024";

const Admin = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [submissions, setSubmissions] = useState([]);
  const { toast } = useToast();

  useEffect(() => {
    if (authenticated) {
      const data = JSON.parse(localStorage.getItem("eduhub_submissions") || "[]");
      // Reverse to show the latest submissions first
      setSubmissions([...data].reverse());
    }
  }, [authenticated]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASS) {
      setAuthenticated(true);
    } else {
      toast({ 
        title: "Invalid Password", 
        description: "Please try again.", 
        variant: "destructive" 
      });
    }
  };

  const clearAll = () => {
    if (window.confirm("Are you sure you want to delete all submissions?")) {
      localStorage.removeItem("eduhub_submissions");
      setSubmissions([]);
      toast({ 
        title: "Cleared!", 
        description: "All submissions have been deleted." 
      });
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-[70vh] bg-muted flex items-center justify-center py-16 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="w-full max-w-md"
        >
          <Card className="p-8 border-0 shadow-lg rounded-lg">
            <div className="text-center mb-6">
              <Shield className="w-12 h-12 text-edu-red mx-auto mb-3" />
              <h1 className="font-heading font-bold text-2xl text-foreground">Admin Login</h1>
              <p className="text-muted-foreground text-sm mt-1">Enter admin password to continue</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <Input 
                type="password" 
                placeholder="Admin Password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                required 
                className="rounded" 
              />
              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded h-11"
              >
                <LogIn className="w-4 h-4 mr-2" /> Access Dashboard
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted">
      <div className="bg-foreground text-primary-foreground py-6">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div>
            <h1 className="font-heading font-bold text-2xl">Admin Dashboard</h1>
            <p className="text-primary-foreground/70 text-sm">Manage form submissions</p>
          </div>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              size="sm" 
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 rounded" 
              onClick={clearAll}
            >
              <Trash2 className="w-4 h-4 mr-2" /> Clear All
            </Button>
            <Button 
              size="sm" 
              className="bg-edu-pink hover:bg-edu-pink/90 rounded" 
              onClick={() => setAuthenticated(false)}
            >
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { icon: Users, label: "Total Submissions", value: submissions.length },
            { icon: Mail, label: "Unique Emails", value: new Set(submissions.map(s => s.email)).size },
            { icon: Phone, label: "With Phone", value: submissions.filter(s => s.phone).length },
          ].map((s, i) => (
            <Card key={i} className="p-4 border-0 shadow-sm rounded-lg flex items-center gap-3">
              <s.icon className="w-8 h-8 text-primary" />
              <div>
                <div className="font-heading font-bold text-2xl text-foreground">{s.value}</div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Table */}
        <Card className="border-0 shadow-md rounded-lg overflow-hidden">
          {submissions.length === 0 ? (
            <div className="p-12 text-center text-muted-foreground">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="font-medium">No submissions yet</p>
              <p className="text-sm">Form submissions will appear here.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {submissions.map((s, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{s.name}</TableCell>
                      <TableCell>{s.email}</TableCell>
                      <TableCell>{s.phone}</TableCell>
                      <TableCell className="max-w-xs truncate">{s.message}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(s.date).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Admin;