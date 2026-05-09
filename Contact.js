import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Instagram, MapPin } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'laxmanreddychalla779@gmail.com',
      href: 'mailto:laxmanreddychalla779@gmail.com',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/laxmanreddychalla779-ux',
      href: 'https://github.com/laxmanreddychalla779-ux',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/laxman-reddy-b741092b8',
      href: 'https://www.linkedin.com/in/laxman-reddy-b741092b8',
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@laxmanreddy712',
      href: 'https://www.instagram.com/laxmanreddy712?igsh=MTF6ZXV0cWhmcG16bg==',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Hyderabad, Telangana, India',
      href: '#',
    },
  ];

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-cyan-400 mx-auto"></div>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology.
            Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {contactInfo.map((contact, index) => {
            const IconComponent = contact.icon;
            return (
              <motion.a
                key={contact.label}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/10 backdrop-blur-md p-6 rounded-xl hover:bg-cyan-400/20 transition-all duration-300 block text-center group border border-cyan-400/30"
              >
                <div className="w-12 h-12 bg-cyan-400/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-cyan-400/40 transition-colors">
                  <IconComponent size={24} className="text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-cyan-400">{contact.label}</h3>
                <p className="text-gray-300 text-sm">{contact.value}</p>
              </motion.a>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-400">
            © 2026 Challa Laxman. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;