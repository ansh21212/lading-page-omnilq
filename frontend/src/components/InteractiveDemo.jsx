import { useState, useEffect } from 'react';
import { Send, Bot, User, Sparkles, TrendingUp, FileText } from 'lucide-react';
import { demoPrompts } from '../data/mockData';

const InteractiveDemo = () => {
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [currentResponse, setCurrentResponse] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showResponse, setShowResponse] = useState(false);

  const handlePromptSelect = (prompt) => {
    setSelectedPrompt(prompt);
    setShowResponse(false);
    setCurrentResponse('');
    
    // Start typing animation after a brief delay
    setTimeout(() => {
      setIsTyping(true);
      setShowResponse(true);
      typeResponse(prompt.response);
    }, 500);
  };

  const typeResponse = (text) => {
    let index = 0;
    const typing = setInterval(() => {
      if (index < text.length) {
        setCurrentResponse(text.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(typing);
      }
    }, 20); // Typing speed
  };

  const resetDemo = () => {
    setSelectedPrompt(null);
    setCurrentResponse('');
    setIsTyping(false);
    setShowResponse(false);
  };

  return (
    <section id="demo" className="py-20 bg-[rgb(26,28,30)]">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[rgba(218,255,1,0.1)] border border-[rgb(218,255,1)]/30 rounded-full px-4 py-2 mb-6">
            <Sparkles size={16} className="text-[rgb(218,255,1)]" />
            <span className="text-sm font-medium text-[rgb(218,255,1)]">
              Interactive Demo
            </span>
          </div>
          
          <h2 className="display-md text-white mb-6">
            See AI Marketing in Action
          </h2>
          
          <p className="body-lg max-w-2xl mx-auto">
            Experience how OmnilQ's AI assistant helps you create, optimize, and scale your marketing campaigns with intelligent automation.
          </p>
        </div>

        {/* Demo Interface */}
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Prompt Selection */}
            <div className="lg:col-span-2">
              <h3 className="h3 text-white mb-6">Try These Examples</h3>
              
              <div className="space-y-4">
                {demoPrompts.map((prompt, index) => (
                  <button
                    key={prompt.id}
                    onClick={() => handlePromptSelect(prompt)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                      selectedPrompt?.id === prompt.id
                        ? 'bg-[rgba(218,255,1,0.1)] border-[rgb(218,255,1)] text-white'
                        : 'bg-[rgb(38,40,42)] border-[rgba(255,255,255,0.1)] text-[rgb(218,218,218)] hover:border-[rgb(218,255,1)]/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${
                        index === 0 ? 'bg-blue-500/20 text-blue-400' :
                        index === 1 ? 'bg-green-500/20 text-green-400' :
                        'bg-purple-500/20 text-purple-400'
                      }`}>
                        {index === 0 ? <FileText size={16} /> : 
                         index === 1 ? <TrendingUp size={16} /> : 
                         <Bot size={16} />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium mb-1">
                          {prompt.prompt}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {selectedPrompt && (
                <button
                  onClick={resetDemo}
                  className="mt-6 btn-ghost w-full"
                >
                  Reset Demo
                </button>
              )}
            </div>

            {/* Chat Interface */}
            <div className="lg:col-span-3">
              <div className="bg-[rgb(17,17,19)] border border-[rgba(255,255,255,0.1)] rounded-2xl h-[600px] flex flex-col">
                {/* Chat Header */}
                <div className="p-4 border-b border-[rgba(255,255,255,0.1)]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[rgb(218,255,1)] rounded-lg">
                      <Bot size={20} className="text-[rgb(17,17,19)]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">OmnilQ AI Assistant</h4>
                      <p className="text-sm text-[rgb(161,161,170)]">
                        {isTyping ? 'Typing...' : 'Ready to help'}
                      </p>
                    </div>
                    <div className="ml-auto">
                      <div className={`w-3 h-3 rounded-full ${isTyping ? 'bg-yellow-500 animate-pulse' : 'bg-green-500'}`} />
                    </div>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 p-4 overflow-y-auto">
                  {!selectedPrompt ? (
                    <div className="h-full flex items-center justify-center">
                      <div className="text-center">
                        <Bot size={48} className="text-[rgb(161,161,170)] mx-auto mb-4" />
                        <p className="text-[rgb(161,161,170)]">
                          Select a prompt to start the demo
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* User Message */}
                      <div className="flex justify-end">
                        <div className="max-w-[80%] bg-[rgb(218,255,1)] text-[rgb(17,17,19)] rounded-2xl rounded-br-md px-4 py-3">
                          <div className="flex items-center gap-2 mb-2">
                            <User size={16} />
                            <span className="font-medium text-sm">You</span>
                          </div>
                          <p className="text-sm">{selectedPrompt.prompt}</p>
                        </div>
                      </div>

                      {/* AI Response */}
                      {showResponse && (
                        <div className="flex justify-start">
                          <div className="max-w-[80%] bg-[rgb(38,40,42)] text-white rounded-2xl rounded-bl-md px-4 py-3">
                            <div className="flex items-center gap-2 mb-2">
                              <Bot size={16} className="text-[rgb(218,255,1)]" />
                              <span className="font-medium text-sm">OmnilQ AI</span>
                              {isTyping && (
                                <div className="flex gap-1">
                                  <div className="w-1 h-1 bg-[rgb(218,255,1)] rounded-full animate-bounce" />
                                  <div className="w-1 h-1 bg-[rgb(218,255,1)] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                                  <div className="w-1 h-1 bg-[rgb(218,255,1)] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                                </div>
                              )}
                            </div>
                            <div className="text-sm whitespace-pre-line">
                              {currentResponse}
                              {isTyping && <span className="animate-pulse">|</span>}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Chat Input */}
                <div className="p-4 border-t border-[rgba(255,255,255,0.1)]">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="Ask OmnilQ AI anything about marketing..."
                      className="flex-1 input-field"
                      disabled
                    />
                    <button className="btn-primary px-4">
                      <Send size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { label: "Response Time", value: "<2s" },
            { label: "Accuracy Rate", value: "99.7%" },
            { label: "Languages", value: "25+" },
            { label: "Use Cases", value: "100+" }
          ].map((stat, index) => (
            <div key={index} className="text-center p-4 bg-[rgb(38,40,42)] rounded-xl">
              <div className="text-2xl font-bold text-[rgb(218,255,1)] mb-1">{stat.value}</div>
              <div className="text-sm text-[rgb(161,161,170)]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InteractiveDemo;