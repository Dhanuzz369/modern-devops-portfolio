import { useEffect, useRef, useState } from 'react';
import { User, Code, Briefcase, Wrench, Link2, Mail } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Navigation = () => {
  const navRef = useRef<HTMLElement>(null);
  const [isTransformed, setIsTransformed] = useState(false);

  const navItems = [
    { name: 'About', icon: User, href: '#about' },
    { name: 'Skills', icon: Code, href: '#skills' },
    { name: 'Certifications', icon: Link2, href: '#certifications' },
    { name: 'Projects', icon: Briefcase, href: '#projects' },
    { name: 'Experience', icon: Wrench, href: '#experience' },
    { name: 'Contact', icon: Mail, href: '#contact', highlighted: true }
  ];

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    ScrollTrigger.create({
      trigger: document.body,
      start: 'top -100',
      onEnter: () => setIsTransformed(true),
      onLeaveBack: () => setIsTransformed(false)
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        isTransformed ? 'py-3 sm:py-4' : 'py-4 sm:py-6'
      }`}
    >
      <div
        className={`mx-auto transition-all duration-700 ease-out ${
          isTransformed
            ? 'max-w-fit px-3 sm:px-4 py-2 sm:py-3 rounded-full bg-slate-800/80 backdrop-blur-xl shadow-2xl border border-cyan-500/20 shadow-cyan-500/20'
            : 'max-w-7xl px-4 sm:px-8 bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between gap-4 sm:gap-8">
          <div
            className={`transition-all duration-700 ease-out ${
              isTransformed ? 'w-10 h-10' : 'w-auto'
            }`}
          >
            {isTransformed ? (
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-lg overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100"
                  alt="Dhanush"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Dhanush
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={`group relative transition-all duration-700 ease-out touch-manipulation ${
                    isTransformed ? 'p-2 sm:p-2.5' : 'px-3 sm:px-4 py-2'
                  } ${
                    item.highlighted && isTransformed
                      ? 'bg-cyan-500/20 rounded-full'
                      : ''
                  }`}
                >
                  {isTransformed ? (
                    <>
                      <Icon
                        className={`w-5 h-5 transition-all duration-300 ${
                          item.highlighted
                            ? 'text-cyan-400'
                            : 'text-slate-300 group-hover:text-cyan-400'
                        } group-hover:scale-110`}
                      />
                      <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                        {item.name}
                      </span>
                    </>
                  ) : (
                    <span className="text-slate-300 hover:text-cyan-400 transition-colors duration-300 font-medium">
                      {item.name}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
