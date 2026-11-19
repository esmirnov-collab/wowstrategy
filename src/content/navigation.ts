import {
  BarChart3,
  Boxes,
  BrainCircuit,
  CalendarRange,
  Database,
  FileStack,
  Gauge,
  GitBranch,
  Handshake,
  Home,
  Layers3,
  Network,
  ShieldCheck,
} from "lucide-react";

export const navigation = [
  { href: "/", label: "Стратегия", icon: Home, short: "01" },
  { href: "/economics", label: "Экономика", icon: BarChart3, short: "02" },
  { href: "/metric-tree", label: "Дерево метрик", icon: GitBranch, short: "03" },
  { href: "/direct", label: "Self-service", icon: Gauge, short: "04" },
  { href: "/agencies", label: "Агентства", icon: Handshake, short: "05" },
  { href: "/ugc-platform", label: "UGC на платформе", icon: Layers3, short: "06" },
  { href: "/supply", label: "Supply и соцсети", icon: Network, short: "07" },
  { href: "/data", label: "Данные", icon: Database, short: "08" },
  { href: "/commercial-models", label: "Модели оплаты", icon: FileStack, short: "09" },
  { href: "/roadmap", label: "Квартальный план", icon: CalendarRange, short: "10" },
  { href: "/governance", label: "Управление", icon: ShieldCheck, short: "11" },
  { href: "/appendix", label: "Приложения", icon: Boxes, short: "12" },
];

export const strategyMeta = {
  version: "v0.1 · рабочая версия",
  date: "19 ноября 2026",
  title: "WOWBlogger Platform 2027",
  subtitle: "Продуктовая стратегия, unit-экономика и финансовые пороги",
  aiLabel: "Данные → правила → модели → помощник",
  icon: BrainCircuit,
};
