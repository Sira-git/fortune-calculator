import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { questions, categories } from '@/lib/questions';
import type { Answer } from '@/lib/fortuneCalculator';

interface QuestionnairePageProps {
  onComplete: (answers: Answer[]) => void;
  onBack: () => void;
}

export default function QuestionnairePage({ onComplete, onBack }: QuestionnairePageProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const currentCategory = categories[currentQuestion.category as keyof typeof categories];

  // 获取当前问题的答案
  const currentAnswer = answers.find(a => a.questionId === currentQuestion.id);

  const handleSelectOption = (value: number) => {
    setAnswers(prev => {
      const existing = prev.filter(a => a.questionId !== currentQuestion.id);
      return [...existing, { questionId: currentQuestion.id, value }];
    });
  };

  const handleNext = () => {
    if (!currentAnswer) return;

    if (currentQuestionIndex < questions.length - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev + 1);
        setIsTransitioning(false);
      }, 300);
    } else {
      // 完成所有问题
      onComplete(answers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev - 1);
        setIsTransitioning(false);
      }, 300);
    }
  };

  // 键盘导航
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && currentAnswer) {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrevious();
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const index = parseInt(e.key) - 1;
        if (index < currentQuestion.options.length) {
          handleSelectOption(currentQuestion.options[index].value);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentAnswer, currentQuestionIndex]);

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-3xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">
              问题 {currentQuestionIndex + 1} / {questions.length}
            </span>
            <span className="text-sm text-primary font-semibold">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Category Badge */}
        <div className="flex justify-center mb-6">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-${currentCategory.color}/10 border border-${currentCategory.color}/30`}>
            <span className={`text-sm text-${currentCategory.color}`}>
              {currentCategory.name}
            </span>
          </div>
        </div>

        {/* Question Card */}
        <Card className={`glass-card transition-all duration-300 ${isTransitioning ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'}`}>
          <CardHeader className="pb-4">
            <CardTitle className="text-2xl md:text-3xl font-bold text-center leading-relaxed">
              {currentQuestion.question}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            {currentQuestion.options.map((option, index) => {
              const isSelected = currentAnswer?.value === option.value;

              return (
                <button
                  key={option.value}
                  onClick={() => handleSelectOption(option.value)}
                  className={`w-full p-5 rounded-lg border-2 transition-all duration-300 text-left group ${
                    isSelected
                      ? 'border-primary bg-primary/10 shadow-glow'
                      : 'border-white/10 hover:border-primary/50 hover:bg-white/5'
                  }`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                      isSelected
                        ? 'bg-primary text-white'
                        : 'bg-secondary text-muted-foreground group-hover:bg-primary/20'
                    }`}>
                      {isSelected ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <span className="text-sm font-semibold">{index + 1}</span>
                      )}
                    </div>

                    <div className="flex-1">
                      <div className={`font-semibold mb-1 ${isSelected ? 'text-primary' : ''}`}>
                        {option.label}
                      </div>
                      {option.description && (
                        <div className="text-sm text-muted-foreground">
                          {option.description}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>上一题</span>
          </Button>

          <div className="text-sm text-muted-foreground">
            按数字键 1-4 快速选择
          </div>

          <Button
            variant="gold"
            onClick={handleNext}
            disabled={!currentAnswer}
            className="gap-2"
          >
            <span>{currentQuestionIndex === questions.length - 1 ? '查看结果' : '下一题'}</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Question Dots */}
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {questions.map((q, index) => {
            const isAnswered = answers.some(a => a.questionId === q.id);
            const isCurrent = index === currentQuestionIndex;

            return (
              <button
                key={q.id}
                onClick={() => {
                  setIsTransitioning(true);
                  setTimeout(() => {
                    setCurrentQuestionIndex(index);
                    setIsTransitioning(false);
                  }, 200);
                }}
                className={`w-3 h-3 rounded-full transition-all ${
                  isCurrent
                    ? 'bg-primary scale-125'
                    : isAnswered
                    ? 'bg-primary/50'
                    : 'bg-white/20 hover:bg-white/30'
                }`}
                title={`问题 ${index + 1}`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
