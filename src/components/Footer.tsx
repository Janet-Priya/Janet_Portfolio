import React from 'react';
import { Heart, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/ProfessionalResume.pdf';
    link.download = 'Janet_Priya.pdf';
    link.click();
  };

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 border-t border-slate-800">
      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col items-center space-y-8 text-center">
          
          {/* Brand */}
          <div className="space-y-2">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Janet Priya A
            </h3>
            <p className="text-gray-400 max-w-lg mx-auto">
              Final-year AI & Data Science student passionate about building intelligent solutions. 
              Currently pursuing B.Tech at Anna University, Coimbatore.
            </p>
          </div>

          {/* Socials */}
          <div className="flex space-x-6">
            <a
              href="https://github.com/Janet-Priya"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-slate-800 text-gray-300 hover:bg-cyan-500 hover:text-white transition-colors duration-300"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/janet-priya-a-b6b6bb2aa"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-slate-800 text-gray-300 hover:bg-cyan-500 hover:text-white transition-colors duration-300"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:janetpriyanand@outlook.com"
              className="p-3 rounded-full bg-slate-800 text-gray-300 hover:bg-cyan-500 hover:text-white transition-colors duration-300"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-gray-400 text-sm">
            {[
              { name: 'About', href: '#about' },
              { name: 'Experience', href: '#experience' },
              { name: 'Projects', href: '#projects' },
              { name: 'Skills', href: '#skills' },
              { name: 'Certifications', href: '#certifications' },
              { name: 'Contact', href: '#contact' }
            ].map((link) => (
              <button
                key={link.name}
                onClick={() =>
                  document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                }
                className="hover:text-cyan-400 transition-colors duration-200"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Contact Info + Resume */}
          <div className="space-y-3 text-gray-400">
            <p>📧 janetpriyaanand@outlook.com</p>
            <p>📍 Chennai, India</p>
            <p>🎓 Anna University</p>
            <button
              onClick={handleDownloadResume}
              className="mt-4 inline-block bg-gradient-to-r from-cyan-500 to-purple-500 px-5 py-2 rounded-xl text-white font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all duration-200 shadow-lg"
            >
              Download Resume
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-12 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm space-y-4 md:space-y-0">
            <p>© {currentYear} Janet Anand. All rights reserved.</p>
            <div className="flex items-center space-x-1">
              <span>Made with</span>
              <Heart size={14} className="text-red-500 fill-current mx-1" />
              <span>React & Tailwind</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
