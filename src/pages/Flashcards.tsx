import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AppLayout } from "@/components/layout/AppLayout";
import { 
  Plus,
  Brain,
  RotateCcw,
  Star,
  Play,
  CheckCircle2,
  XCircle,
  Crown,
  TrendingUp,
  Calendar
} from "lucide-react";
import { useState } from "react";

const subjects = ["All", "Cálculo II", "Física", "Eng. Software", "Circuitos"];

const flashcards = [
  {
    id: 1,
    question: "O que é uma derivada?",
    answer: "A derivada de uma função representa a taxa de variação instantânea da função em relação à sua variável independente.",
    subject: "Cálculo II",
    difficulty: "medium",
    lastReviewed: "2024-03-15",
    mastery: 85,
    reviewCount: 12
  },
  {
    id: 2,
    question: "Qual é a primeira lei de Newton?",
    answer: "Um objeto em repouso permanece em repouso e um objeto em movimento permanece em movimento uniforme, a menos que uma força externa atue sobre ele.",
    subject: "Física",
    difficulty: "easy",
    lastReviewed: "2024-03-14",
    mastery: 95,
    reviewCount: 8
  },
  {
    id: 3,
    question: "O que é polimorfismo em POO?",
    answer: "Polimorfismo é a capacidade de objetos de diferentes classes serem tratados como objetos de uma classe base comum, permitindo que o mesmo código funcione com diferentes tipos de objetos.",
    subject: "Eng. Software",
    difficulty: "hard",
    lastReviewed: "2024-03-13",
    mastery: 60,
    reviewCount: 15
  },
  {
    id: 4,
    question: "Como calcular a potência em um circuito RLC?",
    answer: "A potência em um circuito RLC é calculada usando P = V × I × cos(φ), onde φ é o ângulo de fase entre tensão e corrente.",
    subject: "Circuitos",
    difficulty: "hard",
    lastReviewed: "2024-03-12",
    mastery: 70,
    reviewCount: 10
  },
  {
    id: 5,
    question: "Qual é a derivada de sen(x)?",
    answer: "A derivada de sen(x) é cos(x).",
    subject: "Cálculo II",
    difficulty: "easy",
    lastReviewed: "2024-03-11",
    mastery: 100,
    reviewCount: 5
  }
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'easy':
      return 'bg-success/10 text-success border-success/20';
    case 'medium':
      return 'bg-warning/10 text-warning border-warning/20';
    case 'hard':
      return 'bg-destructive/10 text-destructive border-destructive/20';
    default:
      return 'bg-muted/10 text-muted-foreground border-muted/20';
  }
};

const getMasteryColor = (mastery: number) => {
  if (mastery >= 90) return 'text-success';
  if (mastery >= 70) return 'text-warning';
  return 'text-destructive';
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('pt-BR');
};

export const Flashcards = () => {
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [isFlipped, setIsFlipped] = useState<{ [key: number]: boolean }>({});
  const [studyMode, setStudyMode] = useState(false);
  const [currentCard, setCurrentCard] = useState(0);

  const filteredCards = flashcards.filter(card => 
    selectedSubject === "All" || card.subject === selectedSubject
  );

  const cardStats = {
    total: flashcards.length,
    mastered: flashcards.filter(c => c.mastery >= 90).length,
    needsReview: flashcards.filter(c => c.mastery < 70).length,
    avgMastery: Math.round(flashcards.reduce((acc, c) => acc + c.mastery, 0) / flashcards.length)
  };

  const flipCard = (cardId: number) => {
    setIsFlipped(prev => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  const startStudyMode = () => {
    setStudyMode(true);
    setCurrentCard(0);
    setIsFlipped({});
  };

  const nextCard = () => {
    if (currentCard < filteredCards.length - 1) {
      setCurrentCard(current => current + 1);
      setIsFlipped({});
    } else {
      setStudyMode(false);
      setCurrentCard(0);
    }
  };

  const prevCard = () => {
    if (currentCard > 0) {
      setCurrentCard(current => current - 1);
      setIsFlipped({});
    }
  };

  if (studyMode) {
    const card = filteredCards[currentCard];
    if (!card) return null;

    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-8">
          {/* Study Mode Header */}
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2 text-sm text-foreground-muted">
              <Brain className="h-4 w-4" />
              Study Mode - {selectedSubject}
            </div>
            <div className="text-lg font-semibold">
              Card {currentCard + 1} of {filteredCards.length}
            </div>
            <Progress value={(currentCard + 1) / filteredCards.length * 100} className="w-64" />
          </div>

          {/* Flashcard */}
          <div className="relative w-full max-w-2xl">
            <Card 
              className="glass-card h-96 cursor-pointer floating shadow-large"
              onClick={() => flipCard(card.id)}
            >
              <CardContent className="p-8 h-full flex flex-col justify-center">
                <div className="text-center space-y-6">
                  {!isFlipped[card.id] ? (
                    <>
                      <div className="text-sm text-foreground-muted">Question</div>
                      <h2 className="text-2xl font-semibold leading-relaxed">
                        {card.question}
                      </h2>
                      <div className="text-sm text-foreground-muted">
                        Click to reveal answer
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-sm text-foreground-muted">Answer</div>
                      <p className="text-lg leading-relaxed">
                        {card.answer}
                      </p>
                      <div className="flex items-center justify-center gap-4">
                        <Badge className={getDifficultyColor(card.difficulty)}>
                          {card.difficulty}
                        </Badge>
                        <div className={`text-sm font-medium ${getMasteryColor(card.mastery)}`}>
                          {card.mastery}% mastery
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Study Controls */}
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={prevCard}
              disabled={currentCard === 0}
            >
              Previous
            </Button>
            
            <div className="flex gap-2">
              <Button variant={isFlipped[card.id] ? "destructive" : "ghost"} size="sm">
                <XCircle className="h-4 w-4 mr-1" />
                Hard
              </Button>
              <Button variant={isFlipped[card.id] ? "default" : "ghost"} size="sm">
                <RotateCcw className="h-4 w-4 mr-1" />
                Good
              </Button>
              <Button variant={isFlipped[card.id] ? "default" : "ghost"} size="sm">
                <CheckCircle2 className="h-4 w-4 mr-1" />
                Easy
              </Button>
            </div>

            <Button
              onClick={nextCard}
              className="bg-gradient-hero text-white"
            >
              {currentCard === filteredCards.length - 1 ? "Finish" : "Next"}
            </Button>
          </div>

          <Button variant="ghost" onClick={() => setStudyMode(false)}>
            Exit Study Mode
          </Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header with Premium Badge */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold">Flashcards</h1>
              <Badge className="bg-warning text-warning-foreground flex items-center gap-1">
                <Crown className="h-3 w-3" />
                Premium
              </Badge>
            </div>
            <p className="text-foreground-muted">
              Study with AI-powered flashcards and spaced repetition
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={startStudyMode}>
              <Play className="h-4 w-4 mr-2" />
              Study Mode
            </Button>
            <Button className="bg-gradient-hero text-white">
              <Plus className="h-4 w-4 mr-2" />
              New Flashcard
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-4">
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Brain className="h-8 w-8 text-primary" />
              </div>
              <p className="text-2xl font-bold">{cardStats.total}</p>
              <p className="text-sm text-foreground-muted">Total Cards</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <CheckCircle2 className="h-8 w-8 text-success" />
              </div>
              <p className="text-2xl font-bold">{cardStats.mastered}</p>
              <p className="text-sm text-foreground-muted">Mastered</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <RotateCcw className="h-8 w-8 text-warning" />
              </div>
              <p className="text-2xl font-bold">{cardStats.needsReview}</p>
              <p className="text-sm text-foreground-muted">Need Review</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="h-8 w-8 text-secondary" />
              </div>
              <p className="text-2xl font-bold">{cardStats.avgMastery}%</p>
              <p className="text-sm text-foreground-muted">Avg Mastery</p>
            </CardContent>
          </Card>
        </div>

        {/* Subject Filter */}
        <Card className="glass-card">
          <CardContent className="p-6">
            <Tabs value={selectedSubject} onValueChange={setSelectedSubject}>
              <TabsList className="grid grid-cols-5 w-full">
                {subjects.map((subject) => (
                  <TabsTrigger key={subject} value={subject} className="text-xs">
                    {subject}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </CardContent>
        </Card>

        {/* Flashcards Grid */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Your Flashcards</CardTitle>
            <CardDescription>
              {filteredCards.length} flashcard{filteredCards.length !== 1 ? 's' : ''} in {selectedSubject === "All" ? "all subjects" : selectedSubject}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCards.map((card) => (
                <Card 
                  key={card.id} 
                  className="glass-card floating hover:shadow-medium transition-all cursor-pointer h-64"
                  onClick={() => flipCard(card.id)}
                >
                  <CardContent className="p-4 h-full flex flex-col">
                    {/* Card Header */}
                    <div className="flex items-center justify-between mb-4">
                      <Badge className={getDifficultyColor(card.difficulty)} >
                        {card.difficulty}
                      </Badge>
                      <div className="flex items-center gap-2">
                        <div className={`text-xs font-medium ${getMasteryColor(card.mastery)}`}>
                          {card.mastery}%
                        </div>
                        <Progress value={card.mastery} className="w-16 h-2" />
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="flex-1 flex flex-col justify-center text-center space-y-4">
                      {!isFlipped[card.id] ? (
                        <>
                          <div className="text-xs text-foreground-muted uppercase tracking-wide">
                            Question
                          </div>
                          <h3 className="font-semibold leading-tight line-clamp-4">
                            {card.question}
                          </h3>
                        </>
                      ) : (
                        <>
                          <div className="text-xs text-foreground-muted uppercase tracking-wide">
                            Answer
                          </div>
                          <p className="text-sm text-foreground-muted line-clamp-4">
                            {card.answer}
                          </p>
                        </>
                      )}
                    </div>

                    {/* Card Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-card-border text-xs text-foreground-muted">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(card.lastReviewed)}
                      </div>
                      <div className="flex items-center gap-1">
                        <RotateCcw className="h-3 w-3" />
                        {card.reviewCount} reviews
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredCards.length === 0 && (
              <div className="text-center py-12">
                <Brain className="h-12 w-12 text-foreground-muted mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No flashcards found</h3>
                <p className="text-foreground-muted mb-4">
                  Create your first flashcard to start studying
                </p>
                <Button className="bg-gradient-hero text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Flashcard
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Study Session CTA */}
        <Card className="glass-card bg-gradient-accent border-none">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary-muted flex items-center justify-center">
                <Brain className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Ready for a study session?</h3>
                <p className="text-foreground-muted">
                  Use spaced repetition to improve your memory retention
                </p>
              </div>
              <div className="flex gap-4 justify-center">
                <Button onClick={startStudyMode} className="bg-gradient-hero text-white">
                  <Play className="h-4 w-4 mr-2" />
                  Start Studying
                </Button>
                <Button variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Add More Cards
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};