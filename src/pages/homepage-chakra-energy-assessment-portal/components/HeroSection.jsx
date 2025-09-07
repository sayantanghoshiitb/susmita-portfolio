import React from 'react';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const HeroSection = ({ onStartAssessment }) => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background via-card to-muted flex items-center justify-center overflow-hidden">
      {/* Background Chakra Wheel */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <div className="w-96 h-96 chakra-wheel-rotate">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <circle cx="100" cy="100" r="80" fill="none" stroke="url(#chakraGradient)" strokeWidth="2"/>
            <defs>
              <linearGradient id="chakraGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--color-root-chakra)" />
                <stop offset="16.66%" stopColor="var(--color-sacral-chakra)" />
                <stop offset="33.33%" stopColor="var(--color-solar-chakra)" />
                <stop offset="50%" stopColor="var(--color-heart-chakra)" />
                <stop offset="66.66%" stopColor="var(--color-throat-chakra)" />
                <stop offset="83.33%" stopColor="var(--color-third-eye-chakra)" />
                <stop offset="100%" stopColor="var(--color-crown-chakra)" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Unlock Your{' '}
                <span className="bg-gradient-to-r from-primary to-crown-chakra bg-clip-text text-transparent">
                  Highest Potential
                </span>{' '}
                Through Ancient Chakra Wisdom
              </h1>
              <p className="font-inter text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
                Transform your life by aligning your energy centers. Discover which chakras need healing and unlock your path to authentic power, love, and spiritual fulfillment.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                variant="default"
                size="lg"
                className="bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90 golden-glow text-white font-semibold px-8 py-4"
                iconName="Sparkles"
                iconPosition="left"
                onClick={onStartAssessment}
              >
                Take Your Free Chakra Assessment
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-4"
                iconName="Play"
                iconPosition="left"
              >
                Watch Transformation Stories
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 pt-8">
              <div className="text-center">
                <div className="font-playfair text-2xl font-bold text-primary">500+</div>
                <div className="font-inter text-sm text-muted-foreground">Lives Transformed</div>
              </div>
              <div className="text-center">
                <div className="font-playfair text-2xl font-bold text-primary">10,000+</div>
                <div className="font-inter text-sm text-muted-foreground">Hours of Guidance</div>
              </div>
              <div className="text-center">
                <div className="font-playfair text-2xl font-bold text-primary">98%</div>
                <div className="font-inter text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative w-full max-w-md mx-auto">
              {/* Chakra Aura Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-crown-chakra/20 rounded-full blur-3xl breathing-animation"></div>
              
              {/* Main Image */}
              <div className="relative z-10 rounded-full overflow-hidden sacred-shadow">
                <Image
                  src="https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500&h=500&fit=crop&crop=face"
                  alt="Neha S. - Chakra Life Coach"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Chakra Symbols */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-root-chakra rounded-full flex items-center justify-center text-white font-bold text-sm chakra-wheel-rotate">
                ॐ
              </div>
              <div className="absolute top-1/2 -left-4 w-10 h-10 bg-heart-chakra rounded-full flex items-center justify-center text-white text-xs">
                💚
              </div>
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-14 h-14 bg-crown-chakra rounded-full flex items-center justify-center text-white text-lg">
                ✨
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;