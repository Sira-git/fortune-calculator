import { ArrowRight, Star, Heart, Briefcase, Activity, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  const features = [
    {
      icon: Star,
      title: '性格特质分析',
      description: '深入了解你的性格类型、优势与成长空间',
      color: 'from-mystic-purple to-primary',
    },
    {
      icon: Heart,
      title: '情感姻缘解读',
      description: '探索你的感情运势、正缘特征与婚姻前景',
      color: 'from-mystic-pink to-rose-500',
    },
    {
      icon: Briefcase,
      title: '事业财运预测',
      description: '把握事业发展方向，洞察财富机遇',
      color: 'from-gold-light to-gold-dark',
    },
    {
      icon: Activity,
      title: '健康运势评估',
      description: '关注身心健康，获得个性化养生建议',
      color: 'from-mystic-blue to-cyan-500',
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-mystic-purple/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/10 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Title */}
            <div className="mb-8 animate-slide-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm text-primary">融合传统智慧的智能测算系统</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="gold-text glow-text">天机阁</span>
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground mb-4">
                探索命运密码，洞见人生轨迹
              </p>

              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                基于八字命理、紫微斗数、姻缘测算等传统术数，结合现代心理学，
                为你呈现全方位的运势分析与人生指导
              </p>
            </div>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
              <Button
                variant="gold"
                size="xl"
                onClick={onStart}
                className="group animate-pulse-glow"
              >
                <span>开始运势测算</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>

              <div className="text-sm text-muted-foreground">
                约需 5 分钟 · 20 道精选问题
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gold-text mb-2">20+</div>
                <div className="text-sm text-muted-foreground">专业问题</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gold-text mb-2">5</div>
                <div className="text-sm text-muted-foreground">维度分析</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gold-text mb-2">100%</div>
                <div className="text-sm text-muted-foreground">免费测算</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gold-text">五大维度</span>全面解析
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              从性格、情感、事业、健康到精神层面，为你提供立体化的运势分析
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="glass-card hover:shadow-glow transition-all duration-300 hover:-translate-y-2 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              测算<span className="gold-text">流程</span>
            </h2>
            <p className="text-muted-foreground">简单三步，洞见未来</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: '01', title: '回答问题', desc: '完成20道精心设计的选择题' },
              { step: '02', title: '智能分析', desc: '基于传统命理学算法深度解析' },
              { step: '03', title: '获取报告', desc: '查看详细运势分析与建议' },
            ].map((item, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-glow">
                  <span className="text-2xl font-bold text-white">{item.step}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              用户<span className="gold-text">反馈</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { name: '小李', content: '分析得很准确，特别是性格部分，让我更了解自己了！', rating: 5 },
              { name: '王女士', content: '感情运势的解读给了我很多启发，正在按照建议调整心态。', rating: 5 },
              { name: '张先生', content: '事业建议很中肯，帮我理清了职业发展方向。', rating: 5 },
            ].map((testimonial, index) => (
              <Card key={index} className="glass-card">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.content}"</p>
                  <div className="font-semibold">{testimonial.name}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center glass-card rounded-2xl p-12 mystic-gradient-border">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              准备好探索你的<span className="gold-text">命运密码</span>了吗？
            </h2>
            <p className="text-muted-foreground mb-8">
              只需5分钟，开启你的运势探索之旅
            </p>
            <Button variant="gold" size="xl" onClick={onStart} className="animate-pulse-glow">
              <span>立即开始测算</span>
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
