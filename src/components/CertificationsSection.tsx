import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Calendar, ExternalLink } from 'lucide-react';
import { PinContainer } from './ui/3d-pin';

gsap.registerPlugin(ScrollTrigger);

const CertificationsSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    const certifications = [
        {
            title: 'AWS Solutions Architect Professional',
            issuer: 'Amazon Web Services',
            date: '2024',
            credentialId: 'AWS-SAP-2024-001',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
            verifyUrl: '#',
            description: 'Advanced certification demonstrating expertise in designing distributed systems on AWS.',
            skills: ['Solution Architecture', 'Cost Optimization', 'Security', 'Scalability']
        },
        {
            title: 'Certified Kubernetes Administrator',
            issuer: 'Cloud Native Computing Foundation',
            date: '2024',
            credentialId: 'CKA-2024-002',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/3/39/Kubernetes_logo_without_workmark.svg',
            verifyUrl: '#',
            description: 'Hands-on certification for Kubernetes cluster administration and troubleshooting.',
            skills: ['Cluster Management', 'Networking', 'Storage', 'Troubleshooting']
        },
        {
            title: 'HashiCorp Terraform Associate',
            issuer: 'HashiCorp',
            date: '2023',
            credentialId: 'HCP-TF-2023-003',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/0/04/Terraform_Logo.svg',
            verifyUrl: '#',
            description: 'Infrastructure as Code expertise with Terraform for multi-cloud deployments.',
            skills: ['IaC', 'State Management', 'Modules', 'Providers']
        },
        {
            title: 'Azure DevOps Engineer Expert',
            issuer: 'Microsoft',
            date: '2023',
            credentialId: 'AZ-400-2023-004',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Microsoft_Azure.svg',
            verifyUrl: '#',
            description: 'Expert-level certification in Azure DevOps practices and implementation.',
            skills: ['CI/CD', 'Azure Pipelines', 'Monitoring', 'Security']
        },
        {
            title: 'Google Cloud Professional DevOps Engineer',
            issuer: 'Google Cloud',
            date: '2023',
            credentialId: 'GCP-PDE-2023-005',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg',
            verifyUrl: '#',
            description: 'Professional certification for DevOps practices on Google Cloud Platform.',
            skills: ['GCP Services', 'SRE Practices', 'Monitoring', 'Automation']
        },
        {
            title: 'Docker Certified Associate',
            issuer: 'Docker Inc.',
            date: '2022',
            credentialId: 'DCA-2022-006',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Docker_%28container_engine%29_logo.svg',
            verifyUrl: '#',
            description: 'Containerization expertise with Docker for application deployment.',
            skills: ['Containerization', 'Docker Compose', 'Swarm', 'Security']
        }
    ];

    useEffect(() => {
        if (!cardsRef.current) return;

        const cards = cardsRef.current.querySelectorAll('.cert-pin');

        cards.forEach((card, index) => {
            gsap.set(card, {
                opacity: 0,
                y: 50,
                scale: 0.9
            });

            ScrollTrigger.create({
                trigger: card,
                start: 'top 85%',
                onEnter: () => {
                    gsap.to(card, {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        delay: index * 0.15,
                        ease: 'power3.out'
                    });
                }
            });
        });

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    return (
        <section
            id="certifications"
            ref={sectionRef}
            className="py-16 sm:py-24 lg:py-32 px-4 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden"
        >
            {/* Animated background elements */}
            <div className="absolute inset-0 opacity-15">
                <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-slate-600 rounded-full blur-3xl animate-pulse delay-500"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Award className="w-12 h-12 text-cyan-400" />
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-slate-300 bg-clip-text text-transparent px-4">
                            Certifications
                        </h2>
                    </div>
                    <p className="text-slate-300 text-lg max-w-3xl mx-auto">
                        Industry-recognized certifications validating expertise in cloud technologies,
                        DevOps practices, and infrastructure automation
                    </p>
                </div>

                <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {certifications.map((cert, index) => (
                        <div key={index} className="cert-pin h-[20rem] w-full flex items-center justify-center">
                            <PinContainer
                                title={`Verify ${cert.title}`}
                                href={cert.verifyUrl}
                            >
                                <div className="flex basis-full flex-col p-4 tracking-tight text-slate-100/50 sm:basis-1/2 w-[20rem] h-[20rem]">
                                    {/* Header */}
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="w-12 h-12 bg-white rounded-lg p-2 flex items-center justify-center">
                                            <img
                                                src={cert.logo}
                                                alt={cert.issuer}
                                                className="w-full h-full object-contain"
                                                onError={(e) => {
                                                    e.currentTarget.src = `https://via.placeholder.com/48/34D399/FFFFFF?text=${cert.issuer.charAt(0)}`;
                                                }}
                                            />
                                        </div>
                                        <div className="flex items-center gap-1 text-slate-400 text-xs">
                                            <Calendar className="w-3 h-3" />
                                            {cert.date}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <h3 className="max-w-xs !pb-2 !m-0 font-bold text-base text-slate-100">
                                        {cert.title}
                                    </h3>
                                    <div className="text-cyan-400 font-semibold text-sm mb-2">
                                        {cert.issuer}
                                    </div>
                                    <div className="text-base !m-0 !p-0 font-normal">
                                        <span className="text-slate-300 text-sm leading-relaxed">
                                            {cert.description}
                                        </span>
                                    </div>

                                    {/* Skills */}
                                    <div className="flex flex-wrap gap-1 mt-3 mb-3">
                                        {cert.skills.slice(0, 3).map((skill) => (
                                            <span
                                                key={skill}
                                                className="px-2 py-1 bg-slate-700/50 text-slate-300 rounded-full text-xs font-medium border border-slate-600/50"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                        {cert.skills.length > 3 && (
                                            <span className="px-2 py-1 bg-slate-700/50 text-slate-300 rounded-full text-xs font-medium border border-slate-600/50">
                                                +{cert.skills.length - 3} more
                                            </span>
                                        )}
                                    </div>

                                    {/* Footer */}
                                    <div className="flex items-center justify-between pt-2 border-t border-slate-700/50 mt-auto">
                                        <span className="text-slate-400 text-xs font-mono">
                                            {cert.credentialId}
                                        </span>
                                        <div className="flex items-center gap-1 text-cyan-400 text-xs font-semibold">
                                            <ExternalLink className="w-3 h-3" />
                                            Verify
                                        </div>
                                    </div>
                                </div>
                            </PinContainer>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CertificationsSection;