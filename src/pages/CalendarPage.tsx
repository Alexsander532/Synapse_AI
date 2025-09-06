import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AppLayout } from "@/components/layout/AppLayout";
import { 
  Calendar,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  MapPin,
  GraduationCap,
  FileText,
  Presentation
} from "lucide-react";
import { useState } from "react";

const events = [
  {
    id: 1,
    title: "Cálculo II - Aula",
    type: "class",
    date: "2024-03-15",
    time: "08:00 - 10:00",
    location: "Sala 201",
    color: "primary"
  },
  {
    id: 2,
    title: "Prova de Física",
    type: "exam",
    date: "2024-03-18",
    time: "14:00 - 16:00", 
    location: "Sala 105",
    color: "destructive"
  },
  {
    id: 3,
    title: "Entrega Projeto",
    type: "assignment",
    date: "2024-03-22",
    time: "23:59",
    location: "Online",
    color: "success"
  },
  {
    id: 4,
    title: "Apresentação",
    type: "presentation",
    date: "2024-03-25",
    time: "10:00 - 12:00",
    location: "Auditório",
    color: "warning"
  },
  {
    id: 5,
    title: "Lab Circuitos",
    type: "lab",
    date: "2024-03-20",
    time: "14:00 - 17:00",
    location: "Lab 106",
    color: "secondary"
  }
];

const getEventIcon = (type: string) => {
  switch (type) {
    case 'exam':
      return <GraduationCap className="h-4 w-4" />;
    case 'assignment':
      return <FileText className="h-4 w-4" />;
    case 'presentation':
      return <Presentation className="h-4 w-4" />;
    case 'class':
    case 'lab':
      return <Calendar className="h-4 w-4" />;
    default:
      return <Calendar className="h-4 w-4" />;
  }
};

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const getDaysInMonth = (month: number, year: number) => {
  return new Date(year, month + 1, 0).getDate();
};

const getFirstDayOfMonth = (month: number, year: number) => {
  return new Date(year, month, 1).getDay();
};

export const CalendarPage = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear);

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const getEventsForDay = (day: number) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(event => event.date === dateStr);
  };

  // Generate calendar days
  const calendarDays = [];
  
  // Empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  
  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Calendar</h1>
            <p className="text-foreground-muted">
              View your schedule and upcoming events
            </p>
          </div>
          <Button className="bg-gradient-hero text-white">
            <Plus className="h-4 w-4 mr-2" />
            Add Event
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <Card className="glass-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  {months[currentMonth]} {currentYear}
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigateMonth('prev')}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentDate(new Date())}
                  >
                    Today
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigateMonth('next')}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-1 mb-4">
                  {daysOfWeek.map((day) => (
                    <div
                      key={day}
                      className="p-2 text-center text-sm font-medium text-foreground-muted"
                    >
                      {day}
                    </div>
                  ))}
                </div>
                
                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map((day, index) => {
                    if (!day) {
                      return <div key={index} className="p-2 h-20" />;
                    }
                    
                    const dayEvents = getEventsForDay(day);
                    const isToday = 
                      day === new Date().getDate() &&
                      currentMonth === new Date().getMonth() &&
                      currentYear === new Date().getFullYear();
                    
                    return (
                      <div
                        key={day}
                        className={`p-2 h-20 border border-card-border rounded-lg relative hover:bg-accent transition-colors ${
                          isToday ? 'bg-primary/5 border-primary' : 'bg-card'
                        }`}
                      >
                        <div className={`text-sm font-medium ${
                          isToday ? 'text-primary' : 'text-foreground'
                        }`}>
                          {day}
                        </div>
                        
                        <div className="space-y-1 mt-1">
                          {dayEvents.slice(0, 2).map((event) => (
                            <div
                              key={event.id}
                              className={`text-xs px-1 py-0.5 rounded bg-${event.color}/10 text-${event.color} truncate cursor-pointer hover:bg-${event.color}/20`}
                              onClick={() => setSelectedEvent(event)}
                            >
                              {event.title}
                            </div>
                          ))}
                          {dayEvents.length > 2 && (
                            <div className="text-xs text-foreground-muted">
                              +{dayEvents.length - 2} more
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Today's Events */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-lg">Today's Events</CardTitle>
                <CardDescription>
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {events
                  .filter(event => {
                    const today = new Date().toISOString().split('T')[0];
                    return event.date === today;
                  })
                  .map((event) => (
                    <div
                      key={event.id}
                      className="flex items-start gap-3 p-3 rounded-lg bg-card-soft border border-card-border hover:bg-accent transition-colors cursor-pointer"
                      onClick={() => setSelectedEvent(event)}
                    >
                      <div className={`p-2 rounded-md bg-${event.color}-muted`}>
                        {getEventIcon(event.type)}
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="font-medium text-sm">{event.title}</p>
                        <div className="flex items-center gap-2 text-xs text-foreground-muted">
                          <Clock className="h-3 w-3" />
                          {event.time}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-foreground-muted">
                          <MapPin className="h-3 w-3" />
                          {event.location}
                        </div>
                      </div>
                    </div>
                  ))
                }
                {events.filter(event => {
                  const today = new Date().toISOString().split('T')[0];
                  return event.date === today;
                }).length === 0 && (
                  <p className="text-sm text-foreground-muted text-center py-4">
                    No events scheduled for today
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-lg">Upcoming Events</CardTitle>
                <CardDescription>
                  Next 7 days
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {events
                  .filter(event => {
                    const eventDate = new Date(event.date);
                    const today = new Date();
                    const weekFromNow = new Date();
                    weekFromNow.setDate(today.getDate() + 7);
                    return eventDate > today && eventDate <= weekFromNow;
                  })
                  .slice(0, 4)
                  .map((event) => (
                    <div
                      key={event.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-card-soft border border-card-border hover:bg-accent transition-colors cursor-pointer"
                      onClick={() => setSelectedEvent(event)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-1 rounded bg-${event.color}-muted`}>
                          {getEventIcon(event.type)}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{event.title}</p>
                          <p className="text-xs text-foreground-muted">
                            {new Date(event.date).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                      </div>
                      <Badge className={`bg-${event.color}/10 text-${event.color} border-${event.color}/20`}>
                        {event.type}
                      </Badge>
                    </div>
                  ))
                }
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};