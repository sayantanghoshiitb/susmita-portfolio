import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InstagramFeed = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const instagramPosts = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      caption: 'Morning chakra meditation in nature 🌅 Starting the day with root chakra grounding to feel stable and secure. What\'s your morning spiritual practice?',
      likes: 1247,
      comments: 89,
      timeAgo: '2 hours ago',
      type: 'image'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&h=400&fit=crop',
      caption: 'Behind the scenes of our group chakra healing session ✨ The energy in the room was absolutely incredible! Swipe to see the transformation.',
      likes: 892,
      comments: 156,
      timeAgo: '6 hours ago',
      type: 'carousel'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?w=400&h=400&fit=crop',
      caption: 'Client success story! Sarah went from financial anxiety to abundance mindset 💰 Her root chakra transformation is truly inspiring.',
      likes: 2156,
      comments: 234,
      timeAgo: '1 day ago',
      type: 'image'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=400&h=400&fit=crop',
      caption: 'Heart chakra healing crystals arrangement 💎 Rose quartz, green aventurine, and amazonite for opening to love and compassion.',
      likes: 1534,
      comments: 98,
      timeAgo: '2 days ago',
      type: 'image'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop',
      caption: 'Wisdom Wednesday: "Your chakras are the gateway to your highest self" 🙏 Which chakra are you focusing on this week?',
      likes: 967,
      comments: 145,
      timeAgo: '3 days ago',
      type: 'quote'
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      caption: 'Throat chakra activation workshop recap! 🎤 Amazing breakthroughs in authentic communication and speaking truth.',
      likes: 1789,
      comments: 201,
      timeAgo: '4 days ago',
      type: 'video'
    },
    {
      id: 7,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
      caption: 'Sacred space setup for tonight\'s full moon ceremony 🌕 Crown chakra connection under the moonlight.',
      likes: 1345,
      comments: 178,
      timeAgo: '5 days ago',
      type: 'image'
    },
    {
      id: 8,
      image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&h=400&fit=crop',
      caption: 'Community love! ❤️ Thank you all for sharing your transformation stories. You inspire me every day!',
      likes: 2890,
      comments: 456,
      timeAgo: '1 week ago',
      type: 'image'
    },
    {
      id: 9,
      image: 'https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?w=400&h=400&fit=crop',
      caption: 'Sacral chakra creativity flow 🎨 When your creative energy is balanced, magic happens! What are you creating?',
      likes: 1456,
      comments: 123,
      timeAgo: '1 week ago',
      type: 'image'
    }
  ];

  const postsPerSlide = 6;
  const totalSlides = Math.ceil(instagramPosts?.length / postsPerSlide);

  const currentPosts = instagramPosts?.slice(
    currentSlide * postsPerSlide,
    (currentSlide + 1) * postsPerSlide
  );

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const getPostIcon = (type) => {
    switch (type) {
      case 'video': return 'Play';
      case 'carousel': return 'Images';
      case 'quote': return 'Quote';
      default: return null;
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm font-inter font-medium mb-6">
            <Icon name="Instagram" size={16} className="mr-2" />
            Live from Instagram
          </div>
          
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Daily Spiritual Insights
          </h2>
          
          <p className="text-muted-foreground font-inter text-xl max-w-2xl mx-auto mb-8">
            Follow our journey on Instagram for daily chakra wisdom, behind-the-scenes moments, 
            and real-time community engagement.
          </p>

          <Button
            variant="default"
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
            iconName="Instagram"
            iconPosition="left"
          >
            Follow @chakralifecoaching
          </Button>
        </div>

        {/* Instagram Feed Grid */}
        <div className="relative">
          {/* Navigation Arrows */}
          {totalSlides > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors duration-200"
                disabled={currentSlide === 0}
              >
                <Icon name="ChevronLeft" size={20} className="text-foreground" />
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors duration-200"
                disabled={currentSlide === totalSlides - 1}
              >
                <Icon name="ChevronRight" size={20} className="text-foreground" />
              </button>
            </>
          )}

          {/* Posts Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {currentPosts?.map((post) => (
              <div
                key={post?.id}
                className="group relative bg-card rounded-xl overflow-hidden sacred-shadow hover:shadow-2xl transition-all duration-300 cursor-pointer aspect-square"
              >
                {/* Post Image */}
                <div className="relative w-full h-full">
                  <img
                    src={post?.image}
                    alt="Instagram post"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  
                  {/* Post Type Icon */}
                  {getPostIcon(post?.type) && (
                    <div className="absolute top-3 right-3">
                      <div className="w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <Icon name={getPostIcon(post?.type)} size={14} color="white" />
                      </div>
                    </div>
                  )}

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="flex items-center justify-center space-x-4 mb-2">
                        <div className="flex items-center space-x-1">
                          <Icon name="Heart" size={16} />
                          <span className="text-sm font-medium">{post?.likes?.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="MessageCircle" size={16} />
                          <span className="text-sm font-medium">{post?.comments}</span>
                        </div>
                      </div>
                      <p className="text-xs px-2 line-clamp-2">
                        {post?.caption}
                      </p>
                    </div>
                  </div>

                  {/* Instagram Icon */}
                  <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                      <Icon name="Instagram" size={16} color="white" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Slide Indicators */}
          {totalSlides > 1 && (
            <div className="flex justify-center items-center space-x-2 mt-8">
              {Array.from({ length: totalSlides })?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentSlide
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600' :'bg-muted'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Community Engagement Stats */}
        <div className="mt-16 bg-card rounded-2xl p-8 sacred-shadow">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Users" size={20} color="white" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-2 font-playfair">85K+</div>
              <div className="font-inter font-semibold text-foreground mb-1">Followers</div>
              <p className="text-sm text-muted-foreground">Growing spiritual community</p>
            </div>
            
            <div>
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Heart" size={20} color="white" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-2 font-playfair">15K</div>
              <div className="font-inter font-semibold text-foreground mb-1">Avg. Likes</div>
              <p className="text-sm text-muted-foreground">Per post engagement</p>
            </div>
            
            <div>
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="MessageCircle" size={20} color="white" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-2 font-playfair">2.5K</div>
              <div className="font-inter font-semibold text-foreground mb-1">Comments</div>
              <p className="text-sm text-muted-foreground">Monthly conversations</p>
            </div>
            
            <div>
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Share" size={20} color="white" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-2 font-playfair">95%</div>
              <div className="font-inter font-semibold text-foreground mb-1">Share Rate</div>
              <p className="text-sm text-muted-foreground">Content shared by followers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;