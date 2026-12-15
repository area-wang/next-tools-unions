import { Layers, Grid3X3, Lightbulb, Zap, Brain, AudioLines, Wind, GraduationCap, TrendingUp, CalendarDays, CandlestickChart, Percent, Landmark, HandCoins, Wallet, House, PaintRoller, ChartNoAxesCombined, LayoutGrid, Coins, Coffee, Sprout, HeartPulse } from "lucide-react";

export const categories = [
  { name: "全部工具", icon: LayoutGrid },
  { name: "财务", icon: Coins },
  { name: "金融与投资", icon: TrendingUp },
  { name: "生活", icon: Coffee },
  { name: "成长", icon: Sprout },
  { name: "健康", icon: HeartPulse },
] as const;

type Category = Exclude<typeof categories[number]["name"], "全部工具">;
export const tools = [
  { href: "/salary", name: "工资计算器", category: "财务", icon: Wallet, color: "blue", description: "估算税后工资、五险一金和年终奖。", keywords: "个税 薪资 公积金 社保" },
  { href: "/mortgage", name: "房贷计算器", category: "财务", icon: House, color: "orange", description: "对比两种还款方式，算清月供和总利息。", keywords: "贷款 等额本息 等额本金 买房" },
  { href: "/renovation", name: "装修预算计算器", category: "生活", icon: PaintRoller, color: "purple", description: "汇总硬装、家具和家电费用，预留备用金。", keywords: "新房 软装 家居" },
  { href: "/freedom", name: "财务自由计算器", category: "财务", icon: ChartNoAxesCombined, color: "green", description: "根据日常支出和储蓄，估算目标资产和年限。", keywords: "FIRE 退休 投资 理财" },
  { href: "/education", name: "孩子教育成本预算", category: "成长", icon: GraduationCap, color: "purple", description: "分阶段估算从幼儿园到大学的教育支出。", keywords: "子女 育儿 养娃 学费 教育金" },
  { href: "/focus", name: "前额叶训练", category: "健康", icon: Brain, color: "purple", description: "找出中间箭头的方向，练习专注与抗干扰。", keywords: "注意力 抑制控制 执行功能 认知 flanker" },
  { href: "/concentration", name: "专注力训练", category: "健康", icon: Grid3X3, color: "blue", description: "在随机舒尔特方格里按顺序点数，记录用时和误点。", keywords: "注意力 集中力 视觉搜索 数字方格 Schulte" },
  { href: "/memory", name: "记忆力训练", category: "健康", icon: Layers, color: "green", description: "记数字、图形或位置，分级练习并回顾成绩。", keywords: "数字记忆 图形记忆 位置记忆 短时记忆 空间记忆 记忆力测试" },
  { href: "/thinking", name: "思维训练", category: "健康", icon: Lightbulb, color: "purple", description: "从数列中找规律，逐题查看推理过程。", keywords: "逻辑推理 数学 数字 找规律 思考" },
  { href: "/reaction", name: "反应力训练", category: "健康", icon: Zap, color: "orange", description: "等待随机信号，测一测五次点击的反应时间。", keywords: "反应速度 手眼协调 反应测试 敏捷 毫秒" },
  { href: "/vagus", name: "迷走神经训练", category: "健康", icon: AudioLines, color: "green", description: "配合轻柔哼鸣与自然呼气，做一次放松练习。", keywords: "放松 哼唱 呼吸 减压" },
  { href: "/breathing", name: "呼吸训练", category: "健康", icon: Wind, color: "blue", description: "跟随呼吸圆环，以舒适的节奏缓慢吸气、呼气。", keywords: "腹式呼吸 正念 节奏 冥想 放松" },
  { href: "/compound", name: "复利计算器", category: "金融与投资", icon: TrendingUp, color: "green", description: "对比按年和按月计息的本息增长。", keywords: "利滚利 理财" },
  { href: "/fund", name: "基金定投计算器", category: "金融与投资", icon: CalendarDays, color: "blue", description: "估算长期定投的本金、收益和期末资产。", keywords: "月投 指数基金 ETF" },
  { href: "/stock", name: "股票持仓成本计算器", category: "金融与投资", icon: CandlestickChart, color: "orange", description: "计算加仓后的每股成本和浮动盈亏。", keywords: "补仓 均价 股票" },
  { href: "/returns", name: "投资收益率计算器", category: "金融与投资", icon: Percent, color: "purple", description: "计入分红和费用，换算持有期与年化收益率。", keywords: "回报率 ROI" },
  { href: "/deposit", name: "存款利息计算器", category: "金融与投资", icon: Landmark, color: "green", description: "按存期和年利率估算到期本息。", keywords: "银行 定期 储蓄" },
  { href: "/prepayment", name: "提前还贷计算器", category: "金融与投资", icon: HandCoins, color: "blue", description: "对比缩短期限和降低月供能节省多少利息。", keywords: "房贷 贷款 提前还款" },
] satisfies {href: string; name: string; category: Category; icon: typeof Wallet; color: string; description: string; keywords: string}[];
