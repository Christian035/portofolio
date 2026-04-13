"use client";

import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { 
  FaDatabase, 
  FaPaintbrush, 
  FaBars, 
  FaXmark,
  FaCode
} from 'react-icons/fa6';
import Link from 'next/link'; // Import Link dari Next.js

// Interface tetap sama
interface SkillItem {
  name: string;
  level: string;
}

interface SkillCategory {
  category: string;
  icon: React.ReactNode;
  delay: number;
  skills: SkillItem[];
}

const SkillsPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1500, offset: 0 });
  }, []);

  const skillsData: SkillCategory[] = [
    {
      category: "Frontend Development",
      icon: <FaCode />,
      delay: 100,
      skills: [
        { name: "HTML", level: "10%" },
        { name: "CSS", level: "50%" },
        { name: "JavaScript", level: "85%" },
      ]
    },
    {
      category: "Backend Development",
      icon: <FaDatabase />,
      delay: 300,
      skills: [
        { name: "PHP", level: "88%" },
        { name: "Node.js", level: "82%" },
        { name: "Python", level: "75%" },
      ]
    },
    {
      category: "Design Tools",
      icon: <FaPaintbrush />,
      delay: 500,
      skills: [
        { name: "Photoshop", level: "92%" },
        { name: "Figma", level: "85%" },
        { name: "Adobe XD", level: "78%" },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-fixed bg-cover bg-center relative font-['Poppins']" 
         style={{ backgroundImage: "url('/img/background.jpg')" }}>
      
      {/* Navbar */}
      <nav className="relative z-[1000] w-full h-[10vh] flex items-center justify-around px-6">
        <div className="text-white text-2xl font-bold" data-aos="zoom-in">
          Christian <span className="text-[#3ad303] drop-shadow-[0_0_10px_#3ad303]">Junior</span>
        </div>

        {/* Desktop Links - Perbaikan menggunakan rute Next.js */}
        <div className="hidden md:flex gap-8 text-white font-semibold">
          {['Home', 'About', 'Skills', 'Service', 'Contact'].map((item) => (
            <Link 
              key={item} 
              href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              className={`hover:text-[#3ad303] transition-all relative group ${item === 'Skills' ? 'text-[#3ad303]' : ''}`}
            >
              {item}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#3ad303] transition-all group-hover:w-full ${item === 'Skills' ? 'w-full' : 'w-0'}`}></span>
            </Link>
          ))}
        </div>

        <FaBars className="md:hidden text-white text-3xl cursor-pointer" onClick={() => setIsMenuOpen(true)} />

        {/* Mobile Dropdown - Perbaikan Link */}
        <div className={`fixed inset-0 bg-black/90 backdrop-blur-lg transition-all duration-300 z-[1100] flex flex-col items-center justify-center gap-8 text-white ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
          <FaXmark className="absolute top-6 right-6 text-4xl cursor-pointer" onClick={() => setIsMenuOpen(false)} />
          {['Home', 'About', 'Skills', 'Service', 'Contact'].map((item) => (
            <Link 
              key={item} 
              href={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
              className="text-2xl hover:text-[#3ad303]" 
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
        </div>
      </nav>

      {/* Skills Content tetap sama */}
      <div className="flex justify-center items-center min-h-[90vh] py-12 px-4 md:px-8">
        <div className="w-full max-w-6xl bg-black/70 backdrop-blur-md rounded-[20px] p-6 md:p-12 border border-white/10 shadow-2xl">
          <div className="text-center mb-12" data-aos="fade-down">
            <h1 className="text-4xl md:text-5xl font-bold text-[#3ad303] drop-shadow-[0_0_10px_#3ad303]">
              My Skills
            </h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillsData.map((cat, idx) => (
              <div 
                key={idx}
                className="bg-[#3ad3031a] rounded-2xl p-8 border border-[#3ad30333] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(58,211,3,0.4)]"
                data-aos="fade-up"
                data-aos-delay={cat.delay}
              >
                <div className="text-4xl text-[#3ad303] mb-4 flex justify-center">{cat.icon}</div>
                <h2 className="text-xl font-bold text-[#3ad303] text-center mb-8 uppercase tracking-wider">{cat.category}</h2>
                <div className="space-y-6">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="bg-black/30 p-4 rounded-xl border border-white/5">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="text-sm font-medium text-white">{skill.name}</h3>
                        <span className="text-[#3ad303] font-bold text-xs">{skill.level}</span>
                      </div>
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[#3ad303] rounded-full transition-all duration-[1500ms] ease-in-out"
                          style={{ width: skill.level }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsPage;