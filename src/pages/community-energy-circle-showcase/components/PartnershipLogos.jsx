import React from 'react';
import Icon from '../../../components/AppIcon';

const PartnershipLogos = () => {
  const partnershipCategories = [
    {
      category: 'Retreat Centers',
      description: 'Sacred spaces for deep transformation work',
      partners: [
        {
          name: 'Sedona Soul Sanctuary',
          logo: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=100&fit=crop',
          location: 'Sedona, AZ',
          collaboration: 'Monthly chakra healing retreats'
        },
        {
          name: 'Mountain Spirit Center',
          logo: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200&h=100&fit=crop',
          location: 'Asheville, NC',
          collaboration: 'Seasonal wellness programs'
        },
        {
          name: 'Oceanview Wellness Retreat',
          logo: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=200&h=100&fit=crop',
          location: 'Big Sur, CA',
          collaboration: 'Intensive transformation workshops'
        },
        {
          name: 'Sacred Valley Experience',
          logo: 'https://images.unsplash.com/photo-1464822759844-d150baec3e5b?w=200&h=100&fit=crop',
          location: 'Peru',
          collaboration: 'International spiritual journeys'
        }
      ]
    },
    {
      category: 'Spiritual Teachers',
      description: 'Renowned educators in consciousness and healing',
      partners: [
        {
          name: 'Dr. Elena Martinez',
          logo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=100&fit=crop&crop=face',
          specialty: 'Kundalini & Energy Work',
          collaboration: 'Advanced chakra activation programs'
        },
        {
          name: 'Master Chen Wei',
          logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=100&fit=crop&crop=face',
          specialty: 'Eastern Philosophy & Meditation',
          collaboration: 'Mindfulness integration workshops'
        },
        {
          name: 'Rev. Sarah Whitehorse',
          logo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=100&fit=crop&crop=face',
          specialty: 'Shamanic Healing',
          collaboration: 'Sacred ceremony guidance'
        },
        {
          name: 'Guru Ananda',
          logo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=100&fit=crop&crop=face',
          specialty: 'Vedic Traditions',
          collaboration: 'Ancient wisdom teachings'
        }
      ]
    },
    {
      category: 'Wellness Brands',
      description: 'Conscious companies supporting holistic health',
      partners: [
        {
          name: 'Pure Essence Oils',
          logo: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=200&h=100&fit=crop',
          product: 'Chakra Essential Oil Blends',
          collaboration: 'Custom aromatherapy products'
        },
        {
          name: 'Crystal Consciousness',
          logo: 'https://images.unsplash.com/photo-1518709414733-6fc83da70b68?w=200&h=100&fit=crop',
          product: 'Healing Crystals & Jewelry',
          collaboration: 'Therapeutic crystal sets'
        },
        {
          name: 'Sacred Sound',
          logo: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=100&fit=crop',
          product: 'Singing Bowls & Sound Therapy',
          collaboration: 'Vibrational healing tools'
        },
        {
          name: 'Mindful Nutrition',
          logo: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=200&h=100&fit=crop',
          product: 'Chakra-Supporting Supplements',
          collaboration: 'Nutritional wellness programs'
        }
      ]
    },
    {
      category: 'Conscious Business Networks',
      description: 'Organizations promoting ethical and spiritual business practices',
      partners: [
        {
          name: 'Conscious Capitalism Alliance',
          logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=100&fit=crop',
          focus: 'Ethical Business Practices',
          collaboration: 'Leadership consciousness programs'
        },
        {
          name: 'Spiritual Entrepreneurs Network',
          logo: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=100&fit=crop',
          focus: 'Heart-Centered Business',
          collaboration: 'Entrepreneur mentorship circles'
        },
        {
          name: 'Global Wellness Institute',
          logo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=100&fit=crop',
          focus: 'Wellness Industry Standards',
          collaboration: 'Research & certification programs'
        },
        {
          name: 'Transformational Leadership Council',
          logo: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=200&h=100&fit=crop',
          focus: 'Personal Development Leaders',
          collaboration: 'Speaker bureau & events'
        }
      ]
    }
  ];

  const achievements = [
    {
      icon: 'Award',
      title: 'Certified Partner',
      description: 'International Coaching Federation',
      color: 'text-blue-500'
    },
    {
      icon: 'Star',
      title: 'Featured Expert',
      description: 'Wellness Tourism Association',
      color: 'text-yellow-500'
    },
    {
      icon: 'Users',
      title: 'Advisory Board Member',
      description: 'Holistic Health Alliance',
      color: 'text-green-500'
    },
    {
      icon: 'Heart',
      title: 'Endorsed Practitioner',
      description: 'Global Chakra Institute',
      color: 'text-purple-500'
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary to-crown-chakra text-white text-sm font-inter font-medium mb-6">
            <Icon name="Handshake" size={16} className="mr-2" />
            Trusted Partnerships
          </div>
          
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Collaborative Healing Network
          </h2>
          
          <p className="text-muted-foreground font-inter text-xl max-w-2xl mx-auto">
            Building a global ecosystem of conscious partnerships that amplify transformation 
            and create deeper opportunities for spiritual growth and healing.
          </p>
        </div>

        {/* Partnership Categories */}
        <div className="space-y-16">
          {partnershipCategories?.map((category, categoryIndex) => (
            <div key={categoryIndex} className="space-y-8">
              {/* Category Header */}
              <div className="text-center">
                <h3 className="font-playfair text-2xl font-bold text-foreground mb-3">
                  {category?.category}
                </h3>
                <p className="text-muted-foreground font-inter text-lg">
                  {category?.description}
                </p>
              </div>

              {/* Partners Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category?.partners?.map((partner, partnerIndex) => (
                  <div
                    key={partnerIndex}
                    className="group bg-card rounded-xl p-6 sacred-shadow hover:shadow-2xl transition-all duration-300 text-center"
                  >
                    {/* Partner Logo/Image */}
                    <div className="relative mb-4 overflow-hidden rounded-lg">
                      <img
                        src={partner?.logo}
                        alt={partner?.name}
                        className="w-full h-20 object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Partner Info */}
                    <h4 className="font-playfair text-lg font-semibold text-foreground mb-2">
                      {partner?.name}
                    </h4>
                    
                    <div className="text-sm text-muted-foreground mb-3">
                      {partner?.location || partner?.specialty || partner?.product || partner?.focus}
                    </div>
                    
                    <div className="text-xs text-muted-foreground bg-muted/50 rounded-full px-3 py-1">
                      {partner?.collaboration}
                    </div>

                    {/* Hover Effect */}
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Icon name="ExternalLink" size={16} className="text-primary mx-auto" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Achievements & Certifications */}
        <div className="mt-20 bg-muted/30 rounded-2xl p-8">
          <div className="text-center mb-12">
            <h3 className="font-playfair text-3xl font-bold text-foreground mb-4">
              Professional Recognition
            </h3>
            <p className="text-muted-foreground font-inter text-lg">
              Honored to be recognized by leading organizations in the wellness and spiritual development industry
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements?.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-card shadow-lg flex items-center justify-center mx-auto mb-4">
                  <Icon name={achievement?.icon} size={24} className={achievement?.color} />
                </div>
                <h4 className="font-playfair text-lg font-semibold text-foreground mb-2">
                  {achievement?.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {achievement?.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Partnership Benefits */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center mx-auto mb-4">
              <Icon name="Globe" size={24} color="white" />
            </div>
            <h4 className="font-playfair text-xl font-semibold text-foreground mb-3">
              Global Reach
            </h4>
            <p className="text-muted-foreground font-inter">
              Access to healing opportunities worldwide through our extensive partner network
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center mx-auto mb-4">
              <Icon name="Shield" size={24} color="white" />
            </div>
            <h4 className="font-playfair text-xl font-semibold text-foreground mb-3">
              Quality Assurance
            </h4>
            <p className="text-muted-foreground font-inter">
              All partners are carefully vetted to ensure the highest standards of integrity and effectiveness
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center mx-auto mb-4">
              <Icon name="Heart" size={24} color="white" />
            </div>
            <h4 className="font-playfair text-xl font-semibold text-foreground mb-3">
              Holistic Support
            </h4>
            <p className="text-muted-foreground font-inter">
              Comprehensive ecosystem supporting every aspect of your transformation journey
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnershipLogos;