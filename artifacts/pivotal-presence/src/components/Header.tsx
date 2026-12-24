import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import logo from '../../../../attached_assets/logo.png';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-sm shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 min-[360px]:px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 font-serif text-xl font-semibold tracking-wide text-foreground sm:gap-3 sm:text-2xl">
          <img src={logo} alt="" className="w-8 h-8 object-contain" />
          <span className="whitespace-nowrap text-base min-[360px]:text-lg min-[420px]:text-xl sm:text-2xl">Pivotal Presence</span>
        </Link>
        
        <nav aria-label="Main navigation" className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/privacy"
            className="whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Privacy Notice
          </Link>
          <a
            href="https://calendly.com/kevin-walsh-pivotalpresence/pivotal_conversation"
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden text-sm font-medium transition-all duration-300 sm:inline-block ${
              isScrolled 
                ? 'bg-primary text-primary-foreground px-5 py-2.5 rounded hover:bg-primary/90' 
                : 'text-foreground border-b border-foreground/30 hover:border-foreground pb-1'
            }`}
          >
            Book a Pivotal Conversation
          </a>
        </nav>
      </div>
    </header>
  );
}
