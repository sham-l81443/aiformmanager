const Footer = () => (
  <footer className="border-t border-border py-12 px-4">
    <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="font-display text-lg font-bold">
        <span className="gradient-text">Apex</span>
        <span className="text-foreground">Dev</span>
      </div>
      <p className="text-sm text-muted-foreground">© 2026 ApexDev. All rights reserved.</p>
      <div className="flex gap-6 text-sm text-muted-foreground">
        <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
        <a href="#" className="hover:text-foreground transition-colors">Terms</a>
      </div>
    </div>
  </footer>
);

export default Footer;
