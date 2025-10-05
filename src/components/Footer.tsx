import { Linkedin, Github, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white py-12 sm:py-16 px-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-cyan-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 sm:gap-12 mb-8 sm:mb-12">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-3">
              Dhanush
            </h3>
            <p className="text-slate-300 text-lg mb-4">
              DevOps Engineer & Cloud Architect
            </p>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              Transforming infrastructure challenges into scalable solutions with modern DevOps practices and cloud-native technologies.
            </p>
          </div>

          {/* Social Links */}
          <div className="text-center md:text-right">
            <h4 className="text-xl font-semibold text-white mb-6">Connect</h4>
            <div className="flex justify-center md:justify-end gap-3 sm:gap-4 mb-4">
              <a
                href="https://linkedin.com/in/dhanush"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-slate-800/80 hover:bg-cyan-500 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/50 border border-slate-700/50 hover:border-cyan-500/50 touch-manipulation"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="https://github.com/dhanush"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-slate-800/80 hover:bg-slate-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-slate-500/50 border border-slate-700/50 hover:border-slate-500/50"
                aria-label="GitHub"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="mailto:dhanush@example.com"
                className="w-14 h-14 rounded-full bg-slate-800/80 hover:bg-blue-500 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50 border border-slate-700/50 hover:border-blue-500/50"
                aria-label="Email"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
            <p className="text-slate-400 text-sm">
              Always open to interesting conversations and collaboration opportunities.
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              &copy; {currentYear} Dhanush. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-400 fill-current animate-pulse" />
              <span>from India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
