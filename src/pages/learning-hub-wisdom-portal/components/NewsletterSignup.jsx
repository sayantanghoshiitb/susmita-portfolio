import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true);
      setIsLoading(false);
      setEmail('');
    }, 1500);
  };

  const benefits = [
    {
      icon: 'Mail',
      title: 'Weekly Chakra Insights',
      description: 'Receive personalized chakra healing tips and spiritual guidance directly to your inbox.'
    },
    {
      icon: 'Gift',
      title: 'Exclusive Free Resources',
      description: 'Access subscriber-only meditation guides, chakra assessment tools, and healing worksheets.'
    },
    {
      icon: 'Calendar',
      title: 'Early Access to Events',
      description: 'Be the first to know about webinars, workshops, and special healing sessions.'
    },
    {
      icon: 'Star',
      title: 'Premium Content Previews',
      description: 'Get sneak peeks of upcoming courses and exclusive discounts on premium offerings.'
    }
  ];

  if (isSubscribed) {
    return (
      <div className="bg-gradient-to-br from-heart-chakra/10 via-primary/5 to-crown-chakra/10 rounded-2xl border border-heart-chakra/20 p-8 text-center sacred-shadow">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-heart-chakra/20 flex items-center justify-center">
          <Icon name="Check" size={32} className="text-heart-chakra" />
        </div>
        <h3 className="font-playfair font-bold text-2xl text-foreground mb-3">
          Welcome to the Chakra Family! 🙏
        </h3>
        <p className="text-muted-foreground mb-6">
          Your spiritual journey just got more powerful. Check your email for your welcome gift - a complete chakra assessment guide to start your transformation today.
        </p>
        <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
          <span className="flex items-center space-x-2">
            <Icon name="Mail" size={16} className="text-primary" />
            <span>Weekly insights coming your way</span>
          </span>
          <span className="flex items-center space-x-2">
            <Icon name="Gift" size={16} className="text-heart-chakra" />
            <span>Free resources unlocked</span>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-primary/5 via-crown-chakra/5 to-heart-chakra/5 rounded-2xl border border-primary/20 overflow-hidden sacred-shadow">
      <div className="p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center chakra-wheel-rotate">
            <Icon name="Sparkles" size={24} className="text-white" />
          </div>
          <h2 className="font-playfair font-bold text-3xl text-foreground mb-3">
            Join the Chakra Wisdom Circle
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Receive weekly spiritual insights, exclusive healing resources, and early access to transformational content.
          </p>
        </div>

        {/* Newsletter Form */}
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="flex-1">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e?.target?.value)}
                required
                className="w-full"
              />
            </div>
            <Button
              type="submit"
              variant="default"
              loading={isLoading}
              className="bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90 golden-glow"
              iconName="Send"
              iconPosition="right"
            >
              {isLoading ? 'Joining...' : 'Join Circle'}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-3">
            No spam, ever. Unsubscribe anytime with one click.
          </p>
        </form>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {benefits?.map((benefit, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-full bg-background/50 flex items-center justify-center flex-shrink-0">
                <Icon name={benefit?.icon} size={18} className="text-primary" />
              </div>
              <div>
                <h4 className="font-inter font-semibold text-sm text-foreground mb-1">
                  {benefit?.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {benefit?.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="flex items-center justify-center space-x-8 mt-8 pt-6 border-t border-border">
          <div className="text-center">
            <div className="font-playfair font-bold text-lg text-foreground">5,000+</div>
            <div className="text-xs text-muted-foreground">Subscribers</div>
          </div>
          <div className="text-center">
            <div className="font-playfair font-bold text-lg text-foreground">4.9★</div>
            <div className="text-xs text-muted-foreground">Rating</div>
          </div>
          <div className="text-center">
            <div className="font-playfair font-bold text-lg text-foreground">Weekly</div>
            <div className="text-xs text-muted-foreground">Updates</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterSignup;