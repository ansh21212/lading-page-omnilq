import { useState } from 'react';
import { Mail, Twitter, Linkedin, Github, ArrowRight } from 'lucide-react';
import { footerLinks, companyInfo } from '../data/mockData';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      // Mock newsletter signup
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-[rgb(26,28,30)] border-t border-[rgba(255,255,255,0.1)] pt-20 pb-10 mt-20">
      <div className="container mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-5 gap-12 mb-16">
          {/* Company Info */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[rgb(218,255,1)] rounded-xl flex items-center justify-center">
                <span className="text-[rgb(17,17,19)] font-bold text-xl">O</span>
              </div>
              <div>
                <span className="text-2xl font-bold text-white">{companyInfo.name}</span>
                <span className="text-sm text-[rgb(161,161,170)] ml-2">{companyInfo.product}</span>
              </div>
            </div>

            {/* Description */}
            <p className="body-md mb-6 max-w-md">
              Transform your marketing with intelligent automation. OmnilQ helps businesses scale their marketing efforts with AI-powered optimization and content generation.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {[
                { icon: Twitter, href: '#twitter', label: 'Twitter' },
                { icon: Linkedin, href: '#linkedin', label: 'LinkedIn' },
                { icon: Github, href: '#github', label: 'GitHub' },
                { icon: Mail, href: '#email', label: 'Email' }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-[rgb(38,40,42)] rounded-lg flex items-center justify-center text-[rgb(161,161,170)] hover:bg-[rgb(218,255,1)] hover:text-[rgb(17,17,19)] transition-all duration-300 transform hover:-translate-y-1"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Product */}
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-3">
                {footerLinks.product.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-[rgb(161,161,170)] hover:text-[rgb(218,255,1)] transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-[rgb(161,161,170)] hover:text-[rgb(218,255,1)] transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-3">
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-[rgb(161,161,170)] hover:text-[rgb(218,255,1)] transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-[rgb(161,161,170)] hover:text-[rgb(218,255,1)] transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-[rgb(38,40,42)] rounded-2xl p-8 mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="h2 text-white mb-4">Stay Updated</h3>
            <p className="body-md mb-6">
              Get the latest AI marketing insights, product updates, and exclusive tips delivered to your inbox.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 input-field"
                required
              />
              <button
                type="submit"
                className="btn-primary group whitespace-nowrap"
                disabled={isSubscribed}
              >
                {isSubscribed ? 'Subscribed!' : 'Subscribe'}
                {!isSubscribed && (
                  <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                )}
              </button>
            </form>

            {isSubscribed && (
              <p className="text-[rgb(218,255,1)] text-sm mt-3">
                Thank you for subscribing! Check your email for confirmation.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-[rgba(255,255,255,0.1)]">
          <p className="text-[rgb(161,161,170)] text-sm mb-4 md:mb-0">
            © 2024 {companyInfo.name}. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6 text-sm">
            <a href="#privacy" className="text-[rgb(161,161,170)] hover:text-[rgb(218,255,1)] transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#terms" className="text-[rgb(161,161,170)] hover:text-[rgb(218,255,1)] transition-colors duration-300">
              Terms of Service
            </a>
            <a href="#cookies" className="text-[rgb(161,161,170)] hover:text-[rgb(218,255,1)] transition-colors duration-300">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;