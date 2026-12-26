import { Link } from 'wouter';
import logo from '../../../../attached_assets/logo.png';

export default function Footer() {
  return (
    <footer className="bg-background py-12 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="flex items-center justify-center md:justify-start gap-3 font-serif text-2xl font-semibold tracking-wide text-foreground mb-2">
            <img src={logo} alt="" className="w-8 h-8 object-contain" />
            <span>Pivotal Presence</span>
          </h2>
          <p className="text-sm text-muted-foreground">
            &copy; {Math.max(2027, new Date().getFullYear())} Kevin Walsh. All rights reserved.
          </p>
        </div>
        
        <div className="flex items-center gap-6 text-sm font-medium text-foreground">
          <Link
            href="/privacy"
            className="hover:text-foreground transition-colors"
          >
            Privacy Notice
          </Link>
          <a 
            href="mailto:kevin.walsh@pivotalpresence.com" 
            className="hover:text-foreground transition-colors"
          >
            Contact
          </a>
          <a 
            href="https://calendly.com/kevin-walsh-pivotalpresence/pivotal_conversation"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            Book a Pivotal Conversation
          </a>
        </div>
      </div>
    </footer>
  );
}
