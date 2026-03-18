import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send } from "lucide-react";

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

    // mailto link
    const subject = `New Inquiry from ${form.name}`;
    const body = `Name: ${form.name}\\nEmail: ${form.email}\\nPhone: ${form.phone}${form.className ? `\\nClass: ${form.className}` : ""}${form.subject ? `\\nSubject: ${form.subject}` : ""}\\nMessage: ${form.message}`;
    window.location.href = `mailto:prathameshgatfane2003@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setTimeout(() => {
      setLoading(false);
      toast({ title: "Details sent to admin!", description: "We'll get back to you shortly." });
      setForm({ name: "", email: "", phone: "", className: "", subject: "", message: "" });
    }, 1000);
  };

  return (
    <div className="bg-card rounded-lg shadow-lg p-6 md:p-8">
      {title && <h3 className="font-heading font-bold text-2xl text-foreground mb-2">{title}</h3>}
      {subtitle && <p className="text-muted-foreground mb-6">{subtitle}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input name="name" placeholder="Your Name *" value={form.name} onChange={handleChange} required className="rounded" />
          <Input name="email" type="email" placeholder="Email Address *" value={form.email} onChange={handleChange} required className="rounded" />
        </div>
        <Input name="phone" type="tel" placeholder="Phone Number *" value={form.phone} onChange={handleChange} required className="rounded" />
        {showClassField && (
          <Input name="className" placeholder="Class / Standard" value={form.className} onChange={handleChange} className="rounded" />
        )}
        {showSubjectField && (
          <Input name="subject" placeholder="Subject of Interest" value={form.subject} onChange={handleChange} className="rounded" />
        )}
        <Textarea name="message" placeholder="Your Message *" value={form.message} onChange={handleChange} required rows={4} className="rounded" />
        <Button type="submit" disabled={loading} className="w-full bg-edu-pink hover:bg-edu-pink/90 text-primary-foreground rounded h-11 text-base">
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : <><Send className="w-4 h-4" /> Send Message</>}
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;