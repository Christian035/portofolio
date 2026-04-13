"use client";

import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaBars, FaXmark, FaArrowLeft, FaTrophy } from 'react-icons/fa6';
import Link from 'next/link'; // 1. WAJIB Import ini

// --- Interfaces tetap sama ---
interface Project { title: string; image: string; description: string; technologies: string[]; }
interface Experience { title: string; company: string; period: string; description: string; }
interface Client { name: string; company: string; image: string; testimonial: string; }
interface Award { title: string; organization: string; description: string; }
type ViewState = 'main' | 'projects' | 'experience' | 'clients' | 'awards';

const AboutPage: React.FC = () => {
  const [view, setView] = useState<ViewState>('main');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1500, offset: 0 });
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [view]);

  // --- Data Mock tetap sama ---
  const projects: Project[] = [
    { title: "E-Commerce Platform", image: "/img/zoro.jpg", description: "A full-stack e-commerce solution with payment integration", technologies: ["React", "Node.js", "MongoDB"] },
  ];
  const experiences: Experience[] = [
    { title: "Senior Web Developer", company: "Tech Solutions Inc.", period: "2021 - Present", description: "Leading frontend development team" },
  ];
  const clients: Client[] = [
    { name: "Ell Udin", company: "Innovation Corp", image: "/img/zoro.jpg", testimonial: "Outstanding work!" },
  ];
  const awards: Award[] = [
    { title: "Best Web Design", organization: "Design Awards 2023", description: "Recognition for exceptional web design" },
  ];

  const renderMain = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div className="rounded-2xl overflow-hidden shadow-[0_0_20px_rgba(58,211,3,1)] border-2 border-[#3ad303]" data-aos="fade-right">
        <img src="/img/zoro.jpg" alt="About" className="w-full h-full object-cover aspect-square" />
      </div>
      <div className="text-white" data-aos="fade-left">
        <h2 className="text-2xl font-bold text-[#3ad303] mb-4">Who Am I?</h2>
        <p className="leading-relaxed mb-4 opacity-90 text-sm md:text-base">
          I'm a passionate developer and designer with a keen eye for detail.
        </p>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Projects Completed', val: '50+', type: 'projects' },
            { label: 'Years Experience', val: '3+', type: 'experience' },
            { label: 'Happy Clients', val: '20+', type: 'clients' },
            { label: 'Awards Won', val: '15+', type: 'awards' }
          ].map((item, idx) => (
            <div
              key={idx}
              onClick={() => setView(item.type as ViewState)}
              className="bg-[#3ad3031a] p-4 rounded-xl text-center border border-[#3ad303] cursor-pointer hover:scale-105 transition-all"
            >
              <h3 className="text-[#3ad303] text-2xl font-bold">{item.val}</h3>
              <p className="text-xs uppercase tracking-wider">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-fixed bg-cover bg-center relative font-['Poppins']" style={{ backgroundImage: "url('/img/background.jpg')" }}>
      {/* Navbar */}
      <nav className="relative z-[1000] w-full h-[10vh] flex items-center justify-around px-6">
        <div className="text-white text-2xl font-bold">
          Christian <span className="text-[#3ad303] drop-shadow-[0_0_10px_#3ad303]">Junior</span>
        </div>

        <div className="hidden md:flex gap-8 text-white font-semibold">
          {['Home', 'About', 'Skills', 'Service', 'Contact'].map((item) => (
            <Link
              key={item}
              // 2. MODIFIKASI: Gunakan rute bersih tanpa .html
              href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              className={`hover:text-[#3ad303] transition-all relative group ${item === 'About' ? 'text-[#3ad303]' : ''}`}
            >
              {item}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#3ad303] transition-all group-hover:w-full ${item === 'About' ? 'w-full' : 'w-0'}`}></span>
            </Link>
          ))}
        </div>

        <FaBars className="md:hidden text-white text-3xl cursor-pointer" onClick={() => setIsMenuOpen(true)} />

        {/* Mobile Dropdown */}
        <div className={`fixed inset-0 bg-black/90 backdrop-blur-lg transition-all duration-300 z-[1100] flex flex-col items-center justify-center gap-8 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
          <FaXmark className="absolute top-6 right-6 text-4xl text-white cursor-pointer" onClick={() => setIsMenuOpen(false)} />
          {['Home', 'About', 'Skills', 'Service', 'Contact'].map((item) => (
            <Link 
              key={item} 
              href={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
              className="text-white text-2xl hover:text-[#3ad303]" 
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
        </div>
      </nav>

      <main className="flex justify-center items-center py-12 px-4">
        <div className="w-full max-w-6xl bg-black/70 backdrop-blur-md rounded-3xl p-6 md:p-12 border border-white/10 shadow-2xl">
          {view !== 'main' && (
            <button onClick={() => setView('main')} className="flex items-center gap-2 bg-[#3ad303] text-white px-5 py-2 rounded-lg mb-8 hover:bg-[#2da502] transition-all">
              <FaArrowLeft /> Back
            </button>
          )}

          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-[#3ad303] drop-shadow-[0_0_10px_rgba(58,211,3,0.5)]">
              {view === 'main' ? 'About Me' : `My ${view.charAt(0).toUpperCase() + view.slice(1)}`}
            </h1>
          </div>

          {view === 'main' && renderMain()}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {view === 'projects' && projects.map((p, i) => (
              <div key={i} className="bg-[#3ad3031a] rounded-2xl overflow-hidden border border-[#3ad30333] p-4 text-white">
                <h3 className="text-[#3ad303] text-xl font-bold">{p.title}</h3>
                <p className="text-sm opacity-80">{p.description}</p>
              </div>
            ))}
            {/* ... Render view lainnya (Experience, Clients, Awards) ... */}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AboutPage;