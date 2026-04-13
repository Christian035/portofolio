"use client";

import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { 
  FaBars, 
  FaXmark, 
  FaLinkedin, 
  FaGithub, 
  FaFacebook, 
  FaTwitter 
} from 'react-icons/fa6';

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Data untuk Typewriter
  const words = ["Web Developer", "UI/UX Designer", "Freelancer"];
  const typingSpeed = 150;
  const deletingSpeed = 100;
  const pauseTime = 2000;

  // Inisialisasi AOS
  useEffect(() => {
    AOS.init({ duration: 1500, offset: 0 });
  }, []);

  // Logika Typewriter (Menggantikan script.js manual)
  useEffect(() => {
    const handleTyping = () => {
      const currentWord = words[wordIndex];
      
      if (isDeleting) {
        setDisplayText(currentWord.substring(0, displayText.length - 1));
      } else {
        setDisplayText(currentWord.substring(0, displayText.length + 1));
      }

      if (!isDeleting && displayText === currentWord) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    };

    const timer = setTimeout(
      handleTyping, 
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, wordIndex]);

  return (
    <div className="min-h-screen bg-cover bg-center bg-fixed relative font-['Poppins'] text-white overflow-hidden" 
         style={{ backgroundImage: "url('/img/background.jpg')" }}>
      
      {/* Navbar */}
      <nav className="relative z-[1000] w-full h-[10vh] flex items-center justify-around px-6">
        <div className="text-2xl font-bold" data-aos="zoom-in">
          Christian <span className="text-[#3ad303] drop-shadow-[0_0_10px_#3ad303]">Junior</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 font-semibold">
          {['Home', 'About', 'Skills', 'Service', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              className={`hover:text-[#3ad303] transition-all relative group ${item === 'Home' ? 'text-[#3ad303]' : ''}`}
            >
              {item}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#3ad303] transition-all group-hover:w-full ${item === 'Home' ? 'w-full' : 'w-0'}`}></span>
            </a>
          ))}
        </div>

        <FaBars className="md:hidden text-3xl cursor-pointer" onClick={() => setIsMenuOpen(true)} />

        {/* Mobile Dropdown */}
        <div className={`fixed inset-0 bg-black/90 backdrop-blur-lg transition-all duration-300 z-[1100] flex flex-col items-center justify-center gap-8 ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
          <FaXmark className="absolute top-6 right-6 text-4xl cursor-pointer" onClick={() => setIsMenuOpen(false)} />
          {['Home', 'About', 'Skills', 'Service', 'Contact'].map((item) => (
            <a key={item} href="#" className="text-2xl hover:text-[#3ad303]" onClick={() => setIsMenuOpen(false)}>{item}</a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex justify-center items-center min-h-[90vh] px-6 md:px-20">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between w-full max-w-7xl gap-12">
          
          {/* Content Left */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold mb-4" data-aos="fade-left" data-aos-delay="700">
              Hey I'm <span className="text-[#3ad303] drop-shadow-[0_0_10px_#3ad303]">Junior</span>
            </h1>

            {/* Typewriter Display */}
            <div className="text-2xl md:text-3xl font-semibold mb-6 flex justify-center md:justify-start items-center" data-aos="fade-right" data-aos-delay="900">
              <span>I'm a&nbsp;</span>
              <span className="text-[#3ad303]">{displayText}</span>
              <span className="animate-pulse border-r-2 border-white h-8 ml-1"></span>
            </div>

            <p className="text-gray-300 leading-relaxed mb-8 max-w-2xl" data-aos="flip-down" data-aos-delay="1100">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut fuga officiis corrupti tempora, 
              sapiente a quae alias suscipit ratione? Eaque obcaecati a ea accusamus sint dignissimos 
              delectus maxime porro tempore!
            </p>

            {/* Social Icons */}
            <div className="flex justify-center md:justify-start gap-4 mb-10">
              {[
                { icon: <FaLinkedin />, delay: 1300 },
                { icon: <FaGithub />, delay: 1400 },
                { icon: <FaFacebook />, delay: 1500 },
                { icon: <FaTwitter />, delay: 1600 }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="text-2xl text-[#3ad303] bg-[#3ad3031a] p-3 rounded-full border border-[#3ad30333] hover:bg-[#3ad303] hover:text-white hover:-translate-y-2 transition-all shadow-lg"
                  data-aos="fade-up" 
                  data-aos-delay={social.delay}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Button */}
            <div data-aos="zoom-out" data-aos-delay="1800">
              <button className="px-8 py-3 bg-[#3ad303] text-white font-bold rounded-lg border-2 border-[#3ad303] hover:bg-transparent transition-all shadow-[0_0_15px_#3ad30366]">
                Download CV
              </button>
            </div>
          </div>

          {/* Image Right */}
          <div className="flex-1 flex justify-center md:justify-end" data-aos="zoom-in" data-aos-duration="3000">
            <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-[#3ad303] shadow-[0_0_30px_#3ad30366]">
              <img 
                src="/img/zoro.jpg" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default HomePage;