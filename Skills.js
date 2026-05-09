import React from 'react';
import { motion } from 'framer-motion';

const skills = ['Java', 'Python', 'React JS', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Machine Learning', 'IoT', 'ESP32', 'Raspberry Pi', 'PostgreSQL', 'Git', 'GitHub', 'Flask', 'Arduino', 'RFID', 'Cloud Computing', 'Embedded Systems','VLSI' ];

const Skills = () => (
  <section id="skills" className="py-20">
    <div className="container mx-auto px-4">
      <motion.h2 className="text-4xl font-bold mb-8 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Skills</motion.h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {skills.map(skill => (
          <motion.div
            key={skill}
            className="bg-white/10 backdrop-blur-md p-4 rounded-lg text-center hover:bg-neon/20 transition"
            whileHover={{ scale: 1.05 }}
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;