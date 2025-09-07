import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

const navigationItems = [
    {
      name: 'Home',
      path: '/homepage-chakra-energy-assessment-portal',
      icon: 'Home'
    },
    {
      name: 'About',
      path: '/about-soul-story-spiritual-journey',
      icon: 'Heart'
    },
    {
      name: 'Testimonials',
      path: '/testimonials-success-energies-gallery',
      icon: 'Star'
    },
    {
      name: 'Learning Hub',
      path: '/learning-hub-wisdom-portal',
      icon: 'BookOpen'
    },
    {
      name: 'Schedule',
      path: '/calendar-sacred-scheduling-portal',
      icon: 'Calendar'
    }
  ];

  const moreItems = [
    {
      name: 'Community',
      path: '/community-energy-circle-showcase',
      icon: 'Users'
    }
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-background/95 backdrop-blur-sm sacred-shadow' : 'bg-background'
    }`}>
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          {/* Logo */}
          <Link 
            to="/homepage-chakra-energy-assessment-portal" 
            className="flex items-center space-x-3 group"
            onClick={closeMenu}
          >
            <div className="relative">
              {/* <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center chakra-wheel-rotate">
                <Icon name="Sparkles" size={20} color="white" />
              </div> */}
            </div>
            <div className="flex flex-col">
              <span className="font-playfair font-bold text-xl text-primary">
                Susmita Dutta
              </span>
              <span className="font-inter text-xs text-muted-foreground -mt-1">
                FREELANCE DATA CONSULTANT
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 group ${
                  isActivePath(item?.path)
                    ? 'text-primary bg-primary/10' :'text-foreground hover:text-primary hover:bg-primary/5'
                }`}
              >
                <Icon 
                  name={item?.icon} 
                  size={18} 
                  className={`transition-colors duration-300 ${
                    isActivePath(item?.path) ? 'text-primary' : 'group-hover:text-primary'
                  }`}
                />
                <span className="font-inter font-medium">{item?.name}</span>
              </Link>
            ))}

            {/* More Dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-2 px-3 py-2 rounded-lg text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-300">
                <Icon name="MoreHorizontal" size={18} className="group-hover:text-primary transition-colors duration-300" />
                <span className="font-inter font-medium">More</span>
              </button>
              
              <div className="absolute top-full right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-sacred opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                {moreItems?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    className={`flex items-center space-x-3 px-4 py-3 hover:bg-muted transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg ${
                      isActivePath(item?.path) ? 'text-primary bg-primary/10' : 'text-foreground'
                    }`}
                  >
                    <Icon name={item?.icon} size={16} />
                    <span className="font-inter font-medium">{item?.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button 
              variant="default" 
              className="bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90 golden-glow"
              iconName="MessageCircle"
              iconPosition="left"
            >
              Work With Me
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors duration-200"
            aria-label="Toggle menu"
          >
            <Icon 
              name={isMenuOpen ? "X" : "Menu"} 
              size={24} 
              className="text-foreground"
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen 
            ? 'max-h-screen opacity-100 visible' :'max-h-0 opacity-0 invisible overflow-hidden'
        }`}>
          <div className="px-4 py-4 bg-card border-t border-border">
            <nav className="space-y-2">
              {[...navigationItems, ...moreItems]?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={closeMenu}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActivePath(item?.path)
                      ? 'text-primary bg-primary/10' :'text-foreground hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  <Icon name={item?.icon} size={20} />
                  <span className="font-inter font-medium">{item?.name}</span>
                </Link>
              ))}
            </nav>
            
            <div className="mt-4 pt-4 border-t border-border">
              <Button 
                variant="default" 
                fullWidth
                className="bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90"
                iconName="Sparkles"
                iconPosition="left"
              >
                Free Assessment
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;