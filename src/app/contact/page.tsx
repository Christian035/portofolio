"use client";

import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { 
  FaPhone, 
  FaEnvelope, 
  FaLocationDot, 
  FaLinkedinIn, 
  FaGithub, 
  FaTwitter, 
  FaInstagram,
  FaBars,
  FaXmark 
} from 'react-icons/fa6';
import Link from 'next/link'; // Import Link untuk navigasi Next.js

const ContactPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1500, offset: 0 });
  }, []);

  return (
    <div className="min-h-screen bg-fixed bg-cover bg-center relative font-['Poppins'] text-white" 
         style={{ backgroundImage: "url('/img/background.jpg')" }}>
      
      {/* Navigation */}
      <nav className="relative z-[1000] w-full h-[10vh] flex items-center justify-around px-6">
        <div className="text-2xl font-bold" data-aos="zoom-in">
          Christian <span className="text-[#3ad303] drop-shadow-[0_0_10px_#3ad303]">Junior</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 font-semibold">
          {['Home', 'About', 'Skills', 'Service', 'Contact'].map((link) => (
            <Link 
              key={link} 
              href={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
              className={`hover:text-[#3ad303] transition-all relative group ${link === 'Contact' ? 'text-[#3ad303]' : ''}`}
            >
              {link}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#3ad303] transition-all group-hover:w-full ${link === 'Contact' ? 'w-full' : 'w-0'}`}></span>
            </Link>
          ))}
        </div>

        <FaBars className="md:hidden text-3xl cursor-pointer" onClick={() => setIsMenuOpen(true)} />

        {/* Mobile Dropdown */}
        <div className={`fixed inset-0 bg-black/90 backdrop-blur-lg transition-all duration-300 z-[1100] flex flex-col items-center justify-center gap-8 ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
          <FaXmark className="absolute top-6 right-6 text-4xl cursor-pointer" onClick={() => setIsMenuOpen(false)} />
          {['Home', 'About', 'Skills', 'Service', 'Contact'].map((link) => (
            <Link 
              key={link} 
              href={link === 'Home' ? '/' : `/${link.toLowerCase()}`} 
              className="text-2xl hover:text-[#3ad303]" 
              onClick={() => setIsMenuOpen(false)}
            >
              {link}
            </Link>
          ))}
        </div>
      </nav>

      {/* Contact Container */}
      <div className="flex justify-center items-center min-h-[90vh] p-4 md:p-8">
        <div className="w-full max-w-6xl bg-black/70 backdrop-blur-md rounded-[20px] p-6 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12 border border-white/10 shadow-2xl">
          
          {/* Contact Info Section */}
          <div className="space-y-8">
            <div data-aos="fade-right">
              <h1 className="text-4xl md:text-5xl font-bold text-[#3ad303] drop-shadow-[0_0_10px_#3ad303] mb-4">Get in Touch</h1>
              <p className="text-gray-300">Feel free to reach out to me for any questions or opportunities.</p>
            </div>

            <div className="space-y-6">
              <ContactItem icon={<FaPhone />} title="Phone" detail="+62 234 5678 9003" delay={200} />
              <ContactItem icon={<FaEnvelope />} title="Email" detail="contact@tamzidan.com" delay={400} />
              <ContactItem icon={<FaLocationDot />} title="Location" detail="Bandung, Indonesia" delay={600} />
            </div>

            {/* Social Links */}
            <div className="flex gap-4" data-aos="fade-up" data-aos-delay="800">
              {[FaLinkedinIn, FaGithub, FaTwitter, FaInstagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-[#3ad3031a] rounded-full flex items-center justify-center text-[#3ad303] border border-[#3ad30333] hover:bg-[#3ad303] hover:text-white transition-all shadow-lg hover:shadow-[#3ad30366]">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="bg-white/5 p-6 md:p-8 rounded-xl border border-white/10" data-aos="fade-left" data-aos-delay="200">
            <form action="https://formspree.io/f/mwppavbk" method="POST" className="flex flex-col gap-6">
              <FormInput id="name" label="Your Name" type="text" />
              <FormInput id="email" label="Your Email" type="email" />
              <FormInput id="subject" label="Subject" type="text" />
              <div className="relative group">
                <textarea 
                  id="message" 
                  name="message" 
                  required 
                  className="w-full p-4 bg-white/10 border border-[#3ad3034d] rounded-lg outline-none focus:border-[#3ad303] focus:ring-1 focus:ring-[#3ad303] transition-all h-32 resize-none peer"
                ></textarea>
                <label className="absolute left-4 top-4 text-gray-400 pointer-events-none transition-all peer-focus:-top-2.5 peer-focus:left-2 peer-focus:text-xs peer-focus:text-[#3ad303] peer-focus:bg-black peer-valid:-top-2.5 peer-valid:left-2 peer-valid:text-xs peer-valid:text-[#3ad303] peer-valid:bg-black px-2">Your Message</label>
              </div>
              <button type="submit" className="py-4 bg-[#3ad303] rounded-lg font-bold hover:bg-transparent border-2 border-[#3ad303] transition-all">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

// --- Sub-Components ---

interface ContactItemProps {
  icon: React.ReactNode;
  title: string;
  detail: string;
  delay: number;
}

const ContactItem = ({ icon, title, detail, delay }: ContactItemProps) => (
  <div className="flex items-center gap-4" data-aos="fade-right" data-aos-delay={delay}>
    <div className="w-12 h-12 bg-[#3ad3031a] rounded-full flex items-center justify-center text-[#3ad303] text-xl border border-[#3ad30333]">
      {icon}
    </div>
    <div>
      <h3 className="text-lg font-semibold leading-none mb-1">{title}</h3>
      <p className="text-gray-400 text-sm">{detail}</p>
    </div>
  </div>
);

interface FormInputProps {
  id: string;
  label: string;
  type: string;
}

const FormInput = ({ id, label, type }: FormInputProps) => (
  <div className="relative group">
    <input 
      type={type} 
      id={id} 
      name={id} 
      required 
      className="w-full p-4 bg-white/10 border border-[#3ad3034d] rounded-lg outline-none focus:border-[#3ad303] transition-all peer"
    />
    <label className="absolute left-4 top-4 text-gray-400 pointer-events-none transition-all peer-focus:-top-2.5 peer-focus:left-2 peer-focus:text-xs peer-focus:text-[#3ad303] peer-focus:bg-black peer-valid:-top-2.5 peer-valid:left-2 peer-valid:text-xs peer-valid:text-[#3ad303] peer-valid:bg-black px-2">
      {label}
    </label>
  </div>
);

export default ContactPage;