import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SessionTypeCard from './components/SessionTypeCard';
import CalendarView from './components/CalendarView';
import BookingForm from './components/BookingForm';
import SeasonalPrograms from './components/SeasonalPrograms';

const CalendarSacredSchedulingPortal = () => {
  const [selectedSession, setSelectedSession] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingComplete, setBookingComplete] = useState(false);

  const sessionTypes = [
    {
      type: "Discovery Call",
      duration: "30 minutes",
      price: "Free",
      description: "A sacred space to explore your spiritual journey and discover how chakra alignment can transform your life. Perfect for first-time seekers.",
      includes: [
        "Chakra energy assessment",
        "Life challenge discussion",
        "Personalized guidance preview",
        "Program recommendations"
      ],
      availableSlots: 12,
      nextAvailable: "Tomorrow"
    },
    {
      type: "Chakra Assessment",
      duration: "60 minutes",
      price: "$97",
      description: "Deep dive into your energy centers with comprehensive chakra analysis, blockage identification, and personalized healing roadmap.",
      includes: [
        "Complete chakra evaluation",
        "Energy blockage analysis",
        "Personalized healing plan",
        "Meditation recommendations",
        "Follow-up resources"
      ],
      availableSlots: 8,
      nextAvailable: "Dec 15"
    },
    {
      type: "VIP Transformation",
      duration: "4 hours",
      price: "$497",
      description: "Intensive one-on-one transformation day combining chakra healing, life coaching, and spiritual guidance for breakthrough results.",
      includes: [
        "4-hour intensive session",
        "Complete energy clearing",
        "Life purpose alignment",
        "Custom meditation recording",
        "30-day integration support",
        "Sacred ceremony inclusion"
      ],
      availableSlots: 3,
      nextAvailable: "Dec 20"
    },
    {
      type: "Group Coaching",
      duration: "90 minutes",
      price: "$47",
      description: "Join a sacred circle of like-minded souls for group chakra healing, shared wisdom, and collective transformation energy.",
      includes: [
        "Group chakra meditation",
        "Shared healing circle",
        "Community support",
        "Group energy activation",
        "Recording access"
      ],
      availableSlots: 15,
      nextAvailable: "Dec 18"
    }
  ];

  const steps = [
    { number: 1, title: "Choose Session", icon: "Calendar" },
    { number: 2, title: "Select Time", icon: "Clock" },
    { number: 3, title: "Complete Booking", icon: "User" }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSessionSelect = (session) => {
    setSelectedSession(session);
    setCurrentStep(2);
    setTimeout(() => {
      document.getElementById('calendar-section')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    setCurrentStep(3);
    setTimeout(() => {
      document.getElementById('booking-form-section')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  const handleBookingSubmit = (bookingData) => {
    console.log('Booking submitted:', bookingData);
    setBookingComplete(true);
    setTimeout(() => {
      document.getElementById('confirmation-section')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  const resetBooking = () => {
    setSelectedSession(null);
    setSelectedDate(null);
    setSelectedTime(null);
    setCurrentStep(1);
    setBookingComplete(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Sacred Scheduling Portal - Chakra Life Coaching</title>
        <meta name="description" content="Book your transformational chakra healing session with Neha. Choose from Discovery Calls, Chakra Assessments, VIP Transformation Days, and Group Coaching Circles." />
      </Helmet>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-crown-chakra/5 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
                <Icon name="Sparkles" size={16} className="text-primary" />
                <span className="text-sm font-medium text-primary">Sacred Time Booking</span>
              </div>
              
              <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Choose Your
                <span className="bg-gradient-to-r from-primary to-crown-chakra bg-clip-text text-transparent"> Sacred </span>
                Transformation
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Book your personalized chakra healing session and begin your journey to authentic alignment. 
                Each session is designed to honor your unique energy and spiritual path.
              </p>
            </div>

            {/* Progress Steps */}
            <div className="flex justify-center mb-12">
              <div className="flex items-center space-x-4 md:space-x-8">
                {steps?.map((step, index) => (
                  <React.Fragment key={step?.number}>
                    <div className={`flex items-center space-x-3 ${
                      currentStep >= step?.number ? 'text-primary' : 'text-muted-foreground'
                    }`}>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                        currentStep >= step?.number 
                          ? 'bg-primary border-primary text-primary-foreground' 
                          : 'border-muted-foreground'
                      }`}>
                        {currentStep > step?.number ? (
                          <Icon name="Check" size={16} />
                        ) : (
                          <Icon name={step?.icon} size={16} />
                        )}
                      </div>
                      <div className="hidden md:block">
                        <div className="font-medium">{step?.title}</div>
                      </div>
                    </div>
                    {index < steps?.length - 1 && (
                      <div className={`w-8 md:w-16 h-0.5 transition-all duration-300 ${
                        currentStep > step?.number ? 'bg-primary' : 'bg-muted-foreground/30'
                      }`} />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Session Selection */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">
                Sacred Session Types
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Each session type is designed to meet you exactly where you are on your spiritual journey. 
                Choose the experience that resonates with your soul's calling.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {sessionTypes?.map((session, index) => (
                <SessionTypeCard
                  key={session?.type}
                  session={session}
                  onSelect={handleSessionSelect}
                  isPopular={index === 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Calendar Section */}
        {selectedSession && (
          <section id="calendar-section" className="py-16 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <CalendarView
                selectedSession={selectedSession}
                onTimeSelect={handleTimeSelect}
                selectedDate={selectedDate}
                onDateSelect={handleDateSelect}
              />
            </div>
          </section>
        )}

        {/* Booking Form Section */}
        {selectedSession && selectedDate && selectedTime && !bookingComplete && (
          <section id="booking-form-section" className="py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <BookingForm
                selectedSession={selectedSession}
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                onSubmit={handleBookingSubmit}
              />
            </div>
          </section>
        )}

        {/* Booking Confirmation */}
        {bookingComplete && (
          <section id="confirmation-section" className="py-16 bg-success/5">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-card rounded-xl p-8 border border-success/30 text-center">
                <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icon name="Check" size={32} color="white" />
                </div>
                
                <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">
                  Sacred Booking Confirmed! ✨
                </h2>
                
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Your transformation journey begins now. You'll receive a confirmation email with session 
                  preparation materials, meditation recommendations, and energy alignment exercises to help 
                  you prepare for our sacred time together.
                </p>

                <div className="bg-primary/5 rounded-lg p-6 mb-6 border border-primary/20">
                  <h3 className="font-semibold text-foreground mb-4">Your Session Details:</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">Session Type</div>
                      <div className="font-medium text-foreground">{selectedSession?.type}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Date & Time</div>
                      <div className="font-medium text-foreground">
                        {selectedDate?.toLocaleDateString()} at {selectedTime}
                      </div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Duration</div>
                      <div className="font-medium text-foreground">{selectedSession?.duration}</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    variant="default"
                    className="bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90"
                    iconName="Calendar"
                    iconPosition="left"
                  >
                    Add to Calendar
                  </Button>
                  <Button
                    variant="outline"
                    onClick={resetBooking}
                    iconName="Plus"
                    iconPosition="left"
                  >
                    Book Another Session
                  </Button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Seasonal Programs */}
        <section className="py-16 bg-gradient-to-br from-crown-chakra/5 via-background to-primary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SeasonalPrograms />
          </div>
        </section>

        {/* Support Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-card rounded-xl p-8 border border-border">
              <Icon name="Heart" size={48} className="text-primary mx-auto mb-6" />
              
              <h2 className="font-playfair text-2xl font-bold text-foreground mb-4">
                Need Guidance Choosing?
              </h2>
              
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Not sure which session type is right for your spiritual journey? I'm here to help you 
                find the perfect starting point for your transformation.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="default"
                  className="bg-gradient-to-r from-heart-chakra to-throat-chakra hover:opacity-90"
                  iconName="MessageCircle"
                  iconPosition="left"
                >
                  Chat with Neha
                </Button>
                <Button
                  variant="outline"
                  iconName="Phone"
                  iconPosition="left"
                >
                  Schedule Quick Call
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center chakra-wheel-rotate">
                <Icon name="Sparkles" size={20} color="white" />
              </div>
              <div>
                <div className="font-playfair font-bold text-xl text-background">
                  Chakra Life Coaching
                </div>
                <div className="font-inter text-xs text-background/70 -mt-1">
                  Sacred Transformation Portal
                </div>
              </div>
            </div>
            
            <p className="text-background/70 mb-6 max-w-2xl mx-auto">
              Your journey to authentic alignment and spiritual awakening begins with a single sacred step. 
              Trust the process, honor your path, and embrace your transformation.
            </p>
            
            <div className="flex justify-center space-x-6 mb-6">
              <Icon name="Instagram" size={20} className="text-background/70 hover:text-background cursor-pointer transition-colors" />
              <Icon name="Facebook" size={20} className="text-background/70 hover:text-background cursor-pointer transition-colors" />
              <Icon name="Youtube" size={20} className="text-background/70 hover:text-background cursor-pointer transition-colors" />
              <Icon name="Mail" size={20} className="text-background/70 hover:text-background cursor-pointer transition-colors" />
            </div>
            
            <div className="text-sm text-background/50">
              © {new Date()?.getFullYear()} Chakra Life Coaching. All rights reserved. | Sacred healing for authentic living.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CalendarSacredSchedulingPortal;