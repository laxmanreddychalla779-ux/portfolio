import React from 'react';
import { motion } from 'framer-motion';

const About = () => (
  <section id="about" className="py-20">
    <div className="container mx-auto px-4">
      <motion.h2 className="text-4xl font-bold mb-8 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>About Me</motion.h2>
      <p className="text-lg text-center max-w-2xl mx-auto">
        I am Challa Laxman, an ECE Student from Hyderabad, Telangana, India. Passionate about AI, IoT, Embedded Systems, and Web Development. I love building innovative solutions that bridge technology and real-world problems.
      </p>
    </div>
  </section>
);

export default About;