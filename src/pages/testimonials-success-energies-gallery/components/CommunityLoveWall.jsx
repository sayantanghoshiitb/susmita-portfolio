import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CommunityLoveWall = () => {
  const socialMentions = [
    {
      id: 1,
      platform: 'Instagram',
      username: '@sarah_transforms',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      content: `Just completed my first month with @chakralifecoaching and I'm already feeling so much more aligned! The root chakra work has completely shifted my relationship with money. 🙏✨`,
      likes: 47,
      date: '2 days ago',
      verified: true
    },
    {
      id: 2,
      platform: 'LinkedIn',username: 'Michael Chen',avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',content: `Neha's approach to chakra-based leadership coaching has transformed how I show up as a CEO. The solar plexus work gave me the confidence to make decisions I'd been avoiding for months.`,
      likes: 23,
      date: '1 week ago',
      verified: false
    },
    {
      id: 3,
      platform: 'Facebook',username: 'Emma Rodriguez',avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      content: `The heart chakra healing session was exactly what I needed after my divorce. Neha created such a safe space for me to rediscover self-love. Forever grateful! 💚`,
      likes: 89,
      date: '3 days ago',
      verified: false
    },
    {
      id: 4,
      platform: 'Twitter',username: '@creativejenna',avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
      content: `My sacral chakra was completely blocked and affecting my art. After working with @chakralifecoaching, I've created more in 3 months than I did all last year! 🎨`,
      likes: 156,
      date: '5 days ago',
      verified: true
    },
    {
      id: 5,
      platform: 'Instagram',
      username: '@mindful_marcus',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      content: `The third eye chakra work opened up intuitive abilities I didn't know I had. My business decisions are now guided by inner knowing rather than fear. Game changer! 👁️`,likes: 72,date: '1 week ago',
      verified: false
    },
    {
      id: 6,
      platform: 'LinkedIn',username: 'Dr. Priya Patel',avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',content: `As a healthcare professional, I was skeptical about chakra work. But Neha's evidence-based approach and the tangible results I experienced have made me a believer.`,
      likes: 34,
      date: '2 weeks ago',
      verified: true
    }
  ];

  const platformIcons = {
    Instagram: 'Instagram',
    LinkedIn: 'Linkedin',
    Facebook: 'Facebook',
    Twitter: 'Twitter'
  };

  const platformColors = {
    Instagram: 'from-pink-500 to-purple-500',
    LinkedIn: 'from-blue-600 to-blue-700',
    Facebook: 'from-blue-500 to-blue-600',
    Twitter: 'from-sky-400 to-sky-500'
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold text-foreground mb-4">
            Community Love Wall
          </h2>
          <p className="text-muted-foreground font-inter text-lg max-w-3xl mx-auto">
            Spontaneous appreciation and love from our amazing community across social media platforms. 
            Real people, real transformations, real gratitude.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {socialMentions?.map((mention) => (
            <div 
              key={mention?.id}
              className="bg-card rounded-xl p-6 sacred-shadow transform transition-all duration-300 hover:scale-105"
            >
              {/* Platform Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${platformColors?.[mention?.platform]} flex items-center justify-center`}>
                    <Icon 
                      name={platformIcons?.[mention?.platform]} 
                      size={16} 
                      color="white" 
                    />
                  </div>
                  <span className="font-inter font-medium text-foreground text-sm">
                    {mention?.platform}
                  </span>
                </div>
                
                <span className="text-muted-foreground text-xs font-inter">
                  {mention?.date}
                </span>
              </div>

              {/* User Info */}
              <div className="flex items-center space-x-3 mb-4">
                <Image
                  src={mention?.avatar}
                  alt={`${mention?.username} profile`}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex items-center space-x-1">
                  <span className="font-inter font-semibold text-foreground">
                    {mention?.username}
                  </span>
                  {mention?.verified && (
                    <Icon name="CheckCircle" size={16} className="text-blue-500" />
                  )}
                </div>
              </div>

              {/* Content */}
              <p className="text-foreground font-inter text-sm leading-relaxed mb-4">
                {mention?.content}
              </p>

              {/* Engagement */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Icon name="Heart" size={16} className="text-red-500" />
                  <span className="text-muted-foreground text-xs font-inter">
                    {mention?.likes}
                  </span>
                </div>
                <button className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-colors duration-200">
                  <Icon name="MessageCircle" size={16} />
                  <span className="text-xs font-inter">Reply</span>
                </button>
                <button className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-colors duration-200">
                  <Icon name="Share" size={16} />
                  <span className="text-xs font-inter">Share</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-primary to-crown-chakra rounded-2xl p-8 text-white">
            <h3 className="font-playfair text-2xl font-bold mb-4">
              Share Your Transformation Story
            </h3>
            <p className="font-inter mb-6 opacity-90">
              Have you experienced a transformation through chakra healing? We'd love to hear your story and celebrate your journey with our community.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg font-inter font-medium transition-colors duration-200 flex items-center space-x-2">
                <Icon name="Camera" size={18} />
                <span>Share Video</span>
              </button>
              <button className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg font-inter font-medium transition-colors duration-200 flex items-center space-x-2">
                <Icon name="PenTool" size={18} />
                <span>Write Story</span>
              </button>
              <button className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg font-inter font-medium transition-colors duration-200 flex items-center space-x-2">
                <Icon name="Hash" size={18} />
                <span>Tag Us</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityLoveWall;