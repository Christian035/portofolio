"use client";

import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { 
  FaCode, 
  FaPaintbrush,         
  FaMobileScreenButton, 
  FaBullhorn, 
  FaPalette, 
  FaComments,
  FaBars,
  FaXmark 
} from 'react-icons/fa6';

// Interface untuk tipe data Service
interface Service {
  title: string;
  description: string;
  price: string;
  icon: React.ReactNode;
  delay: number;
}

const ServicePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1500, offset: 0 });
  }, []);

  // Data Services dikelola dalam array agar kode lebih bersih
  const services: Service[] = [
    {
      title: "Web Development",
      description: "Custom website development using modern technologies and best practices. Responsive design, optimized performance, and clean code.",
      price: "Starting at Rp499.000",
      icon: <FaCode />,
      delay: 100
    },
    {
      title: "UI/UX Design",
      description: "User-centered design solutions that enhance user experience. Wireframing, prototyping, and intuitive interface design.",
      price: "Starting at Rp399.000",
      icon: <FaPaintbrush />,
      delay: 300
    },
    {
      title: "Mobile Apps",
      description: "Native and cross-platform mobile application development. User-friendly apps with smooth performance.",
      price: "Starting at Rp799.000",
      icon: <FaMobileScreenButton />,
      delay: 500
    },
    {
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategies to grow your online presence. SEO, social media, and content marketing.",
      price: "Starting at Rp299.000",
      icon: <FaBullhorn />,
      delay: 700
    },
    {
      title: "Graphic Design",
      description: "Creative graphic design solutions for your brand. Logos, marketing materials, and visual content creation.",
      price: "Starting at Rp199.000",
      icon: <FaPalette />,
      delay: 900
    },
    {
      title: "IT Consulting",
      description: "Expert technology consulting services. Strategic planning, technical architecture, and solution design.",
      price: "Starting at Rp149.000/hr",
      icon: <FaComments />,
      delay: 1100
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

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 text-white font-semibold">
          {['Home', 'About', 'Skills', 'Service', 'Contact'].map((link) => (
            <a 
              key={link} 
              href={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
              className={`hover:text-[#3ad303] transition-all relative group ${link === 'Service' ? 'text-[#3ad303]' : ''}`}
            >
              {link}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#3ad303] transition-all group-hover:w-full ${link === 'Service' ? 'w-full' : 'w-0'}`}></span>
            </a>
          ))}
        </div>

        <FaBars className="md:hidden text-white text-3xl cursor-pointer" onClick={() => setIsMenuOpen(true)} />

        {/* Mobile Dropdown */}
        <div className={`fixed inset-0 bg-black/90 backdrop-blur-lg transition-all duration-300 z-[1100] flex flex-col items-center justify-center gap-8 text-white ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
          <FaXmark className="absolute top-6 right-6 text-4xl cursor-pointer" onClick={() => setIsMenuOpen(false)} />
          {['Home', 'About', 'Skills', 'Service', 'Contact'].map((link) => (
            <a key={link} href="#" className="text-2xl hover:text-[#3ad303]" onClick={() => setIsMenuOpen(false)}>{link}</a>
          ))}
        </div>
      </nav>

      {/* Services Content */}
      <div className="flex justify-center items-center min-h-[90vh] py-12 px-4 md:px-8">
        <div className="w-full max-w-7xl bg-black/70 backdrop-blur-md rounded-[20px] p-8 md:p-12 border border-white/10 shadow-2xl">
          
          <div className="text-center mb-12" data-aos="fade-down">
            <h1 className="text-4xl md:text-5xl font-bold text-[#3ad303] drop-shadow-[0_0_10px_#3ad303]">
              My Services
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-[#3ad3031a] border border-[#3ad30333] rounded-2xl p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(58,211,3,0.4)] group cursor-pointer"
                data-aos="fade-up"
                data-aos-delay={service.delay}
              >
                <div className="text-5xl text-[#3ad303] mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-[#3ad303] mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="text-lg font-bold text-[#3ad303] pt-4 border-t border-[#3ad30333]">
                  {service.price}
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default ServicePage;