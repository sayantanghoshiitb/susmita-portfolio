import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ClientSuccessGallery = ({ selectedCategory, onCategoryChange }) => {
  const [hoveredClient, setHoveredClient] = useState(null);

  const categories = [
    { id: 'all', name: 'All Stories', icon: 'Users', count: 24 },
    { id: 'corporate', name: 'Corporate Professionals', icon: 'Briefcase', count: 8 },
    { id: 'creative', name: 'Creative Entrepreneurs', icon: 'Palette', count: 6 },
    { id: 'wellness', name: 'Wellness Practitioners', icon: 'Heart', count: 5 },
    { id: 'leaders', name: 'Conscious Leaders', icon: 'Crown', count: 5 }
  ];

  const clientStories = [
    {
      id: 1,
      name: 'Sarah Chen',
      title: 'Marketing Director',
      category: 'corporate',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=500&fit=crop&crop=face',
      transformation: 'Root Chakra Breakthrough',
      quote: 'From financial anxiety to abundance mindset - tripled my income in 8 months.',
      results: ['40% salary increase', '6-month emergency fund', 'Eliminated money anxiety'],
      chakra: 'Root',
      duration: '8 months',
      featured: true
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      title: 'Creative Director',
      category: 'creative',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face',
      transformation: 'Creative Awakening',
      quote: 'Broke through 2-year creative block and launched my dream agency.',
      results: ['Launched creative agency', 'Won 3 industry awards', '60% income increase'],
      chakra: 'Sacral',
      duration: '6 months',
      featured: true
    },
    {
      id: 3,
      name: 'Dr. Amanda Foster',
      title: 'Physician & Wellness Coach',
      category: 'wellness',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=500&fit=crop&crop=face',
      transformation: 'Heart-Centered Healing',
      quote: 'Transformed burnout into compassionate leadership in healthcare.',
      results: ['Restored work passion', 'Better patient connection', 'Launched wellness program'],
      chakra: 'Heart',
      duration: '7 months',
      featured: false
    },
    {
      id: 4,
      name: 'James Thompson',
      title: 'CEO & Conscious Leader',
      category: 'leaders',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face',
      transformation: 'Intuitive Leadership',
      quote: 'Developed intuitive decision-making that transformed my business.',
      results: ['150% revenue growth', 'Visionary reputation', 'Innovative solutions'],
      chakra: 'Third Eye',
      duration: '6 months',
      featured: true
    },
    {
      id: 5,
      name: 'Lisa Park',
      title: 'Speaker & Author',
      category: 'creative',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop&crop=face',
      transformation: 'Authentic Voice',
      quote: 'Found my true voice and became a sought-after keynote speaker.',
      results: ['Tripled speaking fees', 'Published bestseller', 'Global recognition'],
      chakra: 'Throat',
      duration: '4 months',
      featured: false
    },
    {
      id: 6,
      name: 'Robert Kim',
      title: 'Financial Advisor',
      category: 'corporate',
      image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=400&h=500&fit=crop&crop=face',
      transformation: 'Abundance Mindset',
      quote: 'Shifted from scarcity to abundance - practice grew 300%.',
      results: ['300% practice growth', 'Eliminated anxiety', 'Abundant mindset'],
      chakra: 'Root',
      duration: '5 months',
      featured: false
    },
    {
      id: 7,
      name: 'Maria Santos',
      title: 'Artist & Mother',
      category: 'creative',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop&crop=face',
      transformation: 'Creative Renaissance',
      quote: 'Reclaimed my artistry while being fully present as a mother.',
      results: ['Best artwork created', 'Marriage revitalized', 'Creative confidence'],
      chakra: 'Sacral',
      duration: '7 months',
      featured: true
    },
    {
      id: 8,
      name: 'David Wilson',
      title: 'Yoga Studio Owner',
      category: 'wellness',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&crop=face',
      transformation: 'Heart Opening',
      quote: 'Healed from divorce trauma and found love again.',
      results: ['New loving relationship', '80% income increase', 'Emotional healing'],
      chakra: 'Heart',
      duration: '7 months',
      featured: false
    },
    {
      id: 9,
      name: 'Rachel Green',
      title: 'Spiritual Teacher',
      category: 'leaders',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop&crop=face',
      transformation: 'Divine Connection',
      quote: 'Connected to my divine mission and spiritual gifts.',
      results: ['Spiritual awakening', 'Teaching certification', 'Global following'],
      chakra: 'Crown',
      duration: '9 months',
      featured: true
    },
    {
      id: 10,
      name: 'Alex Johnson',
      title: 'Tech Entrepreneur',
      category: 'corporate',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=500&fit=crop&crop=face',
      transformation: 'Confident Leadership',
      quote: 'Overcame imposter syndrome and closed $2M funding round.',
      results: ['$2M funding secured', 'Confident leadership', 'Team inspiration'],
      chakra: 'Solar Plexus',
      duration: '4 months',
      featured: false
    },
    {
      id: 11,
      name: 'Jennifer Walsh',
      title: 'Wellness Practitioner',
      category: 'wellness',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=500&fit=crop&crop=face',
      transformation: 'Compassionate Practice',
      quote: 'Restored compassion and rediscovered my calling in healing.',
      results: ['Practice revival', 'Patient connection', 'Healing passion'],
      chakra: 'Heart',
      duration: '6 months',
      featured: false
    },
    {
      id: 12,
      name: 'Thomas Anderson',
      title: 'Leadership Coach',
      category: 'leaders',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop&crop=face',
      transformation: 'Truth Speaking',
      quote: 'Found authentic voice and launched conscious leadership company.',
      results: ['New company launch', 'Global speaking', 'Authentic message'],
      chakra: 'Throat',
      duration: '5 months',
      featured: true
    }
  ];

  const filteredStories = selectedCategory === 'all' 
    ? clientStories 
    : clientStories?.filter(story => story?.category === selectedCategory);

  const getChakraColor = (chakra) => {
    const colors = {
      'Root': 'bg-red-500',
      'Sacral': 'bg-orange-500', 
      'Solar Plexus': 'bg-yellow-500',
      'Heart': 'bg-green-500',
      'Throat': 'bg-blue-500',
      'Third Eye': 'bg-indigo-500',
      'Crown': 'bg-purple-500'
    };
    return colors?.[chakra] || 'bg-primary';
  };

  return (
    <div className="space-y-12">
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4">
        {categories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => onCategoryChange(category?.id)}
            className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 border ${
              selectedCategory === category?.id
                ? 'bg-primary text-white border-primary' :'bg-card text-muted-foreground border-border hover:border-primary hover:text-primary'
            }`}
          >
            <Icon name={category?.icon} size={18} />
            <span className="font-inter font-medium">{category?.name}</span>
            <span className={`text-xs px-2 py-1 rounded-full ${
              selectedCategory === category?.id
                ? 'bg-white/20 text-white' :'bg-muted text-muted-foreground'
            }`}>
              {category?.count}
            </span>
          </button>
        ))}
      </div>
      {/* Success Stories Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredStories?.map((story) => (
          <div
            key={story?.id}
            className="group relative bg-card rounded-2xl overflow-hidden sacred-shadow hover:shadow-2xl transition-all duration-500 cursor-pointer"
            onMouseEnter={() => setHoveredClient(story?.id)}
            onMouseLeave={() => setHoveredClient(null)}
          >
            {/* Featured Badge */}
            {story?.featured && (
              <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-accent to-secondary px-3 py-1 rounded-full text-white text-xs font-inter font-medium">
                Featured
              </div>
            )}

            {/* Client Image */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={story?.image}
                alt={story?.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Chakra Indicator */}
              <div className="absolute top-4 right-4 z-10">
                <div className={`w-8 h-8 rounded-full ${getChakraColor(story?.chakra)} flex items-center justify-center border-2 border-white shadow-lg`}>
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>

              {/* Hover Content */}
              <div className={`absolute bottom-4 left-4 right-4 transform transition-all duration-300 ${
                hoveredClient === story?.id ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}>
                <div className="bg-white/95 backdrop-blur-sm rounded-lg p-4">
                  <div className="text-xs text-muted-foreground font-inter mb-2">
                    {story?.chakra} Chakra • {story?.duration}
                  </div>
                  <div className="text-sm font-inter font-medium text-foreground">
                    {story?.transformation}
                  </div>
                </div>
              </div>
            </div>

            {/* Story Content */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-playfair text-xl font-semibold text-foreground">
                  {story?.name}
                </h3>
                <Icon name="ArrowUpRight" size={16} className="text-muted-foreground group-hover:text-primary transition-colors duration-200" />
              </div>

              <p className="text-sm text-muted-foreground font-inter mb-4">
                {story?.title}
              </p>

              <blockquote className="text-sm font-inter text-foreground italic mb-4 line-clamp-2">
                "{story?.quote}"
              </blockquote>

              {/* Key Results */}
              <div className="space-y-2 mb-4">
                {story?.results?.slice(0, 2)?.map((result, index) => (
                  <div key={index} className="flex items-center space-x-2 text-xs text-muted-foreground font-inter">
                    <Icon name="Check" size={12} className="text-primary" />
                    <span>{result}</span>
                  </div>
                ))}
                {story?.results?.length > 2 && (
                  <div className="text-xs text-primary font-inter">
                    +{story?.results?.length - 2} more results
                  </div>
                )}
              </div>

              <Button
                variant="outline"
                size="sm"
                className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-200"
                iconName="Play"
                iconPosition="left"
              >
                Watch Story
              </Button>
            </div>
          </div>
        ))}
      </div>
      {/* Load More Button */}
      {filteredStories?.length >= 8 && (
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            iconName="Plus"
            iconPosition="left"
          >
            Load More Stories
          </Button>
        </div>
      )}
      {/* No Results */}
      {filteredStories?.length === 0 && (
        <div className="text-center py-16">
          <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="font-playfair text-2xl font-semibold text-foreground mb-2">
            No Stories Found
          </h3>
          <p className="text-muted-foreground font-inter mb-6">
            No success stories found for the selected category.
          </p>
          <Button 
            variant="outline"
            onClick={() => onCategoryChange('all')}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Show All Stories
          </Button>
        </div>
      )}
    </div>
  );
};

export default ClientSuccessGallery;