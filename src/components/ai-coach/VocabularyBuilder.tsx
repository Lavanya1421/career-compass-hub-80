
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Star, CheckCircle, XCircle, RefreshCw, Lightbulb } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface VocabularyBuilderProps {
  progress: number;
  onProgressUpdate: (newProgress: number) => void;
}

const vocabularyWords = [
  {
    word: "Articulate",
    meaning: "Express thoughts clearly and effectively",
    difficulty: "Medium",
    synonym: "Eloquent",
    example: "She is very articulate in expressing her ideas during meetings.",
    category: "Communication"
  },
  {
    word: "Meticulous",
    meaning: "Showing great attention to detail; very careful and precise",
    difficulty: "Hard",
    synonym: "Thorough",
    example: "His meticulous approach to research ensures accurate results.",
    category: "Work Ethic"
  },
  {
    word: "Innovative",
    meaning: "Introducing new ideas, original and creative in thinking",
    difficulty: "Medium",
    synonym: "Creative",
    example: "The company's innovative solutions revolutionized the industry.",
    category: "Creativity"
  },
  {
    word: "Collaborative",
    meaning: "Working jointly with others or together",
    difficulty: "Easy",
    synonym: "Cooperative",
    example: "Our collaborative effort led to the project's success.",
    category: "Teamwork"
  },
  {
    word: "Resilient",
    meaning: "Able to withstand or recover quickly from difficult conditions",
    difficulty: "Medium",
    synonym: "Adaptable",
    example: "Resilient employees thrive even in challenging work environments.",
    category: "Personal Quality"
  },
];

const VocabularyBuilder: React.FC<VocabularyBuilderProps> = ({ progress, onProgressUpdate }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [questionsAttempted, setQuestionsAttempted] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [quizMode, setQuizMode] = useState<'meaning' | 'fillBlank' | 'synonym'>('meaning');
  const { toast } = useToast();

  const currentWord = vocabularyWords[currentWordIndex];

  const generateQuestion = () => {
    switch (quizMode) {
      case 'meaning':
        return `What does "${currentWord.word}" mean?`;
      case 'fillBlank':
        return `Fill in the blank: "She is very _____ in expressing her ideas during meetings."`;
      case 'synonym':
        return `What is a synonym for "${currentWord.word}"?`;
      default:
        return `What does "${currentWord.word}" mean?`;
    }
  };

  const getCorrectAnswer = () => {
    switch (quizMode) {
      case 'meaning':
        return currentWord.meaning;
      case 'fillBlank':
        return currentWord.word.toLowerCase();
      case 'synonym':
        return currentWord.synonym;
      default:
        return currentWord.meaning;
    }
  };

  const checkAnswer = () => {
    const correctAnswer = getCorrectAnswer().toLowerCase();
    const userAnswerLower = userAnswer.toLowerCase().trim();
    
    let isCorrect = false;
    let currentScore = 0;

    if (quizMode === 'meaning') {
      // Check if user's answer contains key words from the meaning
      const keyWords = correctAnswer.split(' ').filter(word => word.length > 3);
      const matchingWords = keyWords.filter(word => userAnswerLower.includes(word));
      isCorrect = matchingWords.length >= Math.ceil(keyWords.length / 2);
      currentScore = isCorrect ? 100 : Math.round((matchingWords.length / keyWords.length) * 100);
    } else {
      isCorrect = userAnswerLower === correctAnswer || 
                  userAnswerLower.includes(correctAnswer) || 
                  correctAnswer.includes(userAnswerLower);
      currentScore = isCorrect ? 100 : 0;
    }

    setQuestionsAttempted(prev => prev + 1);
    
    if (isCorrect) {
      setScore(prev => prev + currentScore);
      setFeedback(`Excellent! ${currentScore === 100 ? 'Perfect answer!' : 'Good understanding!'}`);
      toast({
        title: "Correct! 🎉",
        description: `You scored ${currentScore}/100 on this question.`,
      });
    } else {
      setFeedback(`Not quite right. The correct answer is: "${getCorrectAnswer()}"`);
      toast({
        title: "Keep trying! 💪",
        description: "Review the correct answer and try the next question.",
        variant: "destructive",
      });
    }

    setShowAnswer(true);
    
    // Update overall progress
    const newProgress = Math.min(progress + (isCorrect ? 8 : 3), 100);
    onProgressUpdate(newProgress);
  };

  const nextQuestion = () => {
    setCurrentWordIndex((prev) => (prev + 1) % vocabularyWords.length);
    setUserAnswer('');
    setShowAnswer(false);
    setFeedback('');
    // Randomly change quiz mode
    const modes: typeof quizMode[] = ['meaning', 'fillBlank', 'synonym'];
    setQuizMode(modes[Math.floor(Math.random() * modes.length)]);
  };

  const accuracyPercentage = questionsAttempted > 0 ? Math.round((score / (questionsAttempted * 100)) * 100) : 0;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Vocabulary Challenge
          </CardTitle>
          <CardDescription>Test your vocabulary knowledge with interactive exercises</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progress Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Vocabulary Progress</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{questionsAttempted}</div>
              <div className="text-sm text-muted-foreground">Questions Attempted</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{accuracyPercentage}%</div>
              <div className="text-sm text-muted-foreground">Accuracy</div>
            </div>
          </div>

          {/* Word Card */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 rounded-lg p-6 border">
            <div className="flex items-center justify-between mb-4">
              <Badge variant="secondary" className="capitalize">
                {currentWord.difficulty} Level
              </Badge>
              <Badge variant="outline">
                {currentWord.category}
              </Badge>
            </div>
            
            <div className="text-center mb-6">
              <h2 className="text-4xl font-bold text-purple-700 dark:text-purple-300 mb-2">
                {currentWord.word}
              </h2>
              <p className="text-muted-foreground">
                Question {currentWordIndex + 1} of {vocabularyWords.length}
              </p>
            </div>

            {/* Quiz Question */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 mb-4 border">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="h-4 w-4 text-yellow-500" />
                <span className="font-medium text-sm uppercase tracking-wide">
                  {quizMode.replace(/([A-Z])/g, ' $1').toUpperCase()}
                </span>
              </div>
              <p className="text-lg font-medium">
                {generateQuestion()}
              </p>
            </div>

            {/* Answer Input */}
            <div className="space-y-4">
              <Input
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Type your answer here..."
                disabled={showAnswer}
                className="text-lg"
                onKeyPress={(e) => e.key === 'Enter' && !showAnswer && userAnswer.trim() && checkAnswer()}
              />

              <div className="flex gap-2">
                {!showAnswer ? (
                  <Button 
                    onClick={checkAnswer} 
                    disabled={!userAnswer.trim()}
                    className="flex-1"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Check Answer
                  </Button>
                ) : (
                  <Button onClick={nextQuestion} className="flex-1">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Next Question
                  </Button>
                )}
              </div>
            </div>

            {/* Feedback */}
            {feedback && (
              <div className={`mt-4 p-4 rounded-lg border ${
                feedback.includes('Excellent') || feedback.includes('Correct')
                  ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200'
                  : 'bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800 text-orange-800 dark:text-orange-200'
              }`}>
                <p className="font-medium">{feedback}</p>
              </div>
            )}

            {/* Word Details (shown after answer) */}
            {showAnswer && (
              <div className="mt-6 space-y-4 border-t pt-4">
                <div>
                  <h4 className="font-semibold mb-2">Complete Definition:</h4>
                  <p className="text-muted-foreground">{currentWord.meaning}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Example Usage:</h4>
                  <p className="text-muted-foreground italic">"{currentWord.example}"</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Synonym:</h4>
                  <Badge variant="outline">{currentWord.synonym}</Badge>
                </div>
              </div>
            )}
          </div>

          {/* Add to Favorites */}
          <div className="flex justify-center">
            <Button variant="outline" className="gap-2">
              <Star className="h-4 w-4" />
              Add to Favorites
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VocabularyBuilder;
