import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SessionTypeCard = ({ session, onSelect, isPopular = false }) => {
  const getChakraColor = (type) => {
    const colors = {
      'Discovery Call': 'from-root-chakra to-root-chakra/80',
      'Chakra Assessment': 'from-sacral-chakra to-sacral-chakra/80',
      'VIP Transformation': 'from-solar-chakra to-solar-chakra/80',
      'Group Coaching': 'from-heart-chakra to-heart-chakra/80'
    };
    return colors?.[type] || 'from-primary to-primary/80';
  };

  const getChakraIcon = (type) => {
    const icons = {
      'Discovery Call': 'Phone',
      'Chakra Assessment': 'Compass',
      'VIP Transformation': 'Crown',
      'Group Coaching': 'Users'
    };
    return icons?.[type] || 'Calendar';
  };

  return (
    <div className={`relative bg-card rounded-xl p-6 border-2 transition-all duration-300 hover:shadow-sacred hover:border-primary/30 ${
      isPopular ? 'border-accent ring-2 ring-accent/20' : 'border-border'
    }`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-gradient-to-r from-accent to-solar-chakra text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
            Most Popular
          </span>
        </div>
      )}
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${getChakraColor(session?.type)} flex items-center justify-center`}>
          <Icon name={getChakraIcon(session?.type)} size={24} color="white" />
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-foreground">{session?.price}</div>
          <div className="text-sm text-muted-foreground">{session?.duration}</div>
        </div>
      </div>
      <h3 className="font-playfair text-xl font-bold text-foreground mb-2">
        {session?.type}
      </h3>
      <p className="text-muted-foreground mb-4 leading-relaxed">
        {session?.description}
      </p>
      <div className="space-y-3 mb-6">
        {session?.includes?.map((item, index) => (
          <div key={index} className="flex items-center space-x-3">
            <Icon name="Check" size={16} className="text-success flex-shrink-0" />
            <span className="text-sm text-foreground">{item}</span>
          </div>
        ))}
      </div>
      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Available Slots</span>
          <span className="text-foreground font-medium">{session?.availableSlots} this week</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Next Available</span>
          <span className="text-foreground font-medium">{session?.nextAvailable}</span>
        </div>
      </div>
      <Button
        variant="default"
        fullWidth
        className={`bg-gradient-to-r ${getChakraColor(session?.type)} hover:opacity-90`}
        iconName="Calendar"
        iconPosition="left"
        onClick={() => onSelect(session)}
      >
        Schedule {session?.type}
      </Button>
    </div>
  );
};

export default SessionTypeCard;