import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../data/mockData';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-advance testimonials
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToSlide = (index) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  return (
    <section className="py-20 bg-[rgb(17,17,19)]">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[rgba(218,255,1,0.1)] border border-[rgb(218,255,1)]/30 rounded-full px-4 py-2 mb-6">
            <Star size={16} className="text-[rgb(218,255,1)]" />
            <span className="text-sm font-medium text-[rgb(218,255,1)]">
              Customer Success
            </span>
          </div>
          
          <h2 className="display-md text-white mb-6">
            Trusted by Marketing Leaders
          </h2>
          
          <p className="body-lg max-w-2xl mx-auto">
            See how OmnilQ is transforming marketing teams across industries with AI-powered automation and optimization.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto relative">
          {/* Main Testimonial */}
          <div className="bg-[rgb(26,28,30)] border border-[rgba(255,255,255,0.1)] rounded-2xl p-8 md:p-12 relative overflow-hidden">
            {/* Quote Icon */}
            <div className="absolute top-6 left-6 opacity-20">
              <Quote size={48} className="text-[rgb(218,255,1)]" />
            </div>

            {/* Stars */}
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="text-[rgb(218,255,1)] fill-current" />
              ))}
            </div>

            {/* Testimonial Content */}
            <blockquote className="text-center mb-8">
              <p className="body-lg text-white italic leading-relaxed">
                "{testimonials[currentIndex].content}"
              </p>
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-center gap-4">
              <img
                src={testimonials[currentIndex].avatar}
                alt={testimonials[currentIndex].name}
                className="w-16 h-16 rounded-full object-cover border-2 border-[rgb(218,255,1)]"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonials[currentIndex].name)}&background=DAFF01&color=111113&size=64`;
                }}
              />
              <div className="text-center">
                <h4 className="font-semibold text-white">{testimonials[currentIndex].name}</h4>
                <p className="text-[rgb(161,161,170)] text-sm">
                  {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            {/* Previous Button */}
            <button
              onClick={goToPrevious}
              className="p-3 bg-[rgb(38,40,42)] border border-[rgba(255,255,255,0.1)] rounded-full text-[rgb(218,218,218)] hover:text-[rgb(218,255,1)] hover:border-[rgb(218,255,1)]/50 transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-[rgb(218,255,1)]'
                      : 'bg-[rgb(63,63,63)] hover:bg-[rgb(218,255,1)]/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={goToNext}
              className="p-3 bg-[rgb(38,40,42)] border border-[rgba(255,255,255,0.1)] rounded-full text-[rgb(218,218,218)] hover:text-[rgb(218,255,1)] hover:border-[rgb(218,255,1)]/50 transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Testimonial Cards Preview */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.id}
                onClick={() => goToSlide(index)}
                className={`text-left p-6 bg-[rgb(38,40,42)] border rounded-xl transition-all duration-300 ${
                  index === currentIndex
                    ? 'border-[rgb(218,255,1)] bg-[rgba(218,255,1,0.05)]'
                    : 'border-[rgba(255,255,255,0.1)] hover:border-[rgb(218,255,1)]/50 hover:bg-[rgba(218,255,1,0.02)]'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.name)}&background=DAFF01&color=111113&size=40`;
                    }}
                  />
                  <div>
                    <h4 className="font-medium text-white text-sm">{testimonial.name}</h4>
                    <p className="text-[rgb(161,161,170)] text-xs">{testimonial.company}</p>
                  </div>
                </div>
                <p className="text-[rgb(218,218,218)] text-sm line-clamp-2">
                  "{testimonial.content}"
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Social Proof Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { value: "500+", label: "Enterprise Clients" },
            { value: "99.7%", label: "Customer Satisfaction" },
            { value: "312%", label: "Average ROI Increase" },
            { value: "24/7", label: "Support Available" }
          ].map((stat, index) => (
            <div key={index} className="text-center p-4 bg-[rgb(26,28,30)] rounded-xl border border-[rgba(255,255,255,0.1)]">
              <div className="text-2xl font-bold text-[rgb(218,255,1)] mb-1">{stat.value}</div>
              <div className="text-sm text-[rgb(161,161,170)]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;