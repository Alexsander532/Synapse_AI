import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AppLayout } from "@/components/layout/AppLayout";
import { 
  Calendar, 
  BookOpen, 
  Brain, 
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus
} from "lucide-react";

const upcomingTasks = [
  {
    title: "Cálculo II - Lista 3",
    type: "assignment",
    dueDate: "Tomorrow",
    subject: "Cálculo II",
    priority: "high"
  },
  {
    title: "Física Experimental",
    type: "exam", 
    dueDate: "Friday",
    subject: "Física",
    priority: "high"
  },
  {
    title: "Projeto de Software",
    type: "project",
    dueDate: "Next Week",
    subject: "Eng. Software",
    priority: "medium"
  }
];

const recentContent = [
  {
    title: "Notas de Aula - Derivadas",
    type: "notes",
    subject: "Cálculo II",
    date: "Today"
  },
  {
    title: "Slides - Circuitos RLC",
    type: "pdf",
    subject: "Circuitos",
    date: "Yesterday"  
  },
  {
    title: "Exercícios Resolvidos",
    type: "pdf", 
    subject: "Física",
    date: "2 days ago"
  }
];

const studyStats = [
  {
    label: "Study Streak",
    value: "7 days",
    icon: TrendingUp,
    color: "success"
  },
  {
    label: "Hours This Week",
    value: "24h",
    icon: Clock,
    color: "primary"
  },
  {
    label: "Completed Tasks",
    value: "12/15",
    icon: CheckCircle2,
    color: "success"
  }
];

export const Dashboard = () => {
  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Good morning, Student!</h1>
          <p className="text-foreground-muted">
            Here's what's happening with your studies today.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {studyStats.map((stat) => (
            <Card key={stat.label} className="glass-card floating">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-foreground-muted">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full bg-${stat.color}-muted`}>
                    <stat.icon className={`h-6 w-6 text-${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Upcoming Tasks */}
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  Upcoming Tasks
                </CardTitle>
                <CardDescription>
                  Your assignments and exams due soon
                </CardDescription>
              </div>
              <Button size="sm" className="bg-gradient-hero text-white">
                <Plus className="h-4 w-4 mr-1" />
                Add Task
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingTasks.map((task, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-card-soft border border-card-border"
                >
                  <div className="space-y-1">
                    <p className="font-medium">{task.title}</p>
                    <div className="flex items-center gap-2 text-sm text-foreground-muted">
                      <span className="px-2 py-1 rounded-full bg-primary-muted text-primary text-xs">
                        {task.subject}
                      </span>
                      <span>{task.dueDate}</span>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs ${
                    task.priority === 'high' 
                      ? 'bg-destructive/10 text-destructive' 
                      : 'bg-warning/10 text-warning'
                  }`}>
                    {task.priority} priority
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Content */}
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Recent Content
                </CardTitle>
                <CardDescription>
                  Your latest study materials
                </CardDescription>
              </div>
              <Button size="sm" variant="outline">
                View All
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentContent.map((content, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-card-soft border border-card-border hover:bg-accent transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-secondary-muted">
                      <BookOpen className="h-4 w-4 text-secondary" />
                    </div>
                    <div>
                      <p className="font-medium">{content.title}</p>
                      <p className="text-sm text-foreground-muted">{content.subject}</p>
                    </div>
                  </div>
                  <span className="text-sm text-foreground-muted">{content.date}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Progress Overview */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Study Progress
            </CardTitle>
            <CardDescription>
              Your progress across different subjects
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Cálculo II</span>
                  <span className="text-foreground-muted">8/10 assessments</span>
                </div>
                <Progress value={80} className="h-2" />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Física</span>
                  <span className="text-foreground-muted">6/8 assessments</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Eng. Software</span>
                  <span className="text-foreground-muted">4/6 assessments</span>
                </div>
                <Progress value={67} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="glass-card bg-gradient-accent border-none">
          <CardContent className="p-6">
            <div className="text-center space-y-4">
              <h3 className="text-lg font-semibold">Ready to study?</h3>
              <p className="text-foreground-muted">
                Start a focused study session or review your flashcards
              </p>
              <div className="flex gap-4 justify-center">
                <Button className="bg-gradient-hero text-white">
                  <Calendar className="h-4 w-4 mr-2" />
                  Start Study Session
                </Button>
                <Button variant="outline">
                  <Brain className="h-4 w-4 mr-2" />
                  Review Flashcards
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};