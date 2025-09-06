import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AppLayout } from "@/components/layout/AppLayout";
import { 
  Plus, 
  Clock, 
  MapPin, 
  User,
  BookOpen,
  Calendar
} from "lucide-react";

const subjects = [
  {
    code: "MAT203",
    name: "Cálculo II",
    professor: "Prof. Maria Silva",
    credits: 4,
    color: "primary"
  },
  {
    code: "FIS201", 
    name: "Física Experimental",
    professor: "Prof. João Santos",
    credits: 3,
    color: "secondary"
  },
  {
    code: "ENG301",
    name: "Engenharia de Software",
    professor: "Prof. Ana Costa",
    credits: 4,
    color: "success"
  },
  {
    code: "ELE205",
    name: "Circuitos Elétricos",
    professor: "Prof. Carlos Lima",
    credits: 3,
    color: "warning"
  }
];

const weeklySchedule = [
  {
    day: "Monday",
    classes: [
      {
        subject: "Cálculo II",
        time: "08:00 - 10:00",
        room: "Sala 201",
        type: "lecture"
      },
      {
        subject: "Física Experimental",
        time: "14:00 - 17:00",
        room: "Lab 105",
        type: "lab"
      }
    ]
  },
  {
    day: "Tuesday", 
    classes: [
      {
        subject: "Engenharia de Software",
        time: "10:00 - 12:00",
        room: "Sala 301",
        type: "lecture"
      }
    ]
  },
  {
    day: "Wednesday",
    classes: [
      {
        subject: "Cálculo II",
        time: "08:00 - 10:00", 
        room: "Sala 201",
        type: "lecture"
      },
      {
        subject: "Circuitos Elétricos",
        time: "14:00 - 16:00",
        room: "Sala 105",
        type: "lecture"
      }
    ]
  },
  {
    day: "Thursday",
    classes: [
      {
        subject: "Engenharia de Software",
        time: "10:00 - 12:00",
        room: "Lab 302",
        type: "lab"
      },
      {
        subject: "Circuitos Elétricos",
        time: "16:00 - 18:00",
        room: "Lab 106",
        type: "lab"
      }
    ]
  },
  {
    day: "Friday",
    classes: [
      {
        subject: "Cálculo II",
        time: "08:00 - 10:00",
        room: "Sala 201", 
        type: "lecture"
      }
    ]
  }
];

const getTypeColor = (type: string) => {
  switch (type) {
    case 'lecture':
      return 'bg-primary-muted text-primary';
    case 'lab':
      return 'bg-success-muted text-success';
    default:
      return 'bg-secondary-muted text-secondary';
  }
};

export const Schedule = () => {
  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Course Schedule</h1>
            <p className="text-foreground-muted">
              Manage your subjects and weekly schedule
            </p>
          </div>
          <Button className="bg-gradient-hero text-white">
            <Plus className="h-4 w-4 mr-2" />
            Add Subject
          </Button>
        </div>

        {/* Subjects Overview */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Your Subjects</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {subjects.map((subject) => (
              <Card key={subject.code} className="glass-card floating">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <Badge variant="outline" className="text-xs">
                      {subject.code}
                    </Badge>
                    <Badge className={`text-xs bg-${subject.color}-muted text-${subject.color}`}>
                      {subject.credits} credits
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-semibold text-sm leading-tight">{subject.name}</h3>
                    <div className="flex items-center gap-1 text-xs text-foreground-muted">
                      <User className="h-3 w-3" />
                      {subject.professor}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Weekly Schedule */}
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Weekly Schedule
              </CardTitle>
              <CardDescription>
                Your class timetable for this week
              </CardDescription>
            </div>
            <Button variant="outline" size="sm">
              View Full Calendar
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {weeklySchedule.map((day) => (
                <div key={day.day} className="space-y-3">
                  <h3 className="font-semibold text-lg">{day.day}</h3>
                  
                  {day.classes.length === 0 ? (
                    <div className="p-4 text-center text-foreground-muted bg-card-soft rounded-lg border border-card-border">
                      No classes scheduled
                    </div>
                  ) : (
                    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                      {day.classes.map((classItem, index) => (
                        <div 
                          key={index}
                          className="p-4 rounded-lg bg-card-soft border border-card-border hover:bg-accent transition-colors"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium">{classItem.subject}</h4>
                              <Badge className={`text-xs ${getTypeColor(classItem.type)}`}>
                                {classItem.type}
                              </Badge>
                            </div>
                            
                            <div className="space-y-1 text-sm text-foreground-muted">
                              <div className="flex items-center gap-2">
                                <Clock className="h-3 w-3" />
                                {classItem.time}
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="h-3 w-3" />
                                {classItem.room}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Schedule Stats */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <p className="text-2xl font-bold">4</p>
              <p className="text-sm text-foreground-muted">Active Subjects</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Clock className="h-8 w-8 text-success" />
              </div>
              <p className="text-2xl font-bold">18h</p>
              <p className="text-sm text-foreground-muted">Weekly Hours</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Calendar className="h-8 w-8 text-secondary" />
              </div>
              <p className="text-2xl font-bold">14</p>
              <p className="text-sm text-foreground-muted">Total Credits</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
};