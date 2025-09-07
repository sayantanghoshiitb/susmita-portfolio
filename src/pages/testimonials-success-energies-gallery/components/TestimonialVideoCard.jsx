import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialVideoCard = ({ testimonial, onPlay }) => {
  const [isHovered, setIsHovered] = useState(false);

  const chakraColors = {
    'Root': 'from-root-chakra to-root-chakra/80',
    'Sacral': 'from-sacral-chakra to-sacral-chakra/80',
    'Solar Plexus': 'from-solar-chakra to-solar-chakra/80',
    'Heart': 'from-heart-chakra to-heart-chakra/80',
    'Throat': 'from-throat-chakra to-throat-chakra/80',
    'Third Eye': 'from-third-eye-chakra to-third-eye-chakra/80',
    'Crown': 'from-crown-chakra to-crown-chakra/80'
  };

  return (
    <div 
      className="relative group cursor-pointer transform transition-all duration-300 hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onPlay(testimonial)}
    >
      <div className="relative overflow-hidden rounded-xl sacred-shadow">
        <div className="aspect-video relative">
          <Image
            src={testimonial?.thumbnail}
            alt={`${testimonial?.name} testimonial thumbnail`}
            className="w-full h-full object-cover"
          />
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${chakraColors?.[testimonial?.chakra]} flex items-center justify-center transform transition-all duration-300 ${isHovered ? 'scale-110' : 'scale-100'}`}>
              <Icon name="Play" size={24} color="white" className="ml-1" />
            </div>
          </div>

          {/* Duration Badge */}
          <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-lg text-sm font-inter">
            {testimonial?.duration}
          </div>

          {/* Chakra Badge */}
          <div className={`absolute top-3 left-3 bg-gradient-to-r ${chakraColors?.[testimonial?.chakra]} text-white px-3 py-1 rounded-full text-xs font-inter font-medium`}>
            {testimonial?.chakra} Chakra
          </div>
        </div>

        {/* Content */}
        <div className="p-6 bg-card">
          <div className="flex items-center space-x-3 mb-4">
            <Image
              src={testimonial?.avatar}
              alt={`${testimonial?.name} profile`}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h3 className="font-playfair font-semibold text-lg text-foreground">
                {testimonial?.name}
              </h3>
              <p className="text-muted-foreground text-sm font-inter">
                {testimonial?.title}
              </p>
            </div>
          </div>

          <p className="text-foreground font-inter text-sm leading-relaxed mb-4">
            "{testimonial?.preview}"
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              {[...Array(5)]?.map((_, i) => (
                <Icon
                  key={i}
                  name="Star"
                  size={16}
                  className="text-accent fill-current"
                />
              ))}
            </div>
            <span className="text-muted-foreground text-xs font-inter">
              {testimonial?.date}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialVideoCard;