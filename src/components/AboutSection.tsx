import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Mail, Sparkles, Download, Copy, Check } from 'lucide-react';
import { CometCard } from './ui/comet-card';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleEmailCopy = async () => {
    try {
      await navigator.clipboard.writeText('dhanush0767@gmail.com');
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  useEffect(() => {
    if (!cardsRef.current) return;

    const cards = cardsRef.current.querySelectorAll('.about-card');

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 50,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          delay: index * 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });



    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);



  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-16 sm:py-24 lg:py-32 px-4 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="parallax-bg absolute top-20 left-20 w-72 h-72 bg-cyan-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="parallax-bg absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="parallax-bg absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-slate-600 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-slate-300 bg-clip-text text-transparent px-4">
            Interested in Learning More?
          </h2>
        </div>

        {/* Simplified Grid Layout - Two Equal Boxes */}
        <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto px-2 sm:px-4">
          
          {/* Are You Hiring Box - Equal Size with 3D Comet Effect */}
          <div className="about-card">
            <CometCard className="h-full">
              <div className="h-[350px] sm:h-[400px] bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-16 h-16 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center mb-6 hover:scale-110 transition-transform duration-300">
                    <Briefcase className="w-8 h-8 text-cyan-400 hover:text-cyan-300 transition-colors duration-300" />
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 hover:text-cyan-400 transition-colors duration-300">
                    Are You Hiring?
                  </h3>
                  
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6">
                    I'm actively seeking new opportunities in DevOps and Cloud Architecture. Let's build something amazing together with cutting-edge infrastructure solutions!
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                    <span>Open to full-time & contract opportunities</span>
                  </div>
                  
                  <button className="group/btn relative overflow-hidden px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-2xl font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] w-full">
                    {/* Glitter effect */}
                    <div className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500">
                      <Sparkles className="absolute top-2 left-4 w-3 h-3 text-white animate-pulse" />
                      <Sparkles className="absolute bottom-2 right-6 w-2 h-2 text-white animate-pulse delay-300" />
                      <Sparkles className="absolute top-3 right-8 w-2 h-2 text-white animate-pulse delay-700" />
                      <Sparkles className="absolute bottom-3 left-8 w-3 h-3 text-white animate-pulse delay-1000" />
                    </div>
                    
                    {/* Animated background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                    
                    <div className="relative z-10 flex items-center justify-center gap-3">
                      <Download className="w-5 h-5 group-hover/btn:animate-bounce" />
                      <span>View Resume</span>
                    </div>
                    
                    {/* Shine effect */}
                    <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 group-hover/btn:animate-pulse transition-opacity duration-700"></div>
                  </button>
                </div>
              </div>
            </CometCard>
          </div>

          {/* Let's Work Together Box - Equal Size with 3D Comet Effect */}
          <div className="about-card">
            <CometCard className="h-full">
              <div className="h-[400px] bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mb-6 hover:scale-110 transition-transform duration-300">
                    <Mail className="w-8 h-8 text-blue-400 hover:text-cyan-300 transition-colors duration-300" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 hover:text-blue-400 transition-colors duration-300">
                    Let's Work on a Project Together
                  </h3>
                  
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    Have an exciting project in mind? I'd love to collaborate and bring your ideas to life with modern DevOps practices and cloud-native solutions.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <span>Available for freelance & consulting projects</span>
                  </div>
                  
                  <button 
                    onClick={handleEmailCopy}
                    className="group/email relative overflow-hidden px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 rounded-2xl font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] w-full"
                  >
                    <div className="relative z-10 flex items-center justify-center gap-3">
                      {emailCopied ? (
                        <>
                          <Check className="w-5 h-5 text-green-400" />
                          <span className="text-green-400">Email Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-5 h-5 group-hover/email:animate-pulse" />
                          <span>dhanush0767@gmail.com</span>
                        </>
                      )}
                    </div>
                    
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 opacity-0 group-hover/email:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Ripple effect */}
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover/email:opacity-100 transition-opacity duration-300">
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-400/20 to-cyan-400/20 animate-pulse"></div>
                    </div>
                  </button>
                </div>
              </div>
            </CometCard>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;