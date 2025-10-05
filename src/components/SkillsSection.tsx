import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TechGlobe from './TechGlobe';

gsap.registerPlugin(ScrollTrigger);

const SkillsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const orbsRef = useRef<HTMLDivElement>(null);

  const technologies = [
    { 
      name: 'AWS', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
      color: '#FF9900'
    },
    { 
      name: 'Azure', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Microsoft_Azure.svg',
      color: '#0078D4'
    },
    { 
      name: 'GCP', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg',
      color: '#4285F4'
    },
    { 
      name: 'Kubernetes', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/3/39/Kubernetes_logo_without_workmark.svg',
      color: '#326CE5'
    },
    { 
      name: 'Docker', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Docker_%28container_engine%29_logo.svg',
      color: '#2496ED'
    },
    { 
      name: 'Terraform', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/0/04/Terraform_Logo.svg',
      color: '#7B42BC'
    },
    { 
      name: 'Ansible', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Ansible_logo.svg',
      color: '#EE0000'
    },
    { 
      name: 'Jenkins', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e9/Jenkins_logo.svg',
      color: '#D33833'
    },
    { 
      name: 'Prometheus', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/3/38/Prometheus_software_logo.svg',
      color: '#E6522C'
    },
    { 
      name: 'Grafana', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a1/Grafana_logo.svg',
      color: '#F46800'
    },
    { 
      name: 'Python', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg',
      color: '#3776AB'
    },
    { 
      name: 'Go', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Go_Logo_Blue.svg',
      color: '#00ADD8'
    },
    { 
      name: 'React', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
      color: '#61DAFB'
    },
    { 
      name: 'Node.js', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg',
      color: '#339933'
    },
    { 
      name: 'MongoDB', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/MongoDB_Logo.svg',
      color: '#47A248'
    },
    { 
      name: 'Redis', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/6/64/Logo-redis.svg',
      color: '#DC382D'
    },
    { 
      name: 'Nginx', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Nginx_logo.svg',
      color: '#009639'
    },
    { 
      name: 'Linux', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/3/35/Tux.svg',
      color: '#FCC624'
    },
    { 
      name: 'Git', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Git-logo.svg',
      color: '#F05032'
    },
    { 
      name: 'VS Code', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg',
      color: '#007ACC'
    }
  ];

  useEffect(() => {
    if (!skillsRef.current || !orbsRef.current) return;

    const skillItems = skillsRef.current.querySelectorAll('.skill-item');
    const orbs = orbsRef.current.querySelectorAll('.floating-orb');

    // Animate floating orbs
    orbs.forEach((orb, index) => {
      gsap.set(orb, {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        scale: Math.random() * 0.5 + 0.5
      });

      gsap.to(orb, {
        x: `+=${Math.random() * 200 - 100}`,
        y: `+=${Math.random() * 200 - 100}`,
        rotation: 360,
        duration: 10 + Math.random() * 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.5
      });
    });

    // Animate skill items
    skillItems.forEach((item, index) => {
      gsap.set(item, { 
        opacity: 0, 
        scale: 0.8,
        y: 30
      });

      ScrollTrigger.create({
        trigger: item,
        start: 'top 85%',
        onEnter: () => {
          gsap.to(item, {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.05,
            ease: 'back.out(1.2)'
          });
        }
      });

      // Simple hover effects
      item.addEventListener('mouseenter', () => {
        gsap.to(item, {
          scale: 1.05,
          y: -5,
          duration: 0.3,
          ease: 'power2.out'
        });
      });

      item.addEventListener('mouseleave', () => {
        gsap.to(item, {
          scale: 1,
          y: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-16 sm:py-24 lg:py-32 px-4 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden"
    >
      {/* Floating orbs background */}
      <div ref={orbsRef} className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="floating-orb absolute w-32 h-32 rounded-full opacity-15 blur-xl"
            style={{
              background: `linear-gradient(45deg, ${['#06B6D4', '#3B82F6', '#0EA5E9', '#0284C7', '#0369A1'][i % 5]}, ${['#0891B2', '#1D4ED8', '#0284C7', '#0369A1', '#075985'][i % 5]})`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-slate-300 bg-clip-text text-transparent px-4">
            Tech Stack
          </h2>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            Mastering the tools that power modern cloud infrastructure
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full"></div>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Tech Stack Grid - Left Side */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 text-center lg:text-left">
              Technologies & Tools
            </h3>
            <div ref={skillsRef} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4 sm:gap-6">
              {technologies.map((tech) => (
                <div
                  key={tech.name}
                  className="skill-item animate-card group relative bg-slate-800/80 backdrop-blur-sm rounded-xl p-3 sm:p-4 shadow-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 cursor-pointer border border-slate-700/50 hover:border-cyan-500/50 text-center touch-manipulation"
                >
                  {/* Gradient overlay */}
                  <div 
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                    style={{ backgroundColor: tech.color }}
                  ></div>
                  
                  {/* Glow effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300"></div>
                  
                  <div className="relative z-10">
                    {/* Logo */}
                    <div className="w-12 h-12 mb-3 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <img
                        src={tech.logo}
                        alt={tech.name}
                        className="w-full h-full object-contain filter group-hover:drop-shadow-lg transition-all duration-300"
                        onError={(e) => {
                          e.currentTarget.src = `https://via.placeholder.com/48/06B6D4/FFFFFF?text=${tech.name.charAt(0)}`;
                        }}
                      />
                    </div>

                    {/* Tech name */}
                    <h4 className="text-slate-200 font-semibold text-sm group-hover:text-white transition-colors duration-300">
                      {tech.name}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Globe - Right Side */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <TechGlobe technologies={technologies} />
              <div className="absolute -inset-8 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20 rounded-full blur-2xl opacity-50 animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Stats section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="animate-card group">
            <div className="text-4xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">20+</div>
            <div className="text-slate-300 font-medium">Technologies</div>
          </div>
          <div className="animate-card group">
            <div className="text-4xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">5+</div>
            <div className="text-slate-300 font-medium">Years Experience</div>
          </div>
          <div className="animate-card group">
            <div className="text-4xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">50+</div>
            <div className="text-slate-300 font-medium">Projects Deployed</div>
          </div>
          <div className="animate-card group">
            <div className="text-4xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">99.9%</div>
            <div className="text-slate-300 font-medium">Uptime Achieved</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
