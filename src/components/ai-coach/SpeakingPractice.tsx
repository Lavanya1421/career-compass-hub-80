
import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Mic, MicOff, Play, Pause, RefreshCw, Volume2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface SpeakingPracticeProps {
  progress: number;
  onProgressUpdate: (newProgress: number) => void;
}

const speakingPrompts = [
  "Tell me about yourself and your career goals.",
  "Describe a challenging situation you faced and how you overcame it.",
  "What are your strengths and how do they help you in your work?",
  "Why do you want to work in this position?",
  "Describe a time when you had to work in a team.",
];

const SpeakingPractice: React.FC<SpeakingPracticeProps> = ({ progress, onProgressUpdate }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState(0);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const { toast } = useToast();

  const requestMicPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setHasPermission(true);
      stream.getTracks().forEach(track => track.stop());
      return true;
    } catch (error) {
      setHasPermission(false);
      toast({
        title: "Microphone Access Denied",
        description: "Please enable microphone access to use speaking practice. You can use text input as an alternative.",
        variant: "destructive",
      });
      return false;
    }
  };

  const toggleRecording = async () => {
    if (!isRecording) {
      const hasAccess = await requestMicPermission();
      if (!hasAccess) return;

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;

        mediaRecorder.start();
        setIsRecording(true);
        setFeedback('');

        mediaRecorder.ondataavailable = (event) => {
          // In a real implementation, you would send this to an AI service
          console.log('Audio data:', event.data);
        };

        mediaRecorder.onstop = () => {
          stream.getTracks().forEach(track => track.stop());
          analyzeRecording();
        };

        toast({
          title: "Recording Started",
          description: "Speak clearly and at a moderate pace. Click stop when finished.",
        });
      } catch (error) {
        toast({
          title: "Recording Failed",
          description: "Unable to start recording. Please check your microphone settings.",
          variant: "destructive",
        });
      }
    } else {
      if (mediaRecorderRef.current) {
        mediaRecorderRef.current.stop();
        setIsRecording(false);
      }
    }
  };

  const analyzeRecording = () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const scores = [75, 82, 68, 91, 77, 85, 73];
      const currentScore = scores[Math.floor(Math.random() * scores.length)];
      setScore(currentScore);

      const feedbacks = [
        "Great fluency! Your pace was natural. Work on pronouncing 'opportunity' more clearly. Consider using more advanced vocabulary.",
        "Excellent structure! Your response was well-organized. Try to reduce filler words like 'um' and 'uh' for better flow.",
        "Good content! Your examples were relevant. Focus on speaking with more confidence and varying your tone for emphasis.",
        "Well done! Clear pronunciation throughout. Consider expanding your answers with more specific details and examples.",
        "Nice work! Your grammar was mostly correct. Practice using more complex sentence structures to enhance your expression.",
      ];
      
      setFeedback(feedbacks[Math.floor(Math.random() * feedbacks.length)]);
      
      // Update progress
      const newProgress = Math.min(progress + 5, 100);
      onProgressUpdate(newProgress);
      setIsAnalyzing(false);

      toast({
        title: `Speaking Score: ${currentScore}/100`,
        description: "Analysis complete! Check your feedback below.",
      });
    }, 2000);
  };

  const nextPrompt = () => {
    setCurrentPromptIndex((prev) => (prev + 1) % speakingPrompts.length);
    setFeedback('');
    setScore(0);
  };

  const speakPrompt = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(speakingPrompts[currentPromptIndex]);
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mic className="h-5 w-5" />
            Speaking Practice
          </CardTitle>
          <CardDescription>Practice your pronunciation and speaking fluency with AI feedback</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Current Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Speaking Progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Speaking Prompt */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg p-6 border">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2">Practice Prompt</h3>
                <p className="text-foreground text-base leading-relaxed">
                  {speakingPrompts[currentPromptIndex]}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={speakPrompt}
                className="ml-4"
              >
                <Volume2 className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex gap-2">
              <Button onClick={nextPrompt} variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                New Prompt
              </Button>
            </div>
          </div>

          {/* Recording Interface */}
          <div className="text-center space-y-4">
            <div className="relative">
              <div className={`w-24 h-24 mx-auto rounded-full ${
                isRecording 
                  ? 'bg-red-500 animate-pulse shadow-lg shadow-red-500/50' 
                  : 'bg-blue-500 hover:bg-blue-600 shadow-lg'
              } flex items-center justify-center transition-all duration-300 cursor-pointer`}
                onClick={toggleRecording}
              >
                {isRecording ? (
                  <MicOff className="h-10 w-10 text-white" />
                ) : (
                  <Mic className="h-10 w-10 text-white" />
                )}
              </div>
              {isRecording && (
                <div className="absolute inset-0 rounded-full border-4 border-red-500 animate-ping"></div>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-lg font-medium">
                {isRecording ? 'Recording... Speak now!' : 'Click to start recording'}
              </p>
              <p className="text-muted-foreground text-sm">
                {hasPermission === false 
                  ? 'Microphone access denied. Please enable it in your browser settings.'
                  : 'Speak clearly and at a natural pace. Take your time to think before speaking.'
                }
              </p>
            </div>

            {isAnalyzing && (
              <div className="flex items-center justify-center gap-2 text-blue-600">
                <RefreshCw className="h-4 w-4 animate-spin" />
                <span>Analyzing your speech...</span>
              </div>
            )}
          </div>

          {/* Feedback Section */}
          {feedback && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">AI Feedback</h4>
                <Badge variant="secondary" className="text-lg px-3 py-1">
                  Score: {score}/100
                </Badge>
              </div>
              <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <p className="text-green-800 dark:text-green-200">{feedback}</p>
              </div>
            </div>
          )}

          {/* Alternative Text Input */}
          {hasPermission === false && (
            <div className="border-t pt-4">
              <h4 className="font-semibold mb-2">Alternative: Text Practice</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Type your response below if microphone is not available:
              </p>
              <textarea 
                className="w-full p-3 border rounded-lg min-h-[120px] bg-background"
                placeholder="Type your response here..."
              />
              <Button className="mt-2">
                Analyze Text Response
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SpeakingPractice;
