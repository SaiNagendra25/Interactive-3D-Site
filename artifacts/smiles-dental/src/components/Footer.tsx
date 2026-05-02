export function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-border pt-16 pb-8" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2 space-y-4">
            <span className="text-2xl font-bold text-primary tracking-tight block">Smiles Dental</span>
            <p className="text-muted-foreground text-sm max-w-sm">
              Your Smile, Our Priority. Providing premium, precise, and comfortable dental care in Visakhapatnam for over 20 years.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><button onClick={() => scrollTo('hero')} className="hover:text-primary transition-colors">Home</button></li>
              <li><button onClick={() => scrollTo('about')} className="hover:text-primary transition-colors">About Us</button></li>
              <li><button onClick={() => scrollTo('services')} className="hover:text-primary transition-colors">Services</button></li>
              <li><button onClick={() => scrollTo('testimonials')} className="hover:text-primary transition-colors">Testimonials</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Eshwar Palace, 1st Lane,</li>
              <li>Dwaraka Nagar, Visakhapatnam</li>
              <li className="pt-2">Phone: +91 0000000000</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Smiles Dental Clinic. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
