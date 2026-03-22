import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { teamMembers } from "@/data/courses";
import { Target, Eye, Trophy, Users, BookOpen, Award, Heart, MessageSquare, Star } from "lucide-react";

const achievements = [
  { icon: Users, value: "10,000+", label: "Students Trained" },
  { icon: Trophy, value: "95%", label: "Placement Rate" },
  { icon: BookOpen, value: "50+", label: "Courses Offered" },
  { icon: Award, value: "15+", label: "Industry Awards" },
];

const founders = [
  { name: "Mr. Om Rathod", role: "CEO & Founder", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2000&auto=format&fit=crop" },
  { name: "Meera Nair", role: "Co-Founder & Academic Head", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2000&auto=format&fit=crop" },
  { name: "Mr. Ayush Khakare", role: "Director of Operations", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2000&auto=format&fit=crop" }
];

const facultyMembers = [
  { name: "Prof. Sunita Sharma", subject: "Physics & Mathematics", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2000&auto=format&fit=crop", bio: "Former professor at NIT with 15 years distilling complex concepts." },
  { name: "Dr. Rajesh Kumar", subject: "Computer Science", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=2000&auto=format&fit=crop", bio: "PhD from IIT Delhi. Specializes in advanced algorithms and AI." },
  { name: "Dr. Anil Mehta", subject: "Chemistry", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2000&auto=format&fit=crop", bio: "Renowned organic chemistry expert with multiple published papers." },
  { name: "Ms. Kavitha Rajan", subject: "Biology & Botany", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=2000&auto=format&fit=crop", bio: "Bringing life sciences to life with practical, real-world examples." }
];

const About = () => {
  return (
    <div className="bg-white">
      {/* Hero */}
     <section className="relative py-32 overflow-hidden bg-slate-900">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-overlay"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop')`
        }}
      />
      
      {/* Solid Overlay */}
      <div className="absolute inset-0 bg-edu-blue/80 mix-blend-multiply"></div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.span 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-block bg-white/20 px-6 py-2 rounded-full text-sm font-black text-white mb-8 backdrop-blur-xl border border-white/20 uppercase tracking-[0.3em] shadow-2xl"
        >
          Since 2015
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-heading font-black text-5xl md:text-8xl text-white mb-8 tracking-tighter drop-shadow-2xl leading-tight"
        >
          Innovation in <span className="text-edu-pink drop-shadow-lg">Education</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-slate-200 text-xl md:text-2xl max-w-3xl mx-auto font-medium leading-relaxed drop-shadow-lg"
        >
          Redefining the way India learns by bridging the gap between traditional academics and modern industry demands.
        </motion.p>
      </div>
    </section>


      {/* Founders & Story Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-edu-blue font-black uppercase tracking-[0.4em] mb-4 block text-sm">The Visionaries</span>
            <h2 className="font-heading font-black text-5xl md:text-7xl text-slate-900 mb-6 tracking-tighter">Meet Our Founders</h2>
            <div className="h-2 w-24 bg-edu-pink mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-24">
            {founders.map((founder, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="group">
                <div className="relative rounded-[2.5rem] overflow-hidden mb-8 h-[450px] border border-slate-100 shadow-xl">
                  <img src={founder.image} alt={founder.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
                <div className="text-center">
                  <h3 className="font-black text-3xl text-slate-900 mb-2">{founder.name}</h3>
                  <p className="text-edu-pink font-bold uppercase tracking-widest text-sm">{founder.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto text-center border-t border-slate-100 pt-20">
            <h3 className="font-heading font-black text-4xl md:text-5xl text-slate-900 mb-8 tracking-tighter">Our Journey From a Shared Dream</h3>
            <div className="space-y-8 text-slate-600 text-xl font-medium leading-relaxed">
              <p>
                EduHub Academy started in a small classroom with a singular vision: to make quality coaching accessible to everyone, regardless of their background. Our founders struggled through an educational landscape filled with immense pressure and a lack of true mentorship.
              </p>
              <p>
                We realized that students needed more than just textbook knowledge—they needed guidance, practical industry exposure, and above all, a supportive community that believed in their potential. 
              </p>
              <p className="font-bold text-slate-800 italic">
                "It wasn't just about teaching subjects; it was about building confidence and resilience."
              </p>
              <p>
                Today, we’ve grown into a premier institution, but that emotional journey and commitment to student success remain the heartbeat of everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
          {[
            { 
              icon: Target, 
              title: "Our Mission", 
              bg: "bg-edu-blue",
              text: "To provide accessible, high-quality education that bridges the gap between academic learning and industry requirements. We aim to nurture talent and create future leaders." 
            },
            { 
              icon: Eye, 
              title: "Our Vision", 
              bg: "bg-edu-pink",
              text: "To become India's most trusted educational institution, known for innovative teaching methods, outstanding placement records, and producing global change-makers." 
            },
          ].map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: i * 0.1 }}
            >
              <Card className="p-12 border-0 shadow-2xl rounded-[3rem] h-full bg-white group hover:-translate-y-2 transition-all duration-500">
                <div className={`w-20 h-20 ${item.bg} rounded-[1.5rem] flex items-center justify-center text-white mb-8 shadow-xl transition-transform group-hover:rotate-6`}>
                  <item.icon className="w-10 h-10" />
                </div>
                <h2 className="font-heading font-black text-4xl text-slate-900 mb-6 tracking-tight">{item.title}</h2>
                <p className="text-slate-500 text-xl leading-relaxed font-medium">{item.text}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Achievements / Milestones */}
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-edu-pink font-black uppercase tracking-[0.4em] mb-4 block text-sm">Our Legacy</span>
            <h2 className="font-heading font-black text-5xl md:text-7xl text-slate-900 mb-6 tracking-tighter">Milestones Achieved</h2>
            <div className="h-2 w-24 bg-edu-blue mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((a, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: i * 0.1 }}
                className="bg-white text-center p-10 rounded-[2.5rem] shadow-xl border border-slate-100 hover:-translate-y-2 hover:shadow-2xl hover:border-edu-blue/30 transition-all duration-500 group"
              >
                <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-edu-blue mx-auto mb-8 group-hover:bg-edu-blue group-hover:text-white transition-colors duration-500 shadow-sm border border-slate-100">
                  <a.icon className="w-10 h-10" />
                </div>
                <div className="font-heading font-black text-5xl text-edu-red-brown mb-4 tracking-tighter">{a.value}</div>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">{a.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-32 bg-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-edu-pink/5 -skew-x-12 translate-x-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-24">
            <span className="text-edu-blue font-black uppercase tracking-[0.4em] mb-4 block text-sm">Expert Faculty</span>
            <h2 className="font-heading font-black text-5xl md:text-7xl text-slate-900 mb-6 tracking-tighter">The Minds Behind EduHub</h2>
            <div className="h-2 w-24 bg-edu-pink mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {facultyMembers.map((m, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: i * 0.2 }}
              >
                <Card className="bg-white border border-slate-100 shadow-xl rounded-[2.5rem] h-full overflow-hidden hover:-translate-y-2 hover:shadow-2xl hover:border-edu-pink/30 transition-all duration-500 group flex flex-col">
                  <div className="h-64 overflow-hidden relative">
                    <img src={m.image} alt={m.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                  <CardContent className="p-8 text-center flex-1 flex flex-col">
                    <h3 className="font-black text-2xl text-slate-900 mb-2">{m.name}</h3>
                    <p className="text-edu-pink font-bold uppercase tracking-widest text-xs mb-4">{m.subject}</p>
                    <p className="text-slate-500 text-base leading-relaxed font-medium">{m.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;