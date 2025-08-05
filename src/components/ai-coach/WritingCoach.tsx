
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, FileText, CheckCircle, AlertCircle, RefreshCw, Lightbulb } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface WritingCoachProps {
  progress: number;
  onProgressUpdate: (newProgress: number) => void;
}

const writingPrompts = [
  {
    title: "Professional Email",
    prompt: "Write an email to your manager requesting time off for a family emergency. Keep it professional yet personal.",
    type: "Email",
    expectedLength: "100-150 words"
  },
  {
    title: "Personal Statement",
    prompt: "Write a personal statement about your career aspirations and what motivates you professionally.",
    type: "Essay",
    expectedLength: "200-300 words"
  },
  {
    title: "Project Proposal",
    prompt: "Write a brief proposal for implementing a new technology solution in your workplace.",
    type: "Proposal",
    expectedLength: "150-250 words"
  },
  {
    title: "Cover Letter",
    prompt: "Write a cover letter paragraph explaining why you're interested in a data analyst position.",
    type: "Letter",
    expectedLength: "100-200 words"
  },
];

const WritingCoach: React.FC<WritingCoachProps> = ({ progress, onProgressUpdate }) => {
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [userText, setUserText] = useState('');
  const [feedback, setFeedback] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const currentPrompt = writingPrompts[currentPromptIndex];

  const analyzeText = () => {
    if (!userText.trim()) {
      toast({
        title: "No text to analyze",
        description: "Please write some text before analyzing.",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);

    // Simulate AI analysis
    setTimeout(() => {
      const wordCount = userText.trim().split(/\s+/).length;
      const sentences = userText.split(/[.!?]+/).filter(s => s.trim().length > 0);
      const avgSentenceLength = sentences.length > 0 ? Math.round(wordCount / sentences.length) : 0;

      // Generate realistic feedback
      const grammarScore = Math.floor(Math.random() * 20) + 80; // 80-100
      const clarityScore = Math.floor(Math.random() * 25) + 75; // 75-100
      const structureScore = Math.floor(Math.random() * 30) + 70; // 70-100
      const toneScore = Math.floor(Math.random() * 20) + 80; // 80-100

      const overallScore = Math.round((grammarScore + clarityScore + structureScore + toneScore) / 4);

      const analysisResult = {
        overallScore,
        wordCount,
        sentenceCount: sentences.length,
        avgSentenceLength,
        scores: {
          grammar: grammarScore,
          clarity: clarityScore,
          structure: structureScore,
          tone: toneScore
        },
        suggestions: generateSuggestions(overallScore, userText),
        strengths: generateStrengths(overallScore),
        improvements: generateImprovements(overallScore)
      };

      setFeedback(analysisResult);
      setIsAnalyzing(false);

      // Update progress based on score
      const progressIncrease = Math.round(overallScore / 10);
      const newProgress = Math.min(progress + progressIncrease, 100);
      onProgressUpdate(newProgress);

      toast({
        title: `Writing Score: ${overallScore}/100`,
        description: "Analysis complete! Check your detailed feedback below.",
      });
    }, 2500);
  };

  const generateSuggestions = (score: number, text: string) => {
    const suggestions = [];
    
    if (score < 85) {
      suggestions.push("Consider using more varied sentence structures to improve flow.");
    }
    if (text.includes('very') || text.includes('really')) {
      suggestions.push("Replace weak intensifiers like 'very' and 'really' with stronger vocabulary.");
    }
    if (score < 80) {
      suggestions.push("Add more specific examples to support your main points.");
    }
    if (text.split(/[.!?]+/).some(s => s.trim().split(/\s+/).length > 25)) {
      suggestions.push("Break down long sentences for better readability.");
    }
    
    suggestions.push("Use active voice instead of passive voice where possible.");
    
    return suggestions.slice(0, 3);
  };

  const generateStrengths = (score: number) => {
    const strengths = [
      "Clear and coherent structure",
      "Appropriate tone for the context",
      "Good use of professional language",
      "Well-organized thoughts",
      "Engaging opening statement"
    ];
    
    return strengths.slice(0, score > 85 ? 3 : 2);
  };

  const generateImprovements = (score: number) => {
    const improvements = [
      "Enhance vocabulary with more sophisticated words",
      "Improve sentence variety and rhythm",
      "Add more compelling evidence or examples",
      "Strengthen conclusion with clear action items",
      "Use more precise and concise language"
    ];
    
    return improvements.slice(0, score < 75 ? 3 : 2);
  };

  const nextPrompt = () => {
    setCurrentPromptIndex((prev) => (prev + 1) % writingPrompts.length);
    setUserText('');
    setFeedback(null);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBadgeVariant = (score: number) => {
    if (score >= 90) return 'default';
    if (score >= 80) return 'secondary';
    return 'outline';
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            Writing Coach
          </CardTitle>
          <CardDescription>Improve your writing with AI-powered feedback and analysis</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Writing Progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Writing Prompt */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg p-6 border">
            <div className="flex items-center justify-between mb-4">
              <Badge variant="secondary">{currentPrompt.type}</Badge>
              <Badge variant="outline">{currentPrompt.expectedLength}</Badge>
            </div>
            
            <h3 className="text-xl font-semibold mb-3">{currentPrompt.title}</h3>
            <p className="text-muted-foreground mb-4">{currentPrompt.prompt}</p>
            
            <Button onClick={nextPrompt} variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              New Prompt
            </Button>
          </div>

          {/* Writing Area */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Your Response:</label>
              <Textarea
                value={userText}
                onChange={(e) => setUserText(e.target.value)}
                placeholder="Start writing your response here..."
                className="min-h-[200px] text-base leading-relaxed"
                disabled={isAnalyzing}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Words: {userText.trim() ? userText.trim().split(/\s+/).length : 0}</span>
                <span>Characters: {userText.length}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button 
                onClick={analyzeText} 
                disabled={!userText.trim() || isAnalyzing}
                className="flex-1"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Analyze Writing
                  </>
                )}
              </Button>
              <Button variant="outline">
                <FileText className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
            </div>
          </div>

          {/* Analysis Results */}
          {feedback && (
            <div className="space-y-6 border-t pt-6">
              {/* Overall Score */}
              <div className="text-center">
                <div className={`text-4xl font-bold ${getScoreColor(feedback.overallScore)} mb-2`}>
                  {feedback.overallScore}/100
                </div>
                <Badge variant={getScoreBadgeVariant(feedback.overallScore)} className="text-lg px-4 py-1">
                  {feedback.overallScore >= 90 ? 'Excellent' : 
                   feedback.overallScore >= 80 ? 'Good' :
                   feedback.overallScore >= 70 ? 'Fair' : 'Needs Work'}
                </Badge>
              </div>

              {/* Detailed Scores */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="text-lg font-bold">{feedback.scores.grammar}%</div>
                  <div className="text-sm text-muted-foreground">Grammar</div>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="text-lg font-bold">{feedback.scores.clarity}%</div>
                  <div className="text-sm text-muted-foreground">Clarity</div>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="text-lg font-bold">{feedback.scores.structure}%</div>
                  <div className="text-sm text-muted-foreground">Structure</div>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="text-lg font-bold">{feedback.scores.tone}%</div>
                  <div className="text-sm text-muted-foreground">Tone</div>
                </div>
              </div>

              {/* Writing Statistics */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-lg font-bold">{feedback.wordCount}</div>
                  <div className="text-sm text-muted-foreground">Words</div>
                </div>
                <div>
                  <div className="text-lg font-bold">{feedback.sentenceCount}</div>
                  <div className="text-sm text-muted-foreground">Sentences</div>
                </div>
                <div>
                  <div className="text-lg font-bold">{feedback.avgSentenceLength}</div>
                  <div className="text-sm text-muted-foreground">Avg Length</div>
                </div>
              </div>

              {/* Strengths */}
              <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2 flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Strengths
                </h4>
                <ul className="space-y-1 text-green-700 dark:text-green-300">
                  {feedback.strengths.map((strength: string, index: number) => (
                    <li key={index} className="text-sm">• {strength}</li>
                  ))}
                </ul>
              </div>

              {/* Suggestions */}
              <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4" />
                  Suggestions for Improvement
                </h4>
                <ul className="space-y-1 text-blue-700 dark:text-blue-300">
                  {feedback.suggestions.map((suggestion: string, index: number) => (
                    <li key={index} className="text-sm">• {suggestion}</li>
                  ))}
                </ul>
              </div>

              {/* Areas for Improvement */}
              <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4">
                <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-2 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  Focus Areas
                </h4>
                <ul className="space-y-1 text-orange-700 dark:text-orange-300">
                  {feedback.improvements.map((improvement: string, index: number) => (
                    <li key={index} className="text-sm">• {improvement}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default WritingCoach;
