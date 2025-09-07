import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ChakraAssessment = ({ isVisible, onClose }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: 'root',
      chakra: 'Root Chakra',
      color: 'root-chakra',
      question: "How secure do you feel about your basic needs (money, shelter, safety)?",
      options: [
        { value: 1, text: "Very insecure, constantly worried" },
        { value: 2, text: "Somewhat insecure, occasional worry" },
        { value: 3, text: "Neutral, managing okay" },
        { value: 4, text: "Mostly secure, minor concerns" },
        { value: 5, text: "Very secure, completely confident" }
      ]
    },
    {
      id: 'sacral',
      chakra: 'Sacral Chakra',
      color: 'sacral-chakra',
      question: "How connected do you feel to your creativity and passion?",
      options: [
        { value: 1, text: "Completely disconnected, no creative flow" },
        { value: 2, text: "Rarely feel creative or passionate" },
        { value: 3, text: "Sometimes creative, but inconsistent" },
        { value: 4, text: "Often creative and passionate" },
        { value: 5, text: "Highly creative, passion flows naturally" }
      ]
    },
    {
      id: 'solar',
      chakra: 'Solar Plexus Chakra',
      color: 'solar-chakra',
      question: "How confident do you feel in making decisions and taking action?",
      options: [
        { value: 1, text: "Very insecure, avoid decisions" },
        { value: 2, text: "Often doubt myself, hesitate to act" },
        { value: 3, text: "Sometimes confident, sometimes not" },
        { value: 4, text: "Usually confident in my choices" },
        { value: 5, text: "Very confident, trust my instincts completely" }
      ]
    },
    {
      id: 'heart',
      chakra: 'Heart Chakra',
      color: 'heart-chakra',
      question: "How easily do you give and receive love and compassion?",
      options: [
        { value: 1, text: "Very difficult, walls up constantly" },
        { value: 2, text: "Struggle with vulnerability and connection" },
        { value: 3, text: "Sometimes open, sometimes guarded" },
        { value: 4, text: "Generally open and loving" },
        { value: 5, text: "Love flows freely, deeply compassionate" }
      ]
    },
    {
      id: 'throat',
      chakra: 'Throat Chakra',
      color: 'throat-chakra',
      question: "How comfortable are you expressing your truth and authentic self?",
      options: [
        { value: 1, text: "Very uncomfortable, hide my true self" },
        { value: 2, text: "Often hold back, fear judgment" },
        { value: 3, text: "Sometimes authentic, sometimes not" },
        { value: 4, text: "Usually express myself honestly" },
        { value: 5, text: "Always authentic, speak my truth freely" }
      ]
    },
    {
      id: 'third-eye',
      chakra: 'Third Eye Chakra',
      color: 'third-eye-chakra',
      question: "How connected are you to your intuition and inner wisdom?",
      options: [
        { value: 1, text: "Completely disconnected, rely only on logic" },
        { value: 2, text: "Rarely trust my intuition" },
        { value: 3, text: "Sometimes listen to inner guidance" },
        { value: 4, text: "Often trust my intuitive insights" },
        { value: 5, text: "Highly intuitive, trust inner wisdom completely" }
      ]
    },
    {
      id: 'crown',
      chakra: 'Crown Chakra',
      color: 'crown-chakra',
      question: "How connected do you feel to your higher purpose and spirituality?",
      options: [
        { value: 1, text: "No sense of purpose, spiritually disconnected" },
        { value: 2, text: "Searching for meaning, little spiritual connection" },
        { value: 3, text: "Some sense of purpose, occasional spiritual moments" },
        { value: 4, text: "Clear purpose, regular spiritual practice" },
        { value: 5, text: "Deep purpose, strong spiritual connection" }
      ]
    }
  ];

  const handleAnswer = (value) => {
    setAnswers({ ...answers, [questions?.[currentQuestion]?.id]: value });
    
    if (currentQuestion < questions?.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const getChakraResults = () => {
    const results = Object.entries(answers)?.map(([chakraId, score]) => {
      const question = questions?.find(q => q?.id === chakraId);
      return {
        ...question,
        score,
        status: score <= 2 ? 'blocked' : score <= 3 ? 'imbalanced' : 'balanced'
      };
    });
    
    return results?.sort((a, b) => a?.score - b?.score);
  };

  const resetAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto sacred-shadow">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-playfair text-2xl font-bold text-foreground">
                Free Chakra Assessment
              </h2>
              <p className="font-inter text-muted-foreground mt-1">
                Discover your energy blocks in 7 intuitive questions
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
            >
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {!showResults ? (
          /* Questions */
          (<div className="p-6">
            {/* Progress */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="font-inter text-sm text-muted-foreground">
                  Question {currentQuestion + 1} of {questions?.length}
                </span>
                <span className="font-inter text-sm text-muted-foreground">
                  {Math.round(((currentQuestion + 1) / questions?.length) * 100)}%
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className={`h-2 rounded-full bg-${questions?.[currentQuestion]?.color} transition-all duration-500`}
                  style={{ width: `${((currentQuestion + 1) / questions?.length) * 100}%` }}
                ></div>
              </div>
            </div>
            {/* Current Question */}
            <div className="space-y-6">
              <div className="text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-${questions?.[currentQuestion]?.color} text-white mb-4`}>
                  <Icon name="Circle" size={24} />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">
                  {questions?.[currentQuestion]?.chakra}
                </h3>
                <p className="font-inter text-lg text-foreground">
                  {questions?.[currentQuestion]?.question}
                </p>
              </div>

              <div className="space-y-3">
                {questions?.[currentQuestion]?.options?.map((option) => (
                  <button
                    key={option?.value}
                    onClick={() => handleAnswer(option?.value)}
                    className="w-full p-4 text-left border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all duration-200 group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full border-2 border-muted-foreground group-hover:border-primary flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                      </div>
                      <span className="font-inter text-foreground group-hover:text-primary">
                        {option?.text}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>)
        ) : (
          /* Results */
          (<div className="p-6">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-r from-primary to-crown-chakra rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Sparkles" size={32} color="white" />
              </div>
              <h3 className="font-playfair text-2xl font-bold text-foreground mb-2">
                Your Chakra Assessment Results
              </h3>
              <p className="font-inter text-muted-foreground">
                Here's your personalized energy profile and transformation pathway
              </p>
            </div>
            <div className="space-y-4 mb-8">
              {getChakraResults()?.map((result, index) => (
                <div key={result?.id} className="flex items-center space-x-4 p-4 bg-card rounded-lg">
                  <div className={`w-12 h-12 rounded-full bg-${result?.color} flex items-center justify-center text-white font-bold`}>
                    {result?.score}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-inter font-semibold text-foreground">
                      {result?.chakra}
                    </h4>
                    <p className="font-inter text-sm text-muted-foreground">
                      {result?.status === 'blocked' ? 'Needs immediate attention' :
                       result?.status === 'imbalanced'? 'Requires gentle healing' : 'Well balanced and flowing'}
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    result?.status === 'blocked' ? 'bg-error/10 text-error' :
                    result?.status === 'imbalanced'? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'
                  }`}>
                    {result?.status}
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-gradient-to-r from-primary/10 to-crown-chakra/10 rounded-lg p-6 mb-6">
              <h4 className="font-playfair text-lg font-semibold text-foreground mb-2">
                Your Personalized Recommendation
              </h4>
              <p className="font-inter text-muted-foreground mb-4">
                Based on your results, I recommend starting with Root and Sacral Chakra healing to build a strong foundation for your transformation journey. Book a free discovery call to create your personalized healing plan.
              </p>
              <Button
                variant="default"
                className="bg-gradient-to-r from-primary to-crown-chakra hover:from-primary/90 hover:to-crown-chakra/90 text-white"
                iconName="Calendar"
                iconPosition="left"
              >
                Book Free Discovery Call
              </Button>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={resetAssessment}
                className="flex-1"
                iconName="RotateCcw"
                iconPosition="left"
              >
                Retake Assessment
              </Button>
              <Button
                variant="default"
                onClick={onClose}
                className="flex-1 bg-primary hover:bg-primary/90 text-white"
              >
                Continue Exploring
              </Button>
            </div>
          </div>)
        )}
      </div>
    </div>
  );
};

export default ChakraAssessment;