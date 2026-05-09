import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';

const Hero = () => (
  <section id="hero" className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <motion.img
        src="/images/profile.jpg"
        alt="Profile"
        className="w-32 h-32 rounded-full mx-auto mb-4 border-2 border-neon"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
      />
      <motion.h1
        className="text-6xl font-bold mb-4 animate-glow"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Challa Laxman
      </motion.h1>
      <TypeAnimation
        sequence={['ECE Student', 'IoT Developer', 'AI Enthusiast', 'Full Stack Learner']}
        wrapper="span"
        cursor={true}
        repeat={Infinity}
        className="text-2xl text-neon"
      />
      <div className="mt-8 space-x-4">
        <a href="/laxman-resume.pdf" download className="bg-neon text-black px-6 py-3 rounded hover:bg-cyan-400">Download Resume</a>
        <a href="#projects" className="border border-neon px-6 py-3 rounded hover:bg-neon hover:text-black">View Projects</a>
        <a href="#contact" className="border border-neon px-6 py-3 rounded hover:bg-neon hover:text-black">Contact Me</a>
      </div>
    </div>
  </section>
);

export default Hero;