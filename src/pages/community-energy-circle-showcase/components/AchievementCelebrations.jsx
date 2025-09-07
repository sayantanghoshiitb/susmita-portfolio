import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AchievementCelebrations = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const achievementCategories = [
    { id: 'all', name: 'All Celebrations', icon: 'Star' },
    { id: 'breakthrough', name: 'First Breakthroughs', icon: 'Zap' },
    { id: 'transition', name: 'Life Transitions', icon: 'ArrowRight' },
    { id: 'awakening', name: 'Spiritual Awakenings', icon: 'Sun' },
    { id: 'leadership', name: 'Leadership Development', icon: 'Crown' }
  ];

  const achievements = [
    {
      id: 1,
      category: 'breakthrough',
      type: 'First Chakra Breakthrough',
      client: 'Sarah M.',
      title: 'Root Chakra Activation Success',
      description: 'After months of financial anxiety, Sarah experienced her first major root chakra breakthrough during our session.',
      milestone: 'First time feeling financially secure in 5 years',
      date: 'December 15, 2024',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=300&fit=crop&crop=face',
      celebration: 'Treated herself to a weekend retreat she\'d been wanting for years',
      impact: 'Gained confidence to negotiate salary increase',
      chakra: 'Root',
      featured: true
    },
    {
      id: 2,
      category: 'transition',
      type: 'Major Life Transition',
      client: 'Michael R.',
      title: 'Career Transition Completion',
      description: 'Successfully transitioned from corporate executive to conscious entrepreneur with full chakra alignment.',
      milestone: 'Launched heart-centered business earning 6-figures in first year',
      date: 'November 28, 2024',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=face',
      celebration: 'Hosted celebration dinner for family who supported the journey',
      impact: 'Inspired 3 other executives to make similar transitions',
      chakra: 'Solar Plexus',
      featured: true
    },
    {
      id: 3,
      category: 'awakening',
      type: 'Spiritual Awakening',
      client: 'Dr. Amanda F.',
      title: 'Crown Chakra Activation',
      description: 'Experienced profound spiritual awakening that transformed her medical practice into holistic healing center.',
      milestone: 'Direct connection to divine guidance established',
      date: 'October 22, 2024',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=300&fit=crop&crop=face',
      celebration: 'Organized healing circle for medical colleagues',
      impact: 'Integrated chakra healing into conventional medical practice',
      chakra: 'Crown',
      featured: true
    },
    {
      id: 4,
      category: 'leadership',
      type: 'Conscious Leadership Development',
      client: 'James T.',
      title: 'Intuitive Leadership Mastery',
      description: 'Developed extraordinary intuitive leadership abilities that transformed his company culture.',
      milestone: 'Led company to 300% growth through conscious leadership',
      date: 'September 18, 2024',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=300&fit=crop&crop=face',
      celebration: 'Implemented company-wide wellness and consciousness programs',
      impact: 'Became sought-after speaker on conscious business leadership',
      chakra: 'Third Eye',
      featured: false
    },
    {
      id: 5,
      category: 'breakthrough',
      type: 'Creative Block Release',
      client: 'Lisa P.',
      title: 'Sacral Chakra Liberation',
      description: 'Broke through 3-year creative block that was stifling her artistic expression.',
      milestone: 'Created 20 artworks in 2 months after breakthrough',
      date: 'August 30, 2024',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=300&fit=crop&crop=face',
      celebration: 'Organized first solo art exhibition showcasing new works',
      impact: 'Inspired other blocked artists to seek chakra healing',
      chakra: 'Sacral',
      featured: false
    },
    {
      id: 6,
      category: 'transition',
      type: 'Relationship Healing',
      client: 'David W.',
      title: 'Heart Chakra Opening',
      description: 'Healed from divorce trauma and opened heart to new love and deeper connections.',
      milestone: 'First healthy relationship in 5 years',
      date: 'July 14, 2024',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=300&fit=crop&crop=face',
      celebration: 'Renewed commitment to helping other divorced men heal',
      impact: 'Started support group for men going through divorce',
      chakra: 'Heart',
      featured: true
    },
    {
      id: 7,
      category: 'awakening',
      type: 'Voice Activation',
      client: 'Rachel G.',
      title: 'Throat Chakra Empowerment',
      description: 'Found authentic voice and courage to speak truth, leading to global speaking opportunities.',
      milestone: 'Delivered first keynote to 5,000 people',
      date: 'June 8, 2024',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop&crop=face',
      celebration: 'Launched podcast reaching 100K+ listeners monthly',
      impact: 'Became voice for women\'s empowerment in spirituality',
      chakra: 'Throat',
      featured: false
    },
    {
      id: 8,
      category: 'leadership',
      type: 'Authentic Leadership',
      client: 'Alex J.',
      title: 'Solar Plexus Confidence Boost',
      description: 'Overcame imposter syndrome to become confident, authentic leader in tech industry.',
      milestone: 'Closed $2M funding round with full confidence',
      date: 'May 25, 2024',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=300&fit=crop&crop=face',
      celebration: 'Implemented conscious leadership practices company-wide',
      impact: 'Mentoring other entrepreneurs struggling with self-doubt',
      chakra: 'Solar Plexus',
      featured: false
    }
  ];

  const filteredAchievements = activeCategory === 'all' 
    ? achievements 
    : achievements?.filter(achievement => achievement?.category === activeCategory);

  const getChakraColor = (chakra) => {
    const colors = {
      'Root': 'from-red-500 to-red-600',
      'Sacral': 'from-orange-500 to-orange-600',
      'Solar Plexus': 'from-yellow-500 to-yellow-600',
      'Heart': 'from-green-500 to-green-600',
      'Throat': 'from-blue-500 to-blue-600',
      'Third Eye': 'from-indigo-500 to-indigo-600',
      'Crown': 'from-purple-500 to-purple-600'
    };
    return colors?.[chakra] || 'from-primary to-crown-chakra';
  };

  const celebrationStats = [
    {
      number: '2,500+',
      label: 'Breakthroughs Celebrated',
      description: 'Major milestones achieved by our community',
      icon: 'Trophy'
    },
    {
      number: '95%',
      label: 'Goal Achievement Rate',
      description: 'Clients reaching their primary objectives',
      icon: 'Target'
    },
    {
      number: '78%',
      label: 'Exceed Expectations',
      description: 'Clients achieving more than originally hoped',
      icon: 'TrendingUp'
    },
    {
      number: '24hrs',
      label: 'Average Celebration Response',
      description: 'Community support within first day',
      icon: 'Heart'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary to-crown-chakra text-white text-sm font-inter font-medium mb-6">
            <Icon name="PartyPopper" size={16} className="mr-2" />
            Achievement Celebrations
          </div>
          
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Milestone Moments
          </h2>
          
          <p className="text-muted-foreground font-inter text-xl max-w-2xl mx-auto mb-8">
            Every breakthrough deserves recognition. Celebrate the incredible milestones 
            our community members achieve on their transformation journey.
          </p>

          {/* Celebration Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {celebrationStats?.map((stat, index) => (
              <div key={index} className="bg-card/80 backdrop-blur-sm p-4 rounded-xl sacred-shadow border border-border/50">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center mx-auto mb-3">
                  <Icon name={stat?.icon} size={18} color="white" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1 font-playfair">
                  {stat?.number}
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
          {achievementCategories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setActiveCategory(category?.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 border ${
                activeCategory === category?.id
                  ? 'bg-primary text-white border-primary' :'bg-card text-muted-foreground border-border hover:border-primary hover:text-primary'
              }`}
            >
              <Icon name={category?.icon} size={18} />
              <span className="font-inter font-medium">{category?.name}</span>
            </button>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredAchievements?.map((achievement) => (
            <div
              key={achievement?.id}
              className="group bg-card rounded-2xl overflow-hidden sacred-shadow hover:shadow-2xl transition-all duration-500"
            >
              {/* Achievement Header */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={achievement?.image}
                  alt={achievement?.client}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Featured Badge */}
                {achievement?.featured && (
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-accent to-secondary px-3 py-1 rounded-full text-white text-xs font-inter font-medium">
                    Featured
                  </div>
                )}

                {/* Chakra Badge */}
                <div className="absolute top-4 right-4">
                  <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${getChakraColor(achievement?.chakra)} text-white text-xs font-inter font-medium`}>
                    {achievement?.chakra}
                  </div>
                </div>

                {/* Achievement Type */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center space-x-2 text-white mb-2">
                    <Icon name="Star" size={16} />
                    <span className="text-sm font-medium font-inter">{achievement?.type}</span>
                  </div>
                  <h3 className="font-playfair text-lg font-bold text-white">
                    {achievement?.title}
                  </h3>
                </div>
              </div>

              {/* Achievement Content */}
              <div className="p-6 space-y-4">
                {/* Client & Date */}
                <div className="flex justify-between items-center text-sm text-muted-foreground">
                  <span className="font-medium">{achievement?.client}</span>
                  <span>{achievement?.date}</span>
                </div>

                {/* Description */}
                <p className="text-muted-foreground font-inter text-sm line-clamp-2">
                  {achievement?.description}
                </p>

                {/* Milestone */}
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-start space-x-2">
                    <Icon name="Target" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-inter font-medium text-foreground text-sm mb-1">
                        Key Milestone:
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {achievement?.milestone}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Celebration & Impact */}
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <Icon name="PartyPopper" size={14} className="text-accent" />
                      <span className="font-inter font-medium text-foreground text-sm">Celebration:</span>
                    </div>
                    <p className="text-xs text-muted-foreground pl-6">
                      {achievement?.celebration}
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <Icon name="Ripple" size={14} className="text-secondary" />
                      <span className="font-inter font-medium text-foreground text-sm">Impact:</span>
                    </div>
                    <p className="text-xs text-muted-foreground pl-6">
                      {achievement?.impact}
                    </p>
                  </div>
                </div>

                {/* Action Button */}
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-200"
                  iconName="Heart"
                  iconPosition="left"
                >
                  Send Congratulations
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Community Celebration Call-to-Action */}
        <div className="bg-card rounded-2xl p-8 sacred-shadow text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center mx-auto mb-6">
            <Icon name="Users" size={24} color="white" />
          </div>
          
          <h3 className="font-playfair text-2xl font-bold text-foreground mb-4">
            Share Your Milestone
          </h3>
          
          <p className="text-muted-foreground font-inter mb-6 max-w-2xl mx-auto">
            Achieved a breakthrough in your chakra journey? We'd love to celebrate with you! 
            Your success story inspires others and strengthens our entire community.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant="default"
              className="bg-gradient-to-r from-accent to-secondary"
              iconName="Plus"
              iconPosition="left"
            >
              Share Achievement
            </Button>
            <Button
              variant="outline"
              iconName="Users"
              iconPosition="left"
            >
              Join Celebration Circle
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementCelebrations;