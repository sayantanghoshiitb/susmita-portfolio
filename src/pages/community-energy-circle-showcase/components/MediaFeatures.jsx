import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MediaFeatures = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const mediaFeatures = [
    {
      id: 1,
      type: 'podcast',
      title: 'The Science of Chakra Healing',
      platform: 'The Mindful Living Podcast',
      host: 'Dr. Sarah Williams',
      date: 'December 2024',
      duration: '52 minutes',
      listeners: '450K',
      image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=300&fit=crop',
      description: 'Deep dive into the scientific research behind chakra healing and energy work.',
      highlights: [
        'Discussed neuroplasticity and energy healing',
        'Shared client transformation case studies',
        'Explained chakra assessment methodology'
      ],
      featured: true
    },
    {
      id: 2,
      type: 'article',
      title: 'Integrating Ancient Wisdom in Modern Coaching',
      platform: 'Conscious Business Magazine',
      author: 'Editorial Team',
      date: 'November 2024',
      readers: '125K',
      image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop',
      description: 'Feature article on bridging spiritual practices with contemporary life coaching.',
      highlights: [
        'Featured in cover story',
        'Interviewed about coaching methodology',
        'Shared success metrics and outcomes'
      ],
      featured: true
    },
    {
      id: 3,
      type: 'speaking',
      title: 'Keynote: The Future of Spiritual Coaching',
      platform: 'International Wellness Summit',
      location: 'San Francisco, CA',
      date: 'October 2024',
      audience: '2,500 attendees',
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop',
      description: 'Opening keynote addressing the integration of chakra healing in professional coaching.',
      highlights: [
        'Standing ovation from wellness professionals',
        '300+ coaching inquiries generated',
        'Established partnerships with retreat centers'
      ],
      featured: true
    },
    {
      id: 4,
      type: 'podcast',
      title: 'Chakra Healing for Corporate Wellness',
      platform: 'Business & Spirituality Show',
      host: 'Michael Chen',
      date: 'September 2024',
      duration: '38 minutes',
      listeners: '280K',
      image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=300&fit=crop',
      description: 'Exploring how chakra work can transform workplace culture and employee wellbeing.',
      highlights: [
        'Corporate wellness program development',
        'Executive coaching applications',
        'Stress reduction through energy work'
      ],
      featured: false
    },
    {
      id: 5,
      type: 'article',
      title: 'The Entrepreneur\'s Guide to Chakra Balance',
      platform: 'Mindful Business Today',
      author: 'Guest Contributor',
      date: 'August 2024',
      readers: '95K',
      image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop',
      description: 'Practical guide for business leaders to use chakra principles for better decision-making.',
      highlights: [
        'Featured business success stories',
        'Practical chakra exercises for leaders',
        'Decision-making through energy awareness'
      ],
      featured: false
    },
    {
      id: 6,
      type: 'speaking',
      title: 'Workshop: Healing the Healer',
      platform: 'Global Wellness Retreat',
      location: 'Sedona, AZ',
      date: 'July 2024',
      audience: '150 participants',
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop',
      description: 'Intensive workshop for wellness practitioners on preventing burnout through chakra work.',
      highlights: [
        '100% participant satisfaction rating',
        'Continued mentorship program launched',
        'Partnership with wellness center network'
      ],
      featured: false
    },
    {
      id: 7,
      type: 'podcast',
      title: 'From Anxiety to Abundance: A Client Journey',
      platform: 'Transformation Stories',
      host: 'Lisa Rodriguez',
      date: 'June 2024',
      duration: '45 minutes',
      listeners: '320K',
      image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=300&fit=crop',
      description: 'Client case study discussion featuring real transformation story and methods used.',
      highlights: [
        'Featured client success story',
        'Detailed coaching methodology explanation',
        'Before and after transformation metrics'
      ],
      featured: true
    },
    {
      id: 8,
      type: 'article',
      title: 'The Research Behind Energy Healing',
      platform: 'Journal of Holistic Wellness',
      author: 'Peer-reviewed Publication',
      date: 'May 2024',
      readers: '75K',
      image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop',
      description: 'Academic article presenting research findings on chakra healing effectiveness.',
      highlights: [
        'Published in peer-reviewed journal',
        'Presented original research data',
        'Established credibility in academic circles'
      ],
      featured: true
    }
  ];

  const categories = [
    { id: 'all', name: 'All Media', count: mediaFeatures?.length },
    { id: 'podcast', name: 'Podcasts', count: mediaFeatures?.filter(m => m?.type === 'podcast')?.length },
    { id: 'article', name: 'Articles', count: mediaFeatures?.filter(m => m?.type === 'article')?.length },
    { id: 'speaking', name: 'Speaking', count: mediaFeatures?.filter(m => m?.type === 'speaking')?.length }
  ];

  const filteredFeatures = activeCategory === 'all' 
    ? mediaFeatures 
    : mediaFeatures?.filter(feature => feature?.type === activeCategory);

  const getTypeIcon = (type) => {
    switch (type) {
      case 'podcast': return 'Mic';
      case 'article': return 'FileText';
      case 'speaking': return 'Users';
      default: return 'Star';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'podcast': return 'bg-blue-500';
      case 'article': return 'bg-green-500';
      case 'speaking': return 'bg-purple-500';
      default: return 'bg-primary';
    }
  };

  const mediaStats = [
    {
      metric: '2M+',
      label: 'Total Reach',
      description: 'Across all media appearances',
      icon: 'Users'
    },
    {
      metric: '25+',
      label: 'Media Features',
      description: 'Podcasts, articles, and speaking engagements',
      icon: 'Mic'
    },
    {
      metric: '15+',
      label: 'Publications',
      description: 'Featured in major wellness publications',
      icon: 'FileText'
    },
    {
      metric: '98%',
      label: 'Positive Response',
      description: 'Audience feedback rating',
      icon: 'Heart'
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary to-crown-chakra text-white text-sm font-inter font-medium mb-6">
            <Icon name="Radio" size={16} className="mr-2" />
            Media Features
          </div>
          
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Sharing Wisdom Globally
          </h2>
          
          <p className="text-muted-foreground font-inter text-xl max-w-2xl mx-auto mb-8">
            Featured across leading wellness platforms, podcasts, and publications, 
            spreading the message of chakra healing and transformation.
          </p>

          {/* Media Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {mediaStats?.map((stat, index) => (
              <div key={index} className="bg-card/80 backdrop-blur-sm p-4 rounded-xl sacred-shadow border border-border/50">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center mx-auto mb-3">
                  <Icon name={stat?.icon} size={18} color="white" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1 font-playfair">
                  {stat?.metric}
                </div>
                <div className="text-sm font-medium text-foreground mb-1">
                  {stat?.label}
                </div>
                <div className="text-xs text-muted-foreground">
                  {stat?.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setActiveCategory(category?.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 border ${
                activeCategory === category?.id
                  ? 'bg-primary text-white border-primary' :'bg-card text-muted-foreground border-border hover:border-primary hover:text-primary'
              }`}
            >
              <span className="font-inter font-medium">{category?.name}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                activeCategory === category?.id
                  ? 'bg-white/20 text-white' :'bg-muted text-muted-foreground'
              }`}>
                {category?.count}
              </span>
            </button>
          ))}
        </div>

        {/* Media Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredFeatures?.map((feature) => (
            <div
              key={feature?.id}
              className="group bg-card rounded-2xl overflow-hidden sacred-shadow hover:shadow-2xl transition-all duration-500"
            >
              {/* Feature Image & Type */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={feature?.image}
                  alt={feature?.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Featured Badge */}
                {feature?.featured && (
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-accent to-secondary px-3 py-1 rounded-full text-white text-xs font-inter font-medium">
                    Featured
                  </div>
                )}

                {/* Type Badge */}
                <div className="absolute top-4 right-4">
                  <div className={`w-10 h-10 rounded-full ${getTypeColor(feature?.type)} flex items-center justify-center`}>
                    <Icon name={getTypeIcon(feature?.type)} size={18} color="white" />
                  </div>
                </div>

                {/* Platform Info */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-sm font-medium font-inter">
                    {feature?.platform}
                  </div>
                  <div className="text-xs opacity-80">
                    {feature?.date}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-playfair text-xl font-semibold text-foreground mb-3 line-clamp-2">
                  {feature?.title}
                </h3>

                <p className="text-muted-foreground font-inter text-sm mb-4 line-clamp-2">
                  {feature?.description}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between mb-4 text-xs text-muted-foreground">
                  <div>
                    {feature?.type === 'podcast' && (
                      <span>{feature?.duration} • {feature?.listeners} listeners</span>
                    )}
                    {feature?.type === 'article' && (
                      <span>{feature?.readers} readers</span>
                    )}
                    {feature?.type === 'speaking' && (
                      <span>{feature?.audience} • {feature?.location}</span>
                    )}
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="ExternalLink" size={12} />
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-4">
                  <h4 className="font-inter font-medium text-foreground text-sm mb-2">Key Highlights:</h4>
                  <ul className="space-y-1">
                    {feature?.highlights?.slice(0, 2)?.map((highlight, index) => (
                      <li key={index} className="flex items-start space-x-2 text-xs text-muted-foreground">
                        <Icon name="Check" size={12} className="text-primary mt-0.5 flex-shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    iconName="Play"
                    iconPosition="left"
                  >
                    {feature?.type === 'podcast' ? 'Listen' : 
                     feature?.type === 'article' ? 'Read' : 'Watch'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="px-3"
                    iconName="Share"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-card rounded-2xl p-8 sacred-shadow text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center mx-auto mb-6">
            <Icon name="Mic" size={24} color="white" />
          </div>
          
          <h3 className="font-playfair text-2xl font-bold text-foreground mb-4">
            Media Collaboration Opportunities
          </h3>
          
          <p className="text-muted-foreground font-inter mb-6 max-w-2xl mx-auto">
            Interested in featuring chakra healing and spiritual transformation content? 
            Let's collaborate to spread awareness and help more people discover their path to healing.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant="default"
              iconName="Mail"
              iconPosition="left"
            >
              Media Inquiries
            </Button>
            <Button
              variant="outline"
              iconName="Calendar"
              iconPosition="left"
            >
              Speaking Requests
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MediaFeatures;