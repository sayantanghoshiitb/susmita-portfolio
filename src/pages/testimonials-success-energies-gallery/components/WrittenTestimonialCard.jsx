import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const WrittenTestimonialCard = ({ testimonial }) => {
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
    <div className="bg-card rounded-xl p-6 sacred-shadow transform transition-all duration-300 hover:scale-105">
      {/* Quote Icon */}
      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${chakraColors?.[testimonial?.chakra]} flex items-center justify-center mb-4`}>
        <Icon name="Quote" size={20} color="white" />
      </div>
      {/* Testimonial Content */}
      <blockquote className="text-foreground font-inter leading-relaxed mb-6">
        "{testimonial?.content}"
      </blockquote>
      {/* Rating */}
      <div className="flex items-center space-x-1 mb-4">
        {[...Array(5)]?.map((_, i) => (
          <Icon
            key={i}
            name="Star"
            size={16}
            className="text-accent fill-current"
          />
        ))}
      </div>
      {/* Author Info */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Image
            src={testimonial?.avatar}
            alt={`${testimonial?.name} profile`}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h4 className="font-playfair font-semibold text-foreground">
              {testimonial?.name}
            </h4>
            <p className="text-muted-foreground text-sm font-inter">
              {testimonial?.title}
            </p>
          </div>
        </div>

        <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${chakraColors?.[testimonial?.chakra]} text-white text-xs font-inter font-medium`}>
          {testimonial?.chakra}
        </div>
      </div>
      {/* Transformation Timeline */}
      {testimonial?.timeline && (
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-muted-foreground text-xs font-inter">
            Transformation achieved in {testimonial?.timeline}
          </p>
        </div>
      )}
    </div>
  );
};

export default WrittenTestimonialCard;