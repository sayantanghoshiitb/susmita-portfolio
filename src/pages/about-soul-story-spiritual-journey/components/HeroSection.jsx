import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background via-card to-muted overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-gradient-to-br from-root-chakra/20 to-sacral-chakra/20 blur-xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 rounded-full bg-gradient-to-br from-heart-chakra/20 to-throat-chakra/20 blur-lg"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 rounded-full bg-gradient-to-br from-third-eye-chakra/20 to-crown-chakra/20 blur-2xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Content Side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center ">
                  <Icon name="Database" size={24} color="white" />
                </div>
                <span className="font-inter text-sm font-medium text-primary uppercase tracking-wider">
                  Build Data Into Decisions
                </span>
              </div>
              
              <h1 className="font-playfair text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                The Data Engineer
                <span className="block">Who Speaks Business</span>
                <span className="block text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
                  Susmita Dutta
                </span>
              </h1>
              
              <p className="font-inter text-lg text-muted-foreground leading-relaxed max-w-xl">
                With years of enterprise-level expertise and a proven track record with EU's most demanding organizations, I deliver data solutions that don't just work – they transform how you compete.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 bg-card px-4 py-2 rounded-full border border-border">
                <Icon name="Check" size={16} className="text-primary" />
                <span className="font-inter text-sm font-medium">Data Governance Expert</span>
              </div>
              <div className="flex items-center space-x-2 bg-card px-4 py-2 rounded-full border border-border">
                <Icon name="Check" size={16} className="text-primary" />
                <span className="font-inter text-sm font-medium">Business Analyst</span>
              </div>
              <div className="flex items-center space-x-2 bg-card px-4 py-2 rounded-full border border-border">
                <Icon name="Check" size={16} className="text-primary" />
                <span className="font-inter text-sm font-medium">Functional Analyst</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 bg-gradient-to-r from-primary to-crown-chakra text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-300 golden-glow">
                <Icon name="MessageCircle" size={20} />
                <span className="font-inter font-medium">Let's Talk</span>
              </button>
              <button className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors duration-300">
                <span className="font-inter font-medium">Scroll for more</span>
                <Icon name="ArrowDown" size={16} />
              </button>
            </div>
          </div>

          {/* Image Side */}
          <div className="relative">
            <div className="relative z-10">
              <div className="w-full max-w-md mx-auto">
                <div className="relative overflow-hidden rounded-2xl sacred-shadow">
                  <Image
                    src="/images/sush-hero.jpg"
                    alt="Neha S. - Chakra Life Coach in meditation pose"
                    className="w-full h-[600px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-gradient-to-br from-root-chakra to-sacral-chakra flex items-center justify-center breathing-animation">
              <Icon name="Sparkles" size={24} color="white" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full bg-gradient-to-br from-heart-chakra to-throat-chakra flex items-center justify-center breathing-animation" style={{ animationDelay: '1s' }}>
              <Icon name="Star" size={28} color="white" />
            </div>
            <div className="absolute top-1/2 -right-8 w-12 h-12 rounded-full bg-gradient-to-br from-third-eye-chakra to-crown-chakra flex items-center justify-center breathing-animation" style={{ animationDelay: '2s' }}>
              <Icon name="Zap" size={20} color="white" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;