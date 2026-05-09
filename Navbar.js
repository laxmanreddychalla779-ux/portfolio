import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'internship', 'certifications', 'contact'];
      const scrollY = window.scrollY;
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element && scrollY >= element.offsetTop - 100) {
          setActive(section);
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full bg-black/50 backdrop-blur-md z-50"
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <a href="#hero" className="text-neon text-2xl font-bold">Challa Laxman</a>
        <ul className="hidden md:flex space-x-6">
          {['hero', 'about', 'skills', 'projects', 'internship', 'certifications', 'contact'].map(section => (
            <li key={section}>
              <a
                href={`#${section}`}
                className={`hover:text-neon transition ${active === section ? 'text-neon' : ''}`}
              >
                {section === 'hero' ? 'Home' : section.charAt(0).toUpperCase() + section.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;
