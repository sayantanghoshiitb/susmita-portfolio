import React from 'react';
import Icon from '../../../components/AppIcon';

const TransformationMetrics = () => {
  const metrics = [
    {
      number: "500+",
      label: "Lives Transformed",
      description: "Clients who've experienced profound chakra healing and life transformation",
      icon: "Users",
      color: "from-heart-chakra to-throat-chakra"
    },
    {
      number: "95%",
      label: "Success Rate",
      description: "Clients report significant positive changes within 90 days of working together",
      icon: "TrendingUp",
      color: "from-solar-chakra to-heart-chakra"
    },
    {
      number: "2,500+",
      label: "Coaching Hours",
      description: "One-on-one sessions helping individuals heal their energy and reclaim their power",
      icon: "Clock",
      color: "from-primary to-crown-chakra"
    },
    {
      number: "8",
      label: "Years Experience",
      description: "Dedicated to mastering chakra healing and helping others transform their lives",
      icon: "Award",
      color: "from-third-eye-chakra to-crown-chakra"
    }
  ];

  const beforeAfterStates = [
    {
      category: "Energy Levels",
      before: "Exhausted, burned out, running on empty",
      after: "Vibrant, energized, sustainable vitality",
      icon: "Battery",
      improvement: "+85%"
    },
    {
      category: "Confidence",
      before: "Self-doubt, imposter syndrome, seeking validation",
      after: "Authentic confidence, inner knowing, self-trust",
      icon: "Shield",
      improvement: "+92%"
    },
    {
      category: "Relationships",
      before: "Codependent, people-pleasing, boundary issues",
      after: "Healthy boundaries, authentic connections, self-love",
      icon: "Heart",
      improvement: "+78%"
    },
    {
      category: "Purpose Clarity",
      before: "Lost, unfulfilled, going through motions",
      after: "Clear direction, aligned actions, meaningful work",
      icon: "Compass",
      improvement: "+88%"
    },
    {
      category: "Stress Management",
      before: "Overwhelmed, anxious, reactive patterns",
      after: "Calm presence, emotional regulation, inner peace",
      icon: "Brain",
      improvement: "+90%"
    },
    {
      category: "Spiritual Connection",
      before: "Disconnected, materialistic, spiritually empty",
      after: "Deep connection, intuitive guidance, soul alignment",
      icon: "Sparkles",
      improvement: "+95%"
    }
  ];

  const clientJourneyStats = [
    {
      phase: "Week 1-2",
      title: "Initial Assessment",
      description: "Chakra evaluation and energy mapping",
      percentage: 100
    },
    {
      phase: "Week 3-6",
      title: "Foundation Building",
      description: "Root and sacral chakra healing work",
      percentage: 85
    },
    {
      phase: "Week 7-10",
      title: "Power Reclamation",
      description: "Solar plexus and heart chakra activation",
      percentage: 78
    },
    {
      phase: "Week 11-14",
      title: "Voice & Intuition",
      description: "Throat and third eye chakra opening",
      percentage: 92
    },
    {
      phase: "Week 15-16",
      title: "Integration",
      description: "Crown chakra connection and life integration",
      percentage: 95
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-muted to-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center">
              <Icon name="BarChart3" size={16} color="white" />
            </div>
            <span className="font-inter text-sm font-medium text-primary uppercase tracking-wider">
              Transformation Metrics
            </span>
          </div>
          <h2 className="font-playfair text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Real Results from
            <span className="block text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
              Real People
            </span>
          </h2>
          <p className="font-inter text-lg text-muted-foreground max-w-3xl mx-auto">
            These aren't just feel-good stories - they're measurable transformations tracked across hundreds of client journeys over 8 years of chakra healing practice.
          </p>
        </div>

        {/* Main Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {metrics?.map((metric, index) => (
            <div key={index} className="text-center group">
              <div className="bg-card p-8 rounded-xl border border-border sacred-shadow hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${metric?.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon name={metric?.icon} size={24} color="white" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text mb-2">
                  {metric?.number}
                </div>
                <h3 className="font-playfair text-lg font-bold text-foreground mb-2">
                  {metric?.label}
                </h3>
                <p className="font-inter text-sm text-muted-foreground leading-relaxed">
                  {metric?.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Before/After States */}
        <div className="mb-20">
          <h3 className="font-playfair text-2xl lg:text-3xl font-bold text-foreground text-center mb-12">
            Typical Client Transformation Journey
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {beforeAfterStates?.map((state, index) => (
              <div key={index} className="bg-card p-6 rounded-xl border border-border sacred-shadow hover:shadow-lg transition-all duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center">
                    <Icon name={state?.icon} size={16} color="white" />
                  </div>
                  <div>
                    <h4 className="font-playfair text-lg font-bold text-foreground">
                      {state?.category}
                    </h4>
                    <span className="font-inter text-sm font-medium text-success">
                      {state?.improvement} improvement
                    </span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="font-inter text-xs font-medium text-error uppercase tracking-wider mb-1">
                      Before
                    </p>
                    <p className="font-inter text-sm text-muted-foreground">
                      {state?.before}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-center">
                    <Icon name="ArrowDown" size={16} className="text-primary" />
                  </div>
                  
                  <div>
                    <p className="font-inter text-xs font-medium text-success uppercase tracking-wider mb-1">
                      After
                    </p>
                    <p className="font-inter text-sm text-foreground font-medium">
                      {state?.after}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Journey Timeline */}
        <div className="bg-gradient-to-br from-primary/5 to-crown-chakra/5 rounded-2xl p-8 lg:p-12">
          <h3 className="font-playfair text-2xl lg:text-3xl font-bold text-foreground text-center mb-12">
            Typical 16-Week Transformation Timeline
          </h3>
          
          <div className="space-y-6">
            {clientJourneyStats?.map((phase, index) => (
              <div key={index} className="flex items-center space-x-6">
                <div className="flex-shrink-0 w-20 text-center">
                  <span className="font-inter text-sm font-medium text-primary">
                    {phase?.phase}
                  </span>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-playfair text-lg font-bold text-foreground">
                      {phase?.title}
                    </h4>
                    <span className="font-inter text-sm font-medium text-primary">
                      {phase?.percentage}% completion rate
                    </span>
                  </div>
                  
                  <p className="font-inter text-sm text-muted-foreground mb-3">
                    {phase?.description}
                  </p>
                  
                  <div className="w-full bg-border rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-primary to-crown-chakra h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${phase?.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <p className="font-inter text-sm text-muted-foreground mb-4">
              Average client satisfaction score across all phases
            </p>
            <div className="text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
              9.7/10
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-card p-8 rounded-xl border border-border sacred-shadow">
            <h3 className="font-playfair text-2xl font-bold text-foreground mb-4">
              Ready to Become the Next Success Story?
            </h3>
            <p className="font-inter text-muted-foreground mb-6 max-w-2xl mx-auto">
              These transformations are possible because chakra healing addresses the root energy blocks that create all life challenges. Your breakthrough is waiting.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="flex items-center justify-center space-x-2 bg-gradient-to-r from-primary to-crown-chakra text-white px-8 py-3 rounded-lg hover:shadow-lg transition-all duration-300 golden-glow">
                <Icon name="Calendar" size={20} />
                <span className="font-inter font-medium">Book Free Discovery Call</span>
              </button>
              <button className="flex items-center justify-center space-x-2 border border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary/5 transition-all duration-300">
                <Icon name="Download" size={20} />
                <span className="font-inter font-medium">Free Chakra Assessment</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransformationMetrics;