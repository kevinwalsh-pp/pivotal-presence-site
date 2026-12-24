import { useEffect, useRef, useState } from 'react';
import kevinImg from '../../../../attached_assets/kevin-headshot.jpg';

export default function About() {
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
    <section ref={sectionRef} className="py-24 md:py-32 px-6 bg-background overflow-x-clip">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-start">
          {/* Image */}
          <div
            className={`md:col-span-2 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative">
              <img
                src={kevinImg}
                alt="Kevin Walsh"
                className="w-full rounded-sm shadow-2xl"
              />
            </div>
          </div>

          {/* Content */}
          <div
            className={`md:col-span-3 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-8 text-foreground">
              About Kevin Walsh
            </h2>
            
            <div className="space-y-6 text-base md:text-lg text-foreground leading-relaxed">
              <p>
                I spent 25+ years inside tech organisations, including Workday, Oracle and NETSCOUT, and more than a decade of it as a manager myself. I've been on both sides of the table: the manager whose work wasn't landing, and later the person deciding who got the next opportunity.
              </p>
              
              <p>
                Today I work one to one with engineering leaders. I won't hand you a textbook or tell you how to run your org. I hold up a clear mirror, so you can see where your time and attention go.
              </p>
              
              <p>
                My approach is systemic. Your career doesn't happen in a vacuum. It's shaped by your team, your organisation and the people above you, so we work with the whole system, not just isolated behaviours.
              </p>
              
              <p>
                I also bring Gestalt techniques into the work: building self-awareness, presence and the capacity to notice what's happening in real time, not just reflect on it later.
              </p>

              <div className="pt-8 border-t border-border mt-8">
                <h3 className="font-serif text-xl font-semibold mb-4 text-foreground">Credentials</h3>
                <ul className="space-y-2 text-sm md:text-base text-foreground">
                  <li>Certified EMCC Coach Practitioner</li>
                  <li>Certified Mediator (Mediators' Institute of Ireland)</li>
                  <li>Diploma in Business & Executive Coaching (UCD Smurfit)</li>
                  <li>Advanced Diploma in Business & Executive Coaching (UCD Smurfit), in progress</li>
                  <li>Advanced Diploma in Mediation (King's Inns School of Law)</li>
                  <li>Professional Diploma in Leadership & Management (UCD)</li>
                  <li>PhD Chemistry, B.Sc.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
