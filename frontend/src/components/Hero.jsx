import { useState, useEffect } from 'react';
import { ArrowRight, Play, CheckCircle, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { companyInfo, heroStats } from '../data/mockData';

const Hero = () => {
  const [currentStatIndex, setCurrentStatIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentStatIndex((prev) => (prev + 1) % heroStats.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleWatchDemo = () => {
    const demoSection = document.querySelector('#demo');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartTrial = () => {
    console.log('Starting free trial...');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Enhanced Background with Animated Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(147, 51, 234, 0.15) 1px, transparent 0)`,
          backgroundSize: '30px 30px'
        }} />
      </div>

      {/* Dynamic Background Orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-[var(--color-purple)]/20 to-[var(--color-pink)]/20 rounded-full blur-3xl float animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-[var(--color-blue)]/20 to-[var(--color-cyan)]/20 rounded-full blur-3xl float-delayed" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-br from-[var(--color-green)]/15 to-[var(--color-yellow)]/15 rounded-full blur-3xl float transform -translate-x-1/2 -translate-y-1/2" style={{ animationDelay: '4s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Column - Content */}
          <div className={`text-center lg:text-left transition-all duration-1000 ${isVisible ? 'reveal-up' : ''}`}>
            {/* Enhanced Badge */}
            <div className="inline-flex items-center gap-3 glass rounded-full px-6 py-3 mb-8 hover:scale-105 transition-transform duration-300">
              <div className="relative">
                <CheckCircle size={18} className="text-[var(--color-green)]" />
                <div className="absolute inset-0 animate-ping">
                  <CheckCircle size={18} className="text-[var(--color-green)] opacity-20" />
                </div>
              </div>
              <span className="text-sm font-semibold text-white">
                Trusted by 500+ Enterprise Clients
              </span>
              <Sparkles size={16} className="text-[var(--color-yellow)] animate-pulse" />
            </div>

            {/* Enhanced Main Headline */}
            <h1 className="display-lg mb-8 text-balance leading-tight">
              {companyInfo.tagline}
            </h1>

            {/* Enhanced Subheadline */}
            <p className="body-lg mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {companyInfo.description}
            </p>

            {/* Enhanced Feature Bullets */}
            <div className="mb-10 space-y-4">
              {[
                { icon: Zap, text: "AI-powered campaign optimization", color: "var(--color-yellow)" },
                { icon: TrendingUp, text: "Content generation at scale", color: "var(--color-green)" }, 
                { icon: Sparkles, text: "Predictive analytics & insights", color: "var(--color-purple)" }
              ].map((feature, index) => (
                <div 
                  key={index} 
                  className={`flex items-center gap-4 justify-center lg:justify-start group transition-all duration-500 ${isVisible ? 'reveal-up' : ''}`}
                  style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                >
                  <div className="p-2 glass rounded-lg group-hover:scale-110 transition-transform duration-300">
                    <feature.icon size={20} style={{ color: feature.color }} />
                  </div>
                  <span className="text-[var(--text-secondary)] font-medium group-hover:text-white transition-colors duration-300">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Enhanced CTAs */}
            <div className={`flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12 ${isVisible ? 'reveal-scale' : ''}`} style={{ animationDelay: '0.6s' }}>
              <button 
                onClick={handleStartTrial}
                className="btn-primary group text-lg px-8 py-4 rainbow-glow hover-lift"
              >
                <span>Start Free Trial</span>
                <ArrowRight size={22} className="ml-3 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
              <button 
                onClick={handleWatchDemo}
                className="btn-secondary group text-lg px-8 py-4 hover-lift"
              >
                <Play size={20} className="mr-3 group-hover:scale-110 transition-transform duration-300" />
                <span>Watch Demo</span>
              </button>
            </div>

            {/* Enhanced Success Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {heroStats.map((stat, index) => (
                <div 
                  key={index}
                  className={`text-center p-4 glass rounded-xl transition-all duration-500 hover:scale-105 cursor-pointer ${
                    index === currentStatIndex ? 'scale-110 border-2 border-[var(--color-purple)]' : ''
                  }`}
                  style={{ animationDelay: `${0.8 + index * 0.1}s` }}
                >
                  <div className={`text-3xl font-bold mb-2 transition-all duration-500 ${
                    index === currentStatIndex ? 'text-rainbow' : 'text-white'
                  }`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-[var(--text-muted)] font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Enhanced Visual Element */}
          <div className={`relative flex items-center justify-center lg:justify-end ${isVisible ? 'reveal-scale' : ''}`} style={{ animationDelay: '0.4s' }}>
            {/* Enhanced Dashboard Preview */}
            <div className="relative w-full max-w-lg">
              <div className="glass rounded-3xl p-8 shadow-2xl border border-[var(--border-accent)] hover:scale-105 transition-all duration-500">
                {/* Enhanced Dashboard Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-[var(--color-red)] rounded-full animate-pulse" />
                    <div className="w-4 h-4 bg-[var(--color-yellow)] rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                    <div className="w-4 h-4 bg-[var(--color-green)] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                  </div>
                  <span className="text-sm text-[var(--text-muted)] font-medium">AI Marketing Dashboard</span>
                </div>

                {/* Enhanced Dashboard Content */}
                <div className="space-y-6">
                  {/* Performance Chart */}
                  <div className="glass rounded-2xl p-6 border border-[var(--border-subtle)]">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-base font-semibold text-white">Campaign Performance</span>
                      <div className="flex items-center gap-2">
                        <TrendingUp size={16} className="text-[var(--color-green)]" />
                        <span className="text-sm font-bold text-[var(--color-green)]">+312% ↗</span>
                      </div>
                    </div>
                    <div className="h-24 flex items-end gap-2">
                      {[40, 60, 45, 80, 65, 90, 75, 95].map((height, index) => (
                        <div 
                          key={index}
                          className="flex-1 rounded-t-lg opacity-80 hover:opacity-100 transition-all duration-300 cursor-pointer"
                          style={{ 
                            height: `${height}%`,
                            background: `linear-gradient(to top, var(--color-purple), var(--color-pink))`,
                            animationDelay: `${index * 0.1}s`
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* AI Insights */}
                  <div className="glass rounded-2xl p-6 border border-[var(--border-subtle)]">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="relative">
                        <div className="w-3 h-3 bg-[var(--color-green)] rounded-full animate-pulse" />
                        <div className="absolute inset-0 w-3 h-3 bg-[var(--color-green)] rounded-full animate-ping opacity-40" />
                      </div>
                      <span className="text-base font-semibold text-white">AI Insights</span>
                      <Sparkles size={16} className="text-[var(--color-yellow)] animate-pulse" />
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      Optimal bid adjustment detected. Increasing budget by 23% for "ai marketing" keyword to maximize ROI.
                    </p>
                  </div>

                  {/* Enhanced Quick Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="glass rounded-xl p-4 text-center border border-[var(--border-subtle)] hover:border-[var(--color-blue)] transition-colors duration-300">
                      <div className="text-2xl font-bold text-[var(--color-blue)] mb-1">4.8%</div>
                      <div className="text-xs text-[var(--text-muted)] font-medium">CTR</div>
                    </div>
                    <div className="glass rounded-xl p-4 text-center border border-[var(--border-subtle)] hover:border-[var(--color-green)] transition-colors duration-300">
                      <div className="text-2xl font-bold text-[var(--color-green)] mb-1">$2.10</div>
                      <div className="text-xs text-[var(--text-muted)] font-medium">CPC</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Floating Elements */}
              <div className="absolute -top-6 -right-6 glass rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg float border border-[var(--color-green)]">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[var(--color-green)] rounded-full animate-pulse" />
                  Live Optimization
                </div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 glass rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg float-delayed border border-[var(--color-purple)]">
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-[var(--color-purple)]" />
                  AI Powered
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 float">
        <div className="w-8 h-12 border-2 border-[var(--border-primary)] rounded-full flex justify-center relative overflow-hidden">
          <div className="w-1 h-4 bg-gradient-to-b from-[var(--color-purple)] to-[var(--color-pink)] rounded-full mt-3 animate-pulse" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-purple)]/20 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;