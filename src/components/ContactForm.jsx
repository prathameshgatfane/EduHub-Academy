import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send, User, Mail, Phone, BookOpen, MessageSquare } from "lucide-react";

const ContactForm = ({ showClassField = false, showSubjectField = false, title, subtitle }) => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", className: "", subject: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Save to localStorage for admin panel
    const submissions = JSON.parse(localStorage.getItem("eduhub_submissions") || "[]");
    submissions.push({ ...form, date: new Date().toISOString() });
    localStorage.setItem("eduhub_submissions", JSON.stringify(submissions));

    // mailto link (optional, keeping for backward compatibility but making it nicer)
    const subjectLine = `New Inquiry from ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}${form.className ? `\nClass: ${form.className}` : ""}${form.subject ? `\nSubject: ${form.subject}` : ""}\nMessage: ${form.message}`;
    
    // In a real app, this would be an API call
    console.log("Form submitted:", form);

    setTimeout(() => {
      setLoading(false);
      toast({ 
        title: "Message Sent Successfully!", 
        description: "One of our counselors will contact you within 24 hours.",
        style: {
          backgroundColor: '#004aad',
          color: 'white',
          borderRadius: '1.5rem',
        }
      });
      setForm({ name: "", email: "", phone: "", className: "", subject: "", message: "" });
    }, 1500);
  };

  return (
    <div className="bg-white p-2">
      {title && <h3 className="font-heading font-black text-3xl text-slate-900 mb-4 tracking-tight">{title}</h3>}
      {subtitle && <p className="text-slate-500 font-medium mb-10 text-lg leading-relaxed">{subtitle}</p>}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="relative group">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-edu-blue transition-colors" />
            <Input 
              name="name" 
              placeholder="Your Full Name *" 
              value={form.name} 
              onChange={handleChange} 
              required 
              className="h-14 pl-12 bg-slate-50 border-slate-100 rounded-2xl focus:ring-4 focus:ring-edu-blue/5 transition-all outline-none" 
            />
          </div>
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-edu-blue transition-colors" />
            <Input 
              name="email" 
              type="email" 
              placeholder="Email Address *" 
              value={form.email} 
              onChange={handleChange} 
              required 
              className="h-14 pl-12 bg-slate-50 border-slate-100 rounded-2xl focus:ring-4 focus:ring-edu-blue/5 transition-all outline-none" 
            />
          </div>
        </div>

        <div className="relative group">
          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-edu-blue transition-colors" />
          <Input 
            name="phone" 
            type="tel" 
            placeholder="Active Phone Number *" 
            value={form.phone} 
            onChange={handleChange} 
            required 
            className="h-14 pl-12 bg-slate-50 border-slate-100 rounded-2xl focus:ring-4 focus:ring-edu-blue/5 transition-all outline-none" 
          />
        </div>

        {(showClassField || showSubjectField) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {showClassField && (
              <div className="relative group">
                <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-edu-blue transition-colors" />
                <Input 
                  name="className" 
                  placeholder="Class / Standard" 
                  value={form.className} 
                  onChange={handleChange} 
                  className="h-14 pl-12 bg-slate-50 border-slate-100 rounded-2xl focus:ring-4 focus:ring-edu-blue/5 transition-all outline-none" 
                />
              </div>
            )}
            {showSubjectField && (
              <div className="relative group">
                <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-edu-blue transition-colors" />
                <Input 
                  name="subject" 
                  placeholder="Subject of Interest" 
                  value={form.subject} 
                  onChange={handleChange} 
                  className="h-14 pl-12 bg-slate-50 border-slate-100 rounded-2xl focus:ring-4 focus:ring-edu-blue/5 transition-all outline-none" 
                />
              </div>
            )}
          </div>
        )}

        <div className="relative group">
          <MessageSquare className="absolute left-4 top-6 w-5 h-5 text-slate-300 group-focus-within:text-edu-blue transition-colors" />
          <Textarea 
            name="message" 
            placeholder="Tell us about your requirements... *" 
            value={form.message} 
            onChange={handleChange} 
            required 
            rows={4} 
            className="pl-12 pt-5 bg-slate-50 border-slate-100 rounded-2xl focus:ring-4 focus:ring-edu-blue/5 transition-all outline-none min-h-[150px]" 
          />
        </div>

        <Button 
          type="submit" 
          disabled={loading} 
          className="w-full bg-edu-pink hover:bg-slate-900 text-white rounded-2xl h-16 text-xl font-black shadow-xl shadow-pink-100 hover:shadow-2xl transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-4"
        >
          {loading ? (
            <><Loader2 className="w-6 h-6 animate-spin" /> Processing...</>
          ) : (
            <><Send className="w-6 h-6" /> Get Free Roadmap</>
          )}
        </Button>
        <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-4">We respect your privacy. No spam ever.</p>
      </form>
    </div>
  );
};

export default ContactForm;