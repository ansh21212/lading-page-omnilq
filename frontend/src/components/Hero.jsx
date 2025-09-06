import { useState, useEffect } from 'react';
import { ArrowRight, Play, CheckCircle } from 'lucide-react';
import { companyInfo, heroStats } from '../data/mockData';

const Hero = () => {
  const [currentStatIndex, setCurrentStatIndex] = useState(0);

  useEffect(() => {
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
    // Mock action - in real app would navigate to signup
    console.log('Starting free trial...');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }} />
      </div>

      {/* 3D Background Placeholder - Will be replaced with Three.js component */}
      <div className="absolute inset-0 bg-gradient-to-br from-[rgb(17,17,19)] via-[rgb(26,28,30)] to-[rgb(17,17,19)]">
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[rgb(218,255,1)]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[rgb(127,74,142)]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[rgba(218,255,1,0.1)] border border-[rgb(218,255,1)]/30 rounded-full px-4 py-2 mb-6">
              <CheckCircle size={16} className="text-[rgb(218,255,1)]" />
              <span className="text-sm font-medium text-[rgb(218,255,1)]">
                Trusted by 500+ Enterprise Clients
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="display-lg text-white mb-6 text-balance">
              {companyInfo.tagline}
            </h1>

            {/* Subheadline */}
            <p className="body-lg mb-8 max-w-xl mx-auto lg:mx-0">
              {companyInfo.description}
            </p>

            {/* Feature Bullets */}
            <div className="mb-8 space-y-3">
              {[
                "AI-powered campaign optimization",
                "Content generation at scale", 
                "Predictive analytics & insights"
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3 justify-center lg:justify-start">
                  <CheckCircle size={20} className="text-[rgb(218,255,1)] flex-shrink-0" />
                  <span className="text-[rgb(218,218,218)]">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <button 
                onClick={handleStartTrial}
                className="btn-primary group"
              >
                Start Free Trial
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <button 
                onClick={handleWatchDemo}
                className="btn-secondary group"
              >
                <Play size={20} className="mr-2" />
                Watch Demo
              </button>
            </div>

            {/* Success Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {heroStats.map((stat, index) => (
                <div 
                  key={index}
                  className={`text-center transition-all duration-500 ${
                    index === currentStatIndex ? 'scale-105 text-[rgb(218,255,1)]' : 'text-white'
                  }`}
                >
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-[rgb(161,161,170)]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Visual Element */}
          <div className="relative flex items-center justify-center lg:justify-end">
            {/* Main Visual Container */}
            <div className="relative w-full max-w-lg">
              {/* Dashboard Preview */}
              <div className="bg-[rgb(26,28,30)] border border-[rgba(255,255,255,0.1)] rounded-2xl p-6 shadow-2xl">
                {/* Dashboard Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                    <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                  </div>
                  <span className="text-sm text-[rgb(161,161,170)]">AI Marketing Dashboard</span>
                </div>

                {/* Dashboard Content */}
                <div className="space-y-4">
                  {/* Performance Chart */}
                  <div className="bg-[rgb(38,40,42)] rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-white">Campaign Performance</span>
                      <span className="text-xs text-[rgb(218,255,1)]">+312% ↗</span>
                    </div>
                    <div className="h-20 flex items-end gap-1">
                      {[40, 60, 45, 80, 65, 90, 75, 95].map((height, index) => (
                        <div 
                          key={index}
                          className="flex-1 bg-[rgb(218,255,1)] rounded-t opacity-80 hover:opacity-100 transition-opacity"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* AI Insights */}
                  <div className="bg-[rgb(38,40,42)] rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 bg-[rgb(218,255,1)] rounded-full animate-pulse" />
                      <span className="text-sm font-medium text-white">AI Insights</span>
                    </div>
                    <p className="text-xs text-[rgb(218,218,218)]">
                      Optimal bid adjustment detected. Increasing budget by 23% for "ai marketing" keyword.
                    </p>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[rgb(38,40,42)] rounded-lg p-3 text-center">
                      <div className="text-lg font-bold text-[rgb(218,255,1)]">4.8%</div>
                      <div className="text-xs text-[rgb(161,161,170)]">CTR</div>
                    </div>
                    <div className="bg-[rgb(38,40,42)] rounded-lg p-3 text-center">
                      <div className="text-lg font-bold text-[rgb(218,255,1)]">$2.10</div>
                      <div className="text-xs text-[rgb(161,161,170)]">CPC</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-[rgb(218,255,1)] text-[rgb(17,17,19)] rounded-lg px-3 py-2 text-sm font-medium shadow-lg animate-bounce">
                Live Optimization
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-[rgb(127,74,142)] text-white rounded-lg px-3 py-2 text-sm font-medium shadow-lg animate-pulse">
                AI Powered
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[rgba(255,255,255,0.3)] rounded-full flex justify-center">
          <div className="w-1 h-3 bg-[rgb(218,255,1)] rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;