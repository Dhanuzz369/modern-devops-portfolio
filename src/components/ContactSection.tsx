import { useRef, useEffect } from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Earth from './ui/globe';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      globeRef.current,
      { opacity: 0, scale: 0.8, y: 50 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%'
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-16 sm:py-24 lg:py-32 px-4 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden"
    >
      {/* Floating orbs background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="parallax-bg absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="parallax-bg absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-slate-300 bg-clip-text text-transparent px-4">
          Get In Touch
        </h2>
        <p className="text-center text-slate-300 text-lg mb-16 max-w-2xl mx-auto">
          Let's discuss how we can build something amazing together
        </p>

        <div className="flex flex-col lg:flex-row items-start gap-8 sm:gap-12">
          {/* Contact Information */}
          <div className="flex-1 space-y-6">
            <h3 className="text-3xl font-bold text-white mb-8">Connect With Me</h3>
            
            <a
              href="mailto:dhanush@example.com"
              className="animate-card flex items-center gap-6 p-6 bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 shadow-md hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center group-hover:bg-cyan-500/30 transition-colors">
                <Mail className="w-8 h-8 text-cyan-400" />
              </div>
              <div>
                <p className="text-slate-400 mb-1">Email</p>
                <p className="font-semibold text-white text-lg">dhanush@example.com</p>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/dhanush"
              target="_blank"
              rel="noopener noreferrer"
              className="animate-card flex items-center gap-6 p-6 bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-blue-500/50 shadow-md hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                <Linkedin className="w-8 h-8 text-blue-400" />
              </div>
              <div>
                <p className="text-slate-400 mb-1">LinkedIn</p>
                <p className="font-semibold text-white text-lg">linkedin.com/in/dhanush</p>
              </div>
            </a>

            <a
              href="https://github.com/dhanush"
              target="_blank"
              rel="noopener noreferrer"
              className="animate-card flex items-center gap-6 p-6 bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-slate-500/50 shadow-md hover:shadow-lg hover:shadow-slate-500/25 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-16 h-16 bg-slate-500/20 rounded-full flex items-center justify-center group-hover:bg-slate-500/30 transition-colors">
                <Github className="w-8 h-8 text-slate-400" />
              </div>
              <div>
                <p className="text-slate-400 mb-1">GitHub</p>
                <p className="font-semibold text-white text-lg">github.com/dhanush</p>
              </div>
            </a>
          </div>

          {/* Interactive Globe */}
          <div className="flex-shrink-0">
            <div 
              ref={globeRef}
              className="relative"
            >
              <div className="absolute -inset-6 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20 rounded-full blur-2xl opacity-50 animate-pulse"></div>
              <div className="relative">
                <Earth 
                  className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] lg:w-[350px] lg:h-[350px]"
                  baseColor={[0.2, 0.7, 1]}
                  markerColor={[0, 1, 1]}
                  glowColor={[0.2, 0.6, 1]}
                  dark={0.8}
                  scale={1.1}
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-slate-950/20 to-transparent pointer-events-none"></div>
              </div>
              
              {/* Floating elements around globe */}
              <div className="absolute top-8 left-8 w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-60"></div>
              <div className="absolute bottom-16 right-6 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse opacity-80 delay-500"></div>
              <div className="absolute top-1/2 -left-3 w-3 h-3 bg-cyan-300 rounded-full animate-pulse opacity-40 delay-1000"></div>
              <div className="absolute bottom-8 left-1/4 w-1.5 h-1.5 bg-blue-300 rounded-full animate-pulse opacity-70 delay-700"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
