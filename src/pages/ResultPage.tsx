import { useEffect, useState } from 'react';
import { Download, RefreshCw, Star, Heart, Briefcase, Activity, Sparkles, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { calculateFortune } from '@/lib/fortuneCalculator';
import type { Answer, FortuneResult } from '@/lib/fortuneCalculator';

interface ResultPageProps {
  answers: Answer[];
  onRestart: () => void;
}

export default function ResultPage({ answers, onRestart }: ResultPageProps) {
  const [result, setResult] = useState<FortuneResult | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // 计算运势结果
    const fortuneResult = calculateFortune(answers);
    setResult(fortuneResult);

    // 延迟显示动画
    setTimeout(() => setIsVisible(true), 100);
  }, [answers]);

  if (!result) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">正在解析命运密码...</p>
        </div>
      </div>
    );
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'from-green-500 to-emerald-400';
    if (score >= 60) return 'from-blue-500 to-cyan-400';
    if (score >= 40) return 'from-yellow-500 to-orange-400';
    return 'from-red-500 to-pink-400';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 90) return '极佳';
    if (score >= 75) return '优秀';
    if (score >= 60) return '良好';
    if (score >= 45) return '一般';
    if (score >= 30) return '待提升';
    return '需关注';
  };

  return (
    <div className={`py-12 px-4 transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <div className="container mx-auto max-w-6xl">
        {/* Back Button */}
        <Button
          variant="outline"
          onClick={onRestart}
          className="mb-8 gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>返回首页</span>
        </Button>

        {/* Overall Score Section */}
        <Card className="glass-card mb-8 mystic-gradient-border">
          <CardContent className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-4">
                  <Sparkles className="w-4 h-4 text-gold" />
                  <span className="text-sm text-gold font-semibold">综合运势报告</span>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold mb-4 gold-text glow-text">
                  你的命运密码
                </h1>

                <p className="text-muted-foreground mb-6">
                  基于传统命理学与现代心理学的综合分析，为你揭示人生轨迹与未来趋势
                </p>

                <div className="flex flex-wrap gap-3">
                  <Button variant="gold" onClick={() => window.print()} className="gap-2">
                    <Download className="w-4 h-4" />
                    <span>保存报告</span>
                  </Button>
                  <Button variant="mystic" onClick={onRestart} className="gap-2">
                    <RefreshCw className="w-4 h-4" />
                    <span>重新测算</span>
                  </Button>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="relative">
                  {/* Circular Progress */}
                  <svg className="w-48 h-48 transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      stroke="currentColor"
                      strokeWidth="12"
                      fill="none"
                      className="text-secondary"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 80}`}
                      strokeDashoffset={`${2 * Math.PI * 80 * (1 - result.overall / 100)}`}
                      className="transition-all duration-1000 ease-out"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="hsl(45, 100%, 70%)" />
                        <stop offset="50%" stopColor="hsl(45, 100%, 55%)" />
                        <stop offset="100%" stopColor="hsl(45, 100%, 40%)" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-bold gold-text">{result.overall}</span>
                    <span className="text-sm text-muted-foreground mt-1">综合得分</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Dimension Scores Grid */}
        <div className="grid md:grid-cols-5 gap-4 mb-8">
          {[
            { icon: Star, label: '性格特质', score: result.personality.score, color: 'mystic-purple' },
            { icon: Heart, label: '情感姻缘', score: result.emotion.score, color: 'mystic-pink' },
            { icon: Briefcase, label: '事业财运', score: result.career.score, color: 'gold' },
            { icon: Activity, label: '健康生活', score: result.health.score, color: 'mystic-blue' },
            { icon: Sparkles, label: '精神灵性', score: result.spiritual.score, color: 'primary' },
          ].map((item, index) => (
            <Card key={index} className="glass-card hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-4 text-center">
                <div className={`w-12 h-12 rounded-lg bg-${item.color}/20 flex items-center justify-center mx-auto mb-3`}>
                  <item.icon className={`w-6 h-6 text-${item.color}`} />
                </div>
                <div className="text-2xl font-bold mb-1">{item.score}</div>
                <div className="text-xs text-muted-foreground mb-2">{item.label}</div>
                <div className={`text-xs font-semibold text-${item.color}`}>
                  {getScoreLabel(item.score)}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detailed Analysis Sections */}
        <div className="space-y-6">
          {/* Personality Analysis */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-mystic-purple/20 flex items-center justify-center">
                  <Star className="w-5 h-5 text-mystic-purple" />
                </div>
                <div>
                  <div className="text-xl">性格特质分析</div>
                  <div className="text-sm text-muted-foreground">{result.personality.type}</div>
                </div>
                <div className="ml-auto text-2xl font-bold text-mystic-purple">{result.personality.score}</div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">{result.personality.description}</p>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2 text-green-400">优势特质</h4>
                  <ul className="space-y-2">
                    {result.personality.strengths.map((strength, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-green-400 mt-1">✓</span>
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-yellow-400">成长空间</h4>
                  <ul className="space-y-2">
                    {result.personality.weaknesses.map((weakness, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-yellow-400 mt-1">→</span>
                        <span>{weakness}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emotion Analysis */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-mystic-pink/20 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-mystic-pink" />
                </div>
                <div>
                  <div className="text-xl">情感姻缘解读</div>
                  <div className="text-sm text-muted-foreground">{result.emotion.type}</div>
                </div>
                <div className="ml-auto text-2xl font-bold text-mystic-pink">{result.emotion.score}</div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">{result.emotion.description}</p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-mystic-pink/5 border border-mystic-pink/20">
                  <h4 className="font-semibold mb-2 text-mystic-pink">桃花运势</h4>
                  <p className="text-sm text-muted-foreground">{result.emotion.loveFortune}</p>
                </div>
                <div className="p-4 rounded-lg bg-mystic-pink/5 border border-mystic-pink/20">
                  <h4 className="font-semibold mb-2 text-mystic-pink">婚姻前景</h4>
                  <p className="text-sm text-muted-foreground">{result.emotion.marriageOutlook}</p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <h4 className="font-semibold mb-2 text-primary">月老建议</h4>
                <p className="text-sm text-muted-foreground">{result.emotion.advice}</p>
              </div>
            </CardContent>
          </Card>

          {/* Career Analysis */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <div className="text-xl">事业财运预测</div>
                  <div className="text-sm text-muted-foreground">{result.career.type}</div>
                </div>
                <div className="ml-auto text-2xl font-bold text-gold">{result.career.score}</div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">{result.career.description}</p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-gold/5 border border-gold/20">
                  <h4 className="font-semibold mb-2 text-gold">财富运势</h4>
                  <p className="text-sm text-muted-foreground">{result.career.wealthLuck}</p>
                </div>
                <div className="p-4 rounded-lg bg-gold/5 border border-gold/20">
                  <h4 className="font-semibold mb-2 text-gold">发展建议</h4>
                  <p className="text-sm text-muted-foreground">{result.career.careerAdvice}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Health Analysis */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-mystic-blue/20 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-mystic-blue" />
                </div>
                <div>
                  <div className="text-xl">健康运势评估</div>
                  <div className="text-sm text-muted-foreground">{result.health.status}</div>
                </div>
                <div className="ml-auto text-2xl font-bold text-mystic-blue">{result.health.score}</div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">{result.health.description}</p>

              <div>
                <h4 className="font-semibold mb-3 text-mystic-blue">养生建议</h4>
                <ul className="space-y-2">
                  {result.health.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-mystic-blue mt-1">•</span>
                      <span className="text-muted-foreground">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Spiritual Analysis */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xl">精神灵性层次</div>
                  <div className="text-sm text-muted-foreground">{result.spiritual.level}</div>
                </div>
                <div className="ml-auto text-2xl font-bold text-primary">{result.spiritual.score}</div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">{result.spiritual.description}</p>

              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <h4 className="font-semibold mb-2 text-primary">修行指引</h4>
                <p className="text-sm text-muted-foreground">{result.spiritual.guidance}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Yearly Fortune */}
        <Card className="glass-card mt-8 mystic-gradient-border">
          <CardHeader>
            <CardTitle className="text-center">
              <div className="text-2xl gold-text mb-2">{result.yearlyFortune.year}年流年运势</div>
              <div className="text-lg text-muted-foreground">{result.yearlyFortune.overall}</div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 text-green-400 flex items-center gap-2">
                  <Star className="w-4 h-4" />
                  运势亮点
                </h4>
                <ul className="space-y-2">
                  {result.yearlyFortune.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-green-400 mt-1">✦</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-yellow-400 flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  注意事项
                </h4>
                <ul className="space-y-2">
                  {result.yearlyFortune.cautions.map((caution, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-yellow-400 mt-1">⚠</span>
                      <span>{caution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lucky Elements */}
        <Card className="glass-card mt-6">
          <CardHeader>
            <CardTitle className="text-center">
              <div className="text-xl gold-text">幸运元素</div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-lg bg-gold/5 border border-gold/20">
                <div className="text-sm text-muted-foreground mb-2">幸运颜色</div>
                <div className="flex flex-wrap justify-center gap-2">
                  {result.luckyElements.colors.map((color, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-gold/20 text-gold text-sm">
                      {color}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-center p-4 rounded-lg bg-primary/5 border border-primary/20">
                <div className="text-sm text-muted-foreground mb-2">幸运数字</div>
                <div className="flex justify-center gap-2">
                  {result.luckyElements.numbers.map((num, i) => (
                    <span key={i} className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
                      {num}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-center p-4 rounded-lg bg-mystic-purple/5 border border-mystic-purple/20">
                <div className="text-sm text-muted-foreground mb-2">吉利方位</div>
                <div className="flex flex-wrap justify-center gap-2">
                  {result.luckyElements.directions.map((dir, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-mystic-purple/20 text-mystic-purple text-sm">
                      {dir}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-center p-4 rounded-lg bg-mystic-pink/5 border border-mystic-pink/20">
                <div className="text-sm text-muted-foreground mb-2">吉日良辰</div>
                <div className="flex flex-wrap justify-center gap-2">
                  {result.luckyElements.days.map((day, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-mystic-pink/20 text-mystic-pink text-sm">
                      {day}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Disclaimer */}
        <div className="mt-8 p-6 rounded-lg bg-secondary/30 border border-white/5 text-center">
          <p className="text-sm text-muted-foreground leading-relaxed">
            <strong className="text-foreground">温馨提示：</strong>
            运势测算属于中华传统文化中的命理系统，本解读仅供娱乐参考，为生活增添一点仪式感和趣味性。
            人生的幸福与否，取决于个人的真诚相待和用心经营。命理可以参考，但不要让它左右你的选择。
            祝你早日实现心中所愿！
          </p>
        </div>
      </div>
    </div>
  );
}
