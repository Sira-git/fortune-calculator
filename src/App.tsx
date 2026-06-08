import { useState } from 'react';
import { Home, Sparkles, Scroll } from 'lucide-react';
import LandingPage from './pages/LandingPage';
import QuestionnairePage from './pages/QuestionnairePage';
import ResultPage from './pages/ResultPage';
import type { Answer } from './lib/fortuneCalculator';

type Page = 'landing' | 'questionnaire' | 'result';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [answers, setAnswers] = useState<Answer[]>([]);

  const handleStart = () => {
    setCurrentPage('questionnaire');
  };

  const handleComplete = (finalAnswers: Answer[]) => {
    setAnswers(finalAnswers);
    setCurrentPage('result');
  };

  const handleRestart = () => {
    setAnswers([]);
    setCurrentPage('landing');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold gold-text">天机阁</h1>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={handleRestart}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                currentPage === 'landing'
                  ? 'bg-primary/20 text-primary'
                  : 'hover:bg-white/5'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>首页</span>
            </button>
            <button
              onClick={() => setCurrentPage('questionnaire')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                currentPage === 'questionnaire'
                  ? 'bg-primary/20 text-primary'
                  : 'hover:bg-white/5'
              }`}
            >
              <Scroll className="w-4 h-4" />
              <span>测算</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20">
        {currentPage === 'landing' && <LandingPage onStart={handleStart} />}
        {currentPage === 'questionnaire' && <QuestionnairePage onComplete={handleComplete} onBack={handleRestart} />}
        {currentPage === 'result' && <ResultPage answers={answers} onRestart={handleRestart} />}
      </main>

      {/* Footer */}
      <footer className="mt-20 py-8 border-t border-white/10">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>温馨提示：运势测算仅供娱乐参考，人生的精彩在于自己的努力与选择</p>
          <p className="mt-2">© 2026 天机阁 - 融合传统智慧的现代运势测算系统</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
