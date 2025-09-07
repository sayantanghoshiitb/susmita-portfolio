import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import ChakraAssessment from './components/ChakraAssessment';
import TestimonialsCarousel from './components/TestimonialsCarousel';
import TransformationPathways from './components/TransformationPathways';
import FloatingChakraWheel from './components/FloatingChakraWheel';
import SocialProofSection from './components/SocialProofSection';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const HomePage = () => {
  const [showAssessment, setShowAssessment] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleStartAssessment = () => {
    setShowAssessment(true);
  };

  const handleCloseAssessment = () => {
    setShowAssessment(false);
  };

  return (
    <>
      <Helmet>
        <title>Chakra Life Coaching - Unlock Your Highest Potential Through Ancient Wisdom</title>
        <meta name="description" content="Transform your life with Neha S.'s chakra healing approach. Take your free chakra assessment and discover your personalized transformation pathway. 500+ lives transformed." />
        <meta name="keywords" content="chakra healing, life coaching, spiritual transformation, energy healing, personal development, chakra assessment" />
        <meta property="og:title" content="Chakra Life Coaching - Unlock Your Highest Potential" />
        <meta property="og:description" content="Transform your life through ancient chakra wisdom. Free assessment available." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/homepage-chakra-energy-assessment-portal" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Dynamic Background Chakra Wheel */}
        <div 
          className="fixed inset-0 pointer-events-none overflow-hidden z-0"
          style={{
            transform: `rotate(${scrollY * 0.1}deg)`,
            opacity: 0.03
          }}
        >
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <svg width="800" height="800" viewBox="0 0 800 800" className="w-full h-full">
              <defs>
                <radialGradient id="chakraWheelGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--color-crown-chakra)" />
                  <stop offset="16.66%" stopColor="var(--color-third-eye-chakra)" />
                  <stop offset="33.33%" stopColor="var(--color-throat-chakra)" />
                  <stop offset="50%" stopColor="var(--color-heart-chakra)" />
                  <stop offset="66.66%" stopColor="var(--color-solar-chakra)" />
                  <stop offset="83.33%" stopColor="var(--color-sacral-chakra)" />
                  <stop offset="100%" stopColor="var(--color-root-chakra)" />
                </radialGradient>
              </defs>
              <circle 
                cx="400" 
                cy="400" 
                r="350" 
                fill="none" 
                stroke="url(#chakraWheelGradient)" 
                strokeWidth="2"
              />
              {/* Chakra Points */}
              {[0, 51.43, 102.86, 154.29, 205.72, 257.15, 308.58]?.map((angle, index) => (
                <circle
                  key={index}
                  cx={400 + 300 * Math.cos((angle * Math.PI) / 180)}
                  cy={400 + 300 * Math.sin((angle * Math.PI) / 180)}
                  r="8"
                  fill="url(#chakraWheelGradient)"
                />
              ))}
            </svg>
          </div>
        </div>

        <main className="relative z-10">
          {/* Hero Section */}
          <HeroSection onStartAssessment={handleStartAssessment} />

          {/* Quick Assessment Preview */}
          <section className="py-16 bg-gradient-to-r from-primary/5 to-crown-chakra/5">
            <div className="container mx-auto px-4 lg:px-6">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Discover Your Energy Blocks in{' '}
                  <span className="bg-gradient-to-r from-primary to-crown-chakra bg-clip-text text-transparent">
                    7 Questions
                  </span>
                </h2>
                <p className="font-inter text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Our scientifically-designed chakra assessment reveals which energy centers need healing and provides personalized insights for your transformation journey.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-background rounded-lg p-6 sacred-shadow">
                    <div className="w-12 h-12 bg-root-chakra rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon name="Target" size={24} color="white" />
                    </div>
                    <h3 className="font-inter font-semibold text-foreground mb-2">
                      Identify Blocks
                    </h3>
                    <p className="font-inter text-sm text-muted-foreground">
                      Pinpoint exactly which chakras need attention
                    </p>
                  </div>
                  
                  <div className="bg-background rounded-lg p-6 sacred-shadow">
                    <div className="w-12 h-12 bg-heart-chakra rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon name="Heart" size={24} color="white" />
                    </div>
                    <h3 className="font-inter font-semibold text-foreground mb-2">
                      Personalized Insights
                    </h3>
                    <p className="font-inter text-sm text-muted-foreground">
                      Receive customized healing recommendations
                    </p>
                  </div>
                  
                  <div className="bg-background rounded-lg p-6 sacred-shadow">
                    <div className="w-12 h-12 bg-crown-chakra rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon name="Sparkles" size={24} color="white" />
                    </div>
                    <h3 className="font-inter font-semibold text-foreground mb-2">
                      Transformation Path
                    </h3>
                    <p className="font-inter text-sm text-muted-foreground">
                      Get your personalized journey roadmap
                    </p>
                  </div>
                </div>

                <Button
                  variant="default"
                  size="lg"
                  onClick={handleStartAssessment}
                  className="bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90 golden-glow text-white font-semibold px-8 py-4"
                  iconName="Play"
                  iconPosition="left"
                >
                  Start Your Free Assessment Now
                </Button>
                
                <p className="font-inter text-sm text-muted-foreground mt-4">
                  ✨ Takes only 3 minutes • No email required • Instant results
                </p>
              </div>
            </div>
          </section>

          {/* Testimonials Carousel */}
          <TestimonialsCarousel />

          {/* Transformation Pathways */}
          <TransformationPathways />

          {/* Social Proof Section */}
          <SocialProofSection />

          {/* Final CTA Section */}
          <section className="py-20 bg-gradient-to-br from-primary/10 via-heart-chakra/5 to-crown-chakra/10">
            <div className="container mx-auto px-4 lg:px-6">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  Ready to{' '}
                  <span className="bg-gradient-to-r from-primary to-crown-chakra bg-clip-text text-transparent">
                    Transform
                  </span>{' '}
                  Your Life?
                </h2>
                <p className="font-inter text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Join hundreds of souls who have discovered their authentic power through chakra healing. Your transformation journey begins with a single step.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                  <Button
                    variant="default"
                    size="lg"
                    onClick={handleStartAssessment}
                    className="bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90 golden-glow text-white font-semibold px-8 py-4"
                    iconName="Sparkles"
                    iconPosition="left"
                  >
                    Take Free Chakra Assessment
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-4"
                    iconName="Calendar"
                    iconPosition="left"
                  >
                    Book Discovery Call
                  </Button>
                </div>

                <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <Icon name="Shield" size={16} className="text-success" />
                    <span>100% Confidential</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" size={16} className="text-success" />
                    <span>3-Minute Assessment</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Heart" size={16} className="text-success" />
                    <span>500+ Transformations</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Star" size={16} className="text-success" />
                    <span>98% Satisfaction</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Chakra Assessment Modal */}
        <ChakraAssessment 
          isVisible={showAssessment} 
          onClose={handleCloseAssessment} 
        />

        {/* Floating Chakra Navigation */}
        <FloatingChakraWheel />

        {/* Footer */}
        <footer className="bg-foreground text-background py-12">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center">
                    <Icon name="Sparkles" size={20} color="white" />
                  </div>
                  <div>
                    <div className="font-playfair font-bold text-xl text-background">
                      Chakra Life Coaching
                    </div>
                    <div className="font-inter text-sm text-background/70">
                      with Neha S.
                    </div>
                  </div>
                </div>
                <p className="font-inter text-background/70 mb-4 max-w-md">
                  Transforming lives through ancient chakra wisdom and modern coaching techniques. 
                  Your journey to authentic power and spiritual fulfillment starts here.
                </p>
                <div className="flex space-x-4">
                  <Icon name="Facebook" size={20} className="text-background/70 hover:text-background cursor-pointer" />
                  <Icon name="Instagram" size={20} className="text-background/70 hover:text-background cursor-pointer" />
                  <Icon name="Youtube" size={20} className="text-background/70 hover:text-background cursor-pointer" />
                  <Icon name="Linkedin" size={20} className="text-background/70 hover:text-background cursor-pointer" />
                </div>
              </div>
              
              <div>
                <h4 className="font-inter font-semibold text-background mb-4">Quick Links</h4>
                <ul className="space-y-2 font-inter text-sm text-background/70">
                  <li><a href="#" className="hover:text-background">Free Assessment</a></li>
                  <li><a href="#" className="hover:text-background">Transformation Programs</a></li>
                  <li><a href="#" className="hover:text-background">Success Stories</a></li>
                  <li><a href="#" className="hover:text-background">Learning Hub</a></li>
                  <li><a href="#" className="hover:text-background">Book Discovery Call</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-inter font-semibold text-background mb-4">Contact</h4>
                <ul className="space-y-2 font-inter text-sm text-background/70">
                  <li className="flex items-center space-x-2">
                    <Icon name="Mail" size={16} />
                    <span>hello@chakralifecoaching.com</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Icon name="Phone" size={16} />
                    <span>+1 (555) 123-4567</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Icon name="MapPin" size={16} />
                    <span>Los Angeles, CA</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-background/20 mt-8 pt-8 text-center">
              <p className="font-inter text-sm text-background/70">
                © {new Date()?.getFullYear()} Chakra Life Coaching. All rights reserved. | Privacy Policy | Terms of Service
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default HomePage;