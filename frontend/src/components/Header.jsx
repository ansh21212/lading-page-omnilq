import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { navigationLinks, companyInfo } from '../data/mockData';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = (href) => {
    setIsMenuOpen(false);
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[rgb(17,17,19)]/95 backdrop-blur-md border-b border-[rgba(255,255,255,0.1)]' 
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[rgb(218,255,1)] rounded-lg flex items-center justify-center">
              <span className="text-[rgb(17,17,19)] font-bold text-lg">O</span>
            </div>
            <div>
              <span className="text-xl font-bold text-white">{companyInfo.name}</span>
              <span className="text-sm text-[rgb(161,161,170)] ml-2">{companyInfo.product}</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.href)}
                className="text-[rgb(218,218,218)] hover:text-[rgb(218,255,1)] transition-colors duration-200 font-medium"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="btn-ghost">
              Sign In
            </button>
            <button className="btn-primary">
              Start Free Trial
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-white hover:text-[rgb(218,255,1)] transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-[rgb(17,17,19)]/98 backdrop-blur-md border-b border-[rgba(255,255,255,0.1)]">
            <div className="container mx-auto px-6 py-6">
              <div className="flex flex-col space-y-4">
                {navigationLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => handleLinkClick(link.href)}
                    className="text-left text-[rgb(218,218,218)] hover:text-[rgb(218,255,1)] transition-colors duration-200 font-medium py-2"
                  >
                    {link.name}
                  </button>
                ))}
                <div className="pt-4 border-t border-[rgba(255,255,255,0.1)]">
                  <button className="btn-ghost w-full mb-3">
                    Sign In
                  </button>
                  <button className="btn-primary w-full">
                    Start Free Trial
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;