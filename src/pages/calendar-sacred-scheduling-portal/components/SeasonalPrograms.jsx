import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SeasonalPrograms = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const programs = [
    {
      id: 1,
      title: "Winter Solstice Transformation",
      subtitle: "21-Day Chakra Alignment Journey",
      description: `Embrace the sacred energy of winter solstice to release what no longer serves and align with your highest potential. This intensive program combines daily chakra meditations, energy healing sessions, and personalized guidance.`,
      startDate: "December 21, 2024",
      duration: "21 Days",
      batchSize: "Limited to 12 souls",
      spotsLeft: 3,
      price: "$497",
      originalPrice: "$697",
      features: [
        "Daily guided chakra meditations",
        "3 private coaching sessions",
        "Sacred ceremony participation",
        "Personalized energy assessment",
        "Community support circle",
        "Transformation workbook"
      ],
      chakraColors: "from-crown-chakra via-third-eye-chakra to-throat-chakra",
      icon: "Snowflake"
    },
    {
      id: 2,
      title: "New Year Energy Reset",
      subtitle: "7-Day Intensive Breakthrough",
      description: `Start the new year with crystal clear intention and aligned energy. This powerful week-long intensive helps you release old patterns and step into your most authentic self.`,
      startDate: "January 1, 2025",
      duration: "7 Days",
      batchSize: "Limited to 8 souls",
      spotsLeft: 5,
      price: "$297",
      originalPrice: "$397",
      features: [
        "Daily live group sessions",
        "Personal energy clearing",
        "Goal alignment ceremony",
        "Chakra balancing toolkit",
        "Accountability partnership",
        "Integration support"
      ],
      chakraColors: "from-solar-chakra via-sacral-chakra to-root-chakra",
      icon: "Sunrise"
    }
  ];

  useEffect(() => {
    const targetDate = new Date('2024-12-21T00:00:00')?.getTime();
    
    const timer = setInterval(() => {
      const now = new Date()?.getTime();
      const difference = targetDate - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">
          Sacred Seasonal Programs
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Join our limited-batch seasonal programs designed to align with natural energy cycles 
          and create profound transformation during powerful cosmic moments.
        </p>
      </div>
      {programs?.map((program) => (
        <div key={program?.id} className="bg-card rounded-xl p-8 border border-border relative overflow-hidden">
          {/* Background Pattern */}
          <div className={`absolute inset-0 bg-gradient-to-br ${program?.chakraColors} opacity-5`}></div>
          
          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-8">
              {/* Program Info */}
              <div className="flex-1 mb-6 lg:mb-0">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${program?.chakraColors} flex items-center justify-center`}>
                    <Icon name={program?.icon} size={24} color="white" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-2xl font-bold text-foreground">
                      {program?.title}
                    </h3>
                    <p className="text-primary font-medium">{program?.subtitle}</p>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {program?.description}
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground">Start Date</div>
                    <div className="font-semibold text-foreground">{program?.startDate}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground">Duration</div>
                    <div className="font-semibold text-foreground">{program?.duration}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground">Batch Size</div>
                    <div className="font-semibold text-foreground">{program?.batchSize}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground">Spots Left</div>
                    <div className="font-semibold text-warning">{program?.spotsLeft} remaining</div>
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  <h4 className="font-semibold text-foreground">Program Includes:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {program?.features?.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Icon name="Check" size={16} className="text-success flex-shrink-0" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Booking Section */}
              <div className="lg:w-80">
                <div className="bg-background rounded-lg p-6 border border-border">
                  {/* Countdown Timer */}
                  {program?.id === 1 && (
                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-3 text-center">
                        Program Starts In:
                      </h4>
                      <div className="grid grid-cols-4 gap-2 text-center">
                        <div className="bg-primary/10 rounded-lg p-2">
                          <div className="text-lg font-bold text-primary">{timeLeft?.days}</div>
                          <div className="text-xs text-muted-foreground">Days</div>
                        </div>
                        <div className="bg-primary/10 rounded-lg p-2">
                          <div className="text-lg font-bold text-primary">{timeLeft?.hours}</div>
                          <div className="text-xs text-muted-foreground">Hours</div>
                        </div>
                        <div className="bg-primary/10 rounded-lg p-2">
                          <div className="text-lg font-bold text-primary">{timeLeft?.minutes}</div>
                          <div className="text-xs text-muted-foreground">Min</div>
                        </div>
                        <div className="bg-primary/10 rounded-lg p-2">
                          <div className="text-lg font-bold text-primary">{timeLeft?.seconds}</div>
                          <div className="text-xs text-muted-foreground">Sec</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Pricing */}
                  <div className="text-center mb-6">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <span className="text-3xl font-bold text-foreground">{program?.price}</span>
                      <span className="text-lg text-muted-foreground line-through">{program?.originalPrice}</span>
                    </div>
                    <div className="text-sm text-success font-medium">
                      Save ${parseInt(program?.originalPrice?.replace('$', '')) - parseInt(program?.price?.replace('$', ''))}
                    </div>
                  </div>

                  {/* Urgency Indicator */}
                  <div className="bg-warning/10 border border-warning/30 rounded-lg p-3 mb-4">
                    <div className="flex items-center space-x-2">
                      <Icon name="Clock" size={16} className="text-warning" />
                      <span className="text-sm font-medium text-warning">
                        Only {program?.spotsLeft} spots remaining!
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="default"
                    fullWidth
                    className={`bg-gradient-to-r ${program?.chakraColors} hover:opacity-90 mb-3`}
                    iconName="Sparkles"
                    iconPosition="left"
                  >
                    Reserve Your Sacred Spot
                  </Button>

                  <Button
                    variant="outline"
                    fullWidth
                    iconName="Info"
                    iconPosition="left"
                  >
                    Learn More Details
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SeasonalPrograms;