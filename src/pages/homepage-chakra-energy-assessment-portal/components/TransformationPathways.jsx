import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const TransformationPathways = () => {
  const pathways = [
    {
      id: 1,
      name: "Chakra Foundation Journey",
      subtitle: "Build Your Energy Foundation",
      duration: "3 Months",
      sessions: "12 Sessions",
      chakraFocus: ["Root", "Sacral", "Solar Plexus"],
      price: "$2,997",
      originalPrice: "$3,500",
      popular: false,
      color: "from-root-chakra to-solar-chakra",
      icon: "Zap",
      description: `Perfect for beginners ready to establish energetic stability and personal power. We'll work through your foundational chakras to create lasting security, creativity, and confidence.`,
      features: [
        "Complete chakra assessment & personalized healing plan",
        "Weekly 1-on-1 coaching sessions (90 minutes each)",
        "Daily energy practices & meditation guidance",
        "Chakra balancing toolkit with crystals & affirmations",
        "24/7 text support for breakthrough moments",
        "Monthly group healing circles with other students"
      ],
      results: [
        "Unshakeable confidence in decision-making",
        "Financial security and abundance mindset",
        "Creative flow and passionate living",
        "Strong personal boundaries"
      ],
      testimonial: {
        name: "Lisa Chen",
        text: "This program gave me the foundation I never had. I went from anxiety-ridden to absolutely confident in just 3 months."
      }
    },
    {
      id: 2,
      name: "Heart-Centered Leadership",
      subtitle: "Lead with Love & Authenticity",
      duration: "6 Months",
      sessions: "24 Sessions",
      chakraFocus: ["Heart", "Throat", "Third Eye"],
      price: "$5,997",
      originalPrice: "$7,200",
      popular: true,
      color: "from-heart-chakra to-third-eye-chakra",
      icon: "Heart",
      description: `For leaders and entrepreneurs ready to transform their relationships and communication. Heal your heart, speak your truth, and lead with intuitive wisdom.`,
      features: [
        "Bi-weekly intensive coaching sessions (2 hours each)",
        "Heart chakra healing & relationship transformation",
        "Authentic communication & leadership training",
        "Intuitive development & third eye activation",
        "Business energy alignment for conscious entrepreneurs",
        "VIP text & email support with 24-hour response",
        "Quarterly in-person or virtual retreat experiences",
        "Access to exclusive leadership community"
      ],
      results: [
        "Magnetic leadership presence",
        "Healed relationships & deeper connections",
        "Clear intuitive guidance in business decisions",
        "Authentic self-expression without fear"
      ],
      testimonial: {
        name: "David Martinez",
        text: "My team, my family, and my clients all noticed the shift. I'm leading from my heart now, and the results speak for themselves."
      }
    },
    {
      id: 3,
      name: "Spiritual Mastery Intensive",subtitle: "Awaken Your Highest Self",duration: "12 Months",sessions: "48 Sessions",
      chakraFocus: ["All 7 Chakras", "Advanced Energy Work"],
      price: "$11,997",originalPrice: "$15,000",popular: false,color: "from-primary to-crown-chakra",icon: "Crown",
      description: `The complete transformation journey for those ready to embody their highest potential. Master all seven chakras and step into your role as a conscious leader and healer.`,
      features: [
        "Weekly intensive sessions (2.5 hours each)","Complete chakra mastery & energy healing certification","Advanced spiritual practices & meditation techniques","Shadow work & deep trauma healing","Psychic development & intuitive gifts activation","Business mentorship for spiritual entrepreneurs","Unlimited support via private Slack channel","Quarterly luxury retreat experiences","Certification to teach chakra healing to others","Lifetime access to all program materials"
      ],
      results: [
        "Complete energetic mastery & spiritual awakening","Ability to heal and guide others","Aligned business success & financial abundance","Deep inner peace & unshakeable confidence"
      ],
      testimonial: {
        name: "Dr. Priya Sharma",text: "This program didn't just change my life - it awakened my soul's purpose. I'm now helping others heal while living my most authentic life."
      }
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Your{' '}
            <span className="bg-gradient-to-r from-primary to-crown-chakra bg-clip-text text-transparent">
              Transformation
            </span>{' '}
            Pathways
          </h2>
          <p className="font-inter text-lg text-muted-foreground max-w-3xl mx-auto">
            Choose your journey to energetic mastery. Each pathway is designed to meet you where you are and guide you to where your soul wants to be.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {pathways?.map((pathway, index) => (
            <div
              key={pathway?.id}
              className={`relative bg-card rounded-2xl overflow-hidden sacred-shadow transition-all duration-300 hover:scale-105 ${
                pathway?.popular ? 'ring-2 ring-primary' : ''
              }`}
            >
              {/* Popular Badge */}
              {pathway?.popular && (
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium z-10">
                  Most Popular
                </div>
              )}

              {/* Header */}
              <div className={`bg-gradient-to-r ${pathway?.color} p-6 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                  <Icon name={pathway?.icon} size={128} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name={pathway?.icon} size={24} />
                    <span className="font-inter text-sm font-medium opacity-90">
                      {pathway?.duration} • {pathway?.sessions}
                    </span>
                  </div>
                  <h3 className="font-playfair text-2xl font-bold mb-1">
                    {pathway?.name}
                  </h3>
                  <p className="font-inter opacity-90">
                    {pathway?.subtitle}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Chakra Focus */}
                <div className="mb-4">
                  <h4 className="font-inter font-semibold text-foreground mb-2">
                    Chakra Focus:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {pathway?.chakraFocus?.map((chakra, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
                      >
                        {chakra}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <p className="font-inter text-muted-foreground mb-6 leading-relaxed">
                  {pathway?.description}
                </p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-inter font-semibold text-foreground mb-3">
                    What's Included:
                  </h4>
                  <ul className="space-y-2">
                    {pathway?.features?.slice(0, 4)?.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <Icon name="Check" size={16} className="text-success mt-1 flex-shrink-0" />
                        <span className="font-inter text-sm text-muted-foreground">
                          {feature}
                        </span>
                      </li>
                    ))}
                    {pathway?.features?.length > 4 && (
                      <li className="flex items-center space-x-2 text-primary">
                        <Icon name="Plus" size={16} />
                        <span className="font-inter text-sm font-medium">
                          +{pathway?.features?.length - 4} more benefits
                        </span>
                      </li>
                    )}
                  </ul>
                </div>

                {/* Results */}
                <div className="mb-6">
                  <h4 className="font-inter font-semibold text-foreground mb-3">
                    Expected Results:
                  </h4>
                  <ul className="space-y-1">
                    {pathway?.results?.map((result, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <Icon name="Sparkles" size={14} className="text-accent mt-1 flex-shrink-0" />
                        <span className="font-inter text-sm text-muted-foreground">
                          {result}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Testimonial */}
                <div className="bg-muted rounded-lg p-4 mb-6">
                  <p className="font-inter text-sm text-foreground italic mb-2">
                    "{pathway?.testimonial?.text}"
                  </p>
                  <p className="font-inter text-xs text-muted-foreground font-medium">
                    - {pathway?.testimonial?.name}
                  </p>
                </div>

                {/* Pricing */}
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <span className="font-playfair text-3xl font-bold text-foreground">
                      {pathway?.price}
                    </span>
                    <span className="font-inter text-lg text-muted-foreground line-through">
                      {pathway?.originalPrice}
                    </span>
                  </div>
                  <p className="font-inter text-sm text-muted-foreground">
                    Payment plans available
                  </p>
                </div>

                {/* CTA */}
                <Button
                  variant={pathway?.popular ? "default" : "outline"}
                  fullWidth
                  size="lg"
                  className={pathway?.popular ? 
                    "bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90 text-white" : "border-primary text-primary hover:bg-primary hover:text-white"
                  }
                  iconName="ArrowRight"
                  iconPosition="right"
                >
                  {pathway?.popular ? "Start Your Journey" : "Learn More"}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-crown-chakra/10 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="font-playfair text-2xl font-bold text-foreground mb-4">
              Not Sure Which Path Is Right for You?
            </h3>
            <p className="font-inter text-muted-foreground mb-6 max-w-2xl mx-auto">
              Book a free 30-minute discovery call where we'll assess your current energy state and recommend the perfect transformation pathway for your unique journey.
            </p>
            <Button
              variant="default"
              size="lg"
              className="bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90 text-white"
              iconName="Calendar"
              iconPosition="left"
            >
              Book Free Discovery Call
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransformationPathways;