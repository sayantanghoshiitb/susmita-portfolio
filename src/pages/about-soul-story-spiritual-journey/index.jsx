import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import JourneyTimeline from './components/JourneyTimeline';
import MethodologySection from './components/MethodologySection';
import CredentialsSection from './components/CredentialsSection';
import PersonalVideoSection from './components/PersonalVideoSection';
import TransformationMetrics from './components/TransformationMetrics';

const AboutSoulStoryPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>About Neha S. - Soul Story & Spiritual Journey | Chakra Life Coaching</title>
        <meta 
          name="description" 
          content="Discover Neha's transformation from corporate burnout to chakra healing expert. Learn about her unique methodology, professional credentials, and mission to help you heal your energy and reclaim your power." 
        />
        <meta name="keywords" content="chakra healer, spiritual life coach, energy healing, transformation story, corporate burnout recovery, chakra healing certification" />
        <meta property="og:title" content="About Neha S. - Soul Story & Spiritual Journey | Chakra Life Coaching" />
        <meta property="og:description" content="From corporate burnout to spiritual guide - discover Neha's authentic journey and how she can help you transform your life through chakra healing." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/about-soul-story-spiritual-journey" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          <HeroSection />
          <JourneyTimeline />
          <MethodologySection />
          <CredentialsSection />
          <PersonalVideoSection />
          <TransformationMetrics />
        </main>

        {/* Footer */}
        <footer className="bg-gradient-to-br from-primary to-crown-chakra text-white py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              {/* Brand */}
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="text-white font-bold">✨</span>
                  </div>
                  <div>
                    <h3 className="font-playfair font-bold text-xl">Chakra Life Coaching</h3>
                    <p className="font-inter text-sm opacity-80">with Neha S.</p>
                  </div>
                </div>
                <p className="font-inter text-sm opacity-80 leading-relaxed max-w-md">
                  Transforming lives through ancient chakra wisdom and modern coaching techniques. 
                  Your journey to authentic power and spiritual alignment starts here.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-playfair font-bold text-lg mb-4">Quick Links</h4>
                <div className="space-y-2">
                  <a href="/homepage-chakra-energy-assessment-portal" className="block font-inter text-sm opacity-80 hover:opacity-100 transition-opacity duration-300">
                    Home
                  </a>
                  <a href="/testimonials-success-energies-gallery" className="block font-inter text-sm opacity-80 hover:opacity-100 transition-opacity duration-300">
                    Testimonials
                  </a>
                  <a href="/learning-hub-wisdom-portal" className="block font-inter text-sm opacity-80 hover:opacity-100 transition-opacity duration-300">
                    Learning Hub
                  </a>
                  <a href="/calendar-sacred-scheduling-portal" className="block font-inter text-sm opacity-80 hover:opacity-100 transition-opacity duration-300">
                    Schedule Session
                  </a>
                </div>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-playfair font-bold text-lg mb-4">Connect</h4>
                <div className="space-y-2">
                  <p className="font-inter text-sm opacity-80">hello@chakralifecoaching.com</p>
                  <p className="font-inter text-sm opacity-80">+1 (555) 123-4567</p>
                  <div className="flex space-x-3 mt-4">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="text-xs">📘</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="text-xs">📷</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="text-xs">🐦</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-white/20 mt-12 pt-8 text-center">
              <p className="font-inter text-sm opacity-80">
                © {new Date()?.getFullYear()} Chakra Life Coaching. All rights reserved. | Privacy Policy | Terms of Service
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default AboutSoulStoryPage;