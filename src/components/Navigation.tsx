import { useState } from "react";
import { Button } from "@/components/ui/button";

// import { walletConnectFcn } from "../components/hedera/walletConnect.js";
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg"></div>
            <span className="text-2xl font-bold text-primary">Chainkare</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#features"
              className="text-foreground hover:text-primary transition-colors"
            >
              Features
            </a>
            <a
              href="#forecasting"
              className="text-foreground hover:text-primary transition-colors"
            >
              Forecasting
            </a>
            <a
              href="#logistics"
              className="text-foreground hover:text-primary transition-colors"
            >
              Logistics
            </a>
            <a
              href="#about"
              className="text-foreground hover:text-primary transition-colors"
            >
              About
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="ghost"
              className="text-foreground hover:text-primary"
              // onClick={walletConnectFcn()}
            >
              Sign In
            </Button>
            <Button className="bg-primary hover:bg-primary/90">
              Get Started
            </Button>
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 space-y-2">
            <a
              href="#features"
              className="block py-2 text-foreground hover:text-primary"
            >
              Features
            </a>
            <a
              href="#forecasting"
              className="block py-2 text-foreground hover:text-primary"
            >
              Forecasting
            </a>
            <a
              href="#logistics"
              className="block py-2 text-foreground hover:text-primary"
            >
              Logistics
            </a>
            <a
              href="#about"
              className="block py-2 text-foreground hover:text-primary"
            >
              About
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
