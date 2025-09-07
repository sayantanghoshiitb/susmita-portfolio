import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import MoonPhaseIndicator from './MoonPhaseIndicator';

const CalendarView = ({ selectedSession, onTimeSelect, selectedDate, onDateSelect }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(null);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (date) => {
    const year = date?.getFullYear();
    const month = date?.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay?.getDate();
    const startingDayOfWeek = firstDay?.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days?.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days?.push(new Date(year, month, day));
    }
    
    return days;
  };

  const navigateMonth = (direction) => {
    const newMonth = new Date(currentMonth);
    newMonth?.setMonth(currentMonth?.getMonth() + direction);
    setCurrentMonth(newMonth);
  };

  const isDateAvailable = (date) => {
    if (!date) return false;
    const today = new Date();
    today?.setHours(0, 0, 0, 0);
    return date >= today;
  };

  const isDateSelected = (date) => {
    if (!date || !selectedDate) return false;
    return date?.toDateString() === selectedDate?.toDateString();
  };

  const getSessionColor = (sessionType) => {
    const colors = {
      'Discovery Call': 'bg-root-chakra/10 border-root-chakra/30',
      'Chakra Assessment': 'bg-sacral-chakra/10 border-sacral-chakra/30',
      'VIP Transformation': 'bg-solar-chakra/10 border-solar-chakra/30',
      'Group Coaching': 'bg-heart-chakra/10 border-heart-chakra/30'
    };
    return colors?.[sessionType] || 'bg-primary/10 border-primary/30';
  };

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
    '5:00 PM', '6:00 PM', '7:00 PM'
  ];

  const moonPhases = [
    { phase: 'New Moon', date: 'Dec 12', energy: 'Transformative' },
    { phase: 'First Quarter', date: 'Dec 19', energy: 'High' },
    { phase: 'Full Moon', date: 'Dec 26', energy: 'High' }
  ];

  const handleTimeSelection = (time) => {
    setSelectedTime(time);
    onTimeSelect(time);
  };

  return (
    <div className="bg-card rounded-xl p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-playfair text-xl font-bold text-foreground">
          Select Your Sacred Time
        </h3>
        {selectedSession && (
          <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getSessionColor(selectedSession?.type)}`}>
            {selectedSession?.type}
          </div>
        )}
      </div>
      {/* Moon Phases */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-foreground mb-3 flex items-center">
          <Icon name="Moon" size={16} className="mr-2" />
          Lunar Energy Guide
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {moonPhases?.map((moon, index) => (
            <MoonPhaseIndicator
              key={index}
              phase={moon?.phase}
              date={moon?.date}
              energy={moon?.energy}
            />
          ))}
        </div>
      </div>
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="ghost"
          size="sm"
          iconName="ChevronLeft"
          onClick={() => navigateMonth(-1)}
        />
        <h4 className="font-semibold text-lg text-foreground">
          {monthNames?.[currentMonth?.getMonth()]} {currentMonth?.getFullYear()}
        </h4>
        <Button
          variant="ghost"
          size="sm"
          iconName="ChevronRight"
          onClick={() => navigateMonth(1)}
        />
      </div>
      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 mb-6">
        {daysOfWeek?.map(day => (
          <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
            {day}
          </div>
        ))}
        {getDaysInMonth(currentMonth)?.map((date, index) => (
          <button
            key={index}
            onClick={() => date && isDateAvailable(date) && onDateSelect(date)}
            disabled={!date || !isDateAvailable(date)}
            className={`p-2 text-sm rounded-lg transition-all duration-200 ${
              !date 
                ? 'invisible' 
                : !isDateAvailable(date)
                ? 'text-muted-foreground/50 cursor-not-allowed'
                : isDateSelected(date)
                ? 'bg-primary text-primary-foreground'
                : 'text-foreground hover:bg-muted'
            }`}
          >
            {date?.getDate()}
          </button>
        ))}
      </div>
      {/* Time Slots */}
      {selectedDate && (
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3 flex items-center">
            <Icon name="Clock" size={16} className="mr-2" />
            Available Times - {selectedDate?.toLocaleDateString()}
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {timeSlots?.map((time) => (
              <button
                key={time}
                onClick={() => handleTimeSelection(time)}
                className={`p-2 text-sm rounded-lg border transition-all duration-200 ${
                  selectedTime === time
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background text-foreground border-border hover:border-primary/50 hover:bg-primary/5'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarView;