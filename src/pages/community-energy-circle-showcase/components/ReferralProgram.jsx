import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReferralProgram = () => {
  const [selectedTier, setSelectedTier] = useState('ambassador');

  const referralTiers = [
    {
      id: 'ambassador',
      name: 'Energy Ambassador',
      minReferrals: 1,
      maxReferrals: 4,
      commission: '20%',
      benefits: [
        '20% commission on successful referrals',
        'Exclusive Ambassador resources',
        'Monthly group mentoring calls',
        'Digital referral tracking dashboard'
      ],
      color: 'from-blue-500 to-blue-600',
      icon: 'Users'
    },
    {
      id: 'advocate',
      name: 'Transformation Advocate',
      minReferrals: 5,
      maxReferrals: 9,
      commission: '25%',
      benefits: [
        '25% commission on successful referrals',
        'Priority access to new programs',
        'Bi-weekly 1:1 mentor sessions',
        'Advanced marketing materials',
        'Advocate-only retreat discounts'
      ],
      color: 'from-green-500 to-green-600',
      icon: 'Heart'
    },
    {
      id: 'guardian',
      name: 'Circle Guardian',
      minReferrals: 10,
      maxReferrals: 19,
      commission: '30%',
      benefits: [
        '30% commission on successful referrals',
        'Co-creation opportunities',
        'Weekly strategy sessions',
        'Custom referral landing pages',
        'Guardian retreat experiences',
        'Profit-sharing on programs you helped develop'
      ],
      color: 'from-purple-500 to-purple-600',
      icon: 'Shield'
    },
    {
      id: 'master',
      name: 'Master Guide',
      minReferrals: 20,
      maxReferrals: null,
      commission: '35%',
      benefits: [
        '35% commission on successful referrals',
        'Partnership in program development',
        'Personal branding support',
        'Speaking opportunities at events',
        'Master Guide certification',
        'Annual profit-sharing bonus',
        'Direct access to Neha for collaboration'
      ],
      color: 'from-gold-500 to-gold-600',
      icon: 'Crown'
    }
  ];

  const referralProcess = [
    {
      step: 1,
      title: 'Share Your Story',
      description: 'Share your authentic transformation experience with your network',
      icon: 'MessageCircle',
      details: 'Use your personal story, social media, or direct conversations to share how chakra healing transformed your life.'
    },
    {
      step: 2,
      title: 'Connect & Support',
      description: 'Introduce interested friends to our community and programs',
      icon: 'UserPlus',
      details: 'Provide your unique referral link or code. Offer support and answer questions about the journey.'
    },
    {
      step: 3,
      title: 'Guide Their Journey',
      description: 'Support your referrals through their initial steps and enrollment',
      icon: 'Compass',
      details: 'Help them choose the right program, join discovery calls, and feel welcomed into our community.'
    },
    {
      step: 4,
      title: 'Celebrate Together',
      description: 'Earn rewards and celebrate their transformation milestones',
      icon: 'Trophy',
      details: 'Receive commission payments and celebrate as your referrals achieve breakthroughs and transformations.'
    }
  ];

  const successStories = [
    {
      name: 'Maria Santos',
      title: 'Circle Guardian',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      referrals: 15,
      earnings: '$12,500',
      story: 'Sharing my chakra healing journey has been so natural. When friends saw my transformation, they wanted to experience it too!',
      timeframe: '8 months'
    },
    {
      name: 'David Wilson',
      title: 'Transformation Advocate', 
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
      referrals: 8,
      earnings: '$6,200',
      story: 'After my own heart chakra healing, I felt called to help other men open their hearts. The referral program made it possible.',
      timeframe: '6 months'
    },
    {
      name: 'Sarah Chen',
      title: 'Master Guide',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      referrals: 28,
      earnings: '$22,400',
      story: 'What started as sharing with a few friends became a mission to help entrepreneurs find their spiritual foundation.',
      timeframe: '12 months'
    }
  ];

  const referralResources = [
    {
      type: 'Social Media Kit',
      description: 'Ready-to-share posts, stories, and graphics',
      icon: 'Instagram',
      included: ['10 Instagram post templates', 'Story highlights covers', 'Facebook post variations', 'LinkedIn professional posts']
    },
    {
      type: 'Email Templates',
      description: 'Professional email sequences for outreach',
      icon: 'Mail',
      included: ['Introduction email templates', 'Follow-up sequences', 'Program explanation guides', 'Testimonial sharing formats']
    },
    {
      type: 'Video Resources',
      description: 'Testimonial and explanation videos',
      icon: 'Play',
      included: ['Your transformation story video', 'Program overview videos', 'FAQ explanation clips', 'Success celebration videos']
    },
    {
      type: 'Training Materials',
      description: 'Learn effective referral techniques',
      icon: 'BookOpen',
      included: ['Referral conversation guide', 'Objection handling scripts', 'Spiritual selling principles', 'Community building strategies']
    }
  ];

  const getSelectedTierData = () => {
    return referralTiers?.find(tier => tier?.id === selectedTier) || referralTiers?.[0];
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary to-crown-chakra text-white text-sm font-inter font-medium mb-6">
            <Icon name="Gift" size={16} className="mr-2" />
            Referral Program
          </div>
          
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Share the Gift of Transformation
          </h2>
          
          <p className="text-muted-foreground font-inter text-xl max-w-2xl mx-auto">
            Your transformation story has power to heal others. Join our referral program 
            and earn while helping souls discover their path to chakra alignment.
          </p>
        </div>

        {/* Referral Tiers */}
        <div className="mb-16">
          <h3 className="font-playfair text-2xl font-bold text-foreground text-center mb-8">
            Choose Your Path
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {referralTiers?.map((tier) => (
              <div
                key={tier?.id}
                onClick={() => setSelectedTier(tier?.id)}
                className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 border-2 ${
                  selectedTier === tier?.id
                    ? 'border-primary bg-primary/5 shadow-2xl'
                    : 'border-border bg-card hover:border-primary/50 shadow-lg'
                }`}
              >
                <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${tier?.color} flex items-center justify-center mb-4`}>
                  <Icon name={tier?.icon} size={20} color="white" />
                </div>
                
                <h4 className="font-playfair text-lg font-semibold text-foreground mb-2">
                  {tier?.name}
                </h4>
                
                <div className="text-sm text-muted-foreground mb-3">
                  {tier?.minReferrals}{tier?.maxReferrals ? `-${tier?.maxReferrals}` : '+'} referrals
                </div>
                
                <div className="text-2xl font-bold text-primary mb-4 font-playfair">
                  {tier?.commission}
                </div>
                
                <ul className="space-y-2">
                  {tier?.benefits?.slice(0, 3)?.map((benefit, index) => (
                    <li key={index} className="flex items-start space-x-2 text-xs text-muted-foreground">
                      <Icon name="Check" size={12} className="text-primary mt-0.5 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                  {tier?.benefits?.length > 3 && (
                    <li className="text-xs text-primary">+{tier?.benefits?.length - 3} more benefits</li>
                  )}
                </ul>
              </div>
            ))}
          </div>

          {/* Selected Tier Details */}
          <div className="bg-card rounded-2xl p-8 sacred-shadow">
            <div className="text-center mb-6">
              <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${getSelectedTierData()?.color} flex items-center justify-center mx-auto mb-4`}>
                <Icon name={getSelectedTierData()?.icon} size={24} color="white" />
              </div>
              <h4 className="font-playfair text-2xl font-bold text-foreground mb-2">
                {getSelectedTierData()?.name}
              </h4>
              <p className="text-muted-foreground font-inter">
                Complete benefits and requirements for this tier level
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h5 className="font-inter font-semibold text-foreground mb-4">All Benefits Include:</h5>
                <ul className="space-y-3">
                  {getSelectedTierData()?.benefits?.map((benefit, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <Icon name="Check" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground font-inter text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="space-y-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-foreground mb-1 font-playfair">
                    {getSelectedTierData()?.commission}
                  </div>
                  <div className="text-sm text-muted-foreground">Commission Rate</div>
                </div>
                
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-foreground mb-1 font-playfair">
                    {getSelectedTierData()?.minReferrals}{getSelectedTierData()?.maxReferrals ? `-${getSelectedTierData()?.maxReferrals}` : '+'}
                  </div>
                  <div className="text-sm text-muted-foreground">Required Referrals</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Referral Process */}
        <div className="mb-16">
          <h3 className="font-playfair text-2xl font-bold text-foreground text-center mb-12">
            How It Works
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {referralProcess?.map((process) => (
              <div key={process.step} className="text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center mx-auto">
                    <Icon name={process.icon} size={24} color="white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {process.step}
                  </div>
                </div>
                
                <h4 className="font-playfair text-lg font-semibold text-foreground mb-3">
                  {process.title}
                </h4>
                
                <p className="text-muted-foreground font-inter text-sm mb-4">
                  {process.description}
                </p>
                
                <p className="text-xs text-muted-foreground">
                  {process.details}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-16">
          <h3 className="font-playfair text-2xl font-bold text-foreground text-center mb-12">
            Referral Success Stories
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {successStories?.map((story, index) => (
              <div key={index} className="bg-card rounded-2xl p-6 sacred-shadow text-center">
                <img
                  src={story?.image}
                  alt={story?.name}
                  className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
                />
                
                <h4 className="font-playfair text-lg font-semibold text-foreground mb-1">
                  {story?.name}
                </h4>
                
                <div className="text-sm text-primary mb-4 font-medium">
                  {story?.title}
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-xl font-bold text-foreground font-playfair">
                      {story?.referrals}
                    </div>
                    <div className="text-xs text-muted-foreground">Referrals</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-secondary font-playfair">
                      {story?.earnings}
                    </div>
                    <div className="text-xs text-muted-foreground">Earned</div>
                  </div>
                </div>
                
                <blockquote className="text-sm text-muted-foreground italic mb-4">
                  "{story?.story}"
                </blockquote>
                
                <div className="text-xs text-muted-foreground">
                  In {story?.timeframe}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Referral Resources */}
        <div className="mb-16">
          <h3 className="font-playfair text-2xl font-bold text-foreground text-center mb-8">
            Resources & Support
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {referralResources?.map((resource, index) => (
              <div key={index} className="bg-card rounded-xl p-6 sacred-shadow">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center mb-4">
                  <Icon name={resource?.icon} size={20} color="white" />
                </div>
                
                <h4 className="font-inter font-semibold text-foreground mb-2">
                  {resource?.type}
                </h4>
                
                <p className="text-sm text-muted-foreground mb-4">
                  {resource?.description}
                </p>
                
                <ul className="space-y-1">
                  {resource?.included?.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <Icon name="Check" size={10} className="text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-br from-primary via-secondary to-crown-chakra rounded-2xl p-8 text-white text-center">
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
            <Icon name="Users" size={32} color="white" />
          </div>
          
          <h3 className="font-playfair text-3xl font-bold mb-4">
            Ready to Share Your Transformation?
          </h3>
          
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of souls who are earning while sharing the gift of chakra healing. 
            Your authentic story has the power to transform lives.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <Button
              variant="secondary"
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
              iconName="UserPlus"
              iconPosition="left"
            >
              Join Referral Program
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white/10"
              iconName="Info"
              iconPosition="left"
            >
              Learn More
            </Button>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm opacity-80">
            <div className="flex items-center space-x-2">
              <Icon name="DollarSign" size={16} />
              <span>Earn up to 35% commission</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Heart" size={16} />
              <span>Help souls heal & grow</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={16} />
              <span>Build meaningful community</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReferralProgram;