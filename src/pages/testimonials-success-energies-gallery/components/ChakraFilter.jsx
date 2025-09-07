import React from 'react';
import Icon from '../../../components/AppIcon';

const ChakraFilter = ({ activeFilter, onFilterChange, testimonialCounts }) => {
  const chakraFilters = [
    {
      id: 'all',
      name: 'All Stories',
      icon: 'Sparkles',
      color: 'from-primary to-crown-chakra',
      description: 'View all transformations'
    },
    {
      id: 'Root',
      name: 'Root Chakra',
      icon: 'DollarSign',
      color: 'from-root-chakra to-root-chakra/80',
      description: 'Financial abundance & career stability'
    },
    {
      id: 'Sacral',
      name: 'Sacral Chakra',
      icon: 'Palette',
      color: 'from-sacral-chakra to-sacral-chakra/80',
      description: 'Creative breakthroughs & relationships'
    },
    {
      id: 'Solar Plexus',
      name: 'Solar Plexus',
      icon: 'Zap',
      color: 'from-solar-chakra to-solar-chakra/80',
      description: 'Confidence & leadership development'
    },
    {
      id: 'Heart',
      name: 'Heart Chakra',
      icon: 'Heart',
      color: 'from-heart-chakra to-heart-chakra/80',
      description: 'Self-love & compassion cultivation'
    },
    {
      id: 'Throat',
      name: 'Throat Chakra',
      icon: 'MessageCircle',
      color: 'from-throat-chakra to-throat-chakra/80',
      description: 'Authentic expression & communication'
    },
    {
      id: 'Third Eye',
      name: 'Third Eye',
      icon: 'Eye',
      color: 'from-third-eye-chakra to-third-eye-chakra/80',
      description: 'Intuitive development & clarity'
    },
    {
      id: 'Crown',
      name: 'Crown Chakra',
      icon: 'Crown',
      color: 'from-crown-chakra to-crown-chakra/80',
      description: 'Spiritual awakening & purpose discovery'
    }
  ];

  return (
    <div className="mb-12">
      <div className="text-center mb-8">
        <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">
          Filter by Chakra Focus
        </h2>
        <p className="text-muted-foreground font-inter max-w-2xl mx-auto">
          Discover transformation stories organized by chakra healing areas. Each story represents a unique journey of growth and awakening.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {chakraFilters?.map((filter) => (
          <button
            key={filter?.id}
            onClick={() => onFilterChange(filter?.id)}
            className={`relative group p-4 rounded-xl transition-all duration-300 transform hover:scale-105 ${
              activeFilter === filter?.id
                ? 'bg-gradient-to-br ' + filter?.color + ' text-white sacred-shadow'
                : 'bg-card hover:bg-muted text-foreground'
            }`}
          >
            <div className="flex flex-col items-center space-y-2">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                activeFilter === filter?.id
                  ? 'bg-white/20' :'bg-gradient-to-br ' + filter?.color
              }`}>
                <Icon
                  name={filter?.icon}
                  size={20}
                  className={activeFilter === filter?.id ? 'text-white' : 'text-white'}
                />
              </div>
              
              <div className="text-center">
                <h3 className="font-inter font-semibold text-sm mb-1">
                  {filter?.name}
                </h3>
                <p className={`text-xs leading-tight ${
                  activeFilter === filter?.id ? 'text-white/80' : 'text-muted-foreground'
                }`}>
                  {filter?.description}
                </p>
                
                {testimonialCounts?.[filter?.id] && (
                  <div className={`mt-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    activeFilter === filter?.id
                      ? 'bg-white/20 text-white' :'bg-primary/10 text-primary'
                  }`}>
                    {testimonialCounts?.[filter?.id]} stories
                  </div>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChakraFilter;