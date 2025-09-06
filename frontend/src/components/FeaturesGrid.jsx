import { Brain, FileText, TrendingUp, Network, Users, Target } from 'lucide-react';
import { features } from '../data/mockData';

const iconMap = {
  Brain: Brain,
  FileText: FileText,
  TrendingUp: TrendingUp,
  Network: Network,
  Users: Users,
  Target: Target
};

const FeaturesGrid = () => {
  return (
    <section id="features" className="py-20 bg-[rgb(17,17,19)]">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[rgba(218,255,1,0.1)] border border-[rgb(218,255,1)]/30 rounded-full px-4 py-2 mb-6">
            <Brain size={16} className="text-[rgb(218,255,1)]" />
            <span className="text-sm font-medium text-[rgb(218,255,1)]">
              AI-Powered Features
            </span>
          </div>
          
          <h2 className="display-md text-white mb-6">
            Everything You Need to Scale Marketing
          </h2>
          
          <p className="body-lg max-w-3xl mx-auto">
            From intelligent campaign optimization to content generation at scale, OmnilQ provides all the tools modern marketing teams need to outperform competition.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon];
            
            return (
              <div 
                key={feature.id}
                className="feature-card group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-12 h-12 bg-[rgba(218,255,1,0.1)] rounded-xl flex items-center justify-center group-hover:bg-[rgba(218,255,1,0.2)] transition-colors duration-300">
                    <IconComponent size={24} className="text-[rgb(218,255,1)]" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="h3 text-white mb-3 group-hover:text-[rgb(218,255,1)] transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="body-md mb-6">
                  {feature.description}
                </p>

                {/* Learn More Link */}
                <div className="flex items-center gap-2 text-[rgb(218,255,1)] font-medium text-sm group-hover:gap-3 transition-all duration-300">
                  <span>Learn More</span>
                  <svg 
                    width="16" 
                    height="16" 
                    viewBox="0 0 16 16" 
                    fill="none" 
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  >
                    <path 
                      d="M6 3L11 8L6 13" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-[rgb(26,28,30)] border border-[rgba(255,255,255,0.1)] rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="h2 text-white mb-4">
              Ready to Transform Your Marketing?
            </h3>
            <p className="body-lg mb-6">
              Join 500+ companies using OmnilQ to automate and optimize their marketing campaigns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Start Free Trial
              </button>
              <button className="btn-secondary">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;