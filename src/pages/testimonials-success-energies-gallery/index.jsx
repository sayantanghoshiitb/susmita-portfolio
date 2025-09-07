import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import TestimonialVideoCard from './components/TestimonialVideoCard';
import ChakraFilter from './components/ChakraFilter';
import VideoModal from './components/VideoModal';
import WrittenTestimonialCard from './components/WrittenTestimonialCard';
import CommunityLoveWall from './components/CommunityLoveWall';
import FeaturedSuccessStories from './components/FeaturedSuccessStories';

const TestimonialsPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState('video'); // 'video' or 'written'

  // Mock video testimonials data
  const videoTestimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      title: 'Marketing Director',
      chakra: 'Root',
      thumbnail: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=300&fit=crop',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      duration: '3:45',
      preview: `Working with Neha completely transformed my relationship with money and career stability. I went from living paycheck to paycheck to building a 6-month emergency fund.`,
      fullStory: `When I first came to Neha, I was drowning in financial anxiety despite having a good job. My root chakra was completely blocked - I felt unsafe, unstable, and constantly worried about money. Through our work together, I discovered that my money fears stemmed from childhood experiences of financial instability.\n\nNeha guided me through powerful root chakra healing exercises that helped me feel grounded and secure for the first time in years. We worked on releasing limiting beliefs about money and my worthiness to receive abundance. The transformation was gradual but profound.\n\nNow, just eight months later, I've received two promotions, increased my salary by 40%, and built a solid emergency fund. More importantly, I feel confident and secure in my ability to create financial stability. The constant anxiety is gone, replaced by a deep sense of trust in my ability to provide for myself.`,
      beforeState: 'Living paycheck to paycheck, constant financial anxiety, feeling unsafe and unstable in career',afterState: 'Built 6-month emergency fund, received promotions, 40% salary increase, deep sense of financial security',
      results: [
        'Increased salary by 40% through two promotions','Built 6-month emergency fund from zero','Eliminated chronic financial anxiety','Developed confident money management skills','Created multiple income streams'
      ],
      program: 'Root Chakra Mastery',programDuration: '8 months',date: 'December 2024'
    },
    {
      id: 2,
      name: 'Michael Chen',title: 'Creative Director',chakra: 'Sacral',thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',duration: '4:12',preview: `My creative block was destroying my career and my relationship. Neha's sacral chakra work helped me rediscover my passion and creativity.`,
      fullStory: `I hadn't felt truly creative in over two years when I found Neha. As a creative director, this was devastating both professionally and personally. My sacral chakra was completely shut down - I felt emotionally numb, creatively blocked, and my relationship was suffering.\n\nNeha's approach was gentle but powerful. We worked on healing past traumas that had caused me to shut down emotionally and creatively. Through breathwork, visualization, and energy healing, I began to feel again. The first breakthrough came when I cried for the first time in months during our third session.\n\nThe creative floodgates opened after that. I started painting again, my work became more innovative and inspired, and my relationship deepened as I became more emotionally available. I've since launched my own creative agency and am happier than I've been in years.`,
      beforeState: 'Severe creative block, emotional numbness, relationship struggles, career stagnation',
      afterState: 'Creative breakthrough, emotional availability, thriving relationship, launched successful agency',
      results: [
        'Launched successful creative agency',
        'Restored emotional intimacy in relationship',
        'Completed 15+ personal art projects',
        'Won 3 industry awards for creative work',
        'Increased income by 60%'
      ],
      program: 'Sacral Chakra Healing',
      programDuration: '6 months',
      date: 'November 2024'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      title: 'Entrepreneur',
      chakra: 'Solar Plexus',
      thumbnail: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=300&fit=crop',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      duration: '5:23',
      preview: `I struggled with imposter syndrome and couldn't charge what I was worth. The solar plexus work gave me the confidence to step into my power.`,
      fullStory: `Despite running a successful consulting business, I was plagued by imposter syndrome and severely undercharging for my services. I felt like a fraud, constantly second-guessing myself and seeking validation from others. My solar plexus chakra was weak, and I had no sense of personal power.\n\nWorking with Neha was transformative. We uncovered deep-seated beliefs about my worthiness and capability that were sabotaging my success. Through powerful solar plexus activation exercises, I began to feel my own inner strength and authority for the first time.\n\nThe change was remarkable. I tripled my rates, started saying no to clients who weren't a good fit, and began speaking at industry conferences. My business revenue doubled, but more importantly, I finally feel confident in my abilities and worthy of success.`,
      beforeState: 'Severe imposter syndrome, undercharging for services, seeking constant validation, weak boundaries',
      afterState: 'Strong self-confidence, tripled rates, doubled revenue, speaking at conferences, clear boundaries',
      results: [
        'Tripled service rates from $75 to $225/hour',
        'Doubled annual business revenue',
        'Spoke at 8 industry conferences',
        'Built waiting list of ideal clients',
        'Eliminated imposter syndrome'
      ],
      program: 'Solar Plexus Activation',
      programDuration: '5 months',
      date: 'October 2024'
    },
    {
      id: 4,
      name: 'David Thompson',
      title: 'Life Coach',
      chakra: 'Heart',
      thumbnail: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=300&fit=crop',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
      duration: '6:15',
      preview: `After my divorce, I had walls around my heart. Neha helped me learn to love myself again and open to new relationships.`,
      fullStory: `My divorce left me emotionally devastated and unable to trust or love again. I had built walls around my heart so high that I couldn't even love myself, let alone be open to new relationships. As a life coach, I knew I needed to heal, but I couldn't do it alone.\n\nNeha's heart chakra work was exactly what I needed. She created such a safe, compassionate space for me to explore my pain and begin healing. We worked on forgiveness - both for my ex-wife and myself - and slowly, my heart began to open again.\n\nThe transformation was beautiful. I learned to love and accept myself fully, which allowed me to be vulnerable and open in relationships again. I'm now in a loving partnership and my coaching practice has flourished because I can hold space for others' hearts from a place of wholeness.`,
      beforeState: 'Emotionally closed after divorce, unable to trust, self-criticism, fear of vulnerability',afterState: 'Self-love and acceptance, new loving relationship, emotional availability, thriving practice',
      results: [
        'Developed deep self-love and acceptance','Entered healthy, loving relationship','Increased coaching income by 80%','Healed relationship with ex-wife','Became certified in heart-centered coaching'
      ],
      program: 'Heart Chakra Healing',programDuration: '7 months',date: 'September 2024'
    },
    {
      id: 5,
      name: 'Lisa Park',title: 'Public Speaker',chakra: 'Throat',thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=300&fit=crop',avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',duration: '4:38',
      preview: `I was terrified of public speaking despite it being my career. The throat chakra work helped me find my authentic voice and speak with confidence.`,
      fullStory: `Ironically, I made my living as a public speaker but was terrified every time I stepped on stage. I had developed elaborate coping mechanisms to hide my fear, but inside I was dying. My throat chakra was blocked by years of not speaking my truth and people-pleasing.\n\nNeha helped me understand that my fear wasn't really about public speaking - it was about being seen and heard authentically. We worked on clearing old patterns of silencing myself and not speaking up for what I believed in.\n\nThe breakthrough came during a speaking engagement where, for the first time, I spoke from my heart instead of my script. The audience response was incredible. Now I speak with confidence and authenticity, my bookings have tripled, and I finally feel like I'm sharing my true message with the world.`,
      beforeState: 'Severe stage fright, people-pleasing, fear of authentic expression, hidden anxiety',afterState: 'Confident authentic speaking, tripled bookings, clear communication, speaking truth',
      results: [
        'Tripled speaking engagement bookings','Eliminated stage fright and anxiety','Developed signature speaking style','Launched successful podcast','Became sought-after keynote speaker'
      ],
      program: 'Throat Chakra Activation',programDuration: '4 months',date: 'August 2024'
    },
    {
      id: 6,
      name: 'James Wilson',title: 'Business Consultant',chakra: 'Third Eye',thumbnail: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=300&fit=crop',avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',duration: '5:47',
      preview: `I was making decisions based on fear and analysis paralysis. Third eye activation helped me trust my intuition and make clear decisions.`,
      fullStory: `As a business consultant, I was supposed to help others make clear decisions, but I was stuck in analysis paralysis myself. I would overthink every decision, second-guess my intuition, and often make choices based on fear rather than wisdom.\n\nNeha's third eye chakra work opened up abilities I didn't know I had. We worked on meditation, visualization, and trusting my inner knowing. Slowly, I began to distinguish between the voice of fear and the voice of intuition.\n\nThe transformation in my decision-making has been remarkable. I now trust my first instincts, make decisions quickly and confidently, and my business has grown exponentially because I can see opportunities others miss. My clients often comment on my uncanny ability to see the heart of their challenges.`,
      beforeState: 'Analysis paralysis, fear-based decisions, disconnected from intuition, overthinking',afterState: 'Clear intuitive decision-making, quick confident choices, expanded business, trusted advisor',
      results: [
        'Increased business revenue by 150%','Developed reputation as visionary consultant','Reduced decision-making time by 80%','Created innovative business solutions','Built intuitive coaching program'
      ],
      program: 'Third Eye Activation',programDuration: '6 months',date: 'July 2024'
    }
  ];

  // Mock written testimonials data
  const writtenTestimonials = [
    {
      id: 1,
      name: 'Rachel Green',
      title: 'Yoga Instructor',
      chakra: 'Crown',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      content: `Working with Neha on my crown chakra opened me to a spiritual awakening I never expected. I went from feeling disconnected and purposeless to having a clear sense of my divine mission. My yoga classes are now filled with students who say they feel transformed just by being in my presence. The connection to source energy that Neha helped me cultivate has changed everything.`,
      timeline: '9 months'
    },
    {
      id: 2,
      name: 'Robert Kim',
      title: 'Financial Advisor',
      chakra: 'Root',
      avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=150&h=150&fit=crop&crop=face',
      content: `I never believed in chakras until my therapist recommended Neha for my anxiety around money. The root chakra work was incredibly grounding - literally. I went from panic attacks about finances to feeling completely secure and abundant. My practice has grown 300% because I now help clients from a place of genuine abundance rather than scarcity.`,
      timeline: '5 months'
    },
    {
      id: 3,
      name: 'Maria Santos',
      title: 'Artist & Mother',
      chakra: 'Sacral',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      content: `After having children, I lost touch with my creative and sensual self. Neha's sacral chakra healing helped me reclaim both my artistry and my femininity. I'm creating the best work of my life while being fully present as a mother. My marriage has also been revitalized - we're like newlyweds again!`,timeline: '7 months'
    },
    {
      id: 4,
      name: 'Alex Johnson',title: 'Tech Startup Founder',chakra: 'Solar Plexus',avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face',
      content: `The solar plexus work with Neha gave me the confidence to pitch my startup to investors. I went from being terrified of rejection to closing a $2M funding round. The inner power and self-assurance I developed through our sessions has been the key to my success as a leader.`,
      timeline: '4 months'
    },
    {
      id: 5,
      name: 'Dr. Jennifer Walsh',title: 'Physician',chakra: 'Heart',avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face',
      content: `Burnout had made me cynical and disconnected from my patients. The heart chakra healing with Neha restored my compassion and love for medicine. I now practice from a place of genuine care and presence. My patients notice the difference, and I've rediscovered why I became a doctor in the first place.`,
      timeline: '6 months'
    },
    {
      id: 6,
      name: 'Thomas Anderson',
      title: 'Corporate Trainer',
      chakra: 'Throat',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      content: `I was known for being articulate, but I wasn't speaking my truth. The throat chakra work helped me find my authentic voice. I left my corporate job to start my own training company focused on conscious leadership. I'm now speaking at conferences worldwide and finally sharing my real message.`,
      timeline: '5 months'
    }
  ];

  // Filter testimonials based on active filter
  const filteredVideoTestimonials = activeFilter === 'all' 
    ? videoTestimonials 
    : videoTestimonials?.filter(t => t?.chakra === activeFilter);

  const filteredWrittenTestimonials = activeFilter === 'all'
    ? writtenTestimonials
    : writtenTestimonials?.filter(t => t?.chakra === activeFilter);

  // Calculate testimonial counts for each filter
  const testimonialCounts = {
    all: videoTestimonials?.length + writtenTestimonials?.length,
    'Root': [...videoTestimonials, ...writtenTestimonials]?.filter(t => t?.chakra === 'Root')?.length,
    'Sacral': [...videoTestimonials, ...writtenTestimonials]?.filter(t => t?.chakra === 'Sacral')?.length,
    'Solar Plexus': [...videoTestimonials, ...writtenTestimonials]?.filter(t => t?.chakra === 'Solar Plexus')?.length,
    'Heart': [...videoTestimonials, ...writtenTestimonials]?.filter(t => t?.chakra === 'Heart')?.length,
    'Throat': [...videoTestimonials, ...writtenTestimonials]?.filter(t => t?.chakra === 'Throat')?.length,
    'Third Eye': [...videoTestimonials, ...writtenTestimonials]?.filter(t => t?.chakra === 'Third Eye')?.length,
    'Crown': [...videoTestimonials, ...writtenTestimonials]?.filter(t => t?.chakra === 'Crown')?.length
  };

  const handleVideoPlay = (testimonial) => {
    setSelectedVideo(testimonial);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedVideo(null);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Success Stories & Testimonials - Chakra Life Coaching</title>
        <meta name="description" content="Real transformation stories from clients who have experienced profound healing through chakra-based coaching. Watch video testimonials and read success stories organized by chakra focus areas." />
        <meta name="keywords" content="chakra healing testimonials, life coaching success stories, transformation stories, spiritual coaching results, chakra alignment testimonials" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary to-crown-chakra text-white text-sm font-inter font-medium mb-6">
                <Icon name="Heart" size={16} className="mr-2" />
                Real Stories, Real Transformations
              </div>
              
              <h1 className="font-playfair text-5xl md:text-6xl font-bold text-foreground mb-6">
                Success Energies
                <span className="block bg-gradient-to-r from-primary to-crown-chakra bg-clip-text text-transparent">
                  Gallery
                </span>
              </h1>
              
              <p className="text-muted-foreground font-inter text-xl max-w-3xl mx-auto mb-8">
                Discover powerful transformation stories from clients who have experienced profound healing 
                through chakra-based coaching. Each story represents a unique journey of growth, healing, and awakening.
              </p>

              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <div className="bg-card px-6 py-3 rounded-full sacred-shadow">
                  <div className="flex items-center space-x-2">
                    <Icon name="Users" size={20} className="text-primary" />
                    <span className="font-inter font-semibold text-foreground">500+</span>
                    <span className="text-muted-foreground font-inter">Lives Transformed</span>
                  </div>
                </div>
                <div className="bg-card px-6 py-3 rounded-full sacred-shadow">
                  <div className="flex items-center space-x-2">
                    <Icon name="Star" size={20} className="text-accent" />
                    <span className="font-inter font-semibold text-foreground">4.9/5</span>
                    <span className="text-muted-foreground font-inter">Average Rating</span>
                  </div>
                </div>
                <div className="bg-card px-6 py-3 rounded-full sacred-shadow">
                  <div className="flex items-center space-x-2">
                    <Icon name="Award" size={20} className="text-secondary" />
                    <span className="font-inter font-semibold text-foreground">98%</span>
                    <span className="text-muted-foreground font-inter">Success Rate</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chakra Filter */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ChakraFilter 
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              testimonialCounts={testimonialCounts}
            />
          </div>
        </section>

        {/* View Toggle */}
        <section className="py-8 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-center">
              <div className="bg-card rounded-lg p-1 sacred-shadow">
                <button
                  onClick={() => setCurrentView('video')}
                  className={`px-6 py-3 rounded-md font-inter font-medium transition-all duration-200 flex items-center space-x-2 ${
                    currentView === 'video' ?'bg-primary text-white' :'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name="Play" size={18} />
                  <span>Video Stories</span>
                  <span className="bg-white/20 text-xs px-2 py-1 rounded-full">
                    {filteredVideoTestimonials?.length}
                  </span>
                </button>
                <button
                  onClick={() => setCurrentView('written')}
                  className={`px-6 py-3 rounded-md font-inter font-medium transition-all duration-200 flex items-center space-x-2 ${
                    currentView === 'written' ?'bg-primary text-white' :'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name="FileText" size={18} />
                  <span>Written Stories</span>
                  <span className="bg-white/20 text-xs px-2 py-1 rounded-full">
                    {filteredWrittenTestimonials?.length}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {currentView === 'video' ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredVideoTestimonials?.map((testimonial) => (
                  <TestimonialVideoCard
                    key={testimonial?.id}
                    testimonial={testimonial}
                    onPlay={handleVideoPlay}
                  />
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredWrittenTestimonials?.map((testimonial) => (
                  <WrittenTestimonialCard
                    key={testimonial?.id}
                    testimonial={testimonial}
                  />
                ))}
              </div>
            )}

            {((currentView === 'video' && filteredVideoTestimonials?.length === 0) || 
              (currentView === 'written' && filteredWrittenTestimonials?.length === 0)) && (
              <div className="text-center py-16">
                <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="font-playfair text-2xl font-semibold text-foreground mb-2">
                  No Stories Found
                </h3>
                <p className="text-muted-foreground font-inter mb-6">
                  No {currentView} testimonials found for the selected chakra filter.
                </p>
                <Button 
                  variant="outline"
                  onClick={() => setActiveFilter('all')}
                  iconName="RotateCcw"
                  iconPosition="left"
                >
                  Show All Stories
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Featured Success Stories */}
        <FeaturedSuccessStories />

        {/* Community Love Wall */}
        <CommunityLoveWall />

        {/* Call to Action */}
        <section className="py-20 bg-gradient-to-br from-primary via-primary/90 to-crown-chakra text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6 chakra-wheel-rotate">
              <Icon name="Sparkles" size={32} color="white" />
            </div>
            
            <h2 className="font-playfair text-4xl font-bold mb-6">
              Ready to Create Your Own Success Story?
            </h2>
            
            <p className="font-inter text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Every transformation story you've read started with a single decision to invest in personal growth. 
              Your journey to chakra alignment and life transformation can begin today.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                variant="secondary"
                size="lg"
                className="bg-white text-primary hover:bg-white/90"
                iconName="Calendar"
                iconPosition="left"
              >
                Book Free Discovery Call
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10"
                iconName="Download"
                iconPosition="left"
              >
                Free Chakra Assessment
              </Button>
            </div>
            
            <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-sm opacity-80">
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} />
                <span>100% Confidential</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} />
                <span>30-Minute Session</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Heart" size={16} />
                <span>No Pressure Approach</span>
              </div>
            </div>
          </div>
        </section>

        {/* Video Modal */}
        <VideoModal
          testimonial={selectedVideo}
          isOpen={isModalOpen}
          onClose={handleModalClose}
        />
      </div>
    </>
  );
};

export default TestimonialsPage;