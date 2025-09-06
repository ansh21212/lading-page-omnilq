import { useState } from 'react';
import { Check, Star, ArrowRight } from 'lucide-react';
import { pricingPlans } from '../data/mockData';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const togglePricing = () => {
    setIsAnnual(!isAnnual);
  };

  return (
    <section id="pricing" className="py-20 bg-[rgb(26,28,30)]">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[rgba(218,255,1,0.1)] border border-[rgb(218,255,1)]/30 rounded-full px-4 py-2 mb-6">
            <Star size={16} className="text-[rgb(218,255,1)]" />
            <span className="text-sm font-medium text-[rgb(218,255,1)]">
              Simple Pricing
            </span>
          </div>
          
          <h2 className="display-md text-white mb-6">
            Choose Your Perfect Plan
          </h2>
          
          <p className="body-lg max-w-2xl mx-auto mb-8">
            Start free, scale as you grow. All plans include our core AI features with no hidden fees.
          </p>

          {/* Pricing Toggle */}
          <div className="inline-flex items-center bg-[rgb(38,40,42)] rounded-full p-1">
            <button
              onClick={togglePricing}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                !isAnnual
                  ? 'bg-[rgb(218,255,1)] text-[rgb(17,17,19)]'
                  : 'text-[rgb(218,218,218)] hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={togglePricing}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 relative ${
                isAnnual
                  ? 'bg-[rgb(218,255,1)] text-[rgb(17,17,19)]'
                  : 'text-[rgb(218,218,218)] hover:text-white'
              }`}
            >
              Annual
              <span className="absolute -top-2 -right-2 bg-[rgb(218,255,1)] text-[rgb(17,17,19)] text-xs px-2 py-1 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative bg-[rgb(17,17,19)] border rounded-2xl p-8 transition-all duration-300 hover:transform hover:-translate-y-2 ${
                plan.popular
                  ? 'border-[rgb(218,255,1)] shadow-2xl scale-105'
                  : 'border-[rgba(255,255,255,0.1)] hover:border-[rgb(218,255,1)]/50'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[rgb(218,255,1)] text-[rgb(17,17,19)] px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="h2 text-white mb-2">{plan.name}</h3>
                <p className="body-sm mb-4">{plan.description}</p>
                
                {/* Price */}
                <div className="mb-2">
                  <span className="text-4xl font-bold text-white">
                    ${isAnnual ? plan.price.annual : plan.price.monthly}
                  </span>
                  <span className="text-[rgb(161,161,170)]">/month</span>
                </div>
                
                {isAnnual && (
                  <p className="text-sm text-[rgb(218,255,1)]">
                    Billed annually (${plan.price.annual * 12})
                  </p>
                )}
              </div>

              {/* Features */}
              <div className="mb-8">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <Check size={20} className="text-[rgb(218,255,1)] flex-shrink-0" />
                      <span className="text-[rgb(218,218,218)]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <button
                className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 group ${
                  plan.popular
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
              >
                {plan.name === 'Enterprise' ? 'Contact Sales' : 'Start Free Trial'}
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>

              {/* Trial Info */}
              <p className="text-center text-sm text-[rgb(161,161,170)] mt-4">
                {plan.name === 'Enterprise' ? 'Custom pricing available' : '14-day free trial • No credit card required'}
              </p>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-4xl mx-auto">
          <h3 className="h2 text-white text-center mb-8">Frequently Asked Questions</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                question: "Can I switch plans anytime?",
                answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately."
              },
              {
                question: "Is there a free trial?",
                answer: "All plans include a 14-day free trial with full access to features. No credit card required."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept all major credit cards, PayPal, and wire transfers for Enterprise plans."
              },
              {
                question: "Do you offer refunds?",
                answer: "Yes, we offer a 30-day money-back guarantee for all annual plans."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-[rgb(38,40,42)] rounded-xl p-6">
                <h4 className="font-semibold text-white mb-2">{faq.question}</h4>
                <p className="text-[rgb(218,218,218)] text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;