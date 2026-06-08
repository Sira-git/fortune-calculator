import { questions } from './questions';

export interface Answer {
  questionId: number;
  value: number;
}

export interface FortuneResult {
  overall: number;
  personality: {
    score: number;
    type: string;
    description: string;
    strengths: string[];
    weaknesses: string[];
  };
  emotion: {
    score: number;
    type: string;
    description: string;
    loveFortune: string;
    marriageOutlook: string;
    advice: string;
  };
  career: {
    score: number;
    type: string;
    description: string;
    wealthLuck: string;
    careerAdvice: string;
  };
  health: {
    score: number;
    status: string;
    description: string;
    recommendations: string[];
  };
  spiritual: {
    score: number;
    level: string;
    description: string;
    guidance: string;
  };
  yearlyFortune: {
    year: number;
    overall: string;
    highlights: string[];
    cautions: string[];
  };
  luckyElements: {
    colors: string[];
    numbers: number[];
    directions: string[];
    days: string[];
  };
}

// 基于答案计算各维度得分
function calculateCategoryScore(answers: Answer[], category: string): number {
  const categoryQuestions = questions.filter(q => q.category === category);
  const categoryAnswers = answers.filter(a =>
    categoryQuestions.some(q => q.id === a.questionId)
  );

  if (categoryAnswers.length === 0) return 50;

  const totalScore = categoryAnswers.reduce((sum, answer) => sum + answer.value, 0);
  const maxScore = categoryAnswers.length * 4;
  const percentage = (totalScore / maxScore) * 100;

  // 转换为 0-100 的分数，加入一些随机性使结果更自然
  const baseScore = Math.round(percentage);
  const variation = Math.floor(Math.random() * 10) - 5; // ±5 的随机波动
  return Math.min(100, Math.max(0, baseScore + variation));
}

// 性格分析
function analyzePersonality(score: number, answers: Answer[]) {
  const types = [
    {
      range: [0, 30],
      type: '内敛深沉型',
      description: '你如同深潭静水，表面平静但内心深邃。善于思考，洞察力强，但有时过于谨慎而错失良机。',
      strengths: ['深思熟虑', '洞察力强', '稳重可靠'],
      weaknesses: ['过度谨慎', '决策缓慢', '不善表达'],
    },
    {
      range: [31, 50],
      type: '温和平衡型',
      description: '你如春风拂面，温和而不失力量。能在理性与感性之间找到平衡，适应能力强。',
      strengths: ['平衡和谐', '适应力强', '善解人意'],
      weaknesses: ['优柔寡断', '缺乏主见', '容易妥协'],
    },
    {
      range: [51, 70],
      type: '积极进取型',
      description: '你如朝阳初升，充满活力与希望。目标明确，行动力强，是天然的领导者。',
      strengths: ['目标明确', '执行力强', '领导才能'],
      weaknesses: ['急躁冒进', '忽视细节', '压力过大'],
    },
    {
      range: [71, 100],
      type: '果敢决断型',
      description: '你如利剑出鞘，锐不可当。决策果断，敢于冒险，具有开创精神。',
      strengths: ['果断决策', '勇于挑战', '创新思维'],
      weaknesses: ['过于强势', '忽略他人感受', '风险过高'],
    },
  ];

  const matchedType = types.find(t => score >= t.range[0] && score <= t.range[1]) || types[1];

  return {
    score,
    type: matchedType.type,
    description: matchedType.description,
    strengths: matchedType.strengths,
    weaknesses: matchedType.weaknesses,
  };
}

// 情感姻缘分析
function analyzeEmotion(score: number, answers: Answer[]) {
  const analyses = [
    {
      range: [0, 30],
      type: '桃花待放',
      description: '你的感情运势如同含苞待放的花蕾，需要耐心等待合适的时机。目前不宜急于求成，应先完善自我。',
      loveFortune: '近期桃花运平平，正缘尚未显现。建议多参与社交活动，扩大交际圈。',
      marriageOutlook: '婚姻缘分需待时日，预计在未来2-3年内会遇到合适对象。',
      advice: '提升自身魅力，培养兴趣爱好，保持开放心态，缘分自会到来。',
    },
    {
      range: [31, 50],
      type: '细水长流',
      description: '你的感情如涓涓细流，平稳而持久。虽无轰轰烈烈，但能细水长流，适合长久相伴。',
      loveFortune: '感情运势稳定，已有伴侣者关系和睦，单身者有望通过朋友介绍认识对象。',
      marriageOutlook: '婚姻基础稳固，适合建立家庭。建议在1-2年内考虑婚嫁事宜。',
      advice: '珍惜眼前人，用心经营感情，避免因为平淡而产生倦怠。',
    },
    {
      range: [51, 70],
      type: '情投意合',
      description: '你的感情运势旺盛，容易遇到志同道合的伴侣。双方能够相互理解，共同成长。',
      loveFortune: '桃花运旺盛，有机会遇到心仪对象。已有伴侣者感情升温，关系更加亲密。',
      marriageOutlook: '婚姻运势良好，是结婚的好时机。预计在半年到一年内可步入婚姻殿堂。',
      advice: '把握机会，勇敢表达爱意。同时注意沟通方式，避免因小事产生误会。',
    },
    {
      range: [71, 100],
      type: '天作之合',
      description: '你的感情运势极佳，有望遇到命中注定的另一半。这段关系充满激情与浪漫，令人羡慕。',
      loveFortune: '桃花盛开，追求者众多。正缘即将出现或已经在你身边，请细心留意。',
      marriageOutlook: '婚姻运势极佳，是天赐良缘。近期即可考虑订婚或结婚事宜。',
      advice: '珍惜这份难得的缘分，但同时保持理性，不要被爱情冲昏头脑。',
    },
  ];

  const matchedAnalysis = analyses.find(a => score >= a.range[0] && score <= a.range[1]) || analyses[1];

  return {
    score,
    type: matchedAnalysis.type,
    description: matchedAnalysis.description,
    loveFortune: matchedAnalysis.loveFortune,
    marriageOutlook: matchedAnalysis.marriageOutlook,
    advice: matchedAnalysis.advice,
  };
}

// 事业财运分析
function analyzeCareer(score: number, answers: Answer[]) {
  const analyses = [
    {
      range: [0, 30],
      type: '蓄势待发',
      description: '你的事业运势处于积累期，如同种子在土壤中孕育。此时应沉下心来学习技能，为未来爆发做准备。',
      wealthLuck: '财运平稳，不宜进行高风险投资。建议以储蓄和学习为主，积累资本。',
      careerAdvice: '专注能力提升，寻找导师指点，建立人脉网络。预计6-12个月后会有转机。',
    },
    {
      range: [31, 50],
      type: '稳步上升',
      description: '你的事业如登山般稳步前行，虽然速度不快，但每一步都扎实可靠。',
      wealthLuck: '财运稳中有升，收入逐渐增加。适合进行中长期投资，回报可期。',
      careerAdvice: '保持当前节奏，争取晋升机会。可考虑考取专业证书，提升竞争力。',
    },
    {
      range: [51, 70],
      type: '蒸蒸日上',
      description: '你的事业运势旺盛， opportunities 不断涌现。此时应大胆把握，积极争取。',
      wealthLuck: '财运亨通，有意外之财的可能。可适当增加投资比例，但需注意风险控制。',
      careerAdvice: '抓住机遇，勇于承担更大责任。可考虑创业或跳槽到更好的平台。',
    },
    {
      range: [71, 100],
      type: '飞黄腾达',
      description: '你的事业运势达到巅峰，如同鲲鹏展翅，扶摇直上九万里。这是大展拳脚的最佳时机。',
      wealthLuck: '财源广进，投资收益丰厚。可进行多元化资产配置，实现财富快速增长。',
      careerAdvice: '大胆扩张，开拓新领域。可考虑创业、投资或担任更高职位。注意不要贪多求全。',
    },
  ];

  const matchedAnalysis = analyses.find(a => score >= a.range[0] && score <= a.range[1]) || analyses[1];

  return {
    score,
    type: matchedAnalysis.type,
    description: matchedAnalysis.description,
    wealthLuck: matchedAnalysis.wealthLuck,
    careerAdvice: matchedAnalysis.careerAdvice,
  };
}

// 健康分析
function analyzeHealth(score: number, answers: Answer[]) {
  const analyses = [
    {
      range: [0, 30],
      status: '需要关注',
      description: '你的健康状况需要引起重视。可能存在作息不规律、压力过大等问题，建议及时调整生活方式。',
      recommendations: [
        '建立规律作息，保证每天7-8小时睡眠',
        '每周至少运动3次，每次30分钟以上',
        '减少熬夜和垃圾食品摄入',
        '学会压力管理，可尝试冥想或瑜伽',
        '定期体检，及时发现潜在问题',
      ],
    },
    {
      range: [31, 50],
      status: '基本良好',
      description: '你的健康状况总体尚可，但存在一些需要注意的地方。保持良好的生活习惯是关键。',
      recommendations: [
        '保持当前良好的生活习惯',
        '适当增加运动量，增强体质',
        '注意饮食均衡，多吃蔬果',
        '工作间隙适当休息，避免久坐',
        '每年进行一次全面体检',
      ],
    },
    {
      range: [51, 70],
      status: '状态不错',
      description: '你的健康状况良好，精力充沛。继续保持当前的生活方式，可适当加强锻炼。',
      recommendations: [
        '坚持规律运动和作息',
        '尝试新的运动项目，增加趣味性',
        '注重营养搭配，补充必要营养素',
        '保持积极乐观的心态',
        '可参加马拉松等挑战性活动',
      ],
    },
    {
      range: [71, 100],
      status: '活力满满',
      description: '你的健康状况极佳，身心状态都处于最佳水平。这是难得的福分，请好好珍惜。',
      recommendations: [
        '继续保持优秀的生活习惯',
        '可挑战更高强度的运动',
        '帮助他人建立健康生活方式',
        '探索极限运动，释放潜能',
        '成为健康生活的榜样',
      ],
    },
  ];

  const matchedAnalysis = analyses.find(a => score >= a.range[0] && score <= a.range[1]) || analyses[1];

  return {
    score,
    status: matchedAnalysis.status,
    description: matchedAnalysis.description,
    recommendations: matchedAnalysis.recommendations,
  };
}

// 精神灵性分析
function analyzeSpiritual(score: number, answers: Answer[]) {
  const analyses = [
    {
      range: [0, 30],
      level: '初入玄门',
      description: '你对命理玄学尚处于探索阶段，保持开放的心态会让你收获更多智慧。',
      guidance: '建议多阅读传统文化经典，了解命理学的基本原理。但不要迷信，保持理性思考。',
    },
    {
      range: [31, 50],
      level: '渐入佳境',
      description: '你对命运和玄学有一定了解，能够理性看待命理分析，将其作为人生参考。',
      guidance: '继续深入学习，可研究八字、紫微等传统术数。记住：命理是参考，选择在自己。',
    },
    {
      range: [51, 70],
      level: '心领神会',
      description: '你对命理玄学有较深的理解，能够领悟其中的智慧，并运用于生活。',
      guidance: '可以尝试为他人解读命理，教学相长。同时修心养性，提升内在修为。',
    },
    {
      range: [71, 100],
      level: '悟道通达',
      description: '你对命运之道有深刻的领悟，达到了较高的精神境界。能够看透事物本质，超然物外。',
      guidance: '已达到较高境界，可深入研究更高深的命理学问。同时帮助他人解惑，积德行善。',
    },
  ];

  const matchedAnalysis = analyses.find(a => score >= a.range[0] && score <= a.range[1]) || analyses[1];

  return {
    score,
    level: matchedAnalysis.level,
    description: matchedAnalysis.description,
    guidance: matchedAnalysis.guidance,
  };
}

// 生成流年运势
function generateYearlyFortune(overallScore: number) {
  const currentYear = new Date().getFullYear();

  const fortunes = [
    {
      range: [0, 30],
      overall: '蛰伏蓄力之年',
      highlights: [
        '适合学习和自我提升',
        '建立良好的人际关系',
        '为未来发展打下基础',
      ],
      cautions: [
        '不宜冒进和投资',
        '注意身体健康',
        '避免与人发生冲突',
      ],
    },
    {
      range: [31, 50],
      overall: '平稳发展之年',
      highlights: [
        '事业稳步前进',
        '感情生活和谐',
        '财务状况稳定',
      ],
      cautions: [
        '避免安于现状',
        '注意把握机会',
        '保持学习热情',
      ],
    },
    {
      range: [51, 70],
      overall: '机遇频现之年',
      highlights: [
        '事业发展迅速',
        '有贵人相助',
        '财运亨通',
      ],
      cautions: [
        '不要贪多求全',
        '注意劳逸结合',
        '谨慎处理感情问题',
      ],
    },
    {
      range: [71, 100],
      overall: '腾飞突破之年',
      highlights: [
        '事业重大突破',
        '财运极佳',
        '感情美满',
        '贵人运旺盛',
      ],
      cautions: [
        '保持谦逊低调',
        '注意风险控制',
        '珍惜眼前人和事',
      ],
    },
  ];

  const matchedFortune = fortunes.find(f => overallScore >= f.range[0] && overallScore <= f.range[1]) || fortunes[1];

  return {
    year: currentYear,
    overall: matchedFortune.overall,
    highlights: matchedFortune.highlights,
    cautions: matchedFortune.cautions,
  };
}

// 生成幸运元素
function generateLuckyElements(answers: Answer[]): FortuneResult['luckyElements'] {
  // 基于答案生成伪随机的幸运元素
  const seed = answers.reduce((sum, a) => sum + a.value * a.questionId, 0);

  const colors = ['紫色', '金色', '蓝色', '粉色', '绿色', '红色', '白色', '黑色'];
  const directions = ['东方', '南方', '西方', '北方', '东南', '西南', '东北', '西北'];
  const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

  const colorIndex = seed % colors.length;
  const directionIndex = (seed + 3) % directions.length;
  const dayIndex = (seed + 7) % days.length;

  return {
    colors: [colors[colorIndex], colors[(colorIndex + 2) % colors.length]],
    numbers: [(seed % 9) + 1, ((seed + 5) % 9) + 1, ((seed + 8) % 9) + 1],
    directions: [directions[directionIndex], directions[(directionIndex + 3) % directions.length]],
    days: [days[dayIndex], days[(dayIndex + 2) % days.length]],
  };
}

// 主计算函数
export function calculateFortune(answers: Answer[]): FortuneResult {
  // 计算各维度得分
  const personalityScore = calculateCategoryScore(answers, 'personality');
  const emotionScore = calculateCategoryScore(answers, 'emotion');
  const careerScore = calculateCategoryScore(answers, 'career');
  const healthScore = calculateCategoryScore(answers, 'health');
  const spiritualScore = calculateCategoryScore(answers, 'spiritual');

  // 计算总体得分（加权平均）
  const overall = Math.round(
    personalityScore * 0.2 +
    emotionScore * 0.25 +
    careerScore * 0.25 +
    healthScore * 0.15 +
    spiritualScore * 0.15
  );

  // 生成各维度分析
  const personality = analyzePersonality(personalityScore, answers);
  const emotion = analyzeEmotion(emotionScore, answers);
  const career = analyzeCareer(careerScore, answers);
  const health = analyzeHealth(healthScore, answers);
  const spiritual = analyzeSpiritual(spiritualScore, answers);

  // 生成年运势
  const yearlyFortune = generateYearlyFortune(overall);

  // 生成幸运元素
  const luckyElements = generateLuckyElements(answers);

  return {
    overall,
    personality,
    emotion,
    career,
    health,
    spiritual,
    yearlyFortune,
    luckyElements,
  };
}
