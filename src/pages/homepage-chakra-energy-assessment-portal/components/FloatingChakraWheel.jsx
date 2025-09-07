import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const FloatingChakraWheel = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const location = useLocation();

  const chakraNavigation = [
    {
      name: 'Root',
      color: 'root-chakra',
      icon: 'Home',
      path: '/homepage-chakra-energy-assessment-portal',
      description: 'Foundation & Security'
    },
    {
      name: 'Sacral',
      color: 'sacral-chakra',
      icon: 'Heart',
      path: '/about-soul-story-spiritual-journey',
      description: 'Creativity & Passion'
    },
    {
      name: 'Solar',
      color: 'solar-chakra',
      icon: 'Star',
      path: '/testimonials-success-energies-gallery',
      description: 'Personal Power'
    },
    {
      name: 'Heart',
      color: 'heart-chakra',
      icon: 'Users',
      path: '/community-energy-circle-showcase',
      description: 'Love & Connection'
    },
    {
      name: 'Throat',
      color: 'throat-chakra',
      icon: 'BookOpen',
      path: '/learning-hub-wisdom-portal',
      description: 'Truth & Expression'
    },
    {
      name: 'Third Eye',
      color: 'third-eye-chakra',
      icon: 'Eye',
      path: '/learning-hub-wisdom-portal',
      description: 'Intuition & Wisdom'
    },
    {
      name: 'Crown',
      color: 'crown-chakra',
      icon: 'Calendar',
      path: '/calendar-sacred-scheduling-portal',
      description: 'Spiritual Connection'
    }
  ];

  useEffect(() => {
    let lastScrollY = window.scrollY;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setIsExpanded(false);
      } else {
        setIsVisible(true);
      }
      
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 lg:block hidden">
      <div className="relative">
        {/* Expanded Navigation */}
        <div className={`absolute bottom-16 right-0 transition-all duration-500 ease-out ${
          isExpanded 
            ? 'opacity-100 visible transform translate-y-0' 
            : 'opacity-0 invisible transform translate-y-4'
        }`}>
          <div className="bg-background/95 backdrop-blur-sm rounded-2xl sacred-shadow p-4 min-w-64">
            <h3 className="font-playfair font-semibold text-foreground mb-3 text-center">
              Chakra Navigation
            </h3>
            <div className="space-y-2">
              {chakraNavigation?.map((chakra, index) => (
                <Link
                  key={chakra?.name}
                  to={chakra?.path}
                  onClick={() => setIsExpanded(false)}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 group ${
                    isActivePath(chakra?.path)
                      ? `bg-${chakra?.color}/20 border border-${chakra?.color}/30`
                      : 'hover:bg-muted'
                  }`}
                  style={{
                    animationDelay: `${index * 50}ms`
                  }}
                >
                  <div className={`w-8 h-8 rounded-full bg-${chakra?.color} flex items-center justify-center text-white flex-shrink-0`}>
                    <Icon name={chakra?.icon} size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-inter font-medium text-foreground text-sm">
                      {chakra?.name} Chakra
                    </div>
                    <div className="font-inter text-xs text-muted-foreground">
                      {chakra?.description}
                    </div>
                  </div>
                  {isActivePath(chakra?.path) && (
                    <Icon name="Check" size={16} className={`text-${chakra?.color}`} />
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Main Floating Button */}
        <button
          onClick={toggleExpanded}
          className={`w-16 h-16 rounded-full bg-gradient-to-r from-primary to-crown-chakra text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group ${
            isExpanded ? 'scale-110 rotate-45' : 'hover:scale-105 chakra-wheel-rotate'
          }`}
          aria-label="Chakra Navigation Menu"
        >
          <div className="relative">
            {isExpanded ? (
              <Icon name="X" size={24} className="transition-transform duration-300" />
            ) : (
              <div className="relative">
                <Icon name="Compass" size={24} className="transition-transform duration-300" />
                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
              </div>
            )}
          </div>
        </button>

        {/* Tooltip */}
        {!isExpanded && (
          <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <div className="bg-foreground text-background px-3 py-1 rounded-lg text-sm font-inter whitespace-nowrap">
              Chakra Navigation
              <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-foreground"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FloatingChakraWheel;