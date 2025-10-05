import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, ExternalLink, FileText } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      title: 'Multi-Cloud Infrastructure Automation',
      description: 'Architected and deployed a hybrid multi-cloud infrastructure spanning AWS, Azure, and GCP using Terraform. Implemented automated failover mechanisms and disaster recovery protocols.',
      image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1920',
      tech: ['Terraform', 'AWS', 'Azure', 'GCP', 'Kubernetes'],
      github: '#',
      demo: '#',
      caseStudy: '#'
    },
    {
      title: 'CI/CD Pipeline Orchestration',
      description: 'Designed and implemented enterprise-grade CI/CD pipelines using Jenkins, GitLab CI, and ArgoCD. Reduced deployment time by 70% and achieved 99.9% uptime.',
      image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1920',
      tech: ['Jenkins', 'GitLab', 'ArgoCD', 'Docker', 'Kubernetes'],
      github: '#',
      demo: '#',
      caseStudy: '#'
    },
    {
      title: 'Observability & Monitoring Stack',
      description: 'Built comprehensive observability platform using Prometheus, Grafana, and ELK stack. Implemented custom alerting rules and dashboards for real-time system monitoring.',
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1920',
      tech: ['Prometheus', 'Grafana', 'Elasticsearch', 'Kibana', 'Python'],
      github: '#',
      demo: '#',
      caseStudy: '#'
    },
    {
      title: 'Microservices Migration',
      description: 'Led the migration of monolithic applications to microservices architecture. Containerized 50+ services and orchestrated with Kubernetes, improving scalability by 300%.',
      image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1920',
      tech: ['Kubernetes', 'Docker', 'Istio', 'Go', 'gRPC'],
      github: '#',
      demo: '#',
      caseStudy: '#'
    }
  ];

  useEffect(() => {
    if (!sectionRef.current || !containerRef.current) return;

    const section = sectionRef.current;
    const container = containerRef.current;
    const cards = container.querySelectorAll('.project-card');

    const totalScrollWidth = cards.length * window.innerWidth;

    gsap.to(container, {
      x: -(totalScrollWidth - window.innerWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        end: () => `+=${totalScrollWidth}`,
        anticipatePin: 1
      }
    });

    cards.forEach((card) => {
      const content = card.querySelector('.project-content');

      ScrollTrigger.create({
        trigger: card,
        containerAnimation: gsap.to(container, { x: 0 }),
        start: 'left center',
        end: 'right center',
        onEnter: () => {
          gsap.fromTo(
            content,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
          );
        }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
    >
      <div className="absolute top-8 left-8 z-10">
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-2">Featured Projects</h2>
        <p className="text-slate-400 text-lg">Scroll horizontally to explore</p>
      </div>

      <div
        ref={containerRef}
        className="flex h-full items-center"
      >
        {projects.map((project, index) => (
          <div
            key={index}
            className="project-card relative flex-shrink-0 w-screen h-full"
          >
            <div className="absolute inset-0 overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transform scale-105 hover:scale-110 transition-transform duration-1000"
                style={{
                  backgroundImage: `url(${project.image})`,
                  filter: 'brightness(0.4)'
                }}
              />
            </div>

            <div className="project-content relative z-10 h-full flex items-center justify-center px-8 md:px-16 lg:px-32">
              <div className="max-w-3xl bg-slate-800/70 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-700/50">
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  {project.title}
                </h3>
                <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-medium border border-cyan-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  <a
                    href={project.caseStudy}
                    className="group/btn relative flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-cyan-600 translate-x-[-100%] group-hover/btn:translate-x-0 transition-transform duration-300"></div>
                    <FileText className="w-5 h-5 relative z-10 group-hover/btn:rotate-12 transition-transform duration-300" />
                    <span className="relative z-10">Case Study</span>
                    <div className="absolute inset-0 bg-white/20 scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-left"></div>
                  </a>
                  <a
                    href={project.github}
                    className="group/btn relative flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-full font-semibold transition-all duration-300 hover:scale-105 overflow-hidden border border-slate-600 hover:border-slate-500"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-600 to-slate-700 translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                    <Github className="w-5 h-5 relative z-10 group-hover/btn:rotate-12 transition-transform duration-300" />
                    <span className="relative z-10">GitHub</span>
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300"></div>
                  </a>
                  <a
                    href={project.demo}
                    className="group/btn relative flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-slate-600 hover:border-slate-500 text-white rounded-full font-semibold transition-all duration-300 hover:scale-105 overflow-hidden hover:bg-slate-700/30"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-center"></div>
                    <ExternalLink className="w-5 h-5 relative z-10 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                    <span className="relative z-10">Live Demo</span>
                    <div className="absolute inset-0 border border-white/20 rounded-full scale-0 group-hover/btn:scale-100 transition-transform duration-300"></div>
                  </a>
                  <button
                    onClick={() => window.open(project.demo, '_blank')}
                    className="group/btn relative flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-white/10 translate-x-[-100%] skew-x-12 group-hover/btn:translate-x-[100%] transition-transform duration-700"></div>
                    <div className="w-5 h-5 relative z-10 rounded-full bg-white/20 flex items-center justify-center group-hover/btn:rotate-180 transition-transform duration-500">
                      <div className="w-2 h-2 bg-white rounded-full group-hover/btn:scale-150 transition-transform duration-300"></div>
                    </div>
                    <span className="relative z-10">Explore</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
