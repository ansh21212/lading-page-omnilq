import { useState, useEffect } from 'react';
import { ArrowRight, Play, CheckCircle, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { companyInfo, heroStats } from '../data/mockData';

const Hero = () => {
  const [currentStatIndex, setCurrentStatIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStatIndex((prev) => (prev + 1) % heroStats.length);
    }, 3000);

    // Initialize scroll reveal observer
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, observerOptions);

    // Observe all scroll reveal elements
    const scrollElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale');
    scrollElements.forEach(el => observer.observe(el));

    return () => {
      clearInterval(interval);
      observer.disconnect();
    };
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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12">
      {/* Enhanced Background with Animated Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.1) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Dynamic Background Orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-white/5 to-white/10 rounded-full blur-3xl float animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-white/8 to-white/15 rounded-full blur-3xl float-delayed" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-br from-white/3 to-white/8 rounded-full blur-3xl float transform -translate-x-1/2 -translate-y-1/2" style={{ animationDelay: '4s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            {/* Enhanced Badge */}
            <div className="scroll-reveal inline-flex items-center gap-3 glass rounded-full px-6 py-3 mb-8 hover:scale-105 transition-transform duration-300">
              <div className="relative">
                <CheckCircle size={18} className="text-white" />
                <div className="absolute inset-0 animate-ping">
                  <CheckCircle size={18} className="text-white opacity-20" />
                </div>
              </div>
              <span className="text-sm font-semibold text-white">
                Trusted by 500+ Enterprise Clients
              </span>
              <Sparkles size={16} className="text-white animate-pulse" />
            </div>

            {/* Enhanced Main Headline - Fixed for PC */}
            <h1 className="display-lg scroll-reveal delay-100 text-white mb-8 leading-none">
              Transform Your Marketing with Intelligent
              <br className="hidden lg:block" />
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Automation
              </span>
            </h1>

            {/* Enhanced Subheadline */}
            <p className="body-lg scroll-reveal delay-200 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed text-left lg:text-left">
              {companyInfo.description}
            </p>

            {/* Enhanced Feature Bullets */}
            <div className="mb-10 space-y-4">
              {[
                { icon: Zap, text: "AI-powered campaign optimization", color: "white" },
                { icon: TrendingUp, text: "Content generation at scale", color: "white" }, 
                { icon: Sparkles, text: "Predictive analytics & insights", color: "white" }
              ].map((feature, index) => (
                <div 
                  key={index} 
                  className={`scroll-reveal delay-${300 + index * 100} flex items-center gap-4 justify-center lg:justify-start group transition-all duration-500`}
                >
                  <div className="p-2 glass rounded-lg group-hover:scale-110 transition-transform duration-300 border border-white/20">
                    <feature.icon size={20} style={{ color: feature.color }} />
                  </div>
                  <span className="text-[var(--text-secondary)] font-medium group-hover:text-white transition-colors duration-300">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Enhanced CTAs */}
            <div className="scroll-reveal delay-600 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <button 
                onClick={handleStartTrial}
                className="btn-primary group text-lg px-8 py-4 hover-lift"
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
                  className={`scroll-reveal delay-${700 + index * 100} text-center p-4 glass rounded-xl transition-all duration-500 hover:scale-105 cursor-pointer border border-white/10 ${
                    index === currentStatIndex ? 'scale-110 border-white/30 bg-white/5' : ''
                  }`}
                >
                  <div className={`text-3xl font-bold mb-2 transition-all duration-500 ${
                    index === currentStatIndex ? 'text-white' : 'text-white'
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
          <div className="scroll-reveal-right delay-400 relative flex items-center justify-center lg:justify-end">
            {/* Enhanced Dashboard Preview */}
            <div className="relative w-full max-w-lg">
              <div className="glass rounded-3xl p-8 shadow-2xl border border-white/20 hover:scale-105 transition-all duration-500">
                {/* Enhanced Dashboard Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse" />
                    <div className="w-4 h-4 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                    <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                  </div>
                  <span className="text-sm text-[var(--text-muted)] font-medium">AI Marketing Dashboard</span>
                </div>

                {/* Enhanced Dashboard Content */}
                <div className="space-y-6">
                  {/* Performance Chart */}
                  <div className="glass rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-base font-semibold text-white">Campaign Performance</span>
                      <div className="flex items-center gap-2">
                        <TrendingUp size={16} className="text-white" />
                        <span className="text-sm font-bold text-white">+312% ↗</span>
                      </div>
                    </div>
                    <div className="h-24 flex items-end gap-2">
                      {[40, 60, 45, 80, 65, 90, 75, 95].map((height, index) => (
                        <div 
                          key={index}
                          className="flex-1 rounded-t-lg opacity-80 hover:opacity-100 transition-all duration-300 cursor-pointer bg-gradient-to-t from-white to-gray-300"
                          style={{ 
                            height: `${height}%`,
                            animationDelay: `${index * 0.1}s`
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* AI Insights */}
                  <div className="glass rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="relative">
                        <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                        <div className="absolute inset-0 w-3 h-3 bg-white rounded-full animate-ping opacity-40" />
                      </div>
                      <span className="text-base font-semibold text-white">AI Insights</span>
                      <Sparkles size={16} className="text-white animate-pulse" />
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      Optimal bid adjustment detected. Increasing budget by 23% for "ai marketing" keyword to maximize ROI.
                    </p>
                  </div>

                  {/* Enhanced Quick Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="glass rounded-xl p-4 text-center border border-white/10 hover:border-white/30 transition-colors duration-300">
                      <div className="text-2xl font-bold text-white mb-1">4.8%</div>
                      <div className="text-xs text-[var(--text-muted)] font-medium">CTR</div>
                    </div>
                    <div className="glass rounded-xl p-4 text-center border border-white/10 hover:border-white/30 transition-colors duration-300">
                      <div className="text-2xl font-bold text-white mb-1">$2.10</div>
                      <div className="text-xs text-[var(--text-muted)] font-medium">CPC</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Floating Elements */}
              <div className="absolute -top-6 -right-6 glass rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg float border border-white/20">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  Live Optimization
                </div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 glass rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg float-delayed border border-white/20">
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-white" />
                  AI Powered
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 float">
        <div className="w-8 h-12 border-2 border-white/30 rounded-full flex justify-center relative overflow-hidden">
          <div className="w-1 h-4 bg-white rounded-full mt-3 animate-pulse" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;