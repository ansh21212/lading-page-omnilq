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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-[rgba(15,15,17,0.95)] backdrop-blur-md border-b border-[rgba(255,255,255,0.08)] shadow-2xl' 
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Enhanced Logo */}
          <div className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-[var(--color-purple)] to-[var(--color-pink)] rounded-xl flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
                <span className="text-white font-bold text-xl">O</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-purple)] to-[var(--color-pink)] rounded-xl opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-300"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white group-hover:text-rainbow transition-colors duration-300">{companyInfo.name}</span>
              <span className="text-sm text-[var(--text-muted)] font-medium -mt-1">{companyInfo.product}</span>
            </div>
          </div>

          {/* Enhanced Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationLinks.map((link, index) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.href)}
                className="relative text-[var(--text-secondary)] hover:text-white transition-all duration-300 font-medium py-2 px-4 rounded-lg hover:bg-[var(--bg-tertiary)] group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {link.name}
                <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-[var(--color-purple)] to-[var(--color-pink)] transform -translate-x-1/2 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </div>

          {/* Enhanced Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="btn-ghost text-sm">
              Sign In
            </button>
            <button className="btn-primary text-sm px-6 py-3 rainbow-glow">
              Start Free Trial
            </button>
          </div>

          {/* Enhanced Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-3 text-white hover:text-[var(--color-purple)] transition-all duration-300 rounded-lg hover:bg-[var(--bg-tertiary)] group"
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
              <Menu 
                size={24} 
                className={`absolute inset-0 transition-all duration-300 ${isMenuOpen ? 'opacity-0 rotate-180' : 'opacity-100 rotate-0'}`} 
              />
              <X 
                size={24} 
                className={`absolute inset-0 transition-all duration-300 ${isMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'}`} 
              />
            </div>
          </button>
        </div>

        {/* Enhanced Mobile Menu */}
        <div className={`md:hidden transition-all duration-500 overflow-hidden ${
          isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="mobile-nav-overlay mt-4 rounded-2xl p-6 border border-[var(--border-subtle)]">
            <div className="flex flex-col space-y-1">
              {navigationLinks.map((link, index) => (
                <button
                  key={link.name}
                  onClick={() => handleLinkClick(link.href)}
                  className="text-left text-[var(--text-secondary)] hover:text-white transition-all duration-300 font-medium py-3 px-4 rounded-lg hover:bg-[var(--bg-tertiary)] transform hover:translateX-2"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {link.name}
                </button>
              ))}
              
              {/* Mobile CTA Section */}
              <div className="pt-6 border-t border-[var(--border-subtle)] space-y-3">
                <button className="btn-ghost w-full justify-center">
                  Sign In
                </button>
                <button className="btn-primary w-full justify-center">
                  Start Free Trial
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;