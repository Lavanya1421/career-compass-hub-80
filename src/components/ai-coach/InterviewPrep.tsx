
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Trophy, Play, Mic, FileText, Star, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface InterviewPrepProps {
  progress: number;
  onProgressUpdate: (newProgress: number) => void;
}

const interviewQuestions = [
  {
    id: 1,
    question: "Tell me about yourself",
    category: "Introduction",
    difficulty: "Easy",
    tips: "Focus on professional journey, key achievements, and relevant skills. Keep it under 2 minutes.",
    starExample: "Situation: Recent graduate, Task: Find relevant experience, Action: Completed internships and projects, Result: Gained practical skills"
  },
  {
    id: 2,
    question: "What are your greatest strengths and weaknesses?",
    category: "Self-Assessment",
    difficulty: "Medium",
    tips: "Choose real strengths with examples. For weaknesses, show how you're working to improve.",
    starExample: "Situation: Team project, Task: Lead development, Action: Used communication skills, Result: Delivered on time"
  },
  {
    id: 3,
    question: "Why do you want to work for this company?",
    category: "Motivation",
    difficulty: "Medium",
    tips: "Research the company's mission, values, and recent achievements. Show genuine interest.",
    starExample: "Situation: Career transition, Task: Find aligned company, Action: Researched company values, Result: Perfect cultural fit"
  },
  {
    id: 4,
    question: "Describe a challenging situation you faced and how you handled it",
    category: "Behavioral",
    difficulty: "Hard",
    tips: "Use the STAR method. Focus on your actions and the positive outcome.",
    starExample: "Situation: Tight deadline, Task: Complete project, Action: Prioritized and delegated, Result: Met deadline successfully"
  },
  {
    id: 5,
    question: "Where do you see yourself in 5 years?",
    category: "Career Goals",
    difficulty: "Medium",
    tips: "Show ambition while staying realistic. Align with the company's growth opportunities.",
    starExample: "Situation: Career planning, Task: Set goals, Action: Developed skills roadmap, Result: Clear progression path"
  }
];

const InterviewPrep: React.FC<InterviewPrepProps> = ({ progress, onProgressUpdate }) => {
  const [selectedQuestion, setSelectedQuestion] = useState<typeof interviewQuestions[0] | null>(null);
  const [userResponse, setUserResponse] = useState('');
  const [responseMode, setResponseMode] = useState<'text' | 'voice'>('text');
  const [isRecording, setIsRecording] = useState(false);
  const [feedback, setFeedback] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const startPractice = (question: typeof interviewQuestions[0]) => {
    setSelectedQuestion(question);
    setUserResponse('');
    setFeedback(null);
  };

  const analyzeResponse = () => {
    if (!userResponse.trim()) {
      toast({
        title: "No response to analyze",
        description: "Please provide your answer before analyzing.",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);

    // Simulate AI analysis
    setTimeout(() => {
      const wordCount = userResponse.trim().split(/\s+/).length;
      
      // Generate realistic scores
      const structureScore = Math.floor(Math.random() * 20) + 80; // 80-100
      const contentScore = Math.floor(Math.random() * 25) + 75; // 75-100
      const confidenceScore = Math.floor(Math.random() * 30) + 70; // 70-100
      const starScore = analyzeSTARMethod(userResponse);

      const overallScore = Math.round((structureScore + contentScore + confidenceScore + starScore) / 4);

      const analysisResult = {
        overallScore,
        wordCount,
        estimatedTime: Math.round(wordCount / 150 * 60), // Assuming 150 WPM speaking rate
        scores: {
          structure: structureScore,
          content: contentScore,
          confidence: confidenceScore,
          star: starScore
        },
        strengths: generateStrengths(overallScore, userResponse),
        improvements: generateImprovements(overallScore, userResponse),
        starAnalysis: analyzeSTARComponents(userResponse)
      };

      setFeedback(analysisResult);
      setIsAnalyzing(false);

      // Update progress
      const progressIncrease = Math.round(overallScore / 8);
      const newProgress = Math.min(progress + progressIncrease, 100);
      onProgressUpdate(newProgress);

      toast({
        title: `Interview Score: ${overallScore}/100`,
        description: "Analysis complete! Review your detailed feedback.",
      });
    }, 3000);
  };

  const analyzeSTARMethod = (response: string): number => {
    const lowerResponse = response.toLowerCase();
    let score = 0;
    
    // Check for STAR components
    if (lowerResponse.includes('situation') || lowerResponse.includes('when') || lowerResponse.includes('where')) score += 25;
    if (lowerResponse.includes('task') || lowerResponse.includes('needed') || lowerResponse.includes('responsible')) score += 25;
    if (lowerResponse.includes('action') || lowerResponse.includes('did') || lowerResponse.includes('implemented')) score += 25;
    if (lowerResponse.includes('result') || lowerResponse.includes('outcome') || lowerResponse.includes('achieved')) score += 25;
    
    return score;
  };

  const analyzeSTARComponents = (response: string) => {
    const lowerResponse = response.toLowerCase();
    return {
      situation: lowerResponse.includes('situation') || lowerResponse.includes('when') || lowerResponse.includes('where'),
      task: lowerResponse.includes('task') || lowerResponse.includes('needed') || lowerResponse.includes('responsible'),
      action: lowerResponse.includes('action') || lowerResponse.includes('did') || lowerResponse.includes('implemented'),
      result: lowerResponse.includes('result') || lowerResponse.includes('outcome') || lowerResponse.includes('achieved')
    };
  };

  const generateStrengths = (score: number, response: string) => {
    const strengths = [];
    
    if (response.length > 200) strengths.push("Comprehensive and detailed response");
    if (score > 85) strengths.push("Excellent structure and clarity");
    if (response.includes('example') || response.includes('instance')) strengths.push("Good use of specific examples");
    if (response.match(/\b(achieved|accomplished|delivered|improved)\b/gi)) strengths.push("Results-oriented language");
    
    return strengths.slice(0, 3);
  };

  const generateImprovements = (score: number, response: string) => {
    const improvements = [];
    
    if (score < 80) improvements.push("Use the STAR method more effectively");
    if (response.length < 150) improvements.push("Provide more detailed examples");
    if (!response.match(/\b(because|since|therefore|as a result)\b/gi)) improvements.push("Show more cause-and-effect relationships");
    if (score < 75) improvements.push("Practice speaking with more confidence");
    
    return improvements.slice(0, 3);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (selectedQuestion) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Interview Practice
              </CardTitle>
              <Button variant="outline" onClick={() => setSelectedQuestion(null)}>
                Back to Questions
              </Button>
            </div>
            <CardDescription>Practice your response and get AI feedback</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Interview Progress</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            {/* Question */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg p-6 border">
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="secondary">{selectedQuestion.category}</Badge>
                <Badge variant="outline">{selectedQuestion.difficulty}</Badge>
              </div>
              <h3 className="text-xl font-semibold mb-4">{selectedQuestion.question}</h3>
              
              {/* Tips */}
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 mb-4 border">
                <h4 className="font-semibold mb-2">💡 Tips:</h4>
                <p className="text-sm text-muted-foreground">{selectedQuestion.tips}</p>
              </div>

              {/* STAR Example */}
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border">
                <h4 className="font-semibold mb-2">⭐ STAR Method Example:</h4>
                <p className="text-sm text-muted-foreground">{selectedQuestion.starExample}</p>
              </div>
            </div>

            {/* Response Mode Toggle */}
            <div className="flex gap-2">
              <Button
                variant={responseMode === 'text' ? 'default' : 'outline'}
                onClick={() => setResponseMode('text')}
                className="flex-1"
              >
                <FileText className="h-4 w-4 mr-2" />
                Text Response
              </Button>
              <Button
                variant={responseMode === 'voice' ? 'default' : 'outline'}
                onClick={() => setResponseMode('voice')}
                className="flex-1"
              >
                <Mic className="h-4 w-4 mr-2" />
                Voice Response
              </Button>
            </div>

            {/* Response Input */}
            {responseMode === 'text' ? (
              <div className="space-y-4">
                <Textarea
                  value={userResponse}
                  onChange={(e) => setUserResponse(e.target.value)}
                  placeholder="Type your interview response here... Remember to use the STAR method!"
                  className="min-h-[200px]"
                  disabled={isAnalyzing}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Words: {userResponse.trim() ? userResponse.trim().split(/\s+/).length : 0}</span>
                  <span>Estimated time: {userResponse.trim() ? Math.round(userResponse.trim().split(/\s+/).length / 150 * 60) : 0}s</span>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <div className={`w-20 h-20 mx-auto rounded-full ${
                  isRecording ? 'bg-red-500 animate-pulse' : 'bg-blue-500 hover:bg-blue-600'
                } flex items-center justify-center cursor-pointer transition-all`}>
                  <Mic className="h-8 w-8 text-white" />
                </div>
                <p className="text-muted-foreground">
                  {isRecording ? 'Recording... Click to stop' : 'Click to start recording your response'}
                </p>
                <Button onClick={() => setIsRecording(!isRecording)}>
                  {isRecording ? 'Stop Recording' : 'Start Recording'}
                </Button>
              </div>
            )}

            {/* Analyze Button */}
            <Button 
              onClick={analyzeResponse} 
              disabled={!userResponse.trim() || isAnalyzing}
              className="w-full"
            >
              {isAnalyzing ? (
                <>
                  <Clock className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing Response...
                </>
              ) : (
                <>
                  <Trophy className="h-4 w-4 mr-2" />
                  Get AI Feedback
                </>
              )}
            </Button>

            {/* Feedback Results */}
            {feedback && (
              <div className="space-y-6 border-t pt-6">
                {/* Overall Score */}
                <div className="text-center">
                  <div className={`text-4xl font-bold ${getScoreColor(feedback.overallScore)} mb-2`}>
                    {feedback.overallScore}/100
                  </div>
                  <Badge variant="secondary" className="text-lg px-4 py-1">
                    {feedback.overallScore >= 90 ? 'Excellent Interview Response' : 
                     feedback.overallScore >= 80 ? 'Strong Interview Response' :
                     feedback.overallScore >= 70 ? 'Good Interview Response' : 'Needs Improvement'}
                  </Badge>
                </div>

                {/* Detailed Scores */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <div className="text-lg font-bold">{feedback.scores.structure}%</div>
                    <div className="text-sm text-muted-foreground">Structure</div>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <div className="text-lg font-bold">{feedback.scores.content}%</div>
                    <div className="text-sm text-muted-foreground">Content</div>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <div className="text-lg font-bold">{feedback.scores.confidence}%</div>
                    <div className="text-sm text-muted-foreground">Confidence</div>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <div className="text-lg font-bold">{feedback.scores.star}%</div>
                    <div className="text-sm text-muted-foreground">STAR Method</div>
                  </div>
                </div>

                {/* STAR Analysis */}
                <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-3">STAR Method Analysis</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {Object.entries(feedback.starAnalysis).map(([component, present]) => (
                      <div key={component} className="flex items-center gap-2">
                        {present ? (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        ) : (
                          <AlertTriangle className="h-4 w-4 text-orange-600" />
                        )}
                        <span className={`text-sm capitalize ${present ? 'text-green-700 dark:text-green-300' : 'text-orange-700 dark:text-orange-300'}`}>
                          {component}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Strengths */}
                <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Strengths</h4>
                  <ul className="space-y-1 text-green-700 dark:text-green-300">
                    {feedback.strengths.map((strength: string, index: number) => (
                      <li key={index} className="text-sm">• {strength}</li>
                    ))}
                  </ul>
                </div>

                {/* Areas for Improvement */}
                <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4">
                  <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-2">Areas for Improvement</h4>
                  <ul className="space-y-1 text-orange-700 dark:text-orange-300">
                    {feedback.improvements.map((improvement: string, index: number) => (
                      <li key={index} className="text-sm">• {improvement}</li>
                    ))}
                  </ul>
                </div>

                {/* Response Stats */}
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold">{feedback.wordCount}</div>
                    <div className="text-sm text-muted-foreground">Words</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold">{feedback.estimatedTime}s</div>
                    <div className="text-sm text-muted-foreground">Estimated Speaking Time</div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            Interview Practice
          </CardTitle>
          <CardDescription>Practice common interview questions with AI feedback</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Interview Progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Questions List */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Common Interview Questions</h3>
            {interviewQuestions.map((question) => (
              <Card key={question.id} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className="text-xs">{question.category}</Badge>
                        <Badge variant="outline" className="text-xs">{question.difficulty}</Badge>
                      </div>
                      <p className="font-medium">{question.question}</p>
                      <p className="text-sm text-muted-foreground mt-1">{question.tips}</p>
                    </div>
                    <Button size="sm" onClick={() => startPractice(question)}>
                      <Play className="h-4 w-4 mr-2" />
                      Practice
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pro Tips */}
          <div className="bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">💡 Pro Tips for Interview Success</h4>
            <ul className="space-y-1 text-yellow-700 dark:text-yellow-300 text-sm">
              <li>• Use the STAR method (Situation, Task, Action, Result) for behavioral questions</li>
              <li>• Practice your responses out loud to improve fluency</li>
              <li>• Research the company and role thoroughly before the interview</li>
              <li>• Prepare specific examples that demonstrate your skills and achievements</li>
              <li>• Ask thoughtful questions about the role and company culture</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InterviewPrep;
