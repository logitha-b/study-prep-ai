import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, PenLine, CheckCircle, XCircle, Sparkles, Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface WritingFeedback {
  score: number;
  grammarErrors: { text: string; suggestion: string }[];
  spellingErrors: { text: string; correction: string }[];
  vocabularyLevel: string;
  coherenceScore: number;
  improvedVersion: string;
  tips: string[];
}

const writingPrompts = [
  "Write about a significant challenge you faced and how you overcame it.",
  "Discuss the impact of technology on modern education.",
  "Describe your ideal work environment and why it would help you succeed.",
  "Explain the importance of teamwork in achieving organizational goals.",
  "Write about a leader who inspires you and explain why.",
];

export function WritingAssessment() {
  const navigate = useNavigate();
  const [currentPrompt, setCurrentPrompt] = useState(0);
  const [essay, setEssay] = useState("");
  const [feedback, setFeedback] = useState<WritingFeedback | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleSubmit = async () => {
    if (!essay.trim() || essay.length < 50) return;
    
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    setFeedback({
      score: 78,
      grammarErrors: [
        { text: "Their are many", suggestion: "There are many" },
        { text: "which help us", suggestion: "which helps us" },
      ],
      spellingErrors: [
        { text: "occured", correction: "occurred" },
      ],
      vocabularyLevel: "Intermediate - Good use of varied vocabulary. Consider incorporating more advanced terms.",
      coherenceScore: 82,
      improvedVersion: "The digital revolution has transformed how we approach education in the modern era. Technology has enabled unprecedented access to information and learning resources, fundamentally changing the educational landscape. Students now have the ability to learn at their own pace, accessing materials from anywhere in the world...",
      tips: [
        "Use transitional phrases to improve flow between paragraphs",
        "Vary sentence length to maintain reader engagement",
        "Include specific examples to support your arguments",
        "Consider adding a stronger conclusion that ties back to your introduction",
      ],
    });
    
    setIsAnalyzing(false);
  };

  const nextPrompt = () => {
    setCurrentPrompt((prev) => (prev + 1) % writingPrompts.length);
    setEssay("");
    setFeedback(null);
  };

  const wordCount = essay.trim() ? essay.trim().split(/\s+/).length : 0;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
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
          Writing & Essay Evaluation
        </h2>
        <p className="text-muted-foreground">
          Write essays and receive detailed feedback on grammar, vocabulary, and structure.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <Card className="shadow-card animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <CardHeader>
              <CardTitle className="font-display text-lg flex items-center gap-2">
                <PenLine className="h-5 w-5 text-primary" />
                Writing Prompt
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-foreground leading-relaxed">
                {writingPrompts[currentPrompt]}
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
            <CardHeader>
              <CardTitle className="font-display text-lg flex items-center justify-between">
                Your Essay
                <span className={cn(
                  "text-sm font-normal",
                  wordCount < 50 ? "text-muted-foreground" : "text-primary"
                )}>
                  {wordCount} words
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Start writing your essay here... (minimum 50 words)"
                value={essay}
                onChange={(e) => setEssay(e.target.value)}
                className="min-h-[300px] resize-none"
                disabled={feedback !== null}
              />
              {!feedback && (
                <Button
                  onClick={handleSubmit}
                  disabled={wordCount < 50 || isAnalyzing}
                  className="w-full gradient-primary text-primary-foreground"
                >
                  {isAnalyzing ? (
                    <>Analyzing...</>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Submit for Evaluation
                    </>
                  )}
                </Button>
              )}
              {wordCount < 50 && !feedback && (
                <p className="text-xs text-muted-foreground text-center">
                  Write at least 50 words to submit
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          {isAnalyzing ? (
            <Card className="shadow-card">
              <CardContent className="py-12 text-center">
                <div className="animate-pulse space-y-4">
                  <div className="w-16 h-16 rounded-full gradient-primary mx-auto flex items-center justify-center">
                    <PenLine className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <p className="text-muted-foreground">Analyzing your writing...</p>
                </div>
              </CardContent>
            </Card>
          ) : feedback ? (
            <>
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="font-display text-lg flex items-center justify-between">
                    Writing Score
                    <span className={cn(
                      "text-3xl font-bold",
                      feedback.score >= 70 ? "text-success" : feedback.score >= 40 ? "text-warning" : "text-destructive"
                    )}>
                      {feedback.score}/100
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Coherence Score</span>
                    <span className="font-medium text-foreground">{feedback.coherenceScore}/100</span>
                  </div>
                </CardContent>
              </Card>

              {feedback.grammarErrors.length > 0 && (
                <Card className="shadow-card border-destructive/30 bg-destructive/5">
                  <CardHeader>
                    <CardTitle className="font-display text-lg flex items-center gap-2 text-destructive">
                      <XCircle className="h-5 w-5" />
                      Grammar Issues
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {feedback.grammarErrors.map((error, i) => (
                      <div key={i} className="text-sm">
                        <p className="text-destructive line-through">{error.text}</p>
                        <p className="text-success">→ {error.suggestion}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {feedback.spellingErrors.length > 0 && (
                <Card className="shadow-card border-warning/30 bg-warning/5">
                  <CardHeader>
                    <CardTitle className="font-display text-lg flex items-center gap-2 text-warning">
                      <XCircle className="h-5 w-5" />
                      Spelling Errors
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {feedback.spellingErrors.map((error, i) => (
                      <div key={i} className="text-sm flex items-center gap-2">
                        <span className="text-warning line-through">{error.text}</span>
                        <span className="text-muted-foreground">→</span>
                        <span className="text-success">{error.correction}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="font-display text-lg">Vocabulary Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feedback.vocabularyLevel}</p>
                </CardContent>
              </Card>

              <Card className="shadow-card border-primary/30 bg-primary/5">
                <CardHeader>
                  <CardTitle className="font-display text-lg flex items-center gap-2 text-primary">
                    <Sparkles className="h-5 w-5" />
                    Improved Version
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feedback.improvedVersion}
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="font-display text-lg flex items-center gap-2 text-success">
                    <CheckCircle className="h-5 w-5" />
                    Writing Tips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {feedback.tips.map((tip, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-success mt-1">•</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Button
                onClick={() => { setEssay(""); setFeedback(null); }}
                variant="outline"
                className="w-full"
              >
                Write Another Essay
              </Button>
            </>
          ) : (
            <Card className="shadow-card">
              <CardContent className="py-12 text-center">
                <PenLine className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Write your essay and submit to receive AI-powered feedback on grammar, vocabulary, and structure.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
