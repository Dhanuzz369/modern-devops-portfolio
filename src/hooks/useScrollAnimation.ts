import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useScrollAnimation = () => {
  useEffect(() => {
    // Smooth scrolling for all sections
    const sections = document.querySelectorAll('section');
    
    sections.forEach((section) => {
      // Fade in animation for each section
      gsap.fromTo(
        section,
        {
          opacity: 0.8,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'bottom 15%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Parallax effect for background elements
      const backgroundElements = section.querySelectorAll('.parallax-bg');
      backgroundElements.forEach((element) => {
        gsap.to(element, {
          yPercent: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });

      // Scale animation for cards and interactive elements
      const cards = section.querySelectorAll('.animate-card');
      cards.forEach((card, cardIndex) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            scale: 0.95,
            y: 20,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.8,
            delay: cardIndex * 0.1,
            ease: 'back.out(1.2)',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    });

    // Enhanced scroll progress indicator
    gsap.to('.scroll-progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);
};