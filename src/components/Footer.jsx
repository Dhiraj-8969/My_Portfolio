import { ArrowUp, Github, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-8 px-4 bg-card relative border-t border-border mt-12">
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        
        {/* Copyright */}
        <p className="text-sm text-muted-foreground text-center sm:text-left">
          &copy; {new Date().getFullYear()} Dhiraj Kumar. All rights reserved.
        </p>

        {/* Social Links + Back to Top */}
        <div className="flex items-center gap-4">
          <a
            href="#hero"
            className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
          >
            <ArrowUp size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};
