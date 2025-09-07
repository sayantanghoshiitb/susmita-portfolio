import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const BookingForm = ({ selectedSession, selectedDate, selectedTime, onSubmit }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    timezone: '',
    primaryChakra: '',
    lifeChallenge: '',
    previousExperience: '',
    expectations: '',
    preparation: false,
    terms: false
  });

  const [errors, setErrors] = useState({});

  const timezoneOptions = [
    { value: 'EST', label: 'Eastern Time (EST)' },
    { value: 'CST', label: 'Central Time (CST)' },
    { value: 'MST', label: 'Mountain Time (MST)' },
    { value: 'PST', label: 'Pacific Time (PST)' },
    { value: 'GMT', label: 'Greenwich Mean Time (GMT)' },
    { value: 'CET', label: 'Central European Time (CET)' }
  ];

  const chakraOptions = [
    { value: 'root', label: 'Root Chakra - Security & Grounding' },
    { value: 'sacral', label: 'Sacral Chakra - Creativity & Relationships' },
    { value: 'solar', label: 'Solar Plexus - Confidence & Personal Power' },
    { value: 'heart', label: 'Heart Chakra - Love & Compassion' },
    { value: 'throat', label: 'Throat Chakra - Communication & Truth' },
    { value: 'third-eye', label: 'Third Eye - Intuition & Clarity' },
    { value: 'crown', label: 'Crown Chakra - Spirituality & Purpose' },
    { value: 'unsure', label: 'Not sure - Need guidance' }
  ];

  const experienceOptions = [
    { value: 'none', label: 'No previous experience' },
    { value: 'beginner', label: 'Some meditation/yoga experience' },
    { value: 'intermediate', label: 'Regular spiritual practice' },
    { value: 'advanced', label: 'Extensive energy work experience' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.firstName?.trim()) newErrors.firstName = 'First name is required';
    if (!formData?.lastName?.trim()) newErrors.lastName = 'Last name is required';
    if (!formData?.email?.trim()) newErrors.email = 'Email is required';
    if (!formData?.phone?.trim()) newErrors.phone = 'Phone number is required';
    if (!formData?.timezone) newErrors.timezone = 'Please select your timezone';
    if (!formData?.primaryChakra) newErrors.primaryChakra = 'Please select your primary focus area';
    if (!formData?.lifeChallenge?.trim()) newErrors.lifeChallenge = 'Please describe your current challenge';
    if (!formData?.terms) newErrors.terms = 'Please accept the terms and conditions';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSubmit({
        ...formData,
        session: selectedSession,
        date: selectedDate,
        time: selectedTime
      });
    }
  };

  if (!selectedSession || !selectedDate || !selectedTime) {
    return (
      <div className="bg-card rounded-xl p-6 border border-border">
        <div className="text-center py-8">
          <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="font-playfair text-xl font-bold text-foreground mb-2">
            Complete Your Selection
          </h3>
          <p className="text-muted-foreground">
            Please select a session type, date, and time to continue with booking.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl p-6 border border-border">
      <div className="mb-6">
        <h3 className="font-playfair text-xl font-bold text-foreground mb-2">
          Complete Your Sacred Booking
        </h3>
        <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
          <div className="flex items-center space-x-3 mb-2">
            <Icon name="Calendar" size={16} className="text-primary" />
            <span className="font-medium text-foreground">{selectedSession?.type}</span>
          </div>
          <div className="text-sm text-muted-foreground">
            {selectedDate?.toLocaleDateString()} at {selectedTime} • {selectedSession?.duration}
          </div>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <div>
          <h4 className="font-semibold text-foreground mb-4 flex items-center">
            <Icon name="User" size={16} className="mr-2" />
            Personal Information
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="First Name"
              type="text"
              placeholder="Enter your first name"
              value={formData?.firstName}
              onChange={(e) => handleInputChange('firstName', e?.target?.value)}
              error={errors?.firstName}
              required
            />
            <Input
              label="Last Name"
              type="text"
              placeholder="Enter your last name"
              value={formData?.lastName}
              onChange={(e) => handleInputChange('lastName', e?.target?.value)}
              error={errors?.lastName}
              required
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="your.email@example.com"
              value={formData?.email}
              onChange={(e) => handleInputChange('email', e?.target?.value)}
              error={errors?.email}
              required
            />
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+1 (555) 123-4567"
              value={formData?.phone}
              onChange={(e) => handleInputChange('phone', e?.target?.value)}
              error={errors?.phone}
              required
            />
          </div>
          <div className="mt-4">
            <Select
              label="Your Timezone"
              placeholder="Select your timezone"
              options={timezoneOptions}
              value={formData?.timezone}
              onChange={(value) => handleInputChange('timezone', value)}
              error={errors?.timezone}
              required
            />
          </div>
        </div>

        {/* Spiritual Assessment */}
        <div>
          <h4 className="font-semibold text-foreground mb-4 flex items-center">
            <Icon name="Compass" size={16} className="mr-2" />
            Spiritual Assessment
          </h4>
          <div className="space-y-4">
            <Select
              label="Primary Chakra Focus"
              description="Which area of your life needs the most attention right now?"
              placeholder="Select your primary focus area"
              options={chakraOptions}
              value={formData?.primaryChakra}
              onChange={(value) => handleInputChange('primaryChakra', value)}
              error={errors?.primaryChakra}
              required
            />
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Current Life Challenge *
              </label>
              <textarea
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                rows={4}
                placeholder="Describe the main challenge or area you'd like to transform in your life..."
                value={formData?.lifeChallenge}
                onChange={(e) => handleInputChange('lifeChallenge', e?.target?.value)}
              />
              {errors?.lifeChallenge && (
                <p className="text-error text-sm mt-1">{errors?.lifeChallenge}</p>
              )}
            </div>
            <Select
              label="Previous Experience"
              description="Your background with spiritual or energy work"
              placeholder="Select your experience level"
              options={experienceOptions}
              value={formData?.previousExperience}
              onChange={(value) => handleInputChange('previousExperience', value)}
            />
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Session Expectations
              </label>
              <textarea
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                rows={3}
                placeholder="What are you hoping to achieve or learn from this session?"
                value={formData?.expectations}
                onChange={(e) => handleInputChange('expectations', e?.target?.value)}
              />
            </div>
          </div>
        </div>

        {/* Preparation & Terms */}
        <div>
          <h4 className="font-semibold text-foreground mb-4 flex items-center">
            <Icon name="Heart" size={16} className="mr-2" />
            Sacred Commitment
          </h4>
          <div className="space-y-4">
            <Checkbox
              label="I commit to preparing for this session"
              description="I will complete any pre-session materials and arrive with an open heart and mind"
              checked={formData?.preparation}
              onChange={(e) => handleInputChange('preparation', e?.target?.checked)}
            />
            <Checkbox
              label="I accept the terms and conditions"
              description="I understand the session policies, cancellation terms, and energy exchange agreements"
              checked={formData?.terms}
              onChange={(e) => handleInputChange('terms', e?.target?.checked)}
              error={errors?.terms}
              required
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4 border-t border-border">
          <Button
            type="submit"
            variant="default"
            fullWidth
            className="bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90 golden-glow"
            iconName="Sparkles"
            iconPosition="left"
          >
            Complete Sacred Booking - {selectedSession?.price}
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-2">
            You'll receive a confirmation email with session preparation materials
          </p>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;