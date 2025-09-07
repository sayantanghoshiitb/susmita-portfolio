import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialsCarousel = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Mitchell",
      role: "Marketing Executive",
      chakraFocus: "Solar Plexus - Career Breakthrough",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      video: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop",
      testimonial: `Working with Neha transformed my entire relationship with my career. I went from feeling powerless and stuck to landing my dream promotion within 3 months. The Solar Plexus chakra work gave me the confidence I never knew I had.\n\nI finally understand my worth and can advocate for myself fearlessly. This isn't just coaching - it's life-changing energy work.`,
      transformation: "Promoted to Senior Director",
      timeframe: "3 months",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      role: "Entrepreneur",
      chakraFocus: "Heart Chakra - Relationship Healing",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      video: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop",
      testimonial: `After my divorce, I thought I'd never trust or love again. Neha's Heart Chakra healing work helped me release years of pain and open to love in ways I never imagined possible.\n\nNot only did I heal my relationship with myself, but I also met my soulmate. The heart-centered approach changed everything about how I connect with others.`,
      transformation: "Found soulmate & inner peace",
      timeframe: "6 months",
      rating: 5
    },
    {
      id: 3,
      name: "Dr. Priya Sharma",
      role: "Physician",
      chakraFocus: "Crown Chakra - Spiritual Awakening",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face",
      video: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      testimonial: `As a doctor, I was skeptical about energy work. But after feeling spiritually empty despite professional success, I was desperate for change. Neha's Crown Chakra work connected me to a deeper purpose.\n\nI now integrate holistic healing into my practice and feel aligned with my soul's mission. My patients notice the difference, and so do I.`,
      transformation: "Integrated holistic practice",
      timeframe: "4 months",
      rating: 5
    },
    {
      id: 4,
      name: "Jennifer Thompson",
      role: "Creative Director",
      chakraFocus: "Sacral Chakra - Creative Flow",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      video: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop",
      testimonial: `I had been creatively blocked for over two years, feeling like I'd lost my artistic soul. Neha's Sacral Chakra healing unlocked a creative flow I didn't know was possible.\n\nWithin weeks, I was creating again with passion and joy. I launched my own design studio and am living my most authentic creative life.`,
      transformation: "Launched successful studio",
      timeframe: "2 months",
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials?.length);
    }, 8000);

    return () => clearInterval(timer);
  }, [testimonials?.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials?.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
  };

  const current = testimonials?.[currentTestimonial];

  return (
    <section className="py-20 bg-gradient-to-br from-card to-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Transformation Stories That{' '}
            <span className="bg-gradient-to-r from-heart-chakra to-crown-chakra bg-clip-text text-transparent">
              Inspire
            </span>
          </h2>
          <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto">
            Real people, real transformations. See how chakra healing has changed lives across different areas of growth.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Main Testimonial Card */}
          <div className="bg-background rounded-2xl sacred-shadow overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Video/Image Side */}
              <div className="relative h-64 lg:h-auto">
                <Image
                  src={current?.video}
                  alt={`${current?.name} transformation story`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <Button
                    variant="default"
                    size="lg"
                    className="bg-white/90 hover:bg-white text-foreground rounded-full w-16 h-16 p-0"
                  >
                    <Icon name="Play" size={24} />
                  </Button>
                </div>
                
                {/* Chakra Focus Badge */}
                <div className="absolute top-4 left-4 bg-primary/90 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {current?.chakraFocus}
                </div>
              </div>

              {/* Content Side */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="mb-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(current?.rating)]?.map((_, i) => (
                      <Icon key={i} name="Star" size={20} className="text-accent fill-current" />
                    ))}
                  </div>
                  
                  <blockquote className="font-inter text-foreground text-lg leading-relaxed mb-6">
                    "{current?.testimonial}"
                  </blockquote>
                </div>

                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden">
                    <Image
                      src={current?.image}
                      alt={current?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-playfair text-xl font-semibold text-foreground">
                      {current?.name}
                    </h4>
                    <p className="font-inter text-muted-foreground">
                      {current?.role}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 p-4 bg-card rounded-lg">
                  <div className="text-center">
                    <div className="font-playfair text-lg font-bold text-primary">
                      {current?.transformation}
                    </div>
                    <div className="font-inter text-sm text-muted-foreground">
                      Transformation
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="font-playfair text-lg font-bold text-primary">
                      {current?.timeframe}
                    </div>
                    <div className="font-inter text-sm text-muted-foreground">
                      Timeline
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <Button
              variant="outline"
              onClick={prevTestimonial}
              className="rounded-full w-12 h-12 p-0"
            >
              <Icon name="ChevronLeft" size={20} />
            </Button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? 'bg-primary w-8' :'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              onClick={nextTestimonial}
              className="rounded-full w-12 h-12 p-0"
            >
              <Icon name="ChevronRight" size={20} />
            </Button>
          </div>

          {/* View All Testimonials CTA */}
          <div className="text-center mt-12">
            <Button
              variant="default"
              size="lg"
              className="bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90 text-white"
              iconName="ArrowRight"
              iconPosition="right"
            >
              View All Success Stories
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;