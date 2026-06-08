// 运势测算问题库 - 融合八字、姻缘、紫微斗数等传统命理学
export interface Question {
  id: number;
  category: 'personality' | 'emotion' | 'career' | 'health' | 'spiritual';
  question: string;
  options: Array<{
    value: number;
    label: string;
    description?: string;
  }>;
}

export const questions: Question[] = [
  // 性格特质类 (1-5)
  {
    id: 1,
    category: 'personality',
    question: '面对重大决策时，你通常如何行动？',
    options: [
      { value: 1, label: '深思熟虑，权衡利弊', description: '谨慎理性型' },
      { value: 2, label: '相信直觉，跟随内心', description: '直觉感性型' },
      { value: 3, label: '咨询他人意见后决定', description: '依赖参考型' },
      { value: 4, label: '果断行动，边做边调整', description: '行动派型' },
    ],
  },
  {
    id: 2,
    category: 'personality',
    question: '在社交场合中，你的表现更接近？',
    options: [
      { value: 1, label: '活跃气氛的中心人物', description: '外向主导型' },
      { value: 2, label: '安静观察的倾听者', description: '内向观察型' },
      { value: 3, label: '选择性参与感兴趣的话题', description: '选择社交型' },
      { value: 4, label: '根据场合调整自己的角色', description: '适应变通型' },
    ],
  },
  {
    id: 3,
    category: 'personality',
    question: '当遇到挫折时，你的第一反应是？',
    options: [
      { value: 1, label: '分析原因，寻找解决方案', description: '问题解决型' },
      { value: 2, label: '寻求情感支持和安慰', description: '情感需求型' },
      { value: 3, label: '暂时逃避，给自己空间', description: '回避缓冲型' },
      { value: 4, label: '接受现实，调整心态继续前行', description: '接纳成长型' },
    ],
  },
  {
    id: 4,
    category: 'personality',
    question: '你对未来规划的态度是？',
    options: [
      { value: 1, label: '详细规划每一步', description: '计划导向型' },
      { value: 2, label: '有大致方向，灵活调整', description: '灵活应变型' },
      { value: 3, label: '活在当下，顺其自然', description: '随遇而安型' },
      { value: 4, label: '走一步看一步，相信命运安排', description: '命运信仰型' },
    ],
  },
  {
    id: 5,
    category: 'personality',
    question: '你最看重的人生价值是？',
    options: [
      { value: 1, label: '事业成就与社会地位', description: '成就导向型' },
      { value: 2, label: '家庭和睦与亲密关系', description: '关系导向型' },
      { value: 3, label: '个人成长与精神追求', description: '成长导向型' },
      { value: 4, label: '自由独立与生活品质', description: '自由导向型' },
    ],
  },

  // 情感姻缘类 (6-10)
  {
    id: 6,
    category: 'emotion',
    question: '在感情关系中，你更倾向于？',
    options: [
      { value: 1, label: '主动表达爱意和关怀', description: '主动付出型' },
      { value: 2, label: '等待对方先示好', description: '被动接受型' },
      { value: 3, label: '平等互动，相互付出', description: '平衡互惠型' },
      { value: 4, label: '保持独立，适度距离', description: '独立自主型' },
    ],
  },
  {
    id: 7,
    category: 'emotion',
    question: '你认为理想的伴侣应该具备的特质是？',
    options: [
      { value: 1, label: '成熟稳重，有责任感', description: '稳定可靠型' },
      { value: 2, label: '幽默风趣，生活有趣', description: '快乐陪伴型' },
      { value: 3, label: '温柔体贴，善解人意', description: '温暖治愈型' },
      { value: 4, label: '志同道合，灵魂契合', description: '精神共鸣型' },
    ],
  },
  {
    id: 8,
    category: 'emotion',
    question: '面对感情冲突时，你通常会？',
    options: [
      { value: 1, label: '冷静沟通，理性解决', description: '理性沟通型' },
      { value: 2, label: '情绪激动，需要时间冷静', description: '情绪波动型' },
      { value: 3, label: '主动道歉，缓和关系', description: '妥协包容型' },
      { value: 4, label: '坚持立场，等待对方让步', description: '原则坚定型' },
    ],
  },
  {
    id: 9,
    category: 'emotion',
    question: '你对婚姻的看法是？',
    options: [
      { value: 1, label: '人生的必经阶段', description: '传统观念型' },
      { value: 2, label: '爱情的升华和承诺', description: '浪漫理想型' },
      { value: 3, label: '可选项，非必须', description: '开放选择型' },
      { value: 4, label: '两个人共同成长的伙伴关系', description: '伙伴合作型' },
    ],
  },
  {
    id: 10,
    category: 'emotion',
    question: '你在感情中最害怕的是？',
    options: [
      { value: 1, label: '被背叛和欺骗', description: '信任敏感型' },
      { value: 2, label: '失去自我和自由', description: '独立恐惧型' },
      { value: 3, label: '孤独终老', description: '孤独焦虑型' },
      { value: 4, label: '付出得不到回应', description: '回报期待型' },
    ],
  },

  // 事业财运类 (11-15)
  {
    id: 11,
    category: 'career',
    question: '你理想的工作状态是？',
    options: [
      { value: 1, label: '高薪高压，快速晋升', description: '进取挑战型' },
      { value: 2, label: '稳定安逸，工作生活平衡', description: '稳定平衡型' },
      { value: 3, label: '创意自由，发挥才华', description: '创意表达型' },
      { value: 4, label: '有意义感，帮助他人', description: '使命驱动型' },
    ],
  },
  {
    id: 12,
    category: 'career',
    question: '面对职业选择时，你最看重的是？',
    options: [
      { value: 1, label: '薪资收入和福利待遇', description: '物质导向型' },
      { value: 2, label: '发展空间和学习机会', description: '成长导向型' },
      { value: 3, label: '工作环境和团队氛围', description: '环境导向型' },
      { value: 4, label: '行业前景和社会价值', description: '价值导向型' },
    ],
  },
  {
    id: 13,
    category: 'career',
    question: '你的理财风格更接近？',
    options: [
      { value: 1, label: '保守储蓄，稳健投资', description: '保守稳健型' },
      { value: 2, label: '积极进取，高风险高收益', description: '激进投资型' },
      { value: 3, label: '量入为出，适度消费', description: '平衡消费型' },
      { value: 4, label: '不太关注，随缘而定', description: '随性理财型' },
    ],
  },
  {
    id: 14,
    category: 'career',
    question: '你如何看待竞争？',
    options: [
      { value: 1, label: '享受竞争，力争上游', description: '竞争驱动型' },
      { value: 2, label: '合作共赢，避免恶性竞争', description: '合作导向型' },
      { value: 3, label: '适度竞争，保持平常心', description: '平衡应对型' },
      { value: 4, label: '不喜欢竞争，追求和谐', description: '和平主义型' },
    ],
  },
  {
    id: 15,
    category: 'career',
    question: '你对创业的态度是？',
    options: [
      { value: 1, label: '充满热情，渴望尝试', description: '创业向往型' },
      { value: 2, label: '谨慎观望，风险太大', description: '风险规避型' },
      { value: 3, label: '有条件会考虑', description: '条件依赖型' },
      { value: 4, label: '更适合稳定工作', description: '稳定偏好型' },
    ],
  },

  // 健康生活方式类 (16-18)
  {
    id: 16,
    category: 'health',
    question: '你的生活习惯更接近？',
    options: [
      { value: 1, label: '规律作息，注重养生', description: '自律养生型' },
      { value: 2, label: '偶尔熬夜，但会补觉', description: '弹性调节型' },
      { value: 3, label: '随性而为，不太在意', description: '随性生活型' },
      { value: 4, label: '工作压力大，作息不规律', description: '压力影响型' },
    ],
  },
  {
    id: 17,
    category: 'health',
    question: '你缓解压力的方式是？',
    options: [
      { value: 1, label: '运动健身，释放能量', description: '运动减压型' },
      { value: 2, label: '冥想静心，内观自省', description: '冥想放松型' },
      { value: 3, label: '娱乐消遣，转移注意力', description: '娱乐分散型' },
      { value: 4, label: '倾诉交流，寻求支持', description: '社交支持型' },
    ],
  },
  {
    id: 18,
    category: 'health',
    question: '你对身体健康的关注程度是？',
    options: [
      { value: 1, label: '非常重视，定期体检', description: '高度重视型' },
      { value: 2, label: '比较关注，有问题才就医', description: '问题驱动型' },
      { value: 3, label: '一般关注，基本保养', description: '基础维护型' },
      { value: 4, label: '不太关注，年轻就是资本', description: '忽视健康型' },
    ],
  },

  // 精神灵性类 (19-20)
  {
    id: 19,
    category: 'spiritual',
    question: '你对命运和玄学的态度是？',
    options: [
      { value: 1, label: '深信不疑，经常研究', description: '深度信仰型' },
      { value: 2, label: '半信半疑，当作参考', description: '理性参考型' },
      { value: 3, label: '好奇探索，愿意了解', description: '开放探索型' },
      { value: 4, label: '科学理性，不太相信', description: '科学理性型' },
    ],
  },
  {
    id: 20,
    category: 'spiritual',
    question: '你人生最大的愿望是？',
    options: [
      { value: 1, label: '家庭幸福，亲人安康', description: '家庭圆满型' },
      { value: 2, label: '事业有成，实现价值', description: '事业成功型' },
      { value: 3, label: '财务自由，环游世界', description: '自由探索型' },
      { value: 4, label: '内心平静，精神富足', description: '心灵宁静型' },
    ],
  },
];

export const categories = {
  personality: { name: '性格特质', color: 'mystic-purple' },
  emotion: { name: '情感姻缘', color: 'mystic-pink' },
  career: { name: '事业财运', color: 'gold' },
  health: { name: '健康生活', color: 'mystic-blue' },
  spiritual: { name: '精神灵性', color: 'primary' },
};
