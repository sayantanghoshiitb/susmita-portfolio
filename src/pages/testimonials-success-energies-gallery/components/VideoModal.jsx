import React, { useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const VideoModal = ({ testimonial, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !testimonial) return null;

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal Content */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-background rounded-2xl sacred-shadow">
        {/* Header */}
        <div className="sticky top-0 bg-background border-b border-border p-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Image
              src={testimonial?.avatar}
              alt={`${testimonial?.name} profile`}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h2 className="font-playfair text-xl font-bold text-foreground">
                {testimonial?.name}
              </h2>
              <p className="text-muted-foreground font-inter">
                {testimonial?.title}
              </p>
            </div>
            <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${chakraColors?.[testimonial?.chakra]} text-white text-sm font-inter font-medium`}>
              {testimonial?.chakra} Chakra
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors duration-200"
          >
            <Icon name="X" size={20} className="text-foreground" />
          </button>
        </div>

        {/* Video Player */}
        <div className="p-6">
          <div className="aspect-video bg-black rounded-xl overflow-hidden mb-6">
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-muted/50">
              <div className="text-center">
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${chakraColors?.[testimonial?.chakra]} flex items-center justify-center mb-4 mx-auto`}>
                  <Icon name="Play" size={32} color="white" className="ml-1" />
                </div>
                <p className="text-muted-foreground font-inter">
                  Video Player Placeholder
                </p>
                <p className="text-sm text-muted-foreground font-inter mt-1">
                  Duration: {testimonial?.duration}
                </p>
              </div>
            </div>
          </div>

          {/* Testimonial Details */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-playfair text-xl font-semibold text-foreground mb-4">
                Transformation Story
              </h3>
              <p className="text-foreground font-inter leading-relaxed mb-6">
                {testimonial?.fullStory}
              </p>

              <div className="space-y-4">
                <div>
                  <h4 className="font-inter font-semibold text-foreground mb-2">
                    Before Transformation
                  </h4>
                  <p className="text-muted-foreground font-inter text-sm">
                    {testimonial?.beforeState}
                  </p>
                </div>
                
                <div>
                  <h4 className="font-inter font-semibold text-foreground mb-2">
                    After Transformation
                  </h4>
                  <p className="text-muted-foreground font-inter text-sm">
                    {testimonial?.afterState}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-playfair text-xl font-semibold text-foreground mb-4">
                Key Results Achieved
              </h3>
              <div className="space-y-3 mb-6">
                {testimonial?.results?.map((result, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${chakraColors?.[testimonial?.chakra]} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Icon name="Check" size={14} color="white" />
                    </div>
                    <p className="text-foreground font-inter text-sm">
                      {result}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-card p-4 rounded-xl">
                <h4 className="font-inter font-semibold text-foreground mb-2">
                  Program Details
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Program:</span>
                    <span className="text-foreground font-medium">{testimonial?.program}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="text-foreground font-medium">{testimonial?.programDuration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Completed:</span>
                    <span className="text-foreground font-medium">{testimonial?.date}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;