
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Mic, BookOpen, MessageCircle, Trophy, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

// Import the new component files
import SpeakingPractice from '@/components/ai-coach/SpeakingPractice';
import VocabularyBuilder from '@/components/ai-coach/VocabularyBuilder';
import WritingCoach from '@/components/ai-coach/WritingCoach';
import InterviewPrep from '@/components/ai-coach/InterviewPrep';

const AICoach = () => {
  const [progress, setProgress] = useState({
    vocabulary: 65,
    speaking: 40,
    writing: 55,
    interview: 30
  });

  const updateProgress = (section: keyof typeof progress, newProgress: number) => {
    setProgress(prev => ({
      ...prev,
      [section]: newProgress
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-950 dark:via-blue-950/20 dark:to-purple-950/20">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-blue-100 dark:border-gray-800">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI English Coach
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">Improve your communication skills with personalized AI feedback</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-blue-100">Vocabulary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold">{progress.vocabulary}%</span>
                <BookOpen className="h-5 w-5 text-blue-200" />
              </div>
              <Progress value={progress.vocabulary} className="h-2 bg-blue-400/30" />
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-green-100">Speaking</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold">{progress.speaking}%</span>
                <Mic className="h-5 w-5 text-green-200" />
              </div>
              <Progress value={progress.speaking} className="h-2 bg-green-400/30" />
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-purple-100">Writing</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold">{progress.writing}%</span>
                <MessageCircle className="h-5 w-5 text-purple-200" />
              </div>
              <Progress value={progress.writing} className="h-2 bg-purple-400/30" />
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-orange-100">Interview Prep</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold">{progress.interview}%</span>
                <Trophy className="h-5 w-5 text-orange-200" />
              </div>
              <Progress value={progress.interview} className="h-2 bg-orange-400/30" />
            </CardContent>
          </Card>
        </div>

        {/* Overall Progress Card */}
        <Card className="mb-8 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold">Overall Progress</h3>
                <p className="text-muted-foreground">Your English proficiency improvement</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">
                  {Math.round((progress.vocabulary + progress.speaking + progress.writing + progress.interview) / 4)}%
                </div>
                <div className="text-sm text-muted-foreground">Complete</div>
              </div>
            </div>
            <Progress 
              value={(progress.vocabulary + progress.speaking + progress.writing + progress.interview) / 4} 
              className="h-3" 
            />
          </CardContent>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="speaking" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="speaking" className="flex items-center gap-2">
              <Mic className="h-4 w-4" />
              Speaking Practice
            </TabsTrigger>
            <TabsTrigger value="vocabulary" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Vocabulary Builder
            </TabsTrigger>
            <TabsTrigger value="writing" className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              Writing Coach
            </TabsTrigger>
            <TabsTrigger value="interview" className="flex items-center gap-2">
              <Trophy className="h-4 w-4" />
              Interview Prep
            </TabsTrigger>
          </TabsList>

          <TabsContent value="speaking">
            <SpeakingPractice 
              progress={progress.speaking} 
              onProgressUpdate={(newProgress) => updateProgress('speaking', newProgress)} 
            />
          </TabsContent>

          <TabsContent value="vocabulary">
            <VocabularyBuilder 
              progress={progress.vocabulary} 
              onProgressUpdate={(newProgress) => updateProgress('vocabulary', newProgress)} 
            />
          </TabsContent>

          <TabsContent value="writing">
            <WritingCoach 
              progress={progress.writing} 
              onProgressUpdate={(newProgress) => updateProgress('writing', newProgress)} 
            />
          </TabsContent>

          <TabsContent value="interview">
            <InterviewPrep 
              progress={progress.interview} 
              onProgressUpdate={(newProgress) => updateProgress('interview', newProgress)} 
            />
          </TabsContent>
        </Tabs>

        {/* Performance Summary */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Your Learning Journey
            </CardTitle>
            <CardDescription>Track your improvement over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold">Achievements Unlocked</h4>
                <div className="space-y-2">
                  {progress.vocabulary >= 50 && (
                    <Badge variant="secondary" className="mr-2">📚 Vocabulary Explorer</Badge>
                  )}
                  {progress.speaking >= 30 && (
                    <Badge variant="secondary" className="mr-2">🎤 Speaking Starter</Badge>
                  )}
                  {progress.writing >= 40 && (
                    <Badge variant="secondary" className="mr-2">✍️ Writing Warrior</Badge>
                  )}
                  {progress.interview >= 25 && (
                    <Badge variant="secondary" className="mr-2">🏆 Interview Ace</Badge>
                  )}
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold">Next Milestones</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>• Reach 70% in Vocabulary for "Word Master" badge</p>
                  <p>• Complete 5 speaking exercises for "Fluent Speaker"</p>
                  <p>• Achieve 80% writing score for "Content Creator"</p>
                  <p>• Practice 10 interview questions for "Interview Expert"</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="mt-8">
          <Button asChild variant="outline">
            <Link to="/">← Back to Home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AICoach;
