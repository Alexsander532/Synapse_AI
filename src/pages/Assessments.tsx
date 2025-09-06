import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AppLayout } from "@/components/layout/AppLayout";
import { 
  Plus, 
  GraduationCap, 
  FileText, 
  Presentation, 
  Calculator,
  AlertCircle,
  CheckCircle2
} from "lucide-react";

const subjects = ["All", "Cálculo II", "Física", "Eng. Software", "Circuitos"];

const assessments = [
  {
    id: 1,
    name: "Prova 1 - Derivadas",
    subject: "Cálculo II",
    type: "exam",
    date: "2024-03-15",
    weight: 30,
    description: "Avaliação sobre limites e derivadas",
    status: "completed",
    grade: 85
  },
  {
    id: 2,
    name: "Lista de Exercícios 3",
    subject: "Cálculo II", 
    type: "assignment",
    date: "2024-03-22",
    weight: 10,
    description: "Exercícios sobre regra da cadeia",
    status: "pending"
  },
  {
    id: 3,
    name: "Relatório Experimento 2",
    subject: "Física",
    type: "report",
    date: "2024-03-20",
    weight: 25,
    description: "Análise de movimento uniformemente variado",
    status: "pending"
  },
  {
    id: 4,
    name: "Apresentação Projeto",
    subject: "Eng. Software",
    type: "presentation",
    date: "2024-03-25",
    weight: 40,
    description: "Apresentação do sistema desenvolvido",
    status: "upcoming"
  },
  {
    id: 5,
    name: "Prova Circuitos RLC",
    subject: "Circuitos",
    type: "exam",
    date: "2024-03-18",
    weight: 35,
    description: "Avaliação sobre circuitos RLC",
    status: "upcoming"
  }
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'exam':
      return <GraduationCap className="h-4 w-4" />;
    case 'assignment':
      return <FileText className="h-4 w-4" />;
    case 'presentation':
      return <Presentation className="h-4 w-4" />;
    case 'report':
      return <FileText className="h-4 w-4" />;
    default:
      return <Calculator className="h-4 w-4" />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'exam':
      return 'bg-destructive/10 text-destructive border-destructive/20';
    case 'assignment':
      return 'bg-primary/10 text-primary border-primary/20';
    case 'presentation':
      return 'bg-warning/10 text-warning border-warning/20';
    case 'report':
      return 'bg-success/10 text-success border-success/20';
    default:
      return 'bg-secondary/10 text-secondary border-secondary/20';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return <CheckCircle2 className="h-4 w-4 text-success" />;
    case 'pending':
      return <AlertCircle className="h-4 w-4 text-warning" />;
    case 'upcoming':
      return <AlertCircle className="h-4 w-4 text-primary" />;
    default:
      return null;
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('pt-BR');
};

export const Assessments = () => {
  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Assessments</h1>
            <p className="text-foreground-muted">
              Track your exams, assignments, and projects
            </p>
          </div>
          <Button className="bg-gradient-hero text-white">
            <Plus className="h-4 w-4 mr-2" />
            Add Assessment
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-4">
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <p className="text-2xl font-bold">5</p>
              <p className="text-sm text-foreground-muted">Total Assessments</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <CheckCircle2 className="h-8 w-8 text-success" />
              </div>
              <p className="text-2xl font-bold">1</p>
              <p className="text-sm text-foreground-muted">Completed</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <AlertCircle className="h-8 w-8 text-warning" />
              </div>
              <p className="text-2xl font-bold">2</p>
              <p className="text-sm text-foreground-muted">Pending</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Calculator className="h-8 w-8 text-secondary" />
              </div>
              <p className="text-2xl font-bold">85%</p>
              <p className="text-sm text-foreground-muted">Average Grade</p>
            </CardContent>
          </Card>
        </div>

        {/* Assessments by Subject */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Assessment Overview</CardTitle>
            <CardDescription>
              View and manage your assessments by subject
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="All" className="space-y-6">
              <TabsList className="grid w-full grid-cols-5">
                {subjects.map((subject) => (
                  <TabsTrigger key={subject} value={subject} className="text-xs">
                    {subject}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              {subjects.map((subject) => (
                <TabsContent key={subject} value={subject} className="space-y-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Assessment</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Weight</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Grade</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {assessments
                        .filter(assessment => subject === "All" || assessment.subject === subject)
                        .map((assessment) => (
                        <TableRow key={assessment.id} className="hover:bg-accent">
                          <TableCell>
                            <div className="space-y-1">
                              <p className="font-medium">{assessment.name}</p>
                              <p className="text-sm text-foreground-muted">
                                {assessment.subject}
                              </p>
                              <p className="text-xs text-foreground-muted">
                                {assessment.description}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={`${getTypeColor(assessment.type)} flex items-center gap-1 w-fit`}>
                              {getTypeIcon(assessment.type)}
                              {assessment.type}
                            </Badge>
                          </TableCell>
                          <TableCell>{formatDate(assessment.date)}</TableCell>
                          <TableCell>{assessment.weight}%</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {getStatusIcon(assessment.status)}
                              <span className="capitalize">{assessment.status}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            {assessment.grade ? (
                              <Badge variant="outline" className="text-success border-success">
                                {assessment.grade}%
                              </Badge>
                            ) : (
                              <span className="text-foreground-muted">-</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm">
                              Edit
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="glass-card bg-gradient-accent border-none">
          <CardContent className="p-6">
            <div className="text-center space-y-4">
              <h3 className="text-lg font-semibold">Need to add an assessment?</h3>
              <p className="text-foreground-muted">
                Keep track of all your exams, assignments, and projects in one place
              </p>
              <div className="flex gap-4 justify-center">
                <Button className="bg-gradient-hero text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Assessment
                </Button>
                <Button variant="outline">
                  <GraduationCap className="h-4 w-4 mr-2" />
                  View Calendar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};