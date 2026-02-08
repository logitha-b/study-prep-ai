import { Layout } from "@/components/layout/Layout";
import { ProgressRing } from "@/components/ui/progress-ring";
import { SkillCard } from "@/components/ui/skill-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Briefcase, 
  Users, 
  Calculator, 
  Mic, 
  PenLine,
  TrendingUp,
  Target,
  Calendar,
  ArrowRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const progressData = [
  { week: "Week 1", score: 45 },
  { week: "Week 2", score: 52 },
  { week: "Week 3", score: 58 },
  { week: "Week 4", score: 65 },
  { week: "Week 5", score: 72 },
  { week: "Week 6", score: 75 },
];

const skillScores = [
  { name: "Technical", score: 72 },
  { name: "HR", score: 68 },
  { name: "Aptitude", score: 55 },
  { name: "Speaking", score: 62 },
  { name: "Writing", score: 78 },
];

const skillDetails = [
  {
    title: "Technical Interview",
    icon: Briefcase,
    score: 72,
    status: "strong" as const,
    route: "/placements",
  },
  {
    title: "HR Interview",
    icon: Users,
    score: 68,
    status: "average" as const,
    route: "/placements",
  },
  {
    title: "Aptitude",
    icon: Calculator,
    score: 55,
    status: "needs-improvement" as const,
    route: "/practice/aptitude",
  },
  {
    title: "Speaking Skills",
    icon: Mic,
    score: 62,
    status: "average" as const,
    route: "/practice/speaking",
  },
  {
    title: "Writing Skills",
    icon: PenLine,
    score: 78,
    status: "strong" as const,
    route: "/practice/writing",
  },
];

const weeklyGoals = [
  { task: "Complete 5 aptitude tests", completed: 3, total: 5 },
  { task: "Practice 3 technical interviews", completed: 2, total: 3 },
  { task: "Write 2 essays", completed: 2, total: 2 },
  { task: "Speaking practice sessions", completed: 1, total: 3 },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const overallScore = Math.round(
    skillDetails.reduce((acc, skill) => acc + skill.score, 0) / skillDetails.length
  );

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8 animate-slide-up">
          <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-2">
            Performance <span className="text-gradient">Dashboard</span>
          </h1>
          <p className="text-muted-foreground">
            Track your progress and identify areas for improvement
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-8">
          {/* Overall Score Card */}
          <Card className="lg:col-span-1 shadow-card animate-slide-up">
            <CardHeader>
              <CardTitle className="font-display text-lg">Placement Readiness</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center">
              <ProgressRing
                progress={overallScore}
                size={160}
                strokeWidth={12}
                label="Overall"
                sublabel="Score"
              />
            </CardContent>
          </Card>

          {/* Progress Chart */}
          <Card className="lg:col-span-3 shadow-card animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <CardHeader>
              <CardTitle className="font-display text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Progress Over Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey="week" 
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      domain={[0, 100]}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px"
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="score" 
                      stroke="hsl(var(--primary))"
                      strokeWidth={3}
                      dot={{ fill: "hsl(var(--primary))", strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Skill Comparison */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <Card className="shadow-card animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <CardTitle className="font-display text-lg flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Skill Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={skillScores} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" domain={[0, 100]} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis type="category" dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} width={80} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px"
                      }}
                    />
                    <Bar 
                      dataKey="score" 
                      fill="hsl(var(--primary))"
                      radius={[0, 4, 4, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Weekly Goals */}
          <Card className="shadow-card animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <CardHeader>
              <CardTitle className="font-display text-lg flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Weekly Goals
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {weeklyGoals.map((goal, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground">{goal.task}</span>
                    <span className="text-muted-foreground">
                      {goal.completed}/{goal.total}
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full gradient-primary transition-all duration-500"
                      style={{ width: `${(goal.completed / goal.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Skill Cards */}
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-foreground mb-6">
            Skill-wise Analysis
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillDetails.map((skill, index) => (
              <div
                key={skill.title}
                className="animate-slide-up"
                style={{ animationDelay: `${(index + 4) * 0.1}s` }}
              >
                <SkillCard
                  title={skill.title}
                  description={
                    skill.status === "strong" 
                      ? "Great performance! Keep it up."
                      : skill.status === "average"
                      ? "Room for improvement. Keep practicing."
                      : "Focus on this area to improve your overall score."
                  }
                  icon={skill.icon}
                  score={skill.score}
                  status={skill.status}
                  onClick={() => navigate(skill.route)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Personalized Plan */}
        <Card className="shadow-card gradient-glass animate-slide-up" style={{ animationDelay: "0.8s" }}>
          <CardHeader>
            <CardTitle className="font-display text-xl">
              Personalized Improvement Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Focus Areas</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-destructive" />
                    Aptitude - Quantitative Ability
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-warning" />
                    Speaking - Reduce filler words
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-warning" />
                    HR Interview - Confidence building
                  </li>
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Daily Goals</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• 30 mins aptitude practice</li>
                  <li>• 1 mock interview session</li>
                  <li>• 15 mins speaking practice</li>
                  <li>• Review 10 flip-cards</li>
                </ul>
              </div>
              <div className="flex items-center justify-center">
                <Button 
                  onClick={() => navigate("/practice")}
                  className="gradient-primary text-primary-foreground"
                >
                  Start Today's Practice
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Dashboard;
