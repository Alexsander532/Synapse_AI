import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AppLayout } from "@/components/layout/AppLayout";
import { 
  Upload,
  FileText,
  File,
  Image,
  Video,
  Music,
  Search,
  Download,
  Eye,
  Trash2,
  FolderOpen
} from "lucide-react";
import { useState } from "react";

const subjects = ["All", "Cálculo II", "Física", "Eng. Software", "Circuitos"];

const files = [
  {
    id: 1,
    name: "Notas_Aula_Derivadas.pdf",
    type: "pdf",
    subject: "Cálculo II",
    size: "2.4 MB",
    uploadDate: "2024-03-15",
    icon: FileText
  },
  {
    id: 2,
    name: "Slides_Circuitos_RLC.pptx",
    type: "presentation",
    subject: "Circuitos",
    size: "8.1 MB", 
    uploadDate: "2024-03-14",
    icon: File
  },
  {
    id: 3,
    name: "Experimento_Movimento.mp4",
    type: "video",
    subject: "Física",
    size: "125 MB",
    uploadDate: "2024-03-13",
    icon: Video
  },
  {
    id: 4,
    name: "Diagrama_UML_Sistema.png",
    type: "image",
    subject: "Eng. Software",
    size: "890 KB",
    uploadDate: "2024-03-12",
    icon: Image
  },
  {
    id: 5,
    name: "Exercicios_Resolvidos.pdf",
    type: "pdf",
    subject: "Cálculo II",
    size: "1.8 MB",
    uploadDate: "2024-03-11",
    icon: FileText
  },
  {
    id: 6,
    name: "Gravacao_Aula.mp3",
    type: "audio",
    subject: "Física",
    size: "45 MB",
    uploadDate: "2024-03-10",
    icon: Music
  }
];

const getFileTypeColor = (type: string) => {
  switch (type) {
    case 'pdf':
      return 'bg-destructive/10 text-destructive border-destructive/20';
    case 'image':
      return 'bg-success/10 text-success border-success/20';
    case 'video':
      return 'bg-primary/10 text-primary border-primary/20';
    case 'audio':
      return 'bg-secondary/10 text-secondary border-secondary/20';
    case 'presentation':
      return 'bg-warning/10 text-warning border-warning/20';
    default:
      return 'bg-muted/10 text-muted-foreground border-muted/20';
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('pt-BR');
};

export const Content = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");

  const filteredFiles = files.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === "All" || file.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const fileStats = {
    total: files.length,
    pdf: files.filter(f => f.type === 'pdf').length,
    images: files.filter(f => f.type === 'image').length,
    videos: files.filter(f => f.type === 'video').length,
    audio: files.filter(f => f.type === 'audio').length
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Content Repository</h1>
            <p className="text-foreground-muted">
              Organize and manage your study materials
            </p>
          </div>
          <Button className="bg-gradient-hero text-white">
            <Upload className="h-4 w-4 mr-2" />
            Upload File
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-5">
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <FolderOpen className="h-8 w-8 text-primary" />
              </div>
              <p className="text-2xl font-bold">{fileStats.total}</p>
              <p className="text-sm text-foreground-muted">Total Files</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <FileText className="h-8 w-8 text-destructive" />
              </div>
              <p className="text-2xl font-bold">{fileStats.pdf}</p>
              <p className="text-sm text-foreground-muted">PDFs</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Image className="h-8 w-8 text-success" />
              </div>
              <p className="text-2xl font-bold">{fileStats.images}</p>
              <p className="text-sm text-foreground-muted">Images</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Video className="h-8 w-8 text-primary" />
              </div>
              <p className="text-2xl font-bold">{fileStats.videos}</p>
              <p className="text-sm text-foreground-muted">Videos</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Music className="h-8 w-8 text-secondary" />
              </div>
              <p className="text-2xl font-bold">{fileStats.audio}</p>
              <p className="text-sm text-foreground-muted">Audio</p>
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
                  placeholder="Search files..."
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

        {/* Files Grid */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Files</CardTitle>
            <CardDescription>
              {filteredFiles.length} file{filteredFiles.length !== 1 ? 's' : ''} found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredFiles.map((file) => {
                const FileIcon = file.icon;
                return (
                  <div
                    key={file.id}
                    className="p-4 rounded-lg bg-card-soft border border-card-border hover:bg-accent transition-colors group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg bg-${file.type === 'pdf' ? 'destructive' : file.type === 'image' ? 'success' : file.type === 'video' ? 'primary' : file.type === 'audio' ? 'secondary' : 'warning'}-muted`}>
                          <FileIcon className={`h-5 w-5 text-${file.type === 'pdf' ? 'destructive' : file.type === 'image' ? 'success' : file.type === 'video' ? 'primary' : file.type === 'audio' ? 'secondary' : 'warning'}`} />
                        </div>
                        <Badge className={`${getFileTypeColor(file.type)} text-xs`}>
                          {file.type.toUpperCase()}
                        </Badge>
                      </div>
                      
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-medium text-sm leading-tight line-clamp-2">
                        {file.name}
                      </h3>
                      
                      <div className="flex items-center justify-between text-xs text-foreground-muted">
                        <span className="px-2 py-1 rounded-full bg-primary-muted text-primary">
                          {file.subject}
                        </span>
                        <span>{file.size}</span>
                      </div>
                      
                      <div className="text-xs text-foreground-muted">
                        Uploaded {formatDate(file.uploadDate)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredFiles.length === 0 && (
              <div className="text-center py-12">
                <FolderOpen className="h-12 w-12 text-foreground-muted mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No files found</h3>
                <p className="text-foreground-muted mb-4">
                  {searchTerm 
                    ? `No files match "${searchTerm}"` 
                    : "Upload your first file to get started"
                  }
                </p>
                <Button className="bg-gradient-hero text-white">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload File
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upload Area */}
        <Card className="glass-card bg-gradient-accent border-none">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary-muted flex items-center justify-center">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Upload your files</h3>
                <p className="text-foreground-muted">
                  Drag and drop files here, or click to browse
                </p>
              </div>
              <div className="flex gap-2 justify-center text-xs text-foreground-muted">
                <span>Supports: PDF, Images, Videos, Audio, Documents</span>
              </div>
              <Button className="bg-gradient-hero text-white">
                <Upload className="h-4 w-4 mr-2" />
                Choose Files
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};