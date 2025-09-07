import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import ChakraContentCard from './components/ChakraContentCard';
import ChakraFilter from './components/ChakraFilter';
import FeaturedContent from './components/FeaturedContent';
import ContentStats from './components/ContentStats';
import NewsletterSignup from './components/NewsletterSignup';

const LearningHubWisdomPortal = () => {
  const [selectedChakra, setSelectedChakra] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid');
  const itemsPerPage = 9;

  // Mock content data
  const allContent = [
    {
      id: 1,
      title: "Root Chakra Money Mindset Transformation",
      description: `Discover how your root chakra affects your relationship with money and abundance. Learn practical techniques to clear financial blocks and create a secure foundation for prosperity.\n\nThis comprehensive guide includes meditation practices, journaling exercises, and energy clearing techniques specifically designed to heal your money mindset.`,
      chakra: 'root',
      type: 'article',
      duration: '15 min read',
      difficulty: 'beginner',
      isPremium: false,
      image: "https://images.pexels.com/photos/3943723/pexels-photo-3943723.jpeg?auto=compress&cs=tinysrgb&w=500",
      author: 'Neha S.',
      publishedDate: '2025-01-15',
      readTime: '15 min',
      downloadCount: '2.3k',
      category: 'Financial Healing'
    },
    {
      id: 2,
      title: "Heart Chakra Relationship Healing Meditation",
      description: `A powerful 30-minute guided meditation to heal relationship wounds and open your heart to love. Perfect for those experiencing heartbreak, trust issues, or difficulty connecting with others.\n\nThis healing session includes breathwork, visualization, and energy clearing techniques to restore your heart chakra's natural loving vibration.`,chakra: 'heart',type: 'audio',duration: '30 min',
      difficulty: 'intermediate',
      isPremium: true,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      author: 'Neha S.',publishedDate: '2025-01-10',readTime: '30 min',
      downloadCount: '1.8k',category: 'Relationship Healing'
    },
    {
      id: 3,
      title: "Crown Chakra Spiritual Awakening Guide",
      description: `Navigate your spiritual awakening with confidence using this comprehensive guide to crown chakra activation. Learn to recognize awakening symptoms and integrate higher consciousness into daily life.\n\nIncludes practical exercises for grounding spiritual energy, connecting with divine guidance, and maintaining balance during intense spiritual growth periods.`,
      chakra: 'crown',type: 'guide',duration: '45 pages',
      difficulty: 'advanced',
      isPremium: false,
      image: "https://images.pixabay.com/photo/2017/08/06/12/06/people-2592247_960_720.jpg",
      author: 'Neha S.',publishedDate: '2025-01-08',readTime: '2 hours',
      downloadCount: '3.1k',category: 'Spiritual Development'
    },
    {
      id: 4,
      title: "Solar Plexus Confidence Activation Video",
      description: `Transform self-doubt into unshakeable confidence with this powerful solar plexus chakra activation. Learn visualization techniques and energy practices to reclaim your personal power.\n\nThis video session includes step-by-step instructions for building confidence, setting boundaries, and expressing your authentic self with courage and clarity.`,
      chakra: 'solar',type: 'video',duration: '25 min',
      difficulty: 'beginner',
      isPremium: true,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      author: 'Neha S.',publishedDate: '2025-01-05',readTime: '25 min',
      downloadCount: '2.7k',category: 'Personal Power'
    },
    {
      id: 5,
      title: "Throat Chakra Communication Mastery",
      description: `Master authentic communication and find your voice with this throat chakra healing workshop. Perfect for those who struggle with speaking their truth or expressing themselves clearly.\n\nLearn practical techniques for clear communication, boundary setting, and creative expression while healing past wounds around being heard and understood.`,
      chakra: 'throat',type: 'webinar',duration: '90 min',
      difficulty: 'intermediate',
      isPremium: true,
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=500",
      author: 'Neha S.',publishedDate: '2025-01-03',readTime: '90 min',
      downloadCount: '1.5k',category: 'Communication Skills'
    },
    {
      id: 6,
      title: "Third Eye Intuition Development Course",
      description: `Awaken your psychic abilities and strengthen your intuition with this comprehensive third eye chakra course. Learn to trust your inner guidance and make decisions from a place of wisdom.\n\nIncludes meditation practices, dream work techniques, and exercises for developing clairvoyance, clairsentience, and other intuitive gifts.`,
      chakra: 'third-eye',type: 'video',duration: '2 hours',
      difficulty: 'advanced',
      isPremium: true,
      image: "https://images.pixabay.com/photo/2018/01/14/23/12/nature-3082832_960_720.jpg",
      author: 'Neha S.',publishedDate: '2025-01-01',readTime: '2 hours',
      downloadCount: '2.9k',category: 'Intuitive Development'
    },
    {
      id: 7,
      title: "Sacral Chakra Creativity Unleashed",
      description: `Unlock your creative potential and heal creative blocks with this sacral chakra activation guide. Perfect for artists, writers, and anyone seeking to express their creative gifts.\n\nDiscover how to overcome creative resistance, tap into your natural creativity, and use artistic expression as a tool for emotional healing and self-discovery.`,
      chakra: 'sacral',type: 'article',duration: '20 min read',
      difficulty: 'beginner',
      isPremium: false,
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      author: 'Neha S.',publishedDate: '2024-12-28',readTime: '20 min',
      downloadCount: '3.4k',category: 'Creative Expression'
    },
    {
      id: 8,
      title: "Complete Chakra Balancing Meditation",
      description: `A comprehensive 45-minute meditation that works with all seven chakras to create complete energetic balance and harmony. Perfect for daily spiritual practice or deep healing sessions.\n\nThis guided meditation includes specific tones, visualizations, and affirmations for each chakra, creating a complete energy healing experience.`,
      chakra: 'all',type: 'meditation',duration: '45 min',
      difficulty: 'intermediate',
      isPremium: false,
      image: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=500",
      author: 'Neha S.',publishedDate: '2024-12-25',readTime: '45 min',
      downloadCount: '4.2k',category: 'Energy Healing'
    },
    {
      id: 9,
      title: "Chakra Assessment & Healing Worksheet",
      description: `A comprehensive worksheet to assess your chakra health and create a personalized healing plan. Includes detailed questionnaires, healing recommendations, and tracking tools.\n\nThis practical resource helps you identify which chakras need attention and provides specific exercises and practices for each energy center.`,
      chakra: 'all',type: 'worksheet',duration: '12 pages',
      difficulty: 'beginner',
      isPremium: false,
      image: "https://images.pixabay.com/photo/2017/03/29/04/47/meditation-2184062_960_720.jpg",
      author: 'Neha S.',publishedDate: '2024-12-20',readTime: '30 min',
      downloadCount: '5.1k',category: 'Self-Assessment'
    }
  ];

  // Filter content based on selected filters and search query
  const filteredContent = allContent?.filter(item => {
    const matchesChakra = selectedChakra === 'all' || item?.chakra === selectedChakra;
    const matchesType = selectedType === 'all' || item?.type === selectedType;
    const matchesDifficulty = selectedDifficulty === 'all' || item?.difficulty === selectedDifficulty;
    const matchesSearch = searchQuery === '' || 
      item?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      item?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      item?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    
    return matchesChakra && matchesType && matchesDifficulty && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredContent?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedContent = filteredContent?.slice(startIndex, startIndex + itemsPerPage);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedChakra, selectedType, selectedDifficulty, searchQuery]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Learning Hub - Wisdom Portal | Chakra Life Coaching</title>
        <meta name="description" content="Access comprehensive chakra healing resources, guided meditations, and spiritual wisdom. Free and premium content for your transformation journey." />
        <meta name="keywords" content="chakra healing, spiritual learning, meditation guides, energy healing, personal transformation" />
      </Helmet>
      <Header />
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-background via-primary/5 to-crown-chakra/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center chakra-wheel-rotate">
                <Icon name="BookOpen" size={24} className="text-white" />
              </div>
              <h1 className="font-playfair font-bold text-4xl lg:text-6xl text-foreground">
                Wisdom Portal
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Your gateway to ancient chakra wisdom and modern transformation techniques. 
              Discover resources, tools, and teachings to support your spiritual journey.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Icon name="Search" size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for articles, meditations, guides..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e?.target?.value)}
                className="pl-12 pr-4 py-4 text-lg rounded-xl border-2 border-border focus:border-primary"
              />
            </div>
          </div>

          {/* View Toggle */}
          <div className="flex items-center justify-center space-x-2 mb-8">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              onClick={() => setViewMode('grid')}
              iconName="Grid3X3"
              className="px-4 py-2"
            >
              Grid
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              onClick={() => setViewMode('list')}
              iconName="List"
              className="px-4 py-2"
            >
              List
            </Button>
          </div>
        </div>
      </section>
      {/* Content Stats */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContentStats />
        </div>
      </section>
      {/* Featured Content */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FeaturedContent />
        </div>
      </section>
      {/* Filters */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ChakraFilter
            selectedChakra={selectedChakra}
            onChakraChange={setSelectedChakra}
            selectedType={selectedType}
            onTypeChange={setSelectedType}
            selectedDifficulty={selectedDifficulty}
            onDifficultyChange={setSelectedDifficulty}
          />
        </div>
      </section>
      {/* Content Grid */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-playfair font-bold text-2xl text-foreground mb-2">
                {searchQuery ? `Search Results for "${searchQuery}"` : 'All Content'}
              </h2>
              <p className="text-muted-foreground">
                Showing {paginatedContent?.length} of {filteredContent?.length} resources
              </p>
            </div>
            
            {filteredContent?.length > 0 && (
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Filter" size={16} />
                <span>
                  {selectedChakra !== 'all' && `${selectedChakra} chakra`}
                  {selectedType !== 'all' && ` • ${selectedType}`}
                  {selectedDifficulty !== 'all' && ` • ${selectedDifficulty}`}
                </span>
              </div>
            )}
          </div>

          {/* Content Grid */}
          {paginatedContent?.length > 0 ? (
            <div className={`grid gap-8 ${
              viewMode === 'grid' ?'md:grid-cols-2 lg:grid-cols-3' :'grid-cols-1 max-w-4xl mx-auto'
            }`}>
              {paginatedContent?.map((content) => (
                <ChakraContentCard key={content?.id} {...content} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                <Icon name="Search" size={32} className="text-muted-foreground" />
              </div>
              <h3 className="font-playfair font-semibold text-xl text-foreground mb-3">
                No content found
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Try adjusting your filters or search terms to find the spiritual resources you're looking for.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedChakra('all');
                  setSelectedType('all');
                  setSelectedDifficulty('all');
                  setSearchQuery('');
                }}
                iconName="RotateCcw"
                iconPosition="left"
              >
                Clear All Filters
              </Button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center space-x-2 mt-12">
              <Button
                variant="outline"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                iconName="ChevronLeft"
                className="px-3 py-2"
              />
              
              {Array.from({ length: totalPages }, (_, i) => i + 1)?.map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? 'default' : 'outline'}
                  onClick={() => handlePageChange(page)}
                  className="px-4 py-2 min-w-[40px]"
                >
                  {page}
                </Button>
              ))}
              
              <Button
                variant="outline"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                iconName="ChevronRight"
                className="px-3 py-2"
              />
            </div>
          )}
        </div>
      </section>
      {/* Newsletter Signup */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <NewsletterSignup />
        </div>
      </section>
      {/* Free Resources CTA */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-crown-chakra/5 to-heart-chakra/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-card rounded-2xl border border-primary/20 p-8 sacred-shadow">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center">
              <Icon name="Gift" size={24} className="text-white" />
            </div>
            
            <h2 className="font-playfair font-bold text-3xl text-foreground mb-4">
              Start Your Transformation Today
            </h2>
            
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Ready to begin your chakra healing journey? Book a free discovery call to explore how personalized coaching can accelerate your spiritual growth and life transformation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="default"
                className="bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90 golden-glow"
                iconName="Calendar"
                iconPosition="left"
              >
                Book Free Discovery Call
              </Button>
              <Button
                variant="outline"
                iconName="Download"
                iconPosition="left"
              >
                Download Free Chakra Guide
              </Button>
            </div>
            
            <div className="flex items-center justify-center space-x-8 mt-8 pt-6 border-t border-border text-sm text-muted-foreground">
              <span className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-primary" />
                <span>30-minute session</span>
              </span>
              <span className="flex items-center space-x-2">
                <Icon name="Shield" size={16} className="text-heart-chakra" />
                <span>No commitment required</span>
              </span>
              <span className="flex items-center space-x-2">
                <Icon name="Heart" size={16} className="text-crown-chakra" />
                <span>Personalized guidance</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LearningHubWisdomPortal;