import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ClientSuccessGallery from './components/ClientSuccessGallery';
import CommunityMetrics from './components/CommunityMetrics';
import InstagramFeed from './components/InstagramFeed';
import AlumniNetwork from './components/AlumniNetwork';
import MediaFeatures from './components/MediaFeatures';
import PartnershipLogos from './components/PartnershipLogos';
import AchievementCelebrations from './components/AchievementCelebrations';
import ReferralProgram from './components/ReferralProgram';

const CommunityEnergyCircleShowcase = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center mx-auto mb-4 chakra-wheel-rotate">
            <Icon name="Users" size={24} color="white" />
          </div>
          <p className="text-muted-foreground font-inter">Loading community...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Community - Energy Circle Showcase | Chakra Life Coaching</title>
        <meta name="description" content="Join our vibrant spiritual community! Discover client success stories, connect with fellow seekers, and be part of a transformative energy circle spanning the globe." />
        <meta name="keywords" content="spiritual community, chakra healing community, life coaching network, transformation circle, spiritual seekers, conscious community" />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-to-br from-background via-primary/5 to-background relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,107,107,0.1),transparent_50%)]" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary to-crown-chakra text-white text-sm font-inter font-medium mb-6">
                <Icon name="Users" size={16} className="mr-2" />
                Our Global Energy Circle
              </div>
              
              <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
                Community
                <span className="block bg-gradient-to-r from-primary via-secondary to-crown-chakra bg-clip-text text-transparent">
                  Connection
                </span>
              </h1>
              
              <p className="text-muted-foreground font-inter text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
                Join a vibrant community of spiritual seekers, conscious leaders, and transformation champions. 
                Together, we create a supportive energy circle that amplifies healing and growth for all.
              </p>

              {/* Community Stats Preview */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
                <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl sacred-shadow border border-border/50">
                  <div className="text-3xl font-bold text-primary mb-2">2,500+</div>
                  <div className="text-sm text-muted-foreground font-inter">Active Members</div>
                </div>
                <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl sacred-shadow border border-border/50">
                  <div className="text-3xl font-bold text-secondary mb-2">45</div>
                  <div className="text-sm text-muted-foreground font-inter">Countries</div>
                </div>
                <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl sacred-shadow border border-border/50">
                  <div className="text-3xl font-bold text-accent mb-2">15k+</div>
                  <div className="text-sm text-muted-foreground font-inter">Coaching Hours</div>
                </div>
                <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl sacred-shadow border border-border/50">
                  <div className="text-3xl font-bold text-crown-chakra mb-2">98%</div>
                  <div className="text-sm text-muted-foreground font-inter">Satisfaction</div>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <Button 
                  variant="default"
                  size="lg"
                  className="bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90 golden-glow"
                  iconName="Heart"
                  iconPosition="left"
                >
                  Join Our Circle
                </Button>
                <Button 
                  variant="outline"
                  size="lg"
                  iconName="Play"
                  iconPosition="left"
                >
                  Watch Community Stories
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Community Metrics */}
        <CommunityMetrics />

        {/* Client Success Gallery */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
                Success Gallery
              </h2>
              <p className="text-muted-foreground font-inter text-xl max-w-2xl mx-auto">
                Meet the diverse faces of transformation - from corporate leaders to creative souls, 
                each finding their unique path to chakra alignment and spiritual awakening.
              </p>
            </div>
            
            <ClientSuccessGallery 
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </div>
        </section>

        {/* Achievement Celebrations */}
        <AchievementCelebrations />

        {/* Partnership Logos */}
        <PartnershipLogos />

        {/* Media Features */}
        <MediaFeatures />

        {/* Alumni Network */}
        <AlumniNetwork />

        {/* Instagram Feed */}
        <InstagramFeed />

        {/* Referral Program */}
        <ReferralProgram />

        {/* Community Call to Action */}
        <section className="py-20 bg-gradient-to-br from-primary via-secondary to-crown-chakra text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-8 chakra-wheel-rotate">
              <Icon name="Users" size={32} color="white" />
            </div>
            
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
              Your Energy Circle Awaits
            </h2>
            
            <p className="font-inter text-xl opacity-90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Step into a community where your spiritual growth is celebrated, your challenges are understood, 
              and your transformation inspires others. Together, we rise.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Button 
                variant="secondary"
                size="lg"
                className="bg-white text-primary hover:bg-white/90"
                iconName="UserPlus"
                iconPosition="left"
              >
                Join Community
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10"
                iconName="MessageCircle"
                iconPosition="left"
              >
                Connect with Members
              </Button>
            </div>
            
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm opacity-80">
              <div className="flex items-center space-x-2">
                <Icon name="Globe" size={16} />
                <span>Global Community</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} />
                <span>Safe Sacred Space</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Heart" size={16} />
                <span>Authentic Connections</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Zap" size={16} />
                <span>Energy Exchange</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default CommunityEnergyCircleShowcase;