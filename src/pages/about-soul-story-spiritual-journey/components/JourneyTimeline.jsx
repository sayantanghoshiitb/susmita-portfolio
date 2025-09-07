import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const JourneyTimeline = () => {
  const [activeStep, setActiveStep] = useState(0);

  const journeySteps = [
    {
      id: 1,
      year: "2016",
      chakra: "root-chakra",
      title: "Data Architecture and Engineering",
      subtitle: "Python, PySpark, and SQL",
      description: `Design and implemented scalable data pipelines. Transform complex data ecosystems into streamlined, high-performance infrastructure that supports business growth.`,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
      icon: "AlertTriangle",
      color: "from-root-chakra to-root-chakra/80"
    },
    {
      id: 2,
      year: "2017",
      chakra: "sacral-chakra",
      title: "Data Governance and Compliance",
      subtitle: "Collibra platform and metadata management",
      description: `Ensure your data strategy meets European regulatory requirements while maximizing business value.`,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      icon: "Flame",
      color: "from-sacral-chakra to-sacral-chakra/80"
    },
    {
      id: 3,
      year: "2018",
      chakra: "solar-chakra",
      title: "Advanced Analytics and AI ",
      subtitle: "Banking and financial services",
      description: `Bridge the gap between raw data and actionable insights using machine learning, statistical analysis, and predictive modeling to drive strategic decision-making.`,
      image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&h=300&fit=crop",
      icon: "Sun",
      color: "from-solar-chakra to-solar-chakra/80"
    },
    {
      id: 4,
      year: "2019",
      chakra: "heart-chakra",
      title: "Enterprise System Integration",
      subtitle: "Azure Synapse, Informatica, and SAP PowerDesigner",
      description: `Seamlessly connect disparate systems to create unified data landscapes that eliminate silos.`,
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop",
      icon: "Heart",
      color: "from-heart-chakra to-heart-chakra/80"
    },
    // {
    //   id: 5,
    //   year: "2020",
    //   chakra: "throat-chakra",
    //   title: "Finding My Voice",
    //   subtitle: "Speaking Truth & Teaching",
    //   description: `The pandemic forced everyone to slow down and look within. My throat chakra opened as I found my voice as a teacher and guide.\n\nI started sharing my story online, teaching chakra healing principles, and speaking at virtual wellness events. My authentic voice was finally emerging after years of corporate conditioning.`,
    //   image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=400&h=300&fit=crop",
    //   icon: "Mic",
    //   color: "from-throat-chakra to-throat-chakra/80"
    // },
    // {
    //   id: 6,
    //   year: "2021",
    //   chakra: "third-eye-chakra",
    //   title: "Developing Intuition",
    //   subtitle: "Advanced Training & Inner Wisdom",
    //   description: `My third eye chakra opened through advanced meditation practices and intuitive development training. I could sense energy blocks in clients before they even spoke.\n\nThis intuitive gift became the cornerstone of my unique approach - combining ancient chakra wisdom with modern psychology and intuitive insights.`,
    //   image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
    //   icon: "Eye",
    //   color: "from-third-eye-chakra to-third-eye-chakra/80"
    // },
    // {
    //   id: 7,
    //   year: "2022-Present",
    //   chakra: "crown-chakra",
    //   title: "Living My Purpose",
    //   subtitle: "Building Chakra Life Coaching",
    //   description: `My crown chakra fully opened as I stepped into my role as a spiritual guide. I launched Chakra Life Coaching to help others experience the same transformation I'd found.\n\nToday, I've helped over 500 people heal their energy and reclaim their power. Every day, I'm grateful for that breaking point that led me to my true calling.`,
    //   image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    //   icon: "Crown",
    //   color: "from-crown-chakra to-crown-chakra/80"
    // }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center">
              <Icon name="MapPin" size={16} color="white" />
            </div>
            <span className="font-inter text-sm font-medium text-primary uppercase tracking-wider">
              Career Journey
            </span>
          </div>
          <h2 className="font-playfair text-3xl lg:text-5xl font-bold text-foreground mb-4">
            My Expertise
            {/* <span className="block text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
              Expertise
            </span> */}
          </h2>
          {/* <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto">
            Each step of my journey corresponds to healing a different chakra, showing how I transformed pain into purpose and wounds into wisdom.
          </p> */}
        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-root-chakra via-solar-chakra via-heart-chakra via-throat-chakra to-crown-chakra"></div>

            {journeySteps?.map((step, index) => (
              <div key={step?.id} className={`relative flex items-center mb-16 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                {/* Content */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <div className="bg-card p-6 rounded-xl border border-border sacred-shadow hover:shadow-lg transition-all duration-300">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="font-inter text-sm font-bold text-primary">{step?.year}</span>
                      <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${step?.color} flex items-center justify-center`}>
                        <Icon name={step?.icon} size={12} color="white" />
                      </div>
                    </div>
                    <h3 className="font-playfair text-xl font-bold text-foreground mb-2">{step?.title}</h3>
                    <p className="font-inter text-sm font-medium text-primary mb-3">{step?.subtitle}</p>
                    <p className="font-inter text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                      {step?.description}
                    </p>
                  </div>
                </div>

                {/* Center Circle */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-background to-card border-4 border-primary flex items-center justify-center z-10">
                  <Icon name={step?.icon} size={20} className="text-primary" />
                </div>

                {/* Image */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'pl-8' : 'pr-8'}`}>
                  <div className="relative overflow-hidden rounded-xl">
                    <Image
                      src={step?.image}
                      alt={`${step?.title} - Chakra healing journey step`}
                      className="w-full h-48 object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${step?.color} opacity-20`}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden">
          <div className="space-y-8">
            {journeySteps?.map((step, index) => (
              <div key={step?.id} className="relative">
                <div className="flex items-start space-x-4">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br ${step?.color} flex items-center justify-center`}>
                    <Icon name={step?.icon} size={20} color="white" />
                  </div>
                  <div className="flex-1">
                    <div className="bg-card p-6 rounded-xl border border-border sacred-shadow">
                      <div className="flex items-center space-x-3 mb-3">
                        <span className="font-inter text-sm font-bold text-primary">{step?.year}</span>
                      </div>
                      <h3 className="font-playfair text-xl font-bold text-foreground mb-2">{step?.title}</h3>
                      <p className="font-inter text-sm font-medium text-primary mb-3">{step?.subtitle}</p>
                      <div className="mb-4">
                        <Image
                          src={step?.image}
                          alt={`${step?.title} - Chakra healing journey step`}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      </div>
                      <p className="font-inter text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                        {step?.description}
                      </p>
                    </div>
                  </div>
                </div>
                {index < journeySteps?.length - 1 && (
                  <div className="absolute left-6 top-12 w-0.5 h-8 bg-gradient-to-b from-primary/50 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneyTimeline;