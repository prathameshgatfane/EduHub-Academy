import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, GraduationCap, School, BookOpen, User, ChevronRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUser } from "@/context/UserContext";

const types = [
  { id: "School Student", icon: School, desc: "5th to 10th Standard" },
  { id: "11th-12th Student", icon: BookOpen, desc: "JEE, NEET, CET Prep" },
  { id: "Engineering Student", icon: GraduationCap, desc: "Degree & Diploma" },
  { id: "Parent", icon: User, desc: "Results & Trust" },
];

const subOptions = {
  "11th-12th Student": [
    { id: "PCM", label: "PCM (Physics, Chemistry, Maths)", final: ["JEE Preparation", "CET Preparation"] },
    { id: "PCB", label: "PCB (Physics, Chemistry, Biology)", final: ["NEET Preparation", "CET Preparation"] },
  ],
  "Engineering Student": [
    { id: "Computer Science / IT", label: "Computer Science / IT" },
    { id: "Mechanical Engineering", label: "Mechanical Engineering" },
    { id: "Civil Engineering", label: "Civil Engineering" },
    { id: "Electrical Engineering", label: "Electrical Engineering" },
  ],
};

const UserSelection = () => {
  const { userType, setUserType, setLevelTwo, setLevelThree } = useUser();
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState(null);
  const [selectedLevelTwo, setSelectedLevelTwo] = useState(null);

  if (userType) return null; // Don't show if already selected

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    if (subOptions[type]) {
      setStep(2);
    } else {
      setUserType(type);
    }
  };

  const handleLevelTwoSelect = (opt) => {
    setSelectedLevelTwo(opt);
    if (opt.final) {
      setStep(3);
    } else {
      setUserType(selectedType);
      setLevelTwo(opt.id || opt);
    }
  };

  const handleLevelThreeSelect = (final) => {
    setUserType(selectedType);
    setLevelTwo(selectedLevelTwo.id);
    setLevelThree(final);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl overflow-hidden"
      >
        <div className="p-8 md:p-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
              {step === 1 && "Personalize Your Learning"}
              {step === 2 && `Select Your Stream`}
              {step === 3 && `Select Your Goal`}
            </h2>
            <p className="text-slate-500 text-lg">
              {step === 1 && "Tell us who you are so we can show you the most relevant content."}
              {step === 2 && "Choose your specific academic focus."}
              {step === 3 && "Help us understand your exam target."}
            </p>
          </div>

          <div className="grid gap-4">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {types.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => handleTypeSelect(t.id)}
                      className="group flex flex-col items-start p-6 rounded-2xl border-2 border-slate-100 hover:border-edu-blue hover:bg-blue-50/50 transition-all text-left"
                    >
                      <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-edu-blue group-hover:text-white transition-colors">
                        <t.icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-slate-900 text-lg mb-1">{t.id}</h3>
                      <p className="text-sm text-slate-500">{t.desc}</p>
                    </button>
                  ))}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-3"
                >
                  {subOptions[selectedType].map((opt) => (
                    <button
                      key={opt.id || opt}
                      onClick={() => handleLevelTwoSelect(opt)}
                      className="w-full flex items-center justify-between p-5 rounded-2xl border-2 border-slate-100 hover:border-edu-pink hover:bg-pink-50/50 transition-all text-left group"
                    >
                      <span className="font-bold text-slate-800">{opt.label || opt}</span>
                      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-edu-pink" />
                    </button>
                  ))}
                  <Button variant="ghost" onClick={() => setStep(1)} className="w-full mt-4 text-slate-400">Back</Button>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-3"
                >
                  {selectedLevelTwo.final.map((f) => (
                    <button
                      key={f}
                      onClick={() => handleLevelThreeSelect(f)}
                      className="w-full flex items-center justify-between p-5 rounded-2xl border-2 border-slate-100 hover:border-edu-blue hover:bg-blue-50/50 transition-all text-left group"
                    >
                      <span className="font-bold text-slate-800">{f}</span>
                      <Check className="w-5 h-5 text-edu-blue" />
                    </button>
                  ))}
                  <Button variant="ghost" onClick={() => setStep(2)} className="w-full mt-4 text-slate-400">Back</Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default UserSelection;
