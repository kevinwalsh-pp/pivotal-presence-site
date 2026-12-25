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
            I don't do politics.
          </h2>
          <p className="text-lg md:text-xl text-foreground max-w-3xl mx-auto leading-relaxed">
            Senior engineering leaders tell me this often. It sounds sensible. It is also what keeps good leaders buried in the weeds and out of the room when big decisions get made. Flatter orgs, leaner teams and frequent reorgs make the squeeze real.
          </p>
          <p className="mt-4 text-lg md:text-xl text-foreground max-w-3xl mx-auto leading-relaxed">
            When you're in the middle of every escalation, there's no headroom to think ahead. Great work gets done, and you're still blindsided by the next reorg.
          </p>
        </div>

        <div
          className={`bg-background rounded-sm shadow-lg p-8 md:p-12 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="mb-6">
            <h3 className="font-serif text-3xl md:text-4xl font-semibold mb-4 text-foreground">
              One to One Coaching for Senior Engineering Leaders
            </h3>
            <div className="w-16 h-1 bg-primary"></div>
          </div>
          <h4 className="font-serif text-xl md:text-2xl font-semibold mb-5 text-foreground">
            What being strategic looks like
          </h4>
          <ul className="grid md:grid-cols-2 gap-x-12 gap-y-4 text-foreground">
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
              <span>You shape priorities before they're decided</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
              <span>You have visibility without needing to be involved in everything</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
              <span>Your leaders own delivery, so you have room to think ahead</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
              <span>Your CTO, VP or founder hears from you early, not only when something slips</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
              <span>You stay technically credible without being the safety net</span>
            </li>
          </ul>
          <a
            href="https://calendly.com/kevin-walsh-pivotalpresence/pivotal_conversation"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-10 bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 text-lg font-medium rounded transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Book a Pivotal Conversation
          </a>
        </div>

        <p
          className={`mt-6 text-center text-base md:text-lg transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="mailto:kevin.walsh@pivotalpresence.com"
            className="text-foreground underline underline-offset-4 decoration-primary hover:text-primary transition-colors"
          >
            Newer to management? Ask about The Pivotal Manager.
          </a>
        </p>

        <div
          className={`mt-8 rounded-sm bg-secondary px-8 py-7 md:px-12 md:py-8 flex flex-col gap-3 md:flex-row md:items-center md:gap-8 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="shrink-0 text-xs font-semibold tracking-[0.18em] text-primary">ALSO OFFERED</span>
          <h3 className="shrink-0 font-serif text-2xl md:text-3xl font-semibold text-foreground">
            Workplace Mediation
          </h3>
          <p className="text-base leading-relaxed text-foreground">
            When workplace disputes risk escalation, mediation offers a path to resolution that preserves relationships and avoids litigation.
          </p>
        </div>
      </div>
    </section>
  );
}
