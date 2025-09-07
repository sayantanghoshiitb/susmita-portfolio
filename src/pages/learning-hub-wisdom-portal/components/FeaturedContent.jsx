import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedContent = () => {
  const featuredContent = {
    id: 1,
    title: "Complete Chakra Healing Masterclass",
    description: `Transform your life through the ancient wisdom of chakra healing. This comprehensive masterclass takes you on a journey through all seven energy centers, providing practical tools and techniques for balancing your chakras and unlocking your highest potential.\n\nLearn how to identify chakra imbalances, clear energy blocks, and create lasting transformation in every area of your life.`,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    type: "masterclass",
    duration: "3.5 hours",
    modules: 7,
    isPremium: true,
    originalPrice: 297,
    currentPrice: 97,
    enrolledStudents: 2847,
    rating: 4.9,
    instructor: "Neha S.",
    highlights: [
      "Complete chakra assessment and healing protocol",
      "Guided meditations for each energy center",
      "Practical exercises for daily chakra maintenance",
      "Advanced energy clearing techniques",
      "Lifetime access to all materials"
    ]
  };

  return (
    <div className="bg-gradient-to-br from-primary/5 via-crown-chakra/5 to-heart-chakra/5 rounded-2xl border border-primary/20 overflow-hidden sacred-shadow">
      <div className="grid lg:grid-cols-2 gap-0">
        {/* Image Section */}
        <div className="relative h-64 lg:h-auto">
          <Image 
            src={featuredContent?.image}
            alt={featuredContent?.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-crown-chakra/20" />
          
          {/* Premium Badge */}
          <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-2">
            <Icon name="Crown" size={16} />
            <span>Featured Masterclass</span>
          </div>
          
          {/* Stats Overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center justify-between bg-background/90 backdrop-blur-sm rounded-lg p-3">
              <div className="flex items-center space-x-4 text-sm">
                <span className="flex items-center space-x-1">
                  <Icon name="Users" size={14} className="text-primary" />
                  <span className="font-medium">{featuredContent?.enrolledStudents?.toLocaleString()}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Icon name="Star" size={14} className="text-solar-chakra" />
                  <span className="font-medium">{featuredContent?.rating}</span>
                </span>
              </div>
              <div className="flex items-center space-x-1 text-sm">
                <Icon name="Clock" size={14} className="text-muted-foreground" />
                <span>{featuredContent?.duration}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8 lg:p-10">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="Sparkles" size={20} className="text-primary" />
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Limited Time Offer
            </span>
          </div>

          <h2 className="font-playfair font-bold text-3xl lg:text-4xl text-foreground mb-4 leading-tight">
            {featuredContent?.title}
          </h2>

          <p className="text-muted-foreground mb-6 leading-relaxed">
            {featuredContent?.description?.split('\n')?.[0]}
          </p>

          {/* Highlights */}
          <div className="mb-6">
            <h3 className="font-playfair font-semibold text-lg text-foreground mb-3">
              What You'll Learn:
            </h3>
            <ul className="space-y-2">
              {featuredContent?.highlights?.slice(0, 3)?.map((highlight, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <Icon name="Check" size={16} className="text-heart-chakra mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pricing */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex items-center space-x-2">
              <span className="text-3xl font-bold text-foreground">${featuredContent?.currentPrice}</span>
              <span className="text-lg text-muted-foreground line-through">${featuredContent?.originalPrice}</span>
            </div>
            <div className="bg-error text-error-foreground px-2 py-1 rounded-full text-xs font-medium">
              67% OFF
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="default"
              className="bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90 golden-glow flex-1"
              iconName="Play"
              iconPosition="left"
            >
              Start Masterclass
            </Button>
            <Button
              variant="outline"
              iconName="BookOpen"
              iconPosition="left"
            >
              Preview Content
            </Button>
          </div>

          {/* Additional Info */}
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span className="flex items-center space-x-1">
                <Icon name="BookOpen" size={14} />
                <span>{featuredContent?.modules} Modules</span>
              </span>
              <span className="flex items-center space-x-1">
                <Icon name="Download" size={14} />
                <span>Lifetime Access</span>
              </span>
            </div>
            <div className="text-sm text-muted-foreground">
              by {featuredContent?.instructor}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedContent;