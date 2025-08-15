import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO, SOCIAL_LINKS } from '@/utils/constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialIcons = {
    linkedin: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    github: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
    orcid: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 01-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.016-5.325 5.016h-3.919V7.416zm1.444 1.303v7.444h2.297c2.359 0 3.588-1.184 3.588-3.722 0-2.722-1.447-3.722-3.588-3.722h-2.297z"/>
      </svg>
    ),
    researchgate: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.586 0c-.818 0-1.508.19-2.073.565-.563.377-.563.754-.563 1.508v.755c0 .377-.188.754-.377.754-.377 0-.754-.377-.754-.754V1.508C15.819.754 15.819.377 15.256 0s-1.131.377-1.131 1.131v1.131c0 .754 0 1.131-.377 1.131s-.377-.377-.377-1.131V1.131C13.371.377 13.371 0 12.617 0s-.754.377-.754 1.131v1.131c0 .754-.188 1.131-.565 1.131-.188 0-.377-.188-.377-.377V1.131C11.109.377 10.732 0 9.978 0s-1.131.377-1.131 1.131v1.131c0 .377-.188.754-.377.754-.188 0-.377-.377-.377-.754V1.131C8.093.377 7.716 0 6.962 0s-1.131.377-1.131 1.131v1.885c0 .377-.188.754-.377.754-.188 0-.377-.377-.377-.754V1.131C5.077.377 4.7 0 3.946 0s-1.131.377-1.131 1.131v2.262c0 .377-.188.754-.377.754-.188 0-.377-.377-.377-.754V1.131C2.061.377 1.684 0 .93 0 .176 0-.012.377-.012 1.131v21.738C-.012 23.623.176 24 .93 24s1.131-.377 1.131-1.131V1.131c0-.377.188-.754.377-.754.188 0 .377.377.377.754v21.738c0 .754.377 1.131 1.131 1.131s1.131-.377 1.131-1.131V1.131c0-.377.188-.754.377-.754.188 0 .377.377.377.754v21.738c0 .754.377 1.131 1.131 1.131s1.131-.377 1.131-1.131V1.131c0-.377.188-.754.377-.754.188 0 .377.377.377.754v21.738c0 .754.377 1.131 1.131 1.131s1.131-.377 1.131-1.131V1.131c0-.377.188-.754.377-.754.188 0 .377.377.377.754v21.738c0 .754.377 1.131 1.131 1.131s1.131-.377 1.131-1.131V1.131c0-.377.188-.754.377-.754.188 0 .377.377.377.754v21.738c0 .754.377 1.131 1.131 1.131s1.131-.377 1.131-1.131V1.131c0-.377.188-.754.377-.754.188 0 .377.377.377.754v21.738c0 .754.377 1.131 1.131 1.131s1.131-.377 1.131-1.131V1.131c0-.377.188-.754.377-.754.188 0 .377.377.377.754v21.738c0 .754.377 1.131 1.131 1.131s1.131-.377 1.131-1.131V1.508c0-.754 0-1.131.563-1.508C18.078.19 18.768 0 19.586 0z"/>
      </svg>
    ),
    email: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h.727L12 10.91l9.637-7.09h.727c.904 0 1.636.732 1.636 1.636z"/>
      </svg>
    )
  };

  return (
    <footer className="relative bg-space-blue/95 backdrop-blur-xl border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand & Bio */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-space-gold to-accent-purple flex items-center justify-center">
                  <span className="text-space-blue font-bold text-xl font-space">
                    {PERSONAL_INFO.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="font-space font-bold text-xl text-white">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="font-inter text-sm text-gray-300">
                    {PERSONAL_INFO.title}
                  </p>
                </div>
              </div>
              
              <p className="text-gray-300 font-inter text-sm leading-relaxed mb-6 max-w-md">
                Passionate Bio-Agricultural Engineering student dedicated to sustainable innovation, 
                research excellence, and community impact through cutting-edge agricultural solutions.
              </p>
              
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </motion.div>
          </div>
          
          {/* Quick Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="font-inter font-semibold text-white text-lg mb-4">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {['About', 'Experience', 'Research', 'Skills', 'Contact'].map((item) => (
                  <li key={item}>
                    <motion.a
                      href={`#${item.toLowerCase()}`}
                      whileHover={{ x: 4, color: '#FFD700' }}
                      className="font-inter text-sm text-gray-300 hover:text-space-gold transition-colors duration-200"
                    >
                      {item}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
          
          {/* Connect */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="font-inter font-semibold text-white text-lg mb-4">
                Let's Connect
              </h4>
              <div className="flex flex-wrap gap-3 mb-6">
                {SOCIAL_LINKS.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ 
                      scale: 1.1,
                      boxShadow: "0 0 20px rgba(255, 215, 0, 0.4)"
                    }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-lg glass flex items-center justify-center text-gray-300 hover:text-space-gold transition-colors duration-200"
                    aria-label={`Connect on ${social.name}`}
                  >
                    {socialIcons[social.icon as keyof typeof socialIcons]}
                  </motion.a>
                ))}
              </div>
              
              <motion.a
                href={`mailto:${PERSONAL_INFO.email}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-space-gold to-accent-purple text-space-blue font-inter font-medium text-sm rounded-lg hover:from-accent-purple hover:to-space-gold transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h.727L12 10.91l9.637-7.09h.727c.904 0 1.636.732 1.636 1.636z"/>
                </svg>
                <span>Get in Touch</span>
              </motion.a>
            </motion.div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0"
        >
          <p className="font-inter text-sm text-gray-400">
            © {currentYear} {PERSONAL_INFO.name}. Crafted with passion for sustainable innovation.
          </p>
          
          <div className="flex items-center space-x-6 text-sm text-gray-400">
            <motion.a
              href="#privacy"
              whileHover={{ color: '#FFD700' }}
              className="hover:text-space-gold transition-colors duration-200"
            >
              Privacy Policy
            </motion.a>
            <motion.a
              href="#terms"
              whileHover={{ color: '#FFD700' }}
              className="hover:text-space-gold transition-colors duration-200"
            >
              Terms of Use
            </motion.a>
          </div>
        </motion.div>
      </div>
      
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-space-gold/10 to-accent-purple/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-accent-emerald/10 to-accent-cyan/10 rounded-full blur-3xl"></div>
      </div>
    </footer>
  );
};

export default Footer;
