import React from 'react';
import Icon from '../../../components/AppIcon';

const MoonPhaseIndicator = ({ phase, date, energy }) => {
  const getMoonIcon = (phase) => {
    const icons = {
      'New Moon': 'Circle',
      'Waxing Crescent': 'Moon',
      'First Quarter': 'Moon',
      'Waxing Gibbous': 'Moon',
      'Full Moon': 'Sun',
      'Waning Gibbous': 'Moon',
      'Last Quarter': 'Moon',
      'Waning Crescent': 'Moon'
    };
    return icons?.[phase] || 'Moon';
  };

  const getEnergyColor = (energy) => {
    const colors = {
      'High': 'text-success',
      'Medium': 'text-warning',
      'Low': 'text-muted-foreground',
      'Transformative': 'text-primary'
    };
    return colors?.[energy] || 'text-muted-foreground';
  };

  return (
    <div className="bg-card/50 rounded-lg p-3 border border-border/50">
      <div className="flex items-center space-x-2 mb-2">
        <Icon name={getMoonIcon(phase)} size={16} className="text-primary" />
        <span className="text-sm font-medium text-foreground">{phase}</span>
      </div>
      <div className="text-xs text-muted-foreground mb-1">{date}</div>
      <div className={`text-xs font-medium ${getEnergyColor(energy)}`}>
        {energy} Energy
      </div>
    </div>
  );
};

export default MoonPhaseIndicator;