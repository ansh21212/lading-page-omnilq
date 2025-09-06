import { ArrowRight, Sparkles, CheckCircle } from 'lucide-react';

const CTA = () => {
  const handleStartTrial = () => {
    // Mock action - in real app would navigate to signup
    console.log('Starting free trial...');
  };

  const handleScheduleDemo = () => {
    // Mock action - in real app would navigate to demo booking
    console.log('Scheduling demo...');
  };

  return (
    <section className="py-20 bg-[rgb(26,28,30)] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[rgb(218,255,1)]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[rgb(127,74,142)]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA Card */}
          <div className="bg-gradient-to-br from-[rgb(17,17,19)] to-[rgb(26,28,30)] border border-[rgba(218,255,1,0.3)] rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(218,255,1,0.05)] to-transparent" />
            
            {/* Content */}
            <div className="relative z-10">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-[rgba(218,255,1,0.1)] border border-[rgb(218,255,1)]/30 rounded-full px-4 py-2 mb-6">
                <Sparkles size={16} className="text-[rgb(218,255,1)]" />
                <span className="text-sm font-medium text-[rgb(218,255,1)]">
                  Start Your AI Marketing Journey
                </span>
              </div>

              {/* Headline */}
              <h2 className="display-md text-white mb-6 text-balance">
                Ready to Transform Your Marketing with AI?
              </h2>

              {/* Subheadline */}
              <p className="body-lg mb-8 max-w-2xl mx-auto">
                Join 500+ companies already using OmnilQ to automate campaigns, generate content, and drive unprecedented growth with AI-powered marketing.
              </p>

              {/* Feature Highlights */}
              <div className="grid md:grid-cols-3 gap-4 mb-8 max-w-3xl mx-auto">
                {[
                  "14-day free trial",
                  "No credit card required", 
                  "Cancel anytime"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center justify-center gap-2 text-[rgb(218,218,218)]">
                    <CheckCircle size={16} className="text-[rgb(218,255,1)] flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                <button 
                  onClick={handleStartTrial}
                  className="btn-primary group text-lg px-8 py-4"
                >
                  Start Free Trial
                  <ArrowRight size={24} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
                
                <button 
                  onClick={handleScheduleDemo}
                  className="btn-secondary text-lg px-8 py-4"
                >
                  Schedule Demo
                </button>
              </div>

              {/* Trust Indicators */}
              <p className="text-sm text-[rgb(161,161,170)]">
                Trusted by marketing teams at Fortune 500 companies
              </p>
            </div>
          </div>

          {/* Bottom Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              {
                title: "Setup Time",
                value: "<5 minutes",
                description: "Get started instantly with our guided onboarding"
              },
              {
                title: "ROI Increase",
                value: "312%",
                description: "Average improvement in marketing performance"
              },
              {
                title: "Time Saved",
                value: "40+ hours",
                description: "Per week with automated campaign management"
              }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-[rgb(38,40,42)] rounded-xl border border-[rgba(255,255,255,0.1)] hover:border-[rgb(218,255,1)]/30 transition-all duration-300">
                <div className="text-3xl font-bold text-[rgb(218,255,1)] mb-2">{stat.value}</div>
                <div className="font-semibold text-white mb-2">{stat.title}</div>
                <div className="text-sm text-[rgb(161,161,170)]">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;