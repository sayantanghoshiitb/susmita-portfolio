import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const PersonalVideoSection = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const handlePlayVideo = () => {
    setIsVideoPlaying(true);
  };

  const videoTestimonials = [
    {
      quote: "Neha\'s authentic vulnerability in sharing her story gave me permission to embrace my own journey. Her transformation shows what\'s possible when we heal our energy.",
      author: "Sarah M.",
      role: "Marketing Executive",
      avatar: "https://randomuser.me/api/portraits/women/32.jpg"
    },
    {
      quote: "Watching Neha\'s video message was the turning point for me. I saw myself in her corporate burnout story and knew she could help me find my way back to myself.",
      author: "Jennifer L.",
      role: "Business Owner",
      avatar: "https://randomuser.me/api/portraits/women/45.jpg"
    },
    {
      quote: "Her personal story resonated so deeply. Knowing she walked this path herself makes all the difference in trusting her guidance.",
      author: "Michelle R.",
      role: "Wellness Practitioner",
      avatar: "https://randomuser.me/api/portraits/women/28.jpg"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-card via-background to-muted">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center">
              <Icon name="Play" size={16} color="white" />
            </div>
            <span className="font-inter text-sm font-medium text-primary uppercase tracking-wider">
              Personal Message
            </span>
          </div>
          <h2 className="font-playfair text-3xl lg:text-5xl font-bold text-foreground mb-4">
            A Message from
            <span className="block text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
              My Heart to Yours
            </span>
          </h2>
          <p className="font-inter text-lg text-muted-foreground max-w-3xl mx-auto">
            In this personal video, I share the deeper truths of my transformation journey and my mission to help you discover the power that already lives within you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Video Section */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl sacred-shadow">
              {!isVideoPlaying ? (
                <div className="relative">
                  <Image
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=400&fit=crop"
                    alt="Neha S. personal video message thumbnail"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent"></div>
                  
                  {/* Play Button */}
                  <button
                    onClick={handlePlayVideo}
                    className="absolute inset-0 flex items-center justify-center group"
                  >
                    <div className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300 golden-glow">
                      <Icon name="Play" size={32} className="text-primary ml-1" />
                    </div>
                  </button>

                  {/* Video Info */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                      <h3 className="font-playfair text-lg font-bold text-foreground mb-1">
                        My Transformation Story
                      </h3>
                      <p className="font-inter text-sm text-muted-foreground">
                        8 minutes • Personal message from Neha
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-full h-80 bg-card flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center mx-auto chakra-wheel-rotate">
                      <Icon name="Play" size={24} color="white" />
                    </div>
                    <p className="font-inter text-muted-foreground">
                      Video would play here in actual implementation
                    </p>
                    <button
                      onClick={() => setIsVideoPlaying(false)}
                      className="font-inter text-sm text-primary hover:text-primary/80 transition-colors duration-300"
                    >
                      ← Back to thumbnail
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Video Stats */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-xl font-bold text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
                  25K+
                </div>
                <p className="font-inter text-xs text-muted-foreground">Views</p>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
                  98%
                </div>
                <p className="font-inter text-xs text-muted-foreground">Positive</p>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
                  500+
                </div>
                <p className="font-inter text-xs text-muted-foreground">Comments</p>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-8">
            <div>
              <h3 className="font-playfair text-2xl font-bold text-foreground mb-4">
                Why I Share My Story So Openly
              </h3>
              <div className="space-y-4 font-inter text-muted-foreground leading-relaxed">
                <p>
                  When I was in my darkest moments of corporate burnout, I felt completely alone. I thought I was the only successful person who felt empty inside, the only one struggling despite having "everything."
                </p>
                <p>
                  That's why I share my story so vulnerably - because I know there are others out there feeling exactly like I did. You need to know that transformation is not only possible, but it's your birthright.
                </p>
                <p>
                  In this video, I share the moments that changed everything, the practices that saved my life, and the mission that now drives everything I do. Most importantly, I want you to feel the energy of possibility that exists for your own transformation.
                </p>
              </div>
            </div>

            {/* Key Points */}
            <div className="bg-gradient-to-br from-primary/5 to-crown-chakra/5 rounded-xl p-6">
              <h4 className="font-playfair text-lg font-bold text-foreground mb-4">
                What You'll Discover in This Video:
              </h4>
              <div className="space-y-3">
                {[
                  "The exact moment I knew I had to change my life",
                  "How chakra healing saved me from complete burnout",
                  "The 3 biggest mistakes I made in my healing journey",
                  "Why traditional therapy wasn't enough for me",
                  "My vision for your transformation"
                ]?.map((point, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center mt-0.5">
                      <Icon name="Check" size={12} color="white" />
                    </div>
                    <p className="font-inter text-sm text-muted-foreground">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center space-x-2 bg-gradient-to-r from-primary to-crown-chakra text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-300 golden-glow">
                <Icon name="Calendar" size={20} />
                <span className="font-inter font-medium">Book Free Discovery Call</span>
              </button>
              <button className="flex items-center justify-center space-x-2 border border-primary text-primary px-6 py-3 rounded-lg hover:bg-primary/5 transition-all duration-300">
                <Icon name="Download" size={20} />
                <span className="font-inter font-medium">Free Chakra Guide</span>
              </button>
            </div>
          </div>
        </div>

        {/* Video Testimonials */}
        <div className="mt-20">
          <h3 className="font-playfair text-2xl font-bold text-foreground text-center mb-12">
            What People Say About My Story
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {videoTestimonials?.map((testimonial, index) => (
              <div key={index} className="bg-card p-6 rounded-xl border border-border sacred-shadow">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)]?.map((_, i) => (
                    <Icon key={i} name="Star" size={16} className="text-solar-chakra fill-current" />
                  ))}
                </div>
                <p className="font-inter text-sm text-muted-foreground leading-relaxed mb-4 italic">
                  "{testimonial?.quote}"
                </p>
                <div className="flex items-center space-x-3">
                  <Image
                    src={testimonial?.avatar}
                    alt={`${testimonial?.author} avatar`}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-inter text-sm font-medium text-foreground">
                      {testimonial?.author}
                    </p>
                    <p className="font-inter text-xs text-muted-foreground">
                      {testimonial?.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalVideoSection;