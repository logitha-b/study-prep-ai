import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Mic, MicOff, Volume2, AlertCircle, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface SpeakingFeedback {
  score: number;
  grammarErrors: string[];
  fillerWords: string[];
  paceAnalysis: string;
  confidenceLevel: string;
  suggestions: string[];
}

const speakingPrompts = [
  "Introduce yourself and describe your career goals.",
  "Explain a challenging project you worked on and how you overcame obstacles.",
  "Describe your strengths and how they help you in your work.",
  "Talk about a time when you had to learn something quickly.",
  "Explain why you're interested in this field.",
];

export function SpeakingAssessment() {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [currentPrompt, setCurrentPrompt] = useState(0);
  const [transcript, setTranscript] = useState("");
  const [feedback, setFeedback] = useState<SpeakingFeedback | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const startRecording = () => {
    setIsRecording(true);
    setTranscript("");
    setFeedback(null);
    
    // Simulate recording time
    const timer = setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);
    
    // Simulate speech recognition
    setTimeout(() => {
      setTranscript("I am a computer science graduate with a passion for software development. I have experience in building web applications using React and Node.js. My goal is to become a senior software engineer at a leading tech company...");
    }, 2000);
    
    // Store timer for cleanup
    (window as any).__recordingTimer = timer;
  };

  const stopRecording = async () => {
    setIsRecording(false);
    clearInterval((window as any).__recordingTimer);
    setRecordingTime(0);
    
    if (transcript) {
      setIsAnalyzing(true);
      
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setFeedback({
        score: 72,
        grammarErrors: ["Consider using 'I am' instead of starting sentences repetitively"],
        fillerWords: ["um", "like", "you know"],
        paceAnalysis: "Your speaking pace is moderate - around 130 words per minute, which is appropriate.",
        confidenceLevel: "Good - Your voice showed reasonable confidence with minor hesitations.",
        suggestions: [
          "Reduce the use of filler words",
          "Vary your sentence structure for better engagement",
          "Practice pausing for emphasis on key points",
        ],
      });
      
      setIsAnalyzing(false);
    }
  };

  const nextPrompt = () => {
    setCurrentPrompt((prev) => (prev + 1) % speakingPrompts.length);
    setTranscript("");
    setFeedback(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="animate-slide-up">
        <Button
          variant="ghost"
          onClick={() => navigate("/practice")}
          className="mb-4 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Practice
        </Button>

        <h2 className="font-display text-2xl font-bold text-foreground mb-2">
          Speaking Skills Assessment
        </h2>
        <p className="text-muted-foreground">
          Practice your speaking skills with AI-powered feedback on grammar, pace, and confidence.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <Card className="shadow-card animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <CardHeader>
              <CardTitle className="font-display text-lg flex items-center gap-2">
                <Volume2 className="h-5 w-5 text-primary" />
                Speaking Prompt
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-foreground leading-relaxed">
                {speakingPrompts[currentPrompt]}
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={nextPrompt}
                className="mt-4 text-primary"
              >
                Different prompt →
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-card animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <CardContent className="py-8">
              <div className="text-center space-y-6">
                <div className={cn(
                  "w-24 h-24 rounded-full mx-auto flex items-center justify-center transition-all duration-300",
                  isRecording ? "gradient-destructive animate-pulse" : "gradient-primary"
                )}>
                  {isRecording ? (
                    <MicOff className="h-10 w-10 text-primary-foreground" />
                  ) : (
                    <Mic className="h-10 w-10 text-primary-foreground" />
                  )}
                </div>
                
                {isRecording && (
                  <p className="font-mono text-lg text-foreground">
                    Recording: {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}
                  </p>
                )}
                
                <Button
                  onClick={isRecording ? stopRecording : startRecording}
                  className={cn(
                    "px-8",
                    isRecording ? "bg-destructive hover:bg-destructive/90" : "gradient-primary"
                  )}
                >
                  {isRecording ? "Stop Recording" : "Start Recording"}
                </Button>
                
                {!isRecording && !feedback && (
                  <p className="text-sm text-muted-foreground">
                    Click the button above to start recording your response
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {transcript && (
            <Card className="shadow-card animate-scale-in">
              <CardHeader>
                <CardTitle className="font-display text-lg">Transcript</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {transcript}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          {isAnalyzing ? (
            <Card className="shadow-card">
              <CardContent className="py-12 text-center">
                <div className="animate-pulse space-y-4">
                  <div className="w-16 h-16 rounded-full gradient-primary mx-auto flex items-center justify-center">
                    <Volume2 className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <p className="text-muted-foreground">Analyzing your speech...</p>
                </div>
              </CardContent>
            </Card>
          ) : feedback ? (
            <>
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="font-display text-lg flex items-center justify-between">
                    Speaking Score
                    <span className={cn(
                      "text-3xl font-bold",
                      feedback.score >= 70 ? "text-success" : feedback.score >= 40 ? "text-warning" : "text-destructive"
                    )}>
                      {feedback.score}/100
                    </span>
                  </CardTitle>
                </CardHeader>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="font-display text-lg">Pace Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feedback.paceAnalysis}</p>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="font-display text-lg">Confidence Level</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feedback.confidenceLevel}</p>
                </CardContent>
              </Card>

              {feedback.fillerWords.length > 0 && (
                <Card className="shadow-card border-warning/30 bg-warning/5">
                  <CardHeader>
                    <CardTitle className="font-display text-lg flex items-center gap-2 text-warning">
                      <AlertCircle className="h-5 w-5" />
                      Filler Words Detected
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {feedback.fillerWords.map((word, i) => (
                        <span key={i} className="px-2 py-1 rounded bg-warning/10 text-warning text-sm">
                          "{word}"
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="font-display text-lg flex items-center gap-2 text-primary">
                    <CheckCircle className="h-5 w-5" />
                    Improvement Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {feedback.suggestions.map((suggestion, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        {suggestion}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="shadow-card">
              <CardContent className="py-12 text-center">
                <Mic className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Record your response to receive AI-powered feedback on your speaking skills.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
