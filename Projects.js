import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'IoT Smart Home System',
    description: 'Developed an IoT-based smart home system using ESP32 and Raspberry Pi for automation and monitoring.',
    tech: ['ESP32', 'Raspberry Pi', 'Python', 'IoT'],
    link: '#'
  },
  {
    title: 'IoT Based Smart Classroom Monitoring System',
    description: 'Developed an IoT-based smart classroom system using ESP32 and Raspberry Pi for attendance monitoring, occupancy detection, timetable intelligence, and automated alerts. The project includes cloud data storage, Excel report generation, and role-based access for faculty and HOD monitoring.',
    tech: ['ESP32', 'Raspberry Pi', 'IoT', 'RFID', 'Python', 'Firebase'],
    link: '#'
  },
  {
    title: 'Digital Thermometer Using DHT11 and Arduino',
    description: 'Built a digital thermometer using Arduino UNO and DHT11 sensor to measure real-time temperature and humidity. The system displays accurate environmental readings and can be used for home automation and monitoring applications.',
    tech: ['Arduino UNO', 'DHT11 Sensor', 'Embedded C', 'LCD Display'],
    link: '#'
  },
  {
    title: 'Smart Expense Splitter',
    description: 'Developed a smart expense splitter application to manage and divide shared expenses among friends or groups efficiently. The system calculates balances automatically, tracks payments, and simplifies group expense management.',
    tech: ['React', 'JavaScript', 'Firebase', 'Node.js'],
    link: '#'
  },
  {
    title: 'Machine Learning Chatbot',
    description: 'Built a conversational AI chatbot using Python and Flask for customer support.',
    tech: ['Python', 'Flask', 'Machine Learning'],
    link: '#'
  },
  {
    title: 'React Portfolio Website',
    description: 'Created a responsive portfolio website with modern UI/UX design using React and Tailwind CSS.',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    link: '#'
  },
];

const Projects = () => (
  <section id="projects" className="py-20">
    <div className="container mx-auto px-4">
      <motion.h2 className="text-4xl font-bold mb-8 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Projects</motion.h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="glass p-6 rounded-lg hover:neon-glow transition"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <h3 className="text-xl font-bold mb-2">{project.title}</h3>
            <p className="mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech, i) => (
                <span key={i} className="bg-neon/20 px-2 py-1 rounded text-sm">{tech}</span>
              ))}
            </div>
            <a href={project.link} className="text-neon hover:underline">View Project</a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;