import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AppLayout } from "@/components/layout/AppLayout";
import { 
  Plus,
  Search,
  BookOpen,
  FileText,
  Image,
  Mic,
  Edit3,
  Trash2,
  Star,
  Clock
} from "lucide-react";
import { useState } from "react";

const subjects = ["All", "Cálculo II", "Física", "Eng. Software", "Circuitos"];

const notes = [
  {
    id: 1,
    title: "Derivadas - Conceitos Fundamentais",
    subject: "Cálculo II",
    type: "text",
    content: "As derivadas representam a taxa de variação instantânea de uma função...",
    lastModified: "2024-03-15",
    isFavorite: true,
    tags: ["derivadas", "limites", "conceitos"]
  },
  {
    id: 2,
    title: "Experimento - Movimento Uniforme",
    subject: "Física",
    type: "text",
    content: "Observações do experimento realizado em laboratório sobre movimento uniforme...",
    lastModified: "2024-03-14",
    isFavorite: false,
    tags: ["experimento", "movimento", "laboratório"]
  },
  {
    id: 3,
    title: "Diagrama de Classes - Projeto",
    subject: "Eng. Software",
    type: "image",
    content: "Diagrama representando a estrutura do sistema desenvolvido...",
    lastModified: "2024-03-13",
    isFavorite: true,
    tags: ["UML", "projeto", "classes"]
  },
  {
    id: 4,
    title: "Anotações sobre Circuitos RLC",
    subject: "Circuitos",
    type: "text",
    content: "Características importantes dos circuitos RLC e suas aplicações...",
    lastModified: "2024-03-12",
    isFavorite: false,
    tags: ["RLC", "circuitos", "eletrônica"]
  },
  {
    id: 5,
    title: "Gravação - Revisão para Prova",
    subject: "Cálculo II",
    type: "audio",
    content: "Revisão dos principais tópicos que cairão na prova...",
    lastModified: "2024-03-11",
    isFavorite: true,
    tags: ["revisão", "prova", "áudio"]
  },
  {
    id: 6,
    title: "Fórmulas Importantes - Física",
    subject: "Física",
    type: "text",
    content: "Compilação das fórmulas mais importantes para os experimentos...",
    lastModified: "2024-03-10",
    isFavorite: false,
    tags: ["fórmulas", "referência", "experimentos"]
  }
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'text':
      return <FileText className="h-4 w-4" />;
    case 'image':
      return <Image className="h-4 w-4" />;
    case 'audio':
      return <Mic className="h-4 w-4" />;
    default:
      return <FileText className="h-4 w-4" />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'text':
      return 'bg-primary/10 text-primary border-primary/20';
    case 'image':
      return 'bg-success/10 text-success border-success/20';
    case 'audio':
      return 'bg-secondary/10 text-secondary border-secondary/20';
    default:
      return 'bg-muted/10 text-muted-foreground border-muted/20';
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('pt-BR');
};

export const Notes = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");

  const filteredNotes = notes.filter(note => {
    const matchesSearch = 
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSubject = selectedSubject === "All" || note.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const noteStats = {
    total: notes.length,
    favorites: notes.filter(n => n.isFavorite).length,
    text: notes.filter(n => n.type === 'text').length,
    images: notes.filter(n => n.type === 'image').length,
    audio: notes.filter(n => n.type === 'audio').length
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Notes</h1>
            <p className="text-foreground-muted">
              Organize your study notes and important information
            </p>
          </div>
          <Button className="bg-gradient-hero text-white">
            <Plus className="h-4 w-4 mr-2" />
            New Note
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-5">
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <p className="text-2xl font-bold">{noteStats.total}</p>
              <p className="text-sm text-foreground-muted">Total Notes</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Star className="h-8 w-8 text-warning" />
              </div>
              <p className="text-2xl font-bold">{noteStats.favorites}</p>
              <p className="text-sm text-foreground-muted">Favorites</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <p className="text-2xl font-bold">{noteStats.text}</p>
              <p className="text-sm text-foreground-muted">Text Notes</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Image className="h-8 w-8 text-success" />
              </div>
              <p className="text-2xl font-bold">{noteStats.images}</p>
              <p className="text-sm text-foreground-muted">Images</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Mic className="h-8 w-8 text-secondary" />
              </div>
              <p className="text-2xl font-bold">{noteStats.audio}</p>
              <p className="text-sm text-foreground-muted">Audio Notes</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card className="glass-card">
          <CardContent className="p-6">
            <div className="flex gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-foreground-muted" />
                <Input
                  placeholder="Search notes, tags, or content..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 focus-ring"
                />
              </div>
              <Tabs value={selectedSubject} onValueChange={setSelectedSubject}>
                <TabsList className="grid grid-cols-5">
                  {subjects.map((subject) => (
                    <TabsTrigger key={subject} value={subject} className="text-xs">
                      {subject}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
          </CardContent>
        </Card>

        {/* Notes Grid */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Your Notes</CardTitle>
            <CardDescription>
              {filteredNotes.length} note{filteredNotes.length !== 1 ? 's' : ''} found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredNotes.map((note) => (
                <Card key={note.id} className="glass-card floating hover:shadow-medium transition-all">
                  <CardContent className="p-4 space-y-4">
                    {/* Note Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <Badge className={`${getTypeColor(note.type)} flex items-center gap-1`}>
                          {getTypeIcon(note.type)}
                          {note.type}
                        </Badge>
                        {note.isFavorite && (
                          <Star className="h-4 w-4 fill-warning text-warning" />
                        )}
                      </div>
                      
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Edit3 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Note Content */}
                    <div className="space-y-3">
                      <h3 className="font-semibold leading-tight line-clamp-2">
                        {note.title}
                      </h3>
                      
                      <p className="text-sm text-foreground-muted line-clamp-3">
                        {note.content}
                      </p>

                      {/* Subject Badge */}
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {note.subject}
                        </Badge>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1">
                        {note.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 text-xs rounded-full bg-accent text-accent-foreground"
                          >
                            #{tag}
                          </span>
                        ))}
                        {note.tags.length > 3 && (
                          <span className="px-2 py-1 text-xs rounded-full bg-muted text-muted-foreground">
                            +{note.tags.length - 3}
                          </span>
                        )}
                      </div>

                      {/* Last Modified */}
                      <div className="flex items-center gap-2 text-xs text-foreground-muted border-t pt-3">
                        <Clock className="h-3 w-3" />
                        Modified {formatDate(note.lastModified)}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredNotes.length === 0 && (
              <div className="text-center py-12">
                <BookOpen className="h-12 w-12 text-foreground-muted mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No notes found</h3>
                <p className="text-foreground-muted mb-4">
                  {searchTerm 
                    ? `No notes match "${searchTerm}"` 
                    : "Create your first note to get started"
                  }
                </p>
                <Button className="bg-gradient-hero text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  New Note
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="glass-card bg-gradient-accent border-none">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary-muted flex items-center justify-center">
                <Plus className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Start taking notes</h3>
                <p className="text-foreground-muted">
                  Capture your thoughts, ideas, and important information
                </p>
              </div>
              <div className="flex gap-4 justify-center">
                <Button className="bg-gradient-hero text-white">
                  <FileText className="h-4 w-4 mr-2" />
                  Text Note
                </Button>
                <Button variant="outline">
                  <Mic className="h-4 w-4 mr-2" />
                  Voice Note
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};