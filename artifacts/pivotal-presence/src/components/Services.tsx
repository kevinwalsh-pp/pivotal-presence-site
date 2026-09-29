import { useEffect, useRef, useState } from 'react';

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 text-foreground">
            Managing Up, Deliberately
          </h2>
          <p className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            Most software engineering managers were trained to manage down. Nobody teaches the other direction, and that's where careers stall.
          </p>
        </div>

        <div
          className={`bg-background rounded-sm shadow-lg p-8 md:p-12 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="mb-6">
            <h3 className="font-serif text-3xl md:text-4xl font-semibold mb-4 text-foreground">
              Managing Up Coaching for Software Engineering Managers
            </h3>
            <div className="w-16 h-1 bg-primary"></div>
          </div>
          <p className="text-base md:text-lg text-foreground/80 leading-relaxed mb-8">
            For engineering managers who do great work but aren't being seen, valued or promoted.
          </p>
          <ul className="grid md:grid-cols-2 gap-x-12 gap-y-4 text-foreground/70">
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
              <span>Making your work visible to the people above you</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
              <span>Building a real advocate in the room where decisions get made</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
              <span>Translating engineering reality into language senior leaders care about</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
              <span>Understanding how your own manager thinks and what they need from you</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
              <span>Navigating flatter orgs, fewer promotions and less room for error</span>
            </li>
          </ul>
          <a
            href="https://calendly.com/kevin-walsh-pivotalpresence/pivotal_conversation"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-10 bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 text-lg font-medium rounded transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Book a Free 30-Minute Call
          </a>
        </div>

        <div
          className={`mt-8 rounded-sm bg-secondary px-8 py-7 md:px-12 md:py-8 flex flex-col gap-3 md:flex-row md:items-center md:gap-8 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="shrink-0 text-xs font-semibold tracking-[0.18em] text-primary">ALSO OFFERED</span>
          <h3 className="shrink-0 font-serif text-2xl md:text-3xl font-semibold text-foreground">
            Workplace Mediation
          </h3>
          <p className="text-base leading-relaxed text-foreground/70">
            When workplace disputes risk escalation, mediation offers a path to resolution that preserves relationships and avoids litigation.
          </p>
        </div>
      </div>
    </section>
  );
}
