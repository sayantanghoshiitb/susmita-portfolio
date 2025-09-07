import React from 'react';
import Icon from '../../../components/AppIcon';

const CredentialsSection = () => {
  const certifications = [
    {
      title: "Certified Chakra Healing Practitioner",
      institution: "International Chakra Healing Institute",
      year: "2018",
      description: "Advanced certification in chakra assessment, energy healing techniques, and chakra balancing protocols.",
      icon: "Award",
      color: "from-primary to-crown-chakra"
    },
    {
      title: "Life Coach Certification (ICF Approved)",
      institution: "Institute for Professional Excellence in Coaching",
      year: "2019",
      description: "International Coach Federation approved program covering coaching ethics, techniques, and professional standards.",
      icon: "Users",
      color: "from-heart-chakra to-throat-chakra"
    },
    {
      title: "Reiki Master Teacher",
      institution: "Usui Reiki Lineage",
      year: "2020",
      description: "Master level attunement and teaching certification in traditional Usui Reiki energy healing system.",
      icon: "Zap",
      color: "from-solar-chakra to-heart-chakra"
    },
    {
      title: "Meditation Teacher Training",
      institution: "Mindfulness-Based Stress Reduction Institute",
      year: "2021",
      description: "Comprehensive training in mindfulness meditation, breathwork, and stress reduction techniques.",
      icon: "Brain",
      color: "from-third-eye-chakra to-crown-chakra"
    }
  ];

  const achievements = [
    {
      title: "Featured Speaker",
      description: "Wellness Summit 2023, Spiritual Healing Conference 2022, Women's Empowerment Retreat 2024",
      icon: "Mic"
    },
    {
      title: "Published Author",
      description: "Contributing writer for Spiritual Living Magazine, Chakra Healing Today, and Wellness Weekly",
      icon: "BookOpen"
    },
    {
      title: "Podcast Guest",
      description: "Featured on 15+ wellness and spirituality podcasts sharing chakra healing insights",
      icon: "Radio"
    },
    {
      title: "Workshop Leader",
      description: "Led 50+ workshops and retreats on chakra healing and spiritual transformation",
      icon: "Users"
    }
  ];

  const spiritualLineage = [
    {
      teacher: "Master Priya Devi",
      tradition: "Kundalini Yoga & Chakra Healing",
      years: "2017-2020",
      description: "Direct lineage training in ancient chakra healing techniques and kundalini awakening practices."
    },
    {
      teacher: "Dr. Sarah Chen",
      tradition: "Integrative Energy Psychology",
      years: "2019-2021",
      description: "Advanced training combining Western psychology with Eastern energy healing modalities."
    },
    {
      teacher: "Swami Ananda",
      tradition: "Vedantic Philosophy & Meditation",
      years: "2020-Present",
      description: "Ongoing study of Vedantic principles and advanced meditation practices for spiritual awakening."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-card">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center">
              <Icon name="Award" size={16} color="white" />
            </div>
            <span className="font-inter text-sm font-medium text-primary uppercase tracking-wider">
              Credentials & Training
            </span>
          </div>
          <h2 className="font-playfair text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Professional
            <span className="block text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
              Qualifications
            </span>
          </h2>
          <p className="font-inter text-lg text-muted-foreground max-w-3xl mx-auto">
            My commitment to excellence is reflected in continuous learning, professional certifications, and deep study with master teachers in both Eastern and Western healing traditions.
          </p>
        </div>

        {/* Certifications */}
        <div className="mb-20">
          <h3 className="font-playfair text-2xl font-bold text-foreground text-center mb-12">
            Professional Certifications
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {certifications?.map((cert, index) => (
              <div key={index} className="bg-card p-6 rounded-xl border border-border sacred-shadow hover:shadow-lg transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br ${cert?.color} flex items-center justify-center`}>
                    <Icon name={cert?.icon} size={20} color="white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-playfair text-lg font-bold text-foreground mb-1">
                      {cert?.title}
                    </h4>
                    <p className="font-inter text-sm font-medium text-primary mb-1">
                      {cert?.institution}
                    </p>
                    <p className="font-inter text-xs text-muted-foreground mb-3">
                      Certified {cert?.year}
                    </p>
                    <p className="font-inter text-sm text-muted-foreground leading-relaxed">
                      {cert?.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Spiritual Lineage */}
        <div className="mb-20">
          <h3 className="font-playfair text-2xl font-bold text-foreground text-center mb-12">
            Spiritual Lineage & Teachers
          </h3>
          <div className="bg-gradient-to-br from-primary/5 to-crown-chakra/5 rounded-2xl p-8">
            <div className="space-y-8">
              {spiritualLineage?.map((lineage, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center">
                    <Icon name="Star" size={16} color="white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                      <h4 className="font-playfair text-lg font-bold text-foreground">
                        {lineage?.teacher}
                      </h4>
                      <span className="font-inter text-sm text-primary font-medium">
                        {lineage?.years}
                      </span>
                    </div>
                    <p className="font-inter text-sm font-medium text-primary mb-2">
                      {lineage?.tradition}
                    </p>
                    <p className="font-inter text-sm text-muted-foreground leading-relaxed">
                      {lineage?.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="font-playfair text-2xl font-bold text-foreground text-center mb-12">
            Recognition & Achievements
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements?.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-crown-chakra flex items-center justify-center mx-auto mb-4">
                  <Icon name={achievement?.icon} size={24} color="white" />
                </div>
                <h4 className="font-playfair text-lg font-bold text-foreground mb-2">
                  {achievement?.title}
                </h4>
                <p className="font-inter text-sm text-muted-foreground leading-relaxed">
                  {achievement?.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="bg-card p-8 rounded-xl border border-border sacred-shadow">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
                  8+
                </div>
                <p className="font-inter text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
                  500+
                </div>
                <p className="font-inter text-sm text-muted-foreground">Hours Training</p>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
                  15+
                </div>
                <p className="font-inter text-sm text-muted-foreground">Certifications</p>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-transparent bg-gradient-to-r from-primary to-crown-chakra bg-clip-text">
                  3
                </div>
                <p className="font-inter text-sm text-muted-foreground">Master Teachers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CredentialsSection;