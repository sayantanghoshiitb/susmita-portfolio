import React from 'react';

import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ChakraContentCard = ({ 
  id, 
  title, 
  description, 
  chakra, 
  type, 
  duration, 
  difficulty, 
  isPremium, 
  image, 
  author, 
  publishedDate, 
  readTime,
  downloadCount,
  category 
}) => {
  const chakraColors = {
    root: 'from-root-chakra to-root-chakra/80',
    sacral: 'from-sacral-chakra to-sacral-chakra/80',
    solar: 'from-solar-chakra to-solar-chakra/80',
    heart: 'from-heart-chakra to-heart-chakra/80',
    throat: 'from-throat-chakra to-throat-chakra/80',
    'third-eye': 'from-third-eye-chakra to-third-eye-chakra/80',
    crown: 'from-crown-chakra to-crown-chakra/80'
  };

  const typeIcons = {
    article: 'BookOpen',
    video: 'Play',
    audio: 'Headphones',
    meditation: 'Brain',
    guide: 'Download',
    webinar: 'Video',
    worksheet: 'FileText'
  };

  const difficultyColors = {
    beginner: 'text-heart-chakra bg-heart-chakra/10',
    intermediate: 'text-solar-chakra bg-solar-chakra/10',
    advanced: 'text-root-chakra bg-root-chakra/10'
  };

  return (
    <div className="group bg-card rounded-xl border border-border hover:border-primary/30 transition-all duration-300 overflow-hidden sacred-shadow hover:warm-shadow">
      {/* Image Header */}
      <div className="relative h-48 overflow-hidden">
        <Image 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Chakra Gradient Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t ${chakraColors?.[chakra]} opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
        
        {/* Premium Badge */}
        {isPremium && (
          <div className="absolute top-3 right-3 bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
            <Icon name="Crown" size={12} />
            <span>Premium</span>
          </div>
        )}
        
        {/* Type Badge */}
        <div className="absolute top-3 left-3 bg-background/90 backdrop-blur-sm text-foreground px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
          <Icon name={typeIcons?.[type]} size={12} />
          <span className="capitalize">{type}</span>
        </div>
        
        {/* Duration */}
        {duration && (
          <div className="absolute bottom-3 right-3 bg-background/90 backdrop-blur-sm text-foreground px-2 py-1 rounded-full text-xs font-medium">
            {duration}
          </div>
        )}
      </div>
      {/* Content */}
      <div className="p-6">
        {/* Category & Difficulty */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-primary uppercase tracking-wider">
            {category}
          </span>
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${difficultyColors?.[difficulty]}`}>
            {difficulty}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-playfair font-semibold text-lg text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-200">
          {title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
          {description}
        </p>

        {/* Meta Information */}
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <Icon name="User" size={12} />
              <span>{author}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Icon name="Clock" size={12} />
              <span>{readTime}</span>
            </span>
          </div>
          {downloadCount && (
            <span className="flex items-center space-x-1">
              <Icon name="Download" size={12} />
              <span>{downloadCount}</span>
            </span>
          )}
        </div>

        {/* Action Button */}
        <Button
          variant={isPremium ? "default" : "outline"}
          fullWidth
          className={isPremium ? "bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90" : ""}
          iconName={isPremium ? "Lock" : typeIcons?.[type]}
          iconPosition="left"
        >
          {isPremium ? "Unlock Premium" : type === 'guide' ? "Download" : "Access Content"}
        </Button>
      </div>
    </div>
  );
};

export default ChakraContentCard;