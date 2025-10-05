import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ExperienceSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const experiences = [
    {
      title: 'Senior DevOps Engineer',
      company: 'Cloud Innovations Inc.',
      period: '2022 - Present',
      description: 'Leading cloud infrastructure initiatives, architecting scalable solutions across AWS and Azure. Managed a team of 5 engineers and reduced infrastructure costs by 40%.',
      achievements: [
        'Designed multi-region disaster recovery system',
        'Implemented zero-downtime deployment strategies',
        'Automated infrastructure provisioning reducing setup time by 80%'
      ]
    },
    {
      title: 'DevOps Engineer',
      company: 'TechScale Solutions',
      period: '2020 - 2022',
      description: 'Developed and maintained CI/CD pipelines for microservices architecture. Improved deployment frequency from monthly to multiple times per day.',
      achievements: [
        'Built comprehensive monitoring and alerting system',
        'Containerized legacy applications using Docker',
        'Reduced build times by 60% through optimization'
      ]
    },
    {
      title: 'Cloud Engineer',
      company: 'DataFlow Systems',
      period: '2018 - 2020',
      description: 'Managed cloud infrastructure and implemented automation tools. Focused on security compliance and cost optimization.',
      achievements: [
        'Achieved SOC 2 compliance for cloud infrastructure',
        'Implemented infrastructure as code using Terraform',
        'Optimized cloud spending saving $200K annually'
      ]
    },
    {
      title: 'Systems Administrator',
      company: 'StartupHub',
      period: '2016 - 2018',
      description: 'Maintained on-premise and cloud infrastructure. Initiated the company\'s first cloud migration project.',
      achievements: [
        'Successfully migrated 20+ applications to AWS',
        'Implemented automated backup and recovery procedures',
        'Established monitoring and incident response protocols'
      ]
    }
  ];

  useEffect(() => {
    if (!sectionRef.current || !lineRef.current) return;

    const dots = sectionRef.current.querySelectorAll('.timeline-dot');
    const cards = sectionRef.current.querySelectorAll('.experience-card');

    gsap.set(lineRef.current, { scaleY: 0, transformOrigin: 'top' });
    gsap.set(dots, { scale: 0, opacity: 0 });
    gsap.set(cards, { opacity: 0, x: (index) => (index % 2 === 0 ? -100 : 100) });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 60%',
        end: 'bottom 20%',
        scrub: 1
      }
    });

    tl.to(lineRef.current, {
      scaleY: 1,
      duration: 1,
      ease: 'none'
    });

    dots.forEach((dot, index) => {
      tl.to(dot, {
        scale: 1,
        opacity: 1,
        duration: 0.3,
        ease: 'back.out(2)',
        onComplete: () => {
          gsap.to(dot, {
            keyframes: [
              { scale: 1.3, duration: 0.3 },
              { scale: 1, duration: 0.3 }
            ],
            ease: 'power2.inOut'
          });
        }
      }, index * 0.2);

      tl.to(cards[index], {
        opacity: 1,
        x: 0,
        duration: 0.5,
        ease: 'power3.out'
      }, index * 0.2);
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-16 sm:py-24 lg:py-32 px-4 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden"
    >
      {/* Floating orbs background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-32 right-20 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 left-20 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-slate-300 bg-clip-text text-transparent px-4">
          Career Journey
        </h2>
        <p className="text-center text-slate-300 text-lg mb-20 max-w-2xl mx-auto">
          Connecting the dots through years of cloud innovation
        </p>

        <div className="relative">
          <div
            ref={lineRef}
            className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 via-blue-500 to-cyan-400 transform -translate-x-1/2 hidden md:block shadow-lg shadow-cyan-500/50"
          />

          <div className="space-y-24">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div
                  className={`experience-card flex-1 ${
                    index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'
                  }`}
                >
                  <div className="bg-slate-800/80 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-2 group">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                      {exp.title}
                    </h3>
                    <p className="text-cyan-400 font-semibold mb-1">
                      {exp.company}
                    </p>
                    <p className="text-slate-400 text-sm mb-4">{exp.period}</p>
                    <p className="text-slate-300 mb-4 leading-relaxed">
                      {exp.description}
                    </p>
                    <ul className={`space-y-2 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="text-slate-400 text-sm flex items-start gap-2"
                        >
                          <span className="text-cyan-400 mt-1 flex-shrink-0">▹</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="timeline-dot absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full border-4 border-slate-900 shadow-lg shadow-cyan-500/50 z-10 hidden md:block" />

                <div className="flex-1 md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
