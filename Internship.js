import React from 'react';
import { motion } from 'framer-motion';

const internships = [
  {
    company: 'BSNL',
    role: 'Telecommunication Intern',
    description: 'Completed internship training in telecommunication systems, network infrastructure, fiber optic communication, and wireless technologies at Bharat Sanchar Nigam Limited (BSNL). Gained practical exposure to telecom operations and communication equipment.',
    duration: 'Dec 2025 - Feb 2026'
  },
  {
    company: 'NEEVAI CLOUD',
    role: 'Cloud Computing Intern',
    description: 'Worked on cloud computing concepts, virtual machines, cloud deployment models, and basic DevOps practices. Gained hands-on experience with cloud platforms, storage services, and deployment workflows.',
    duration: 'April 2026 - June 2026'
  }
];

const Internship = () => (
  <section id="internship" className="py-20">
    <div className="container mx-auto px-4">
      <motion.h2 className="text-4xl font-bold mb-8 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Internships</motion.h2>
      <div className="space-y-6 max-w-4xl mx-auto">
        {internships.map((internship, index) => (
          <motion.div
            key={index}
            className="glass p-6 rounded-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold mb-1">{internship.company}</h3>
                <p className="text-neon text-lg mb-2">{internship.role}</p>
              </div>
              <p className="text-gray-400">{internship.duration}</p>
            </div>
            <p className="text-gray-300">{internship.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Internship;