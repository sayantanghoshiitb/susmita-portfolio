import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlumniNetwork = () => {
  const [activeTab, setActiveTab] = useState('featured');

  const featuredAlumni = [
    {
      id: 1,
      name: 'Sarah Chen',
      title: 'Transformational Coach',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
      program: 'Complete Chakra Mastery',
      completedYear: 2023,
      currentRole: 'Leading her own coaching practice',
      transformation: 'From financial anxiety to 7-figure business owner',
      testimonial: 'The chakra work didn\'t just heal me - it gave me the tools to help hundreds of others transform their lives.',
      achievements: [
        'Built 7-figure coaching business',
        'Helped 500+ clients transform',
        'Featured in Forbes & Entrepreneur',
        'Certified Chakra Practitioner'
      ],
      connectionYears: 2,
      mentorshipOffered: true,
      featured: true
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      title: 'Creative Agency Owner',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
      program: 'Sacral Chakra Intensive',
      completedYear: 2022,
      currentRole: 'Award-winning Creative Director',
      transformation: 'From creative block to industry recognition',
      testimonial: 'My creative breakthrough changed everything. I now run an agency that\'s won multiple international awards.',
      achievements: [
        'Won 5 industry awards',
        'Agency revenue: $2M annually',
        '50+ high-profile clients',
        'Speaker at design conferences'
      ],
      connectionYears: 3,
      mentorshipOffered: true,
      featured: true
    },
    {
      id: 3,
      name: 'Dr. Amanda Foster',
      title: 'Holistic Wellness Center Director',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=300&fit=crop&crop=face',
      program: 'Heart Chakra Healing',
      completedYear: 2023,
      currentRole: 'Integrating chakra work into medical practice',
      transformation: 'From burnout physician to holistic healer',
      testimonial: 'I\'ve found the perfect balance between traditional medicine and spiritual healing. My patients feel the difference.',
      achievements: [
        'Opened holistic wellness center',
        'Trained 100+ medical professionals',
        'Published research on chakra healing',
        'TEDx speaker on integrative medicine'
      ],
      connectionYears: 1,
      mentorshipOffered: false,
      featured: true
    },
    {
      id: 4,
      name: 'James Thompson',
      title: 'Conscious Business Consultant',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
      program: 'Third Eye Activation',
      completedYear: 2022,
      currentRole: 'Helping CEOs develop intuitive leadership',
      transformation: 'From analysis paralysis to intuitive decision-making',
      testimonial: 'My business tripled after learning to trust my intuition. Now I help other leaders do the same.',
      achievements: [
        'Consulted for Fortune 500 companies',
        'Developed "Intuitive Leadership" program',
        'Author of bestselling business book',
        'Keynote speaker worldwide'
      ],
      connectionYears: 2,
      mentorshipOffered: true,
      featured: false
    },
    {
      id: 5,
      name: 'Lisa Park',
      title: 'International Speaker & Author',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&crop=face',
      program: 'Throat Chakra Mastery',
      completedYear: 2023,
      currentRole: 'Empowering others to find their voice',
      transformation: 'From stage fright to global speaking stages',
      testimonial: 'Finding my authentic voice changed my life. Now I help others discover theirs on stages worldwide.',
      achievements: [
        'Spoke in 25+ countries',
        'Published 3 bestselling books',
        'Created "Voice of Truth" program',
        'Mentored 1000+ speakers'
      ],
      connectionYears: 1,
      mentorshipOffered: true,
      featured: false
    },
    {
      id: 6,
      name: 'Rachel Green',
      title: 'Spiritual Teacher & Guide',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face',
      program: 'Crown Chakra Awakening',
      completedYear: 2022,
      currentRole: 'Teaching spiritual development globally',
      transformation: 'From spiritual seeker to spiritual teacher',
      testimonial: 'The crown chakra work connected me to my purpose. I now guide others on their spiritual journey.',
      achievements: [
        'Certified Spiritual Teacher',
        'Online courses: 10,000+ students',
        'Retreat leader in 15 countries',
        'YouTube channel: 500K subscribers'
      ],
      connectionYears: 2,
      mentorshipOffered: true,
      featured: false
    }
  ];

  const alumniPrograms = [
    {
      program: 'Complete Chakra Mastery',
      graduates: 450,
      successRate: '96%',
      color: 'bg-gradient-to-r from-primary to-crown-chakra'
    },
    {
      program: 'Root Chakra Foundation',
      graduates: 320,
      successRate: '94%',
      color: 'bg-gradient-to-r from-red-500 to-red-600'
    },
    {
      program: 'Heart Chakra Healing',
      graduates: 280,
      successRate: '98%',
      color: 'bg-gradient-to-r from-green-500 to-green-600'
    },
    {
      program: 'Throat Chakra Mastery',
      graduates: 195,
      successRate: '95%',
      color: 'bg-gradient-to-r from-blue-500 to-blue-600'
    }
  ];

  const longTermOutcomes = [
    {
      metric: '89%',
      description: 'Continue personal development journey',
      icon: 'TrendingUp'
    },
    {
      metric: '76%',
      description: 'Report sustained life improvements',
      icon: 'Heart'
    },
    {
      metric: '65%',
      description: 'Pursue spiritual or coaching careers',
      icon: 'Users'
    },
    {
      metric: '84%',
      description: 'Recommend programs to others',
      icon: 'Share'
    }
  ];

  const filteredAlumni = activeTab === 'featured' 
    ? featuredAlumni?.filter(alumni => alumni?.featured)
    : featuredAlumni;

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary to-crown-chakra text-white text-sm font-inter font-medium mb-6">
            <Icon name="GraduationCap" size={16} className="mr-2" />
            Alumni Network
          </div>
          
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Long-term Transformation Stories
          </h2>
          
          <p className="text-muted-foreground font-inter text-xl max-w-2xl mx-auto">
            Our alumni continue to inspire us with their ongoing growth and the ripple effect 
            of transformation in their communities and careers.
          </p>
        </div>

        {/* Alumni Programs Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {alumniPrograms?.map((program, index) => (
            <div key={index} className="bg-card rounded-xl p-6 sacred-shadow text-center">
              <div className={`w-16 h-16 rounded-full ${program?.color} flex items-center justify-center mx-auto mb-4`}>
                <Icon name="Award" size={24} color="white" />
              </div>
              <h3 className="font-inter font-semibold text-foreground mb-2">
                {program?.program}
              </h3>
              <div className="text-2xl font-bold text-primary mb-1 font-playfair">
                {program?.graduates}
              </div>
              <div className="text-sm text-muted-foreground mb-2">Graduates</div>
              <div className="text-sm text-secondary font-medium">
                {program?.successRate} Success Rate
              </div>
            </div>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-card rounded-lg p-1 sacred-shadow">
            <button
              onClick={() => setActiveTab('featured')}
              className={`px-6 py-3 rounded-md font-inter font-medium transition-all duration-200 ${
                activeTab === 'featured' ?'bg-primary text-white' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Featured Alumni
            </button>
            <button
              onClick={() => setActiveTab('all')}
              className={`px-6 py-3 rounded-md font-inter font-medium transition-all duration-200 ${
                activeTab === 'all' ?'bg-primary text-white' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              All Alumni
            </button>
          </div>
        </div>

        {/* Alumni Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredAlumni?.map((alumni) => (
            <div key={alumni?.id} className="group bg-card rounded-2xl overflow-hidden sacred-shadow hover:shadow-2xl transition-all duration-500">
              {/* Alumni Header */}
              <div className="relative p-6">
                {alumni?.featured && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-accent to-secondary px-3 py-1 rounded-full text-white text-xs font-inter font-medium">
                    Featured
                  </div>
                )}

                <div className="flex items-center space-x-4 mb-4">
                  <div className="relative">
                    <img
                      src={alumni?.image}
                      alt={alumni?.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    {alumni?.mentorshipOffered && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <Icon name="Users" size={12} color="white" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-playfair text-xl font-semibold text-foreground">
                      {alumni?.name}
                    </h3>
                    <p className="text-muted-foreground font-inter text-sm">
                      {alumni?.title}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Program:</span>
                    <span className="font-medium text-foreground">{alumni?.program}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Completed:</span>
                    <span className="font-medium text-foreground">{alumni?.completedYear}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Connection:</span>
                    <span className="font-medium text-foreground">{alumni?.connectionYears} years</span>
                  </div>
                </div>
              </div>

              {/* Transformation Story */}
              <div className="px-6 pb-4">
                <div className="bg-muted/50 rounded-lg p-4 mb-4">
                  <p className="text-sm text-foreground font-medium mb-2">
                    {alumni?.transformation}
                  </p>
                  <blockquote className="text-sm text-muted-foreground italic">
                    "{alumni?.testimonial}"
                  </blockquote>
                </div>

                {/* Current Role */}
                <div className="mb-4">
                  <h4 className="font-inter font-semibold text-foreground mb-2">Current Role:</h4>
                  <p className="text-sm text-muted-foreground">{alumni?.currentRole}</p>
                </div>

                {/* Key Achievements */}
                <div className="mb-4">
                  <h4 className="font-inter font-semibold text-foreground mb-2">Key Achievements:</h4>
                  <ul className="space-y-1">
                    {alumni?.achievements?.slice(0, 3)?.map((achievement, index) => (
                      <li key={index} className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Icon name="Check" size={12} className="text-primary" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Connect Button */}
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    iconName="MessageCircle"
                    iconPosition="left"
                  >
                    Connect
                  </Button>
                  {alumni?.mentorshipOffered && (
                    <Button
                      variant="default"
                      size="sm"
                      className="flex-1"
                      iconName="Users"
                      iconPosition="left"
                    >
                      Mentorship
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Long-term Outcomes */}
        <div className="bg-card rounded-2xl p-8 sacred-shadow">
          <div className="text-center mb-8">
            <h3 className="font-playfair text-2xl font-bold text-foreground mb-4">
              Long-term Impact Study
            </h3>
            <p className="text-muted-foreground font-inter">
              Results from our 2-year follow-up study with program alumni
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {longTermOutcomes?.map((outcome, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center mx-auto mb-4">
                  <Icon name={outcome?.icon} size={20} color="white" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2 font-playfair">
                  {outcome?.metric}
                </div>
                <p className="text-sm text-muted-foreground font-inter">
                  {outcome?.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AlumniNetwork;