import React from 'react';
import { motion } from 'framer-motion';

const certs = ['IBM SkillsBuild – Artificial Intelligence Fundamentals', 'IBM SkillsBuild – Problem Solving & Process Control', 'IBM SkillsBuild – Communication & Personality Dynamics'];

const Certifications = () => (
  <section id="certifications" className="py-20">
    <div className="container mx-auto px-4">
      <motion.h2 className="text-4xl font-bold mb-8 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Certifications</motion.h2>
      <div className="grid md:grid-cols-3 gap-4">
        {certs.map(cert => (
          <motion.div key={cert} className="bg-white/10 backdrop-blur-md p-4 rounded-lg text-center hover:bg-neon/20 transition">
            {cert}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Certifications;