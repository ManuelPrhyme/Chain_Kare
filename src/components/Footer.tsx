const Footer = () => {
  return (
    <footer className="bg-medical-light border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg"></div>
              <span className="text-2xl font-bold text-primary">Chainkare</span>
            </div>
            <p className="text-muted-foreground mb-4 max-w-md">
              Revolutionizing school health management through AI-powered
              analytics and blockchain technology. Proactive care for healthier
              school communities.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="#features"
                  className="hover:text-primary transition-colors"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#forecasting"
                  className="hover:text-primary transition-colors"
                >
                  Forecasting
                </a>
              </li>
              <li>
                <a
                  href="#logistics"
                  className="hover:text-primary transition-colors"
                >
                  Logistics
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="#about"
                  className="hover:text-primary transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 Chainkare School Health AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
