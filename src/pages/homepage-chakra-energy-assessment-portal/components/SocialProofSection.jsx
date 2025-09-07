import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SocialProofSection = () => {
  const metrics = [
    {
      number: "500+",
      label: "Lives Transformed",
      icon: "Users",
      color: "heart-chakra"
    },
    {
      number: "10,000+",
      label: "Hours of Spiritual Guidance",
      icon: "Clock",
      color: "crown-chakra"
    },
    {
      number: "98%",
      label: "Client Satisfaction Rate",
      icon: "Star",
      color: "solar-chakra"
    },
    {
      number: "7",
      label: "Years of Expertise",
      icon: "Award",
      color: "third-eye-chakra"
    }
  ];

  const certifications = [
    {
      name: "Certified Chakra Healing Practitioner",
      organization: "International Chakra Institute",
      year: "2018",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=100&h=100&fit=crop"
    },
    {
      name: "Advanced Energy Healing Certification",
      organization: "Spiritual Wellness Academy",
      year: "2019",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    {
      name: "Life Coach Certification",
      organization: "International Coach Federation",
      year: "2017",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=100&h=100&fit=crop"
    },
    {
      name: "Reiki Master Teacher",
      organization: "Universal Life Church",
      year: "2020",
      image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=100&h=100&fit=crop"
    }
  ];

  const mediaFeatures = [
    {
      outlet: "Spiritual Living Magazine",
      title: "Rising Stars in Chakra Healing",
      type: "Feature Article",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=120&h=80&fit=crop"
    },
    {
      outlet: "Wellness Today Podcast",
      title: "Chakra Healing for Modern Life",
      type: "Podcast Interview",
      image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=120&h=80&fit=crop"
    },
    {
      outlet: "Mindful Business Summit",
      title: "Energy Leadership Workshop",
      type: "Keynote Speaker",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=120&h=80&fit=crop"
    },
    {
      outlet: "Holistic Health Expo",
      title: "Chakra Mastery Masterclass",
      type: "Workshop Leader",
      image: "https://images.unsplash.com/photo-1559223607-b4d0555ae227?w=120&h=80&fit=crop"
    }
  ];

  const clientLogos = [
    {
      name: "Wellness Corp",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=120&h=60&fit=crop",
      industry: "Corporate Wellness"
    },
    {
      name: "Mindful Entrepreneurs",
      image: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=120&h=60&fit=crop",
      industry: "Business Coaching"
    },
    {
      name: "Healing Arts Center",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=120&h=60&fit=crop",
      industry: "Wellness Center"
    },
    {
      name: "Spiritual Retreat Co",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=120&h=60&fit=crop",
      industry: "Retreat Center"
    },
    {
      name: "Conscious Living",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=120&h=60&fit=crop",
      industry: "Lifestyle Brand"
    },
    {
      name: "Energy Healers Guild",
      image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=120&h=60&fit=crop",
      industry: "Professional Association"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-muted to-card">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Metrics Section */}
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
            Trusted by Hundreds of{' '}
            <span className="bg-gradient-to-r from-primary to-crown-chakra bg-clip-text text-transparent">
              Transformation Seekers
            </span>
          </h2>
          <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto">
            Join a community of souls who have discovered their authentic power through chakra healing
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {metrics?.map((metric, index) => (
            <div
              key={index}
              className="text-center p-6 bg-background rounded-xl sacred-shadow hover:scale-105 transition-transform duration-300"
            >
              <div className={`w-16 h-16 bg-${metric?.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <Icon name={metric?.icon} size={24} color="white" />
              </div>
              <div className="font-playfair text-3xl font-bold text-foreground mb-2">
                {metric?.number}
              </div>
              <div className="font-inter text-sm text-muted-foreground">
                {metric?.label}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Section */}
        <div className="mb-20">
          <h3 className="font-playfair text-2xl font-bold text-foreground text-center mb-8">
            Professional Certifications & Training
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert, index) => (
              <div
                key={index}
                className="bg-background rounded-lg p-6 sacred-shadow hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-16 h-16 rounded-lg overflow-hidden mb-4">
                  <Image
                    src={cert?.image}
                    alt={cert?.organization}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-inter font-semibold text-foreground text-sm mb-2">
                  {cert?.name}
                </h4>
                <p className="font-inter text-xs text-muted-foreground mb-1">
                  {cert?.organization}
                </p>
                <p className="font-inter text-xs text-primary font-medium">
                  {cert?.year}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Media Features Section */}
        <div className="mb-20">
          <h3 className="font-playfair text-2xl font-bold text-foreground text-center mb-8">
            Featured In & Speaking Engagements
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mediaFeatures?.map((feature, index) => (
              <div
                key={index}
                className="bg-background rounded-lg overflow-hidden sacred-shadow hover:shadow-lg transition-shadow duration-300"
              >
                <div className="h-20 overflow-hidden">
                  <Image
                    src={feature?.image}
                    alt={feature?.outlet}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <div className="text-xs text-primary font-medium mb-1">
                    {feature?.type}
                  </div>
                  <h4 className="font-inter font-semibold text-foreground text-sm mb-1">
                    {feature?.title}
                  </h4>
                  <p className="font-inter text-xs text-muted-foreground">
                    {feature?.outlet}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Logos Section */}
        <div>
          <h3 className="font-playfair text-2xl font-bold text-foreground text-center mb-8">
            Trusted by Leading Organizations
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
            {clientLogos?.map((client, index) => (
              <div
                key={index}
                className="bg-background rounded-lg p-4 sacred-shadow hover:shadow-lg transition-shadow duration-300 group"
              >
                <div className="h-12 flex items-center justify-center mb-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                  <Image
                    src={client?.image}
                    alt={client?.name}
                    className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <div className="text-center">
                  <div className="font-inter text-xs font-medium text-foreground">
                    {client?.name}
                  </div>
                  <div className="font-inter text-xs text-muted-foreground">
                    {client?.industry}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 opacity-60">
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={20} className="text-success" />
            <span className="font-inter text-sm text-muted-foreground">SSL Secured</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Lock" size={20} className="text-success" />
            <span className="font-inter text-sm text-muted-foreground">Privacy Protected</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Award" size={20} className="text-success" />
            <span className="font-inter text-sm text-muted-foreground">Certified Professional</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Heart" size={20} className="text-success" />
            <span className="font-inter text-sm text-muted-foreground">30-Day Guarantee</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;