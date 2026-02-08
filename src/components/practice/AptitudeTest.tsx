import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Clock, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  category: string;
}

const aptitudeQuestions: Question[] = [
  {
    id: 1,
    question: "If a train travels 360 km in 4 hours, what is its speed in km/hr?",
    options: ["80 km/hr", "90 km/hr", "100 km/hr", "85 km/hr"],
    correct: 1,
    category: "Quantitative",
  },
  {
    id: 2,
    question: "Find the next number in the series: 2, 6, 12, 20, 30, ?",
    options: ["40", "42", "44", "38"],
    correct: 1,
    category: "Logical",
  },
  {
    id: 3,
    question: "Choose the word most similar in meaning to 'Ephemeral':",
    options: ["Eternal", "Temporary", "Solid", "Ancient"],
    correct: 1,
    category: "Verbal",
  },
  {
    id: 4,
    question: "A man is 3 times as old as his son. In 10 years, he will be twice as old. What is the son's current age?",
    options: ["10 years", "15 years", "12 years", "8 years"],
    correct: 0,
    category: "Quantitative",
  },
  {
    id: 5,
    question: "If all Roses are Flowers and some Flowers fade quickly, which statement is true?",
    options: ["All Roses fade quickly", "Some Roses may fade quickly", "No Roses fade quickly", "Roses never fade"],
    correct: 1,
    category: "Logical",
  },
];

interface AptitudeTestProps {
  category?: string;
}

export function AptitudeTest({ category }: AptitudeTestProps) {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Map<number, number>>(new Map());
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [isFinished, setIsFinished] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const questions = category 
    ? aptitudeQuestions.filter(q => q.category === category)
    : aptitudeQuestions;

  const formatTime = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }, []);

  useEffect(() => {
    if (isFinished || timeLeft <= 0) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setIsFinished(true);
          setShowResult(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isFinished, timeLeft]);

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    const newAnswers = new Map(answers);
    newAnswers.set(currentQuestion, answerIndex);
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(answers.get(currentQuestion + 1) ?? null);
    } else {
      setIsFinished(true);
      setShowResult(true);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    answers.forEach((answer, questionIndex) => {
      if (questions[questionIndex] && answer === questions[questionIndex].correct) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const timeProgress = (timeLeft / 300) * 100;

  if (showResult) {
    const score = calculateScore();
    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-scale-in">
        <Card className="shadow-card text-center py-8">
          <CardContent className="space-y-6">
            <div className={cn(
              "w-32 h-32 rounded-full mx-auto flex items-center justify-center text-4xl font-bold",
              score >= 70 ? "gradient-success" : score >= 40 ? "gradient-accent" : "bg-destructive"
            )}>
              <span className="text-primary-foreground">{score}%</span>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                {score >= 70 ? "Excellent!" : score >= 40 ? "Good Effort!" : "Keep Practicing!"}
              </h2>
              <p className="text-muted-foreground">
                You answered {answers.size} out of {questions.length} questions correctly.
              </p>
            </div>
            <div className="flex gap-4 justify-center">
              <Button variant="outline" onClick={() => navigate("/practice")}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Practice
              </Button>
              <Button 
                className="gradient-primary text-primary-foreground"
                onClick={() => window.location.reload()}
              >
                Try Again
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Question Review */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="font-display">Question Review</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {questions.map((q, index) => {
              const userAnswer = answers.get(index);
              const isCorrect = userAnswer === q.correct;
              return (
                <div key={q.id} className={cn(
                  "p-4 rounded-lg border",
                  isCorrect ? "border-success/30 bg-success/5" : "border-destructive/30 bg-destructive/5"
                )}>
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-success mt-1" />
                    ) : (
                      <XCircle className="h-5 w-5 text-destructive mt-1" />
                    )}
                    <div>
                      <p className="text-sm text-foreground font-medium">{q.question}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Your answer: {userAnswer !== undefined ? q.options[userAnswer] : "Not answered"}
                      </p>
                      {!isCorrect && (
                        <p className="text-xs text-success mt-1">
                          Correct answer: {q.options[q.correct]}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="animate-slide-up">
        <Button
          variant="ghost"
          onClick={() => navigate("/practice")}
          className="mb-4 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Practice
        </Button>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              Aptitude Test
            </h2>
            <p className="text-muted-foreground">
              Question {currentQuestion + 1} of {questions.length}
            </p>
          </div>
          <div className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg font-mono font-bold",
            timeLeft <= 60 ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"
          )}>
            <Clock className="h-4 w-4" />
            {formatTime(timeLeft)}
          </div>
        </div>

        <div className="space-y-2 mb-6">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} />
        </div>
      </div>

      <Card className="shadow-card animate-slide-up" style={{ animationDelay: "0.1s" }}>
        <CardHeader>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-medium gradient-primary text-primary-foreground">
              {questions[currentQuestion]?.category}
            </span>
          </div>
          <CardTitle className="font-display text-xl mt-4">
            {questions[currentQuestion]?.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {questions[currentQuestion]?.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              className={cn(
                "w-full p-4 rounded-lg border text-left transition-all duration-200",
                selectedAnswer === index
                  ? "border-primary bg-primary/5 shadow-md"
                  : "border-border hover:border-primary/50 hover:bg-muted/50"
              )}
            >
              <div className="flex items-center gap-3">
                <span className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                  selectedAnswer === index
                    ? "gradient-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-foreground">{option}</span>
              </div>
            </button>
          ))}
        </CardContent>
      </Card>

      <div className="flex justify-end animate-slide-up" style={{ animationDelay: "0.2s" }}>
        <Button
          onClick={nextQuestion}
          disabled={selectedAnswer === null}
          className="gradient-primary text-primary-foreground"
        >
          {currentQuestion < questions.length - 1 ? "Next Question" : "Finish Test"}
        </Button>
      </div>
    </div>
  );
}
