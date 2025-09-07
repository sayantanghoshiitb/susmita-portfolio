import React from 'react';
import Icon from '../../../components/AppIcon';

const MethodologySection = () => {
  const transformationSteps = [
    {
      id: 1,
      chakra: "root-chakra",
      title: "Ground & Assess",
      description: "We start by creating safety and assessing your current energy state across all seven chakras.",
      icon: "Anchor",
      color: "from-root-chakra to-root-chakra/80"
    },
    {
      id: 2,
      chakra: "sacral-chakra",
      title: "Awaken Creativity",
      description: "Unlock your creative life force energy and reconnect with your passion and joy.",
      icon: "Palette",
      color: "from-sacral-chakra to-sacral-chakra/80"
    },
    {
      id: 3,
      chakra: "solar-chakra",
      title: "Reclaim Power",
      description: "Build authentic confidence and personal power from within, not from external validation.",
      icon: "Zap",
      color: "from-solar-chakra to-solar-chakra/80"
    },
    {
      id: 4,
      chakra: "heart-chakra",
      title: "Open Heart",
      description: "Heal relationship patterns and open to giving and receiving love authentically.",
      icon: "Heart",
      color: "from-heart-chakra to-heart-chakra/80"
    },
    {
      id: 5,
      chakra: "throat-chakra",
      title: "Speak Truth",
      description: "Find your authentic voice and learn to communicate your truth with confidence.",
      icon: "MessageCircle",
      color: "from-throat-chakra to-throat-chakra/80"
    },
    {
      id: 6,
      chakra: "third-eye-chakra",
      title: "Develop Intuition",
      description: "Strengthen your inner knowing and learn to trust your intuitive guidance system.",
      icon: "Eye",
      color: "from-third-eye-chakra to-third-eye-chakra/80"
    },
    {
      id: 7,
      chakra: "crown-chakra",
      title: "Live Purpose",
      description: "Connect with your highest purpose and live in alignment with your soul\'s calling.",
      icon: "Crown",
      color: "from-crown-chakra to-crown-chakra/80"
    }
  ];

  const principles = [
    {
      title: "Ancient Wisdom Meets Modern Psychology",
      description: "I combine 5,000-year-old chakra healing principles with evidence-based coaching techniques and modern neuroscience.",
      icon: "BookOpen"
    },
    {
      title: "Holistic Energy Approach",
      description: "We address not just symptoms but root energy blocks that create patterns in relationships, career, and personal fulfillment.",
      icon: "Compass"
    },
    {
      title: "Intuitive Guidance System",
      description: "My intuitive abilities help identify energy blocks and healing pathways that traditional coaching might miss.",
      icon: "Sparkles"
    },
    {
      title: "Practical Spiritual Tools",
      description: "You'll receive actionable practices - meditations, energy exercises, and daily rituals that create lasting transformation.",
      icon: "Tool"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-card to-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center">
              <Icon name="Compass" size={16} color="white" />
            </div>
            <span className="font-inter text-sm font-medium text-primary uppercase tracking-wider">
              My Methodology
            </span>
          </div>
          <h2 className="font-playfair text-3xl lg:text-5xl font-bold text-foreground mb-4">
            The 7-Step Chakra
            <span className="block text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
              Transformation Process
            </span>
          </h2>
          <p className="font-inter text-lg text-muted-foreground max-w-3xl mx-auto">
            My unique approach combines ancient chakra wisdom with modern psychology, creating a systematic path to heal your energy and transform your life from the inside out.
          </p>
        </div>

        {/* Transformation Steps */}
        <div className="mb-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {transformationSteps?.map((step, index) => (
              <div key={step?.id} className="relative group">
                <div className="bg-card p-6 rounded-xl border border-border sacred-shadow hover:shadow-lg transition-all duration-300 h-full">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${step?.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon name={step?.icon} size={20} color="white" />
                    </div>
                    <span className="font-inter text-sm font-bold text-primary">Step {step?.id}</span>
                  </div>
                  <h3 className="font-playfair text-lg font-bold text-foreground mb-3">{step?.title}</h3>
                  <p className="font-inter text-sm text-muted-foreground leading-relaxed">
                    {step?.description}
                  </p>
                </div>
                
                {/* Connection Line */}
                {index < transformationSteps?.length - 1 && (
                  <div className="hidden xl:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-primary/50 to-transparent transform -translate-y-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Core Principles */}
        <div className="bg-gradient-to-br from-primary/5 to-crown-chakra/5 rounded-2xl p-8 lg:p-12">
          <div className="text-center mb-12">
            <h3 className="font-playfair text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Core Principles of My Approach
            </h3>
            <p className="font-inter text-muted-foreground max-w-2xl mx-auto">
              What makes my methodology unique and why it creates lasting transformation where other approaches fall short.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {principles?.map((principle, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center">
                  <Icon name={principle?.icon} size={20} color="white" />
                </div>
                <div>
                  <h4 className="font-playfair text-lg font-bold text-foreground mb-2">
                    {principle?.title}
                  </h4>
                  <p className="font-inter text-sm text-muted-foreground leading-relaxed">
                    {principle?.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Results Preview */}
        <div className="mt-16 text-center">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
                500+
              </div>
              <p className="font-inter text-sm text-muted-foreground">Lives Transformed</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
                95%
              </div>
              <p className="font-inter text-sm text-muted-foreground">Client Satisfaction</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
                8 Years
              </div>
              <p className="font-inter text-sm text-muted-foreground">Healing Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;