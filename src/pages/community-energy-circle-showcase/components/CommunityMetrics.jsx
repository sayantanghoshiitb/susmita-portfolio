import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const CommunityMetrics = () => {
  const [animatedStats, setAnimatedStats] = useState({
    lives: 0,
    hours: 0,
    countries: 0,
    satisfaction: 0
  });

  const finalStats = {
    lives: 2500,
    hours: 15000,
    countries: 45,
    satisfaction: 98
  };

  const metrics = [
    {
      key: 'lives',
      icon: 'Users',
      label: 'Lives Transformed',
      value: animatedStats?.lives,
      suffix: '+',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      description: 'Clients who have experienced profound transformation through our chakra healing programs'
    },
    {
      key: 'hours',
      icon: 'Clock',
      label: 'Coaching Hours Delivered',
      value: animatedStats?.hours,
      suffix: '+',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      description: 'One-on-one and group coaching sessions creating lasting change and growth'
    },
    {
      key: 'countries',
      icon: 'Globe',
      label: 'Global Reach',
      value: animatedStats?.countries,
      suffix: ' Countries',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      description: 'Spanning continents, our community connects souls from around the world'
    },
    {
      key: 'satisfaction',
      icon: 'Heart',
      label: 'Client Satisfaction',
      value: animatedStats?.satisfaction,
      suffix: '%',
      color: 'text-crown-chakra',
      bgColor: 'bg-crown-chakra/10',
      description: 'Based on post-program surveys and long-term follow-up assessments'
    }
  ];

  const additionalMetrics = [
    {
      icon: 'Award',
      label: 'Success Rate',
      value: '95%',
      description: 'Clients achieving their primary transformation goals'
    },
    {
      icon: 'Repeat',
      label: 'Return Clients',
      value: '89%',
      description: 'Clients who continue their journey with advanced programs'
    },
    {
      icon: 'Star',
      label: 'Average Rating',
      value: '4.9/5',
      description: 'Across all programs and coaching experiences'
    },
    {
      icon: 'TrendingUp',
      label: 'Growth Rate',
      value: '300%',
      description: 'Community growth in the past year'
    }
  ];

  useEffect(() => {
    const animationDuration = 2000;
    const steps = 60;
    const stepDuration = animationDuration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setAnimatedStats({
        lives: Math.floor(finalStats?.lives * progress),
        hours: Math.floor(finalStats?.hours * progress),
        countries: Math.floor(finalStats?.countries * progress),
        satisfaction: Math.floor(finalStats?.satisfaction * progress)
      });

      if (step >= steps) {
        clearInterval(timer);
        setAnimatedStats(finalStats);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary to-crown-chakra text-white text-sm font-inter font-medium mb-6">
            <Icon name="BarChart3" size={16} className="mr-2" />
            Community Impact
          </div>
          
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Transformation by the Numbers
          </h2>
          
          <p className="text-muted-foreground font-inter text-xl max-w-2xl mx-auto">
            Real metrics that showcase the profound impact of our spiritual community 
            and the collective power of chakra alignment.
          </p>
        </div>

        {/* Main Metrics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {metrics?.map((metric) => (
            <div key={metric?.key} className="group">
              <div className="bg-card rounded-2xl p-8 sacred-shadow hover:shadow-2xl transition-all duration-500 relative overflow-hidden h-full">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-4 right-4">
                    <Icon name={metric?.icon} size={48} className={metric?.color} />
                  </div>
                </div>

                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl ${metric?.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon name={metric?.icon} size={28} className={metric?.color} />
                </div>

                {/* Metric Value */}
                <div className="mb-4">
                  <div className={`text-4xl font-bold font-playfair ${metric?.color} mb-2`}>
                    {metric?.value?.toLocaleString()}{metric?.suffix}
                  </div>
                  <h3 className="font-inter font-semibold text-lg text-foreground">
                    {metric?.label}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground font-inter leading-relaxed">
                  {metric?.description}
                </p>

                {/* Hover Effect */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-crown-chakra transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Metrics */}
        <div className="bg-card rounded-2xl p-8 sacred-shadow">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalMetrics?.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center mx-auto mb-4">
                  <Icon name={metric?.icon} size={20} color="white" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-2 font-playfair">
                  {metric?.value}
                </div>
                <div className="font-inter font-semibold text-foreground mb-2">
                  {metric?.label}
                </div>
                <p className="text-sm text-muted-foreground font-inter">
                  {metric?.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground font-inter">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={16} className="text-primary" />
              <span>Verified Results</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Award" size={16} className="text-secondary" />
              <span>Certified Programs</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Heart" size={16} className="text-accent" />
              <span>Ethical Practice</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Lock" size={16} className="text-crown-chakra" />
              <span>Privacy Protected</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityMetrics;