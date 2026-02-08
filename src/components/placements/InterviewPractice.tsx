import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle, Lightbulb, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const technicalQuestions: Record<string, string[]> = {
  "software-dev": [
    "Explain the difference between a stack and a queue. When would you use each?",
    "What is the time complexity of binary search? Explain how it works.",
    "Describe the SOLID principles in object-oriented programming.",
    "How does garbage collection work in modern programming languages?",
    "Explain the concept of recursion with an example.",
  ],
  "web-dev": [
    "Explain the difference between REST and GraphQL APIs.",
    "What is the Virtual DOM and why is it important in React?",
    "How do you optimize website performance?",
    "Explain CSS Flexbox vs CSS Grid. When would you use each?",
    "What is CORS and how do you handle it?",
  ],
  "data-science": [
    "Explain the difference between supervised and unsupervised learning.",
    "What is overfitting and how do you prevent it?",
    "Describe the bias-variance tradeoff.",
    "When would you use logistic regression vs decision trees?",
    "Explain cross-validation and its importance.",
  ],
  "ai-ml": [
    "Explain backpropagation in neural networks.",
    "What is the difference between CNN and RNN?",
    "How does attention mechanism work in transformers?",
    "Explain gradient descent optimization techniques.",
    "What is transfer learning and when would you use it?",
  ],
  "core-cs": [
    "Explain process vs thread in operating systems.",
    "What are the ACID properties in databases?",
    "Describe the OSI model layers.",
    "Explain deadlock conditions and prevention strategies.",
    "What is virtualization and how does it work?",
  ],
  "non-technical": [
    "Describe a challenging project you led and its outcome.",
    "How do you prioritize tasks when everything seems urgent?",
    "Explain your approach to stakeholder management.",
    "How do you handle disagreements with team members?",
    "Describe your experience with data-driven decision making.",
  ],
};

const hrQuestions = [
  "Tell me about yourself and your career aspirations.",
  "Why do you want to work at our company?",
  "Describe a time when you failed and what you learned from it.",
  "How do you handle stress and pressure?",
  "Where do you see yourself in 5 years?",
];

interface Feedback {
  score: number;
  strengths: string[];
  improvements: string[];
  sampleAnswer?: string;
}

export function InterviewPractice() {
  const navigate = useNavigate();
  const { domainId, type } = useParams();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedQuestions, setCompletedQuestions] = useState<number[]>([]);

  const questions = type === "technical" 
    ? technicalQuestions[domainId || "software-dev"] || technicalQuestions["software-dev"]
    : hrQuestions;

  const handleSubmit = async () => {
    if (!answer.trim()) return;
    
    setIsSubmitting(true);
    
    // Simulate AI evaluation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockFeedback: Feedback = {
      score: Math.floor(Math.random() * 30) + 60,
      strengths: [
        "Good understanding of core concepts",
        "Clear explanation structure",
      ],
      improvements: [
        "Could include more specific examples",
        "Consider mentioning edge cases",
      ],
      sampleAnswer: "A comprehensive answer would include... [Sample response based on the question]",
    };
    
    setFeedback(mockFeedback);
    setCompletedQuestions([...completedQuestions, currentQuestion]);
    setIsSubmitting(false);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswer("");
      setFeedback(null);
    }
  };

  const progress = ((completedQuestions.length) / questions.length) * 100;

  return (
    <div className="space-y-6">
      <div className="animate-slide-up">
        <Button
          variant="ghost"
          onClick={() => navigate(`/placements/interview/${domainId}`)}
          className="mb-4 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Interview Types
        </Button>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              {type === "technical" ? "Technical Interview" : "HR Interview"}
            </h2>
            <p className="text-muted-foreground">
              Question {currentQuestion + 1} of {questions.length}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground mb-1">Progress</p>
            <Progress value={progress} className="w-32" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Question Panel */}
        <div className="lg:col-span-2 space-y-4 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="font-display text-lg flex items-center gap-2">
                <div className="gradient-primary w-8 h-8 rounded-lg flex items-center justify-center text-primary-foreground text-sm font-bold">
                  Q{currentQuestion + 1}
                </div>
                Current Question
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground text-lg leading-relaxed">
                {questions[currentQuestion]}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="font-display text-lg">Your Answer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Type your answer here..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="min-h-[200px] resize-none"
                disabled={feedback !== null}
              />
              {!feedback && (
                <Button
                  onClick={handleSubmit}
                  disabled={!answer.trim() || isSubmitting}
                  className="w-full gradient-primary text-primary-foreground"
                >
                  {isSubmitting ? (
                    <>Evaluating...</>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Submit Answer
                    </>
                  )}
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Feedback Panel */}
        <div className="space-y-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          {feedback ? (
            <>
              <Card className="shadow-card border-success/30 bg-success/5">
                <CardHeader>
                  <CardTitle className="font-display text-lg flex items-center justify-between">
                    Score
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
                  <CardTitle className="font-display text-lg flex items-center gap-2 text-success">
                    <CheckCircle2 className="h-5 w-5" />
                    Strengths
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {feedback.strengths.map((strength, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-success mt-1">•</span>
                        {strength}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="font-display text-lg flex items-center gap-2 text-warning">
                    <XCircle className="h-5 w-5" />
                    Areas to Improve
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {feedback.improvements.map((improvement, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-warning mt-1">•</span>
                        {improvement}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="font-display text-lg flex items-center gap-2 text-primary">
                    <Lightbulb className="h-5 w-5" />
                    Sample Answer
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feedback.sampleAnswer}</p>
                </CardContent>
              </Card>

              <Button
                onClick={nextQuestion}
                disabled={currentQuestion >= questions.length - 1}
                className="w-full gradient-primary text-primary-foreground"
              >
                Next Question
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </>
          ) : (
            <Card className="shadow-card">
              <CardContent className="py-12 text-center">
                <Lightbulb className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Submit your answer to receive AI-powered feedback and scoring.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
