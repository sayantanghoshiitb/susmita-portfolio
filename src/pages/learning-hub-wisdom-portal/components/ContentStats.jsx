import React from 'react';
import Icon from '../../../components/AppIcon';

const ContentStats = () => {
  const stats = [
    {
      id: 1,
      icon: 'BookOpen',
      value: '150+',
      label: 'Articles & Guides',
      description: 'In-depth chakra wisdom',
      color: 'text-primary'
    },
    {
      id: 2,
      icon: 'Play',
      value: '75+',
      label: 'Video Teachings',
      description: 'Visual learning experiences',
      color: 'text-sacral-chakra'
    },
    {
      id: 3,
      icon: 'Headphones',
      value: '50+',
      label: 'Audio Meditations',
      description: 'Guided healing sessions',
      color: 'text-throat-chakra'
    },
    {
      id: 4,
      icon: 'Download',
      value: '25+',
      label: 'Free Resources',
      description: 'Downloadable tools',
      color: 'text-heart-chakra'
    },
    {
      id: 5,
      icon: 'Users',
      value: '5,000+',
      label: 'Active Learners',
      description: 'Growing community',
      color: 'text-solar-chakra'
    },
    {
      id: 6,
      icon: 'Clock',
      value: '200+',
      label: 'Hours of Content',
      description: 'Comprehensive learning',
      color: 'text-crown-chakra'
    }
  ];

  return (
    <div className="bg-card rounded-xl border border-border p-8 sacred-shadow">
      <div className="text-center mb-8">
        <h2 className="font-playfair font-bold text-3xl text-foreground mb-3">
          Your Wisdom Portal
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Access a comprehensive library of chakra healing resources designed to support your spiritual journey and personal transformation.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {stats?.map((stat) => (
          <div key={stat?.id} className="text-center group">
            <div className="relative mb-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary/10 to-crown-chakra/10 flex items-center justify-center group-hover:from-primary/20 group-hover:to-crown-chakra/20 transition-all duration-300">
                <Icon 
                  name={stat?.icon} 
                  size={24} 
                  className={`${stat?.color} group-hover:scale-110 transition-transform duration-300`}
                />
              </div>
            </div>
            
            <div className="space-y-1">
              <div className="font-playfair font-bold text-2xl text-foreground">
                {stat?.value}
              </div>
              <div className="font-inter font-semibold text-sm text-foreground">
                {stat?.label}
              </div>
              <div className="font-inter text-xs text-muted-foreground">
                {stat?.description}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Progress Indicator */}
      <div className="mt-8 pt-8 border-t border-border">
        <div className="flex items-center justify-between mb-3">
          <span className="font-inter font-medium text-sm text-foreground">
            Content Library Growth
          </span>
          <span className="font-inter font-medium text-sm text-primary">
            Updated Weekly
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div className="bg-gradient-to-r from-primary to-crown-chakra h-2 rounded-full w-4/5 relative">
            <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-crown-chakra rounded-full border-2 border-background"></div>
          </div>
        </div>
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>Launched 2023</span>
          <span>Growing Daily</span>
        </div>
      </div>
    </div>
  );
};

export default ContentStats;