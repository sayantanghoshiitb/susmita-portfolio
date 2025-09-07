import React from 'react';
import Icon from '../../../components/AppIcon';

const ChakraFilter = ({ selectedChakra, onChakraChange, selectedType, onTypeChange, selectedDifficulty, onDifficultyChange }) => {
  const chakras = [
    { id: 'all', name: 'All Chakras', color: 'text-foreground', icon: 'Sparkles' },
    { id: 'root', name: 'Root Chakra', color: 'text-root-chakra', icon: 'Mountain' },
    { id: 'sacral', name: 'Sacral Chakra', color: 'text-sacral-chakra', icon: 'Waves' },
    { id: 'solar', name: 'Solar Plexus', color: 'text-solar-chakra', icon: 'Sun' },
    { id: 'heart', name: 'Heart Chakra', color: 'text-heart-chakra', icon: 'Heart' },
    { id: 'throat', name: 'Throat Chakra', color: 'text-throat-chakra', icon: 'MessageCircle' },
    { id: 'third-eye', name: 'Third Eye', color: 'text-third-eye-chakra', icon: 'Eye' },
    { id: 'crown', name: 'Crown Chakra', color: 'text-crown-chakra', icon: 'Crown' }
  ];

  const contentTypes = [
    { id: 'all', name: 'All Types', icon: 'Grid3X3' },
    { id: 'article', name: 'Articles', icon: 'BookOpen' },
    { id: 'video', name: 'Videos', icon: 'Play' },
    { id: 'audio', name: 'Audio', icon: 'Headphones' },
    { id: 'meditation', name: 'Meditations', icon: 'Brain' },
    { id: 'guide', name: 'Guides', icon: 'Download' },
    { id: 'webinar', name: 'Webinars', icon: 'Video' }
  ];

  const difficulties = [
    { id: 'all', name: 'All Levels' },
    { id: 'beginner', name: 'Beginner' },
    { id: 'intermediate', name: 'Intermediate' },
    { id: 'advanced', name: 'Advanced' }
  ];

  return (
    <div className="bg-card rounded-xl border border-border p-6 sacred-shadow">
      {/* Chakra Filters */}
      <div className="mb-6">
        <h3 className="font-playfair font-semibold text-lg text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Filter" size={20} className="text-primary" />
          <span>Filter by Chakra</span>
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2">
          {chakras?.map((chakra) => (
            <button
              key={chakra?.id}
              onClick={() => onChakraChange(chakra?.id)}
              className={`flex flex-col items-center space-y-2 p-3 rounded-lg border transition-all duration-200 ${
                selectedChakra === chakra?.id
                  ? 'border-primary bg-primary/10 text-primary' :'border-border hover:border-primary/30 hover:bg-primary/5'
              }`}
            >
              <Icon 
                name={chakra?.icon} 
                size={20} 
                className={selectedChakra === chakra?.id ? 'text-primary' : chakra?.color}
              />
              <span className="text-xs font-medium text-center">{chakra?.name}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Content Type Filters */}
      <div className="mb-6">
        <h3 className="font-playfair font-semibold text-lg text-foreground mb-4">Content Type</h3>
        <div className="flex flex-wrap gap-2">
          {contentTypes?.map((type) => (
            <button
              key={type?.id}
              onClick={() => onTypeChange(type?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full border transition-all duration-200 ${
                selectedType === type?.id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border hover:border-primary/30 hover:bg-primary/5'
              }`}
            >
              <Icon name={type?.icon} size={16} />
              <span className="text-sm font-medium">{type?.name}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Difficulty Filters */}
      <div>
        <h3 className="font-playfair font-semibold text-lg text-foreground mb-4">Difficulty Level</h3>
        <div className="flex flex-wrap gap-2">
          {difficulties?.map((difficulty) => (
            <button
              key={difficulty?.id}
              onClick={() => onDifficultyChange(difficulty?.id)}
              className={`px-4 py-2 rounded-full border transition-all duration-200 ${
                selectedDifficulty === difficulty?.id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border hover:border-primary/30 hover:bg-primary/5'
              }`}
            >
              <span className="text-sm font-medium">{difficulty?.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChakraFilter;