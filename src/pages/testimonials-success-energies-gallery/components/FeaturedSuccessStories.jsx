import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedSuccessStories = () => {
  const featuredStories = [
    {
      id: 1,
      name: 'David Thompson',
      title: 'Corporate Executive → Conscious Leader',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
      heroImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop',
      chakra: 'Crown',
      transformation: 'From Burnout to Purpose-Driven Leadership',
      story: `David came to me as a successful Fortune 500 executive who had everything on paper but felt completely empty inside. Working 80-hour weeks, he was disconnected from his family and had lost all sense of purpose.\n\nThrough intensive crown chakra work, we uncovered his true calling as a conscious leader. The transformation was remarkable - he restructured his entire company around sustainable practices, reduced his work hours by 40%, and now leads with authentic purpose.\n\nToday, David's company has increased profits by 35% while becoming a certified B-Corp. He's present for his children's milestones and has become a sought-after speaker on conscious leadership.`,
      results: [
        'Increased company profits by 35% through conscious leadership','Reduced work hours from 80 to 48 per week','Transformed company into certified B-Corporation','Restored work-life balance and family relationships','Became keynote speaker at 12+ leadership conferences'
      ],
      timeline: '8 months',program: 'Executive Chakra Mastery',
      beforeMetrics: {
        'Stress Level': '9/10','Life Satisfaction': '3/10','Work-Life Balance': '2/10','Sense of Purpose': '2/10'
      },
      afterMetrics: {
        'Stress Level': '3/10','Life Satisfaction': '9/10','Work-Life Balance': '8/10','Sense of Purpose': '10/10'
      }
    },
    {
      id: 2,
      name: 'Isabella Martinez',title: 'Blocked Artist → Creative Entrepreneur',avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',heroImage: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=400&fit=crop',chakra: 'Sacral',
      transformation: 'From Creative Block to Thriving Art Business',story: `Isabella hadn't painted in over three years when she found me. A talented artist who had given up her dreams to work in corporate marketing, she felt creatively dead inside. Her sacral chakra was completely blocked from years of suppressing her artistic nature.\n\nOur work together was like watching a flower bloom. We cleared decades of creative blocks, healed her relationship with money around art, and rebuilt her confidence as an artist. The breakthrough came when she painted her first piece in years during our fourth session.\n\nNow Isabella runs a successful art studio, has exhibited in 15+ galleries, and teaches other artists how to overcome creative blocks. Her art has been featured in major publications and she's financially thriving doing what she loves.`,
      results: [
        'Launched successful art studio with 6-figure revenue','Exhibited artwork in 15+ prestigious galleries','Featured in 8 major art publications','Created signature online course with 500+ students','Developed waiting list of 200+ collectors'
      ],
      timeline: '6 months',program: 'Creative Chakra Awakening',
      beforeMetrics: {
        'Creative Output': '0/10','Artistic Confidence': '2/10','Financial Stability': '4/10','Life Fulfillment': '3/10'
      },
      afterMetrics: {
        'Creative Output': '10/10','Artistic Confidence': '9/10','Financial Stability': '9/10','Life Fulfillment': '10/10'
      }
    },
    {
      id: 3,
      name: 'Marcus Johnson',title: 'Struggling Entrepreneur → Aligned Business Owner',avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',heroImage: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=400&fit=crop',chakra: 'Solar Plexus',
      transformation: 'From Business Struggles to Authentic Success',
      story: `Marcus had been trying to build his consulting business for five years with little success. Despite having excellent skills, he struggled with confidence, pricing his services appropriately, and attracting ideal clients. His solar plexus chakra work revealed deep-seated beliefs about his worthiness of success.\n\nThrough our intensive program, Marcus transformed his relationship with power, money, and self-worth. He learned to step into his authentic authority and communicate his value confidently. The shift was immediate and profound.\n\nWithin six months, Marcus had tripled his rates, attracted high-end clients, and built a waiting list. His business now generates consistent six-figure revenue, and he's expanded into group coaching and online courses. Most importantly, he feels aligned with his work and confident in his abilities.`,
      results: [
        'Tripled service rates from $50/hr to $150/hr',
        'Built consistent 6-figure annual revenue',
        'Created waiting list of 50+ potential clients',
        'Launched group coaching program with 25 members',
        'Developed passive income streams generating $3K/month'
      ],
      timeline: '7 months',
      program: 'Entrepreneur Power Activation',
      beforeMetrics: {
        'Business Confidence': '3/10',
        'Monthly Revenue': '$2,000',
        'Client Satisfaction': '6/10',
        'Personal Fulfillment': '4/10'
      },
      afterMetrics: {
        'Business Confidence': '9/10',
        'Monthly Revenue': '$12,000',
        'Client Satisfaction': '10/10',
        'Personal Fulfillment': '9/10'
      }
    }
  ];

  const chakraColors = {
    'Root': 'from-root-chakra to-root-chakra/80',
    'Sacral': 'from-sacral-chakra to-sacral-chakra/80',
    'Solar Plexus': 'from-solar-chakra to-solar-chakra/80',
    'Heart': 'from-heart-chakra to-heart-chakra/80',
    'Throat': 'from-throat-chakra to-throat-chakra/80',
    'Third Eye': 'from-third-eye-chakra to-third-eye-chakra/80',
    'Crown': 'from-crown-chakra to-crown-chakra/80'
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl font-bold text-foreground mb-4">
            Featured Success Stories
          </h2>
          <p className="text-muted-foreground font-inter text-lg max-w-3xl mx-auto">
            Dramatic transformations that showcase the power of chakra-based coaching. 
            These are real people who completely transformed their lives through our programs.
          </p>
        </div>

        <div className="space-y-20">
          {featuredStories?.map((story, index) => (
            <div 
              key={story?.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Story Content */}
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className={`inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r ${chakraColors?.[story?.chakra]} text-white text-sm font-inter font-medium mb-4`}>
                  <Icon name="Sparkles" size={16} className="mr-2" />
                  {story?.chakra} Chakra Transformation
                </div>

                <h3 className="font-playfair text-3xl font-bold text-foreground mb-2">
                  {story?.transformation}
                </h3>

                <div className="flex items-center space-x-4 mb-6">
                  <Image
                    src={story?.avatar}
                    alt={`${story?.name} profile`}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-playfair text-xl font-semibold text-foreground">
                      {story?.name}
                    </h4>
                    <p className="text-muted-foreground font-inter">
                      {story?.title}
                    </p>
                  </div>
                </div>

                <div className="prose prose-lg max-w-none mb-8">
                  {story?.story?.split('\n\n')?.map((paragraph, pIndex) => (
                    <p key={pIndex} className="text-foreground font-inter leading-relaxed mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Key Results */}
                <div className="mb-8">
                  <h5 className="font-inter font-semibold text-foreground mb-4">
                    Key Results Achieved:
                  </h5>
                  <div className="space-y-3">
                    {story?.results?.map((result, rIndex) => (
                      <div key={rIndex} className="flex items-start space-x-3">
                        <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${chakraColors?.[story?.chakra]} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                          <Icon name="Check" size={14} color="white" />
                        </div>
                        <p className="text-foreground font-inter text-sm">
                          {result}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Metrics Comparison */}
                <div className="grid sm:grid-cols-2 gap-6 mb-8">
                  <div className="bg-red-50 p-4 rounded-xl">
                    <h6 className="font-inter font-semibold text-foreground mb-3 flex items-center">
                      <Icon name="TrendingDown" size={16} className="mr-2 text-red-500" />
                      Before Coaching
                    </h6>
                    <div className="space-y-2">
                      {Object.entries(story?.beforeMetrics)?.map(([key, value]) => (
                        <div key={key} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{key}:</span>
                          <span className="font-medium text-red-600">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-green-50 p-4 rounded-xl">
                    <h6 className="font-inter font-semibold text-foreground mb-3 flex items-center">
                      <Icon name="TrendingUp" size={16} className="mr-2 text-green-500" />
                      After Coaching
                    </h6>
                    <div className="space-y-2">
                      {Object.entries(story?.afterMetrics)?.map(([key, value]) => (
                        <div key={key} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{key}:</span>
                          <span className="font-medium text-green-600">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Button 
                    variant="default"
                    className={`bg-gradient-to-r ${chakraColors?.[story?.chakra]} hover:opacity-90`}
                    iconName="Play"
                    iconPosition="left"
                  >
                    Watch Full Story
                  </Button>
                  <div className="text-sm text-muted-foreground font-inter">
                    <span className="font-medium">Program:</span> {story?.program} • 
                    <span className="font-medium"> Timeline:</span> {story?.timeline}
                  </div>
                </div>
              </div>

              {/* Story Image */}
              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <div className="relative">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden sacred-shadow">
                    <Image
                      src={story?.heroImage}
                      alt={`${story?.name} transformation story`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Floating Stats Card */}
                  <div className="absolute -bottom-6 -right-6 bg-card p-4 rounded-xl sacred-shadow">
                    <div className="text-center">
                      <div className={`text-2xl font-bold bg-gradient-to-r ${chakraColors?.[story?.chakra]} bg-clip-text text-transparent`}>
                        {story?.timeline}
                      </div>
                      <div className="text-xs text-muted-foreground font-inter">
                        Transformation
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-crown-chakra rounded-2xl p-8 text-white">
            <h3 className="font-playfair text-3xl font-bold mb-4">
              Ready to Write Your Success Story?
            </h3>
            <p className="font-inter text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              These transformations are possible for you too. Every success story started with a single decision to invest in personal growth and chakra healing.
            </p>
            <Button 
              variant="secondary"
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
              iconName="Calendar"
              iconPosition="left"
            >
              Book Your Discovery Call
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSuccessStories;