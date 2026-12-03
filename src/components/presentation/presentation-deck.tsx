"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  BriefcaseBusiness,
  Check,
  Database,
  Expand,
  Flag,
  Gauge,
  List,
  MessageSquareText,
  Presentation,
  RefreshCw,
  ShieldCheck,
  UsersRound,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { EvidenceBadge } from "@/components/strategy/evidence-badge";
import { Button } from "@/components/ui/button";
import { evidenceRegistry } from "@/content/evidence-registry";
import { financialThresholds } from "@/content/finance";
import { presentationNotes } from "@/content/presentation-notes";
import { presentationSlides } from "@/content/presentation";
import { cn } from "@/lib/utils";

const accentClasses = {
  teal: "bg-[var(--wb-teal)] text-[var(--wb-navy)]",
  purple: "bg-[var(--wb-purple)] text-white",
  orange: "bg-[var(--wb-orange)] text-[var(--wb-navy)]",
};

const accentTextClasses = {
  teal: "text-[var(--wb-teal)]",
  purple: "text-[var(--wb-purple)]",
  orange: "text-[var(--wb-orange)]",
};

const activePresentationSlides = presentationSlides.filter((slide) => !slide.hidden);

export function PresentationDeck({ initialSlide = 1, initialScenario = "realistic" }: { initialSlide?: number; initialScenario?: FillRateScenario }) {
  const initialIndex = Math.min(Math.max(initialSlide - 1, 0), activePresentationSlides.length - 1);
  const [slideIndex, setSlideIndex] = useState(initialIndex);
  const [showAgenda, setShowAgenda] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const slide = activePresentationSlides[slideIndex];
  const note = presentationNotes.find((item) => item.slideId === slide.id);
  const sources = useMemo(
    () => evidenceRegistry.filter((record) => note?.sourceIds.includes(record.id)),
    [note]
  );
  const isFirst = slideIndex === 0;
  const isLast = slideIndex === activePresentationSlides.length - 1;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setSlideIndex((current) => Math.min(current + 1, activePresentationSlides.length - 1));
      if (event.key === "ArrowLeft") setSlideIndex((current) => Math.max(current - 1, 0));
      if (event.key.toLowerCase() === "f") document.documentElement.requestFullscreen?.();
      if (event.key.toLowerCase() === "m") { setShowAgenda((current) => !current); setShowNotes(false); }
      if (event.key.toLowerCase() === "n") { setShowNotes((current) => !current); setShowAgenda(false); }
      if (event.key === "Escape") {
        setShowAgenda(false);
        setShowNotes(false);
        if (document.fullscreenElement) document.exitFullscreen?.();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const selectSlide = (index: number) => {
    setSlideIndex(index);
    setShowAgenda(false);
    setShowNotes(false);
  };
  const requestFullScreen = () => document.documentElement.requestFullscreen?.();
  const toggleAgenda = () => { setShowAgenda((current) => !current); setShowNotes(false); };
  const toggleNotes = () => { setShowNotes((current) => !current); setShowAgenda(false); };

  return (
    <main className="min-h-screen bg-[var(--wb-navy)] px-3 py-3 text-white sm:px-6 sm:py-6 lg:px-10 lg:py-8">
      <div className="relative mx-auto flex min-h-[calc(100vh-1.5rem)] max-w-[1440px] flex-col overflow-hidden rounded-3xl border border-white/8 bg-[radial-gradient(circle_at_88%_6%,rgba(128,100,255,0.16),transparent_26%),radial-gradient(circle_at_8%_94%,rgba(54,213,197,0.1),transparent_25%),rgba(21,36,60,0.45)] p-5 sm:min-h-[calc(100vh-3rem)] sm:p-8 lg:p-10">
        <header className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl", accentClasses[slide.accent])}><Presentation className="size-5" /></span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">WOWBLOGGER</p>
              <p className="truncate text-xs text-[var(--wb-muted)]">Тактическое Q1-планирование · {String(slideIndex + 1).padStart(2, "0")} / {String(activePresentationSlides.length).padStart(2, "0")}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Button variant="ghost" size="icon" className="text-[var(--wb-muted)] hover:bg-white/5 hover:text-white md:hidden" onClick={toggleAgenda} aria-label="Маршрут" aria-expanded={showAgenda}><List className="size-4" /></Button>
            <Button variant="ghost" size="icon" className="text-[var(--wb-muted)] hover:bg-white/5 hover:text-white md:hidden" onClick={toggleNotes} aria-label="Заметки" aria-expanded={showNotes}><MessageSquareText className="size-4" /></Button>
            <Button variant="ghost" size="sm" className="hidden text-[var(--wb-muted)] hover:bg-white/5 hover:text-white md:inline-flex" onClick={toggleAgenda} aria-expanded={showAgenda}><List className="size-4" />Маршрут</Button>
            <Button variant="ghost" size="sm" className="hidden text-[var(--wb-muted)] hover:bg-white/5 hover:text-white md:inline-flex" onClick={toggleNotes} aria-expanded={showNotes}><MessageSquareText className="size-4" />Заметки</Button>
            <Button variant="ghost" size="icon" className="text-[var(--wb-muted)] hover:bg-white/5 hover:text-white" onClick={requestFullScreen} aria-label="Полный экран"><Expand className="size-4" /></Button>
            <Button variant="outline" className="hidden border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white sm:inline-flex" asChild><Link href="/"><X className="size-4" />Выйти</Link></Button>
          </div>
        </header>

        <div className="mt-6 h-1 overflow-hidden rounded-full bg-white/7">
          <div className={cn("h-full transition-all duration-300", slide.accent === "teal" ? "bg-[var(--wb-teal)]" : slide.accent === "purple" ? "bg-[var(--wb-purple)]" : "bg-[var(--wb-orange)]")} style={{ width: `${((slideIndex + 1) / activePresentationSlides.length) * 100}%` }} />
        </div>

        {showAgenda && <Agenda currentIndex={slideIndex} onSelect={selectSlide} />}
        {showNotes && <SpeakerNotes note={note} sources={sources} />}

        <section className="flex flex-1 flex-col justify-center py-8 lg:py-11" aria-live="polite">
          <div className="max-w-6xl">
            <p className={cn("text-xs font-semibold tracking-[0.16em] uppercase", accentTextClasses[slide.accent])}>{slide.kicker}</p>
            <h1 className="mt-4 max-w-6xl text-[28px] font-semibold tracking-[-0.055em] text-white sm:text-[34px] lg:text-[46px] lg:leading-[1.03]">{slide.title}</h1>
            <p className="mt-4 max-w-4xl text-base leading-7 text-[var(--wb-muted)] lg:text-lg lg:leading-8">{slide.statement}</p>
          </div>

          <SlideVisual slideId={slide.id} selectedScenario={initialScenario} />

          <Button className={cn("mt-7 w-fit", accentClasses[slide.accent])} asChild>
            <Link href={slide.href}>{slide.detailLabel}<ArrowRight className="size-4" /></Link>
          </Button>
        </section>

        <footer className="flex flex-col gap-4 border-t border-white/8 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--wb-muted)]">← / → - навигация · M - маршрут · N - заметки · F - полный экран · Esc - закрыть</p>
          <div className="flex gap-2">
            {isFirst ? <Button variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white" disabled><ArrowLeft className="size-4" />Назад</Button> : <Button variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white" asChild><Link href={`/present?slide=${slideIndex}`}><ArrowLeft className="size-4" />Назад</Link></Button>}
            {isLast ? <Button className={accentClasses[slide.accent]} disabled>Далее<ArrowRight className="size-4" /></Button> : <Button className={accentClasses[slide.accent]} asChild><Link href={`/present?slide=${slideIndex + 2}`}>Далее<ArrowRight className="size-4" /></Link></Button>}
          </div>
        </footer>
      </div>
    </main>
  );
}

type FillRateScenario = "tbu1" | "realistic" | "tbu2";

function SlideVisual({ slideId, selectedScenario }: { slideId: string; selectedScenario: FillRateScenario }) {
  switch (slideId) {
    case "choice": return <ChoiceVisual />;
    case "transition": return <TransitionVisual />;
    case "q1-step-2": return <DriverModelVisual />;
    case "platform": return <PlatformVisual />;
    case "segments": return <SegmentsVisual />;
    case "economics-architecture": return <EconomicsVisual />;
    case "readiness": return <ReadinessVisual />;
    case "drivers": return <DriversVisual />;
    case "initiatives": return <InitiativesVisual selectedScenario={selectedScenario} />;
    case "retention-detail": return <DriverDetailVisual driver="retention" />;
    case "first-deposit-detail": return <DriverDetailVisual driver="conversion" />;
    case "decisions": return <DecisionsVisual />;
    default: return null;
  }
}

function VisualShell({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mt-7 max-w-6xl rounded-2xl border border-white/8 bg-[rgba(10,18,32,0.32)] p-4 sm:p-5", className)}>{children}</div>;
}

function ChoiceVisual() {
  const layers = [
    { title: "Платформенное ядро", detail: "Спрос · Supply · транзакция · данные · доверие", tone: "border-[var(--wb-teal)]/30 bg-[var(--wb-teal)]/8" },
    { title: "Ролевые рабочие места", detail: "Заказчик · агентство · креатор", tone: "border-[var(--wb-purple)]/30 bg-[var(--wb-purple)]/8" },
    { title: "Сервисы вокруг кампании", detail: "Контент · тестирование · измерение · интеграции", tone: "border-[var(--wb-orange)]/30 bg-[var(--wb-orange)]/8" },
  ];
  return <VisualShell><div className="grid gap-3 lg:grid-cols-[0.9fr_1.1fr]"><div className="rounded-xl border border-white/8 bg-white/[0.025] p-4"><p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-teal)] uppercase">Граница Platform</p><p className="mt-3 text-lg font-medium leading-6 text-white">Полный цикл проходит в продукте и подключённых сервисах.</p><p className="mt-3 text-sm leading-6 text-[var(--wb-muted)]">Full Service и managed UGC не входят в Platform P&L. Сложность крупных клиентов закрывается продуктом, а не постоянным ручным ведением.</p></div><div className="space-y-2.5">{layers.map((layer, index) => <div key={layer.title} className={cn("flex items-center gap-4 rounded-xl border px-4 py-3", layer.tone)}><span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/10 font-mono text-xs text-white/80">0{index + 1}</span><div><p className="text-sm font-medium text-white">{layer.title}</p><p className="mt-0.5 text-sm text-white/70">{layer.detail}</p></div></div>)}</div></div></VisualShell>;
}

function TransitionVisual() {
  const scenarios = [
    {
      name: "ТБУ-1",
      description: "Достижимый и удерживаемый уровень исполнения.",
      q1: ["3,167", "0,494"],
      q4: ["8,100", "1,264"],
      tone: "border-white/12 bg-white/[0.025]",
      levers: [
        ["Fill Rate", ["59,0%", "61,0%", "64,0%", "67,0%", "70,0%"], [59, 61, 64, 67, 70], "2,921 / 0,456"],
        ["Retention / LT", ["1,51", "1,57", "1,71", "1,86", "2,0"], [1.51, 1.57, 1.71, 1.86, 2], "3,262 / 0,509"],
        ["CR 1-го депозита", ["14,3%", "17,1%", "21,2%", "25,2%", "29,9%"], [14.3, 17.1, 21.2, 25.2, 29.9], "5,153 / 0,804"],
      ],
    },
    {
      name: "Реалистичный",
      description: "Рабочая траектория к 14,9 млн ₽ GMV в месяц.",
      q1: ["4,018", "0,627"],
      q4: ["14,911", "2,326"],
      tone: "border-[var(--wb-teal)]/35 bg-[var(--wb-teal)]/8",
      levers: [
        ["Fill Rate", ["59,0%", "64,5%", "69,7%", "74,8%", "80,0%"], [59, 64.5, 69.7, 74.8, 80], "3,338 / 0,521"],
        ["Retention / LT", ["1,51", "1,70", "2,13", "2,57", "3,0"], [1.51, 1.7, 2.13, 2.57, 3], "4,893 / 0,763"],
        ["CR 1-го депозита", ["14,3%", "19,0%", "23,1%", "27,3%", "32,1%"], [14.3, 19, 23.1, 27.3, 32.1], "5,534 / 0,863"],
      ],
    },
    {
      name: "ТБУ-2",
      description: "Верхняя траектория; потребует более сильной системы.",
      q1: ["5,866", "0,915"],
      q4: ["29,690", "4,632"],
      tone: "border-[var(--wb-purple)]/35 bg-[var(--wb-purple)]/9",
      levers: [
        ["Fill Rate", ["59,0%", "68,0%", "73,6%", "79,3%", "85,0%"], [59, 68, 73.6, 79.3, 85], "3,547 / 0,553"],
        ["Retention / LT", ["1,51", "1,85", "2,63", "3,42", "4,2"], [1.51, 1.85, 2.63, 3.42, 4.2], "6,850 / 1,069"],
        ["CR 1-го депозита", ["14,3%", "24,2%", "30,2%", "36,2%", "43,0%"], [14.3, 24.2, 30.2, 36.2, 43], "7,407 / 1,155"],
      ],
    },
  ] as const;
  const quarters = ["4Q26", "1Q27", "2Q27", "3Q27", "4Q27"] as const;

  return <VisualShell className="max-w-6xl">
    <div className="grid gap-3 rounded-xl border border-[var(--wb-orange)]/25 bg-[var(--wb-orange)]/7 p-4 lg:grid-cols-[1.15fr_1fr]">
      <div><p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-orange)] uppercase">Единая стартовая точка · baseline 4Q26</p><p className="mt-2 text-xl font-semibold text-white">2,462 млн ₽ GMV · 0,384 млн ₽ CM / месяц</p></div>
      <div className="grid grid-cols-3 gap-2 text-center">{[["Fill Rate", "59,0%"], ["Retention / LT", "1,51"], ["CR 1-го депозита", "14,3%"]].map(([label, value]) => <div key={label} className="rounded-lg border border-white/10 bg-white/[0.035] px-2 py-2"><p className="text-[9px] leading-3 text-[var(--wb-muted)]">{label}</p><p className="mt-1 text-sm font-semibold text-white">{value}</p></div>)}</div>
    </div>

    <div className="mt-4 grid gap-3 lg:grid-cols-3">{scenarios.map((scenario, scenarioIndex) => <section key={scenario.name} className={cn("flex min-w-0 flex-col rounded-xl border p-4", scenario.tone)}>
      <div className="border-b border-white/8 pb-3"><div className="flex items-center gap-2"><span className="grid size-6 place-items-center rounded-md bg-white/10 text-[11px] font-semibold text-white">{scenarioIndex + 1}</span><p className="text-base font-semibold text-white">{scenario.name}</p></div><p className="mt-1 min-h-8 text-[11px] leading-4 text-[var(--wb-muted)]">{scenario.description}</p><div className="mt-3 grid grid-cols-2 gap-2"><div className="rounded-lg border border-white/10 bg-[rgba(10,18,32,0.25)] px-3 py-2"><p className="text-[9px] font-semibold tracking-[0.09em] text-[var(--wb-muted)] uppercase">1Q27 · выходной темп</p><p className="mt-1 text-sm font-semibold text-white">{scenario.q1[0]} <span className="font-normal text-[10px] text-[var(--wb-muted)]">GMV</span> <span className="text-[var(--wb-teal)]">/ {scenario.q1[1]} CM</span></p></div><div className="rounded-lg border border-[var(--wb-teal)]/25 bg-[var(--wb-teal)]/6 px-3 py-2"><p className="text-[9px] font-semibold tracking-[0.09em] text-[var(--wb-teal)] uppercase">4Q27 · годовая цель</p><p className="mt-1 text-sm font-semibold text-white">{scenario.q4[0]} <span className="font-normal text-[10px] text-[var(--wb-muted)]">GMV</span> <span className="text-[var(--wb-teal)]">/ {scenario.q4[1]} CM</span></p></div></div></div>
      <div className="mt-3 space-y-2">{scenario.levers.map(([lever, values, rawValues, isolated]) => <div key={lever} className="rounded-lg border border-white/8 bg-[rgba(10,18,32,0.22)] p-3"><div className="flex items-center justify-between gap-2"><p className="text-xs font-semibold text-white">{lever}</p><p className="text-[10px] text-[var(--wb-orange)]">отдельно: {isolated}</p></div><QuarterTrend quarters={quarters} values={values} rawValues={rawValues} /><p className="mt-2 border-t border-white/8 pt-2 text-[10px] leading-4 text-[var(--wb-muted)]">Линия — целевая траектория на конец квартала. Отдельно: GMV / CM, млн ₽ в месяц, если годовой цели достигает только этот рычаг.</p></div>)}</div>
    </section>)}</div>

    <p className="mt-3 text-[11px] leading-5 text-[var(--wb-muted)]">После 1Q27 значения 2Q–3Q — плановая интерполяция к годовой цели 4Q27 и будут перебазироваться по факту каждого квартала. Совместная цель не равна сумме карточек: драйверы перемножаются. CM рассчитан при фиксированной марже 15,6%.</p>
  </VisualShell>;
}

function QuarterTrend({ quarters, values, rawValues }: { quarters: readonly string[]; values: readonly string[]; rawValues: readonly number[] }) {
  const min = Math.min(...rawValues);
  const max = Math.max(...rawValues);
  const range = max - min || 1;
  const point = (value: number, index: number) => {
    const x = 12 + (index * 256) / Math.max(rawValues.length - 1, 1);
    const y = 43 - ((value - min) / range) * 32;
    return { x, y };
  };
  const points = rawValues.map(point);
  const path = points.map(({ x, y }) => `${x},${y}`).join(" ");

  return <div className="mt-2.5" aria-label={`Траектория от ${values[0]} до ${values[values.length - 1]}`}>
    <svg className="h-14 w-full" viewBox="0 0 280 56" preserveAspectRatio="none" role="img" aria-hidden="true">
      <line x1="12" x2="268" y1="43" y2="43" stroke="rgba(255,255,255,0.13)" strokeWidth="1" />
      <line x1="12" x2="268" y1="27" y2="27" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="2 3" />
      <polyline points={path} fill="none" stroke="var(--wb-teal)" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
      {points.map(({ x, y }, index) => <circle key={quarters[index]} cx={x} cy={y} r={index === 0 || index === points.length - 1 ? "3.4" : "2.5"} fill={index === 0 ? "white" : index === points.length - 1 ? "var(--wb-teal)" : "var(--wb-navy)"} stroke={index === 0 ? "white" : "var(--wb-teal)"} strokeWidth="1.3" />)}
    </svg>
    <div className="grid grid-cols-5 gap-0 text-center">{values.map((value, index) => <div key={quarters[index]}><p className="text-[9px] text-[var(--wb-muted)]">{quarters[index]}</p><p className={cn("mt-0.5 text-[11px] font-semibold", index === 0 ? "text-white" : index === values.length - 1 ? "text-[var(--wb-teal)]" : "text-white/85")}>{value}</p></div>)}</div>
  </div>;
}

function DriverModelVisual() {
  const scenarios = [
    { name: "ТБУ-1", gmv: "3,167", cm: "0,494", tone: "border-white/12 bg-white/[0.025]", drivers: [["Fill Rate", "59,0%", "61,0%", "+2,0 п.п."], ["Retention / LT", "1,51", "1,57", "+0,06"], ["CR 1-го депозита", "14,3%", "17,1%", "+2,8 п.п."]] },
    { name: "Реалистичный", gmv: "4,018", cm: "0,627", tone: "border-[var(--wb-teal)]/35 bg-[var(--wb-teal)]/8", drivers: [["Fill Rate", "59,0%", "64,5%", "+5,5 п.п."], ["Retention / LT", "1,51", "1,70", "+0,19"], ["CR 1-го депозита", "14,3%", "19,0%", "+4,7 п.п."]] },
    { name: "ТБУ-2", gmv: "5,866", cm: "0,915", tone: "border-[var(--wb-purple)]/35 bg-[var(--wb-purple)]/9", drivers: [["Fill Rate", "59,0%", "68,0%", "+9,0 п.п."], ["Retention / LT", "1,51", "1,85", "+0,34"], ["CR 1-го депозита", "14,3%", "24,2%", "+9,9 п.п."]] },
  ] as const;
  const genericDrivers = [
    {
      driver: "Retention / LT",
      baseline: "1,51",
      targets: ["1,57", "1,70", "1,85"],
      href: "/present?slide=4",
      components: [
        ["Первый published после депозита", "Нет отдельного baseline first deposit → first published за 30 дней.", "Надёжный путь первой кампании; событие first published ≤30 дней; совместная проверка с Fill Rate."],
        ["Closeout → следующий запуск", "После результата не зафиксирован единый следующий action и причина отсутствия следующей кампании.", "Минимальный closeout, видимый результат и следующий сценарий кампании; событие closeout → next campaign."],
        ["Непрерывная когортная цепочка", "Пропуск месяца завершает retention-цепочку; строгие RR2/RR3 не калиброваны на доступной детализации.", "Когортный dashboard по published; RR2/RR3 без пропуска. Реактивация после разрыва — отдельная воронка."],
      ],
    },
    {
      driver: "CR 1-го депозита",
      baseline: "14,3%",
      targets: ["17,1%", "19,0%", "24,2%"],
      href: "/present?slide=5",
      components: [
        ["Старт кампании и completion брифа", "Нет согласованного разреза drop-off: регистрация → campaign-ready → полный бриф.", "Guided first-campaign path; обязательные этапы и события completion по каждому шагу."],
        ["Релевантный Supply до оплаты", "Не измерено, находит ли новый клиент релевантный вариант до top-up и где теряет уверенность.", "Подбор до оплаты на структурированных данных; явные параметры пакета и релевантность Supply."],
        ["Старт платежа → успешный top-up", "Нет baseline по старту платежа, ошибкам и времени до successful top-up.", "События payment started / failed / successful; taxonomy ошибок; устранение подтверждённых технических барьеров."],
      ],
    },
  ] as const;
  const finalRows = [
    ["GMV, млн ₽ / мес.", "2,462", "3,167", "4,018", "5,866"],
    ["CM, млн ₽ / мес.", "0,384", "0,494", "0,627", "0,915"],
    ["Fill Rate", "59,0%", "61,0%", "64,5%", "68,0%"],
    ["Retention / LT", "1,51", "1,57", "1,70", "1,85"],
    ["CR 1-го депозита", "14,3%", "17,1%", "19,0%", "24,2%"],
  ] as const;

  return <VisualShell>
    <p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-teal)] uppercase">1. Q1 endpoint по сценариям · baseline 4Q26 → конец 1Q27</p>
    <div className="mt-3 grid gap-3 lg:grid-cols-3">{scenarios.map((scenario) => <section key={scenario.name} className={cn("rounded-xl border p-4", scenario.tone)}><div className="flex items-start justify-between gap-3"><div><p className="text-sm font-semibold text-white">{scenario.name}</p><p className="mt-1 text-[10px] text-[var(--wb-muted)]">GMV / CM, млн ₽ в месяц на конец 1Q27</p></div><p className="text-right text-sm font-semibold text-[var(--wb-teal)]">{scenario.gmv}<span className="text-[10px] font-normal text-white/60"> GMV</span><br/>{scenario.cm}<span className="text-[10px] font-normal text-white/60"> CM</span></p></div><div className="mt-3 space-y-2 border-t border-white/8 pt-3">{scenario.drivers.map(([driver, base, target, delta]) => <div key={driver} className="grid grid-cols-[1fr_auto] items-center gap-2"><div><p className="text-[11px] font-medium text-white">{driver}</p><p className="mt-0.5 text-[10px] text-[var(--wb-muted)]">4Q26 <span className="text-white/80">{base}</span> <span className="px-1 text-white/35">→</span> 1Q27 <span className="font-medium text-[var(--wb-teal)]">{target}</span></p></div><span className="rounded-full border border-[var(--wb-teal)]/20 bg-[var(--wb-teal)]/7 px-2 py-1 text-[10px] font-semibold text-[var(--wb-teal)]">{delta}</span></div>)}</div></section>)}</div>

    <p className="mt-5 text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-orange)] uppercase">2. Декомпозиция драйверов Q1: проблема → решение → проверяемый сдвиг</p>
    <div className="mt-3 grid gap-3 lg:grid-cols-3">
      <FillRateQ1Block />
      {genericDrivers.map((workstream) => <section key={workstream.driver} className="rounded-xl border border-white/8 bg-white/[0.02] p-4"><div className="flex items-start justify-between gap-2"><div><p className="text-sm font-semibold text-white">{workstream.driver}</p><p className="mt-1 text-[10px] leading-4 text-[var(--wb-muted)]">Q1-декомпозиция требует baseline по составляющим; до его появления это задачи измерения, а не численный эффект.</p></div><Button variant="outline" size="xs" className="border-white/10 bg-white/[0.025] text-white hover:bg-white/10 hover:text-white" asChild><Link href={workstream.href}>Подробнее<ArrowRight className="size-3" /></Link></Button></div><div className="mt-3 grid grid-cols-4 gap-1 rounded-lg border border-white/8 bg-[rgba(10,18,32,0.3)] p-2 text-center"><div><p className="text-[9px] text-[var(--wb-muted)]">4Q26</p><p className="mt-1 text-xs font-semibold text-white">{workstream.baseline}</p></div>{workstream.targets.map((target, index) => <div key={target}><p className="text-[9px] text-[var(--wb-muted)]">{["ТБУ-1", "Реал.", "ТБУ-2"][index]}</p><p className="mt-1 text-xs font-semibold text-[var(--wb-teal)]">{target}</p></div>)}</div><div className="mt-3 space-y-0">{workstream.components.map(([component, problem, solution]) => <div key={component} className="border-t border-white/7 py-3 first:border-t-0 first:pt-0"><p className="text-[11px] font-semibold text-white">{component}</p><p className="mt-1 text-[10px] leading-4 text-[var(--wb-muted)]"><span className="font-medium text-[var(--wb-orange)]">Проблема:</span> {problem}</p><p className="mt-1.5 text-[10px] leading-4 text-white/85"><span className="font-medium text-[var(--wb-teal)]">Q1-решение:</span> {solution}</p></div>)}</div></section>)}
    </div>

    <div className="mt-5 overflow-x-auto rounded-xl border border-[var(--wb-teal)]/20 bg-[var(--wb-teal)]/5 p-3"><div className="mb-2 flex flex-wrap items-end justify-between gap-2"><p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-teal)] uppercase">3. Фиксируемые конечные значения Q1</p><p className="text-[10px] text-[var(--wb-muted)]">Контракт на конец 1Q27; CM margin фиксирована на 15,6%</p></div><table className="w-full min-w-[680px] text-left"><thead className="text-[9px] font-semibold tracking-[0.1em] text-[var(--wb-muted)] uppercase"><tr><th className="pb-2 pr-2">Метрика</th><th className="pb-2 pr-2">Baseline 4Q26</th><th className="pb-2 pr-2">ТБУ-1</th><th className="pb-2 pr-2">Реалистичный</th><th className="pb-2">ТБУ-2</th></tr></thead><tbody>{finalRows.map((row, index) => <tr key={row[0]} className={cn("border-t border-white/8", index < 2 && "text-white/85")}><td className="py-2 pr-2 text-[11px] font-medium text-white">{row[0]}</td>{row.slice(1).map((value, valueIndex) => <td key={value} className={cn("py-2 pr-2 text-[11px]", valueIndex === 0 ? "text-white/80" : "font-semibold text-[var(--wb-teal)]")}>{value}</td>)}</tr>)}</tbody></table></div>
  </VisualShell>;
}

function FillRateQ1Block() {
  const cases = [
    ["Проблема 1", "Timeout", "Не ответил в период; подтверждённая потеря mature independent count FR.", "16,52 п.п. count FR", "≈1,028 млн ₽ GMV exposure"],
    ["Проблема 2", "Отказ блогера", "Подтверждённая отмена блогером в mature independent-когорте.", "5,83 п.п. count FR", "≈0,363 млн ₽ GMV exposure"],
    ["Решение 1", "Reliability selection", "30 дней после timeout + positive tag + reliability score ≈10%; предотвращает 7% совместного пространства timeout + отказ.", "+1,56 п.п. count FR", "≈0,097 млн ₽ GMV bridge"],
    ["Решение 2", "Automatic overbooking", "Резерв автоматически подставляется при timeout / отказе и восстанавливает 12% остатка после prevention.", "+2,49 п.п. count FR", "≈0,155 млн ₽ GMV bridge"],
  ] as const;
  return <section className="rounded-xl border border-[var(--wb-orange)]/25 bg-[var(--wb-orange)]/6 p-4"><div className="flex items-start justify-between gap-2"><div><p className="text-sm font-semibold text-white">Fill Rate</p><p className="mt-1 text-[10px] leading-4 text-[var(--wb-muted)]">Числа GMV — bridge-оценка на масштабе реалистичного 1Q27: GMV 4,018 млн ₽, потенциальные Gross Bookings 6,227 млн ₽, то есть 1 п.п. ≈ 0,062 млн ₽.</p></div><Button variant="outline" size="xs" className="border-[var(--wb-orange)]/25 bg-[var(--wb-orange)]/8 text-white hover:bg-[var(--wb-orange)]/15 hover:text-white" asChild><Link href="/present?slide=3">Детальный слайд<ArrowRight className="size-3" /></Link></Button></div><div className="mt-3 space-y-2">{cases.map(([kind, title, detail, fr, gmv], index) => <div key={kind} className={cn("rounded-lg border p-2.5", index % 2 === 0 ? "border-white/8 bg-[rgba(10,18,32,0.26)]" : "border-[var(--wb-teal)]/18 bg-[var(--wb-teal)]/5")}><div className="flex items-center justify-between gap-2"><p className={cn("text-[9px] font-semibold tracking-[0.1em] uppercase", index % 2 === 0 ? "text-[var(--wb-orange)]" : "text-[var(--wb-teal)]")}>{kind}</p><p className="text-[10px] font-semibold text-white">{fr}</p></div><p className="mt-1 text-[11px] font-semibold text-white">{title}</p><p className="mt-1 text-[10px] leading-4 text-[var(--wb-muted)]">{detail}</p><p className="mt-1 text-[10px] font-medium text-white/85">{gmv}</p></div>)}</div><div className="mt-3 grid grid-cols-4 gap-1 rounded-lg border border-white/8 bg-[rgba(10,18,32,0.3)] p-2 text-center"><div><p className="text-[9px] text-[var(--wb-muted)]">4Q26</p><p className="mt-1 text-xs font-semibold text-white">59,0%</p></div><div><p className="text-[9px] text-[var(--wb-muted)]">ТБУ-1</p><p className="mt-1 text-xs font-semibold text-[var(--wb-teal)]">61,0%</p></div><div><p className="text-[9px] text-[var(--wb-muted)]">Реал.</p><p className="mt-1 text-xs font-semibold text-[var(--wb-teal)]">64,5%</p></div><div><p className="text-[9px] text-[var(--wb-muted)]">ТБУ-2</p><p className="mt-1 text-xs font-semibold text-[var(--wb-teal)]">68,0%</p></div></div><p className="mt-2 text-[9px] leading-4 text-[var(--wb-muted)]">Count FR и финансовый Fill Rate имеют разные denominator. GMV bridge — ориентир масштаба; не прогноз и требует GMV-weighted join для подтверждения.</p></section>;
}

function PlatformVisual() {
  const flow = ["Цель", "План", "Supply", "Запуск", "Published", "Результат", "Повтор"];
  const loops = ["Ликвидность", "Данные", "Доверие", "Повторяемый процесс"];
  return <VisualShell><div className="grid gap-4 xl:grid-cols-[1.45fr_0.55fr]"><div className="rounded-xl border border-white/8 bg-white/[0.025] p-4"><p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-purple)] uppercase">Единый контур кампании</p><div className="mt-5 flex flex-wrap items-center gap-2">{flow.map((item, index) => <div key={item} className="flex items-center gap-2"><span className={cn("rounded-lg border px-3 py-2 text-xs font-medium", item === "Published" ? "border-[var(--wb-teal)]/30 bg-[var(--wb-teal)]/10 text-[var(--wb-teal)]" : "border-white/10 bg-white/[0.035] text-white/85")}>{item}</span>{index < flow.length - 1 && <ArrowRight className="size-3.5 text-white/25" />}</div>)}</div><div className="mt-5 grid gap-2 sm:grid-cols-4">{loops.map((item) => <div key={item} className="rounded-lg border border-white/8 bg-[var(--wb-navy)]/40 px-3 py-2 text-center text-xs text-white/80">{item}</div>)}</div></div><div className="rounded-xl border border-[var(--wb-orange)]/20 bg-[var(--wb-orange)]/6 p-4"><p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-orange)] uppercase">Верх Supply-воронки</p><div className="mt-4 flex items-center gap-2"><div><p className="text-2xl font-semibold text-white">≈950</p><p className="text-[11px] text-[var(--wb-muted)]">входящих / мес.</p></div><ArrowRight className="size-4 text-[var(--wb-orange)]" /><div><p className="text-2xl font-semibold text-white">≈700</p><p className="text-[11px] text-[var(--wb-muted)]">в каталоге</p></div></div><p className="mt-3 border-t border-white/8 pt-3 text-xs leading-5 text-[var(--wb-muted)]">≈73,7% до карточки каталога. Это не active Supply и не CAC.</p></div></div></VisualShell>;
}

function SegmentsVisual() {
  const segments = [
    ["Крупный Direct", "Influence-бюджет от 1 млн ₽/мес.", "Контроль портфеля, результата и риска", BriefcaseBusiness],
    ["Остальной self-service", "Упрощённый маршрут кампании", "Скорость и понятный путь запуска", Gauge],
    ["Агентства", "Agency Workspace", "Портфель брендов без ручного аккаунтинга", UsersRound],
    ["Креаторы", "Доступность и качественные заказы", "Доход и предсказуемость", RefreshCw],
  ] as const;
  return <VisualShell><div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">{segments.map(([title, workflow, value, Icon]) => <div key={title} className="rounded-xl border border-white/8 bg-white/[0.025] p-4"><Icon className="size-4 text-[var(--wb-teal)]" /><p className="mt-4 text-sm font-semibold text-white">{title}</p><p className="mt-1 text-xs leading-5 text-[var(--wb-muted)]">{workflow}</p><p className="mt-4 border-t border-white/8 pt-3 text-xs leading-5 text-white/80">{value}</p></div>)}</div><div className="mt-3 grid gap-2 rounded-xl border border-[var(--wb-teal)]/15 bg-[var(--wb-teal)]/5 p-3 sm:grid-cols-3">{["Больше результата или дохода", "Меньше времени и затрат", "Меньше рисков и неопределённости"].map((value) => <div key={value} className="flex items-center gap-2 text-xs leading-5 text-white/85"><Check className="size-3.5 shrink-0 text-[var(--wb-teal)]" />{value}</div>)}</div></VisualShell>;
}

function EconomicsVisual() {
  return <VisualShell><div className="grid gap-2 md:grid-cols-2 xl:grid-cols-4">{financialThresholds.map((item) => <div key={item.id} className={cn("rounded-xl border p-4", item.id === "target" ? "border-[var(--wb-purple)]/35 bg-[var(--wb-purple)]/10" : "border-white/8 bg-white/[0.025]")}><div className="flex items-start justify-between gap-2"><p className="text-xs leading-5 text-white/85">{item.label}</p><EvidenceBadge evidence={item.evidence} /></div><p className="mt-5 text-2xl font-semibold tracking-tight text-white">{item.gmv}</p><p className="mt-1 text-xs text-[var(--wb-muted)]">GMV / месяц</p><p className="mt-3 text-sm font-medium text-[var(--wb-teal)]">{item.cm} CM</p><p className="mt-3 border-t border-white/8 pt-3 text-[11px] leading-4 text-[var(--wb-muted)]">{item.detail}</p></div>)}</div><div className="mt-3 grid gap-2 rounded-xl border border-white/8 bg-[var(--wb-navy)]/40 p-3 text-center text-xs leading-5 text-white/80 lg:grid-cols-3"><span>Direct</span><span className="hidden lg:block">+ Агентства</span><span className="lg:hidden">+ Агентства</span><span>+ 0 UGC в base</span><span className="hidden lg:block">→ GMV × CM%</span><span className="lg:hidden">→ GMV × CM%</span><span>→ CM Platform</span></div></VisualShell>;
}

function ReadinessVisual() {
  const gates = [
    ["Первая кампания", "Fill Rate · auto-timeout · замена", "Нужен 3-месячный baseline"],
    ["Возвращаемость", "Activity/Cash Retention · LT · churn", "Нужны зрелые когорты"],
    ["Экономика", "CM% · скидки · cost-to-serve", "Нужна сегментная P&L"],
    ["Supply и данные", "Active Supply · SLA · Coverage", "Нужна Supply-витрина"],
    ["Наблюдаемость", "Published · отмены · определения", "Нужна сверка источников"],
  ];
  return <VisualShell><div className="overflow-x-auto"><div className="min-w-[720px]"><div className="grid grid-cols-[0.8fr_1.25fr_0.9fr] gap-3 border-b border-white/8 px-3 pb-2 text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-muted)] uppercase"><span>Ворота</span><span>Что проверяем</span><span>Текущий статус</span></div><div className="mt-1 divide-y divide-white/7">{gates.map(([title, metric, status]) => <div key={title} className="grid grid-cols-[0.8fr_1.25fr_0.9fr] gap-3 px-3 py-3"><p className="text-sm font-medium text-white">{title}</p><p className="text-sm text-white/80">{metric}</p><span className="w-fit rounded-full border border-[var(--wb-orange)]/20 bg-[var(--wb-orange)]/8 px-2 py-1 text-[11px] text-[var(--wb-orange)]">{status}</span></div>)}</div></div></div><p className="mt-4 flex items-start gap-2 rounded-lg border border-[var(--wb-teal)]/15 bg-[var(--wb-teal)]/5 p-3 text-xs leading-5 text-[var(--wb-muted)]"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-[var(--wb-teal)]" />Широкий Demand включается после прохождения согласованных порогов минимум в двух последовательных периодах.</p></VisualShell>;
}

function DriversVisual() {
  return <VisualShell><div className="grid gap-3 xl:grid-cols-[1.2fr_0.8fr]"><div className="rounded-xl border border-white/8 bg-white/[0.025] p-4"><p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-teal)] uppercase">Экономическая цепочка</p><div className="mt-5 flex flex-wrap items-center gap-2">{["Gross Bookings", "Fill Rate", "published GMV", "CM%", "CM первой кампании", "Retention / LT", "LTV_CM"].map((item, index, all) => <div key={item} className="flex items-center gap-2"><span className={cn("rounded-lg border px-2.5 py-2 text-xs", item === "Fill Rate" || item === "Retention / LT" ? "border-[var(--wb-teal)]/30 bg-[var(--wb-teal)]/10 text-[var(--wb-teal)]" : "border-white/10 bg-[var(--wb-navy)]/35 text-white/85")}>{item}</span>{index < all.length - 1 && <ArrowRight className="size-3.5 text-white/25" />}</div>)}</div><p className="mt-4 text-xs leading-5 text-[var(--wb-muted)]">LTV считается по CM когорты. Расчётный LT не подменяет наблюдаемый LT зрелых когорт.</p></div><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1"><LeverCard icon={Gauge} title="Fill Rate" detail="Статусы, резерв, замены, SLA и карточка Supply уменьшают потери уже созданного Demand." /><LeverCard icon={RefreshCw} title="Возвращаемость и LT" detail="Отчёт, клонирование, шаблоны, реактивация и Agency Workspace делают следующую кампанию повторяемой." /></div></div></VisualShell>;
}

function LeverCard({ icon: Icon, title, detail }: { icon: typeof Gauge; title: string; detail: string }) {
  return <div className="rounded-xl border border-[var(--wb-purple)]/20 bg-[var(--wb-purple)]/7 p-4"><Icon className="size-4 text-[var(--wb-purple)]" /><p className="mt-3 text-sm font-semibold text-white">{title}</p><p className="mt-2 text-xs leading-5 text-[var(--wb-muted)]">{detail}</p></div>;
}

function InitiativesVisual({ selectedScenario }: { selectedScenario: FillRateScenario }) {
  const scenarios = {
    tbu1: {
      name: "ТБУ-1",
      financialFR: "61,0%",
      gmv: "3,167",
      cm: "0,494",
      selectionRate: "4%",
      selectionDelta: "+0,89 п.п.",
      residual: "21,46 п.п.",
      recoveryRate: "8%",
      recoveryDelta: "+1,72 п.п.",
      productTarget: "78,44%",
      productDelta: "+2,61 п.п.",
      tone: "border-white/15 bg-white/[0.04]",
    },
    realistic: {
      name: "Реалистичный",
      financialFR: "64,5%",
      gmv: "4,018",
      cm: "0,627",
      selectionRate: "7%",
      selectionDelta: "+1,56 п.п.",
      residual: "20,79 п.п.",
      recoveryRate: "12%",
      recoveryDelta: "+2,49 п.п.",
      productTarget: "79,89%",
      productDelta: "+4,06 п.п.",
      tone: "border-[var(--wb-teal)]/40 bg-[var(--wb-teal)]/9",
    },
    tbu2: {
      name: "ТБУ-2",
      financialFR: "68,0%",
      gmv: "5,866",
      cm: "0,915",
      selectionRate: "10%",
      selectionDelta: "+2,24 п.п.",
      residual: "20,12 п.п.",
      recoveryRate: "18%",
      recoveryDelta: "+3,62 п.п.",
      productTarget: "81,69%",
      productDelta: "+5,86 п.п.",
      tone: "border-[var(--wb-purple)]/40 bg-[var(--wb-purple)]/10",
    },
  } as const;
  const current = scenarios[selectedScenario];
  const scenarioTabs = [
    ["tbu1", "ТБУ-1", "Консервативный Q1"],
    ["realistic", "Реалистичный", "Рабочий Q1"],
    ["tbu2", "ТБУ-2", "Амбициозный Q1"],
  ] as const;

  return <VisualShell>
    <div className="flex flex-col gap-3 border-b border-white/8 pb-4 lg:flex-row lg:items-end lg:justify-between"><div><p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-orange)] uppercase">Дерево метрик Fill Rate · только Q1</p><p className="mt-1 text-xs leading-5 text-[var(--wb-muted)]">На экране — один сценарий. По умолчанию открыт реалистичный; вкладка меняет только ожидаемый Q1-сдвиг и endpoint.</p></div><nav className="grid grid-cols-3 gap-1 rounded-lg border border-white/8 bg-white/[0.025] p-1" aria-label="Сценарий Fill Rate">{scenarioTabs.map(([id, label, note]) => <Link key={id} href={`/present?slide=3&scenario=${id}`} className={cn("rounded-md px-3 py-2 text-center transition-colors", selectedScenario === id ? "bg-[var(--wb-teal)] text-[var(--wb-navy)]" : "text-[var(--wb-muted)] hover:bg-white/7 hover:text-white")}><span className="block text-[11px] font-semibold">{label}</span><span className="mt-0.5 block text-[9px] opacity-75">{note}</span></Link>)}</nav></div>

    <div className="mt-4 grid gap-3 xl:grid-cols-[0.92fr_1.22fr_0.92fr]">
      <section className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5"><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-orange)] uppercase">1. Текущее дерево потерь</p><div className="mt-3 rounded-lg border border-white/8 bg-[rgba(10,18,32,0.32)] p-3"><div className="flex items-end justify-between"><div><p className="text-2xl font-semibold text-white">75,83%</p><p className="text-[10px] text-[var(--wb-muted)]">mature independent count FR</p></div><p className="text-right text-[9px] leading-4 text-[var(--wb-muted)]">N = 15 755<br/>без 222 no-data и 172 WIP</p></div></div><div className="mt-2 space-y-0"><MetricBranch label="Timeout" value="16,52 п.п." description="не ответил в период" /><MetricBranch label="Отказ блогера" value="5,83 п.п." description="подтверждённая отмена" /><MetricBranch label="Прочие отмены" value="1,82 п.п." description="actor + reason сначала уточнить" /><MetricBranch label="No-data / WIP" value="1,41% / 1,09%" description="исключены из baseline" muted /></div><p className="mt-3 rounded-lg border border-[var(--wb-orange)]/20 bg-[var(--wb-orange)]/6 p-2.5 text-[10px] leading-4 text-white/80">Пространство Q1-пакета: timeout + отказ = <strong>22,35 п.п.</strong> count FR. Прочие отмены не включены в расчёт uplift.</p></section>

      <section className={cn("rounded-xl border p-3.5", current.tone)}><div className="flex items-start justify-between gap-3"><div><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-teal)] uppercase">2. Решения → вложенные метрики</p><p className="mt-1 text-sm font-semibold text-white">{current.name}: сценарий восстановления</p></div><span className="rounded-full bg-[var(--wb-teal)]/13 px-2 py-1 text-[10px] font-semibold text-[var(--wb-teal)]">{current.productDelta} count FR</span></div><div className="mt-3 space-y-2.5"><div className="rounded-lg border border-white/9 bg-[rgba(10,18,32,0.27)] p-3"><div className="flex items-start justify-between gap-3"><div><p className="text-[11px] font-semibold text-white">Reliability selection</p><p className="mt-1 text-[10px] leading-4 text-[var(--wb-muted)]">30 дней после timeout + positive tag + reliability score около 10% в WOW Score.</p></div><p className="shrink-0 text-right text-[11px] font-semibold text-[var(--wb-teal)]">{current.selectionDelta}<br/><span className="font-normal text-[9px] text-[var(--wb-muted)]">{current.selectionRate} от 22,35</span></p></div><div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/8 pt-2"><MiniMetric label="Timeout + отказ" current="22,35 п.п." expected={`−${current.selectionDelta.replace("+", "")}`} /><MiniMetric label="Остаток к recovery" current="—" expected={current.residual} /></div></div><div className="flex justify-center"><ArrowRight className="size-4 rotate-90 text-[var(--wb-teal)]" /></div><div className="rounded-lg border border-[var(--wb-purple)]/22 bg-[var(--wb-purple)]/7 p-3"><div className="flex items-start justify-between gap-3"><div><p className="text-[11px] font-semibold text-white">Automatic overbooking</p><p className="mt-1 text-[10px] leading-4 text-[var(--wb-muted)]">Резерв автоматически подставляется только при timeout / отказе после prevention.</p></div><p className="shrink-0 text-right text-[11px] font-semibold text-[var(--wb-teal)]">{current.recoveryDelta}<br/><span className="font-normal text-[9px] text-[var(--wb-muted)]">{current.recoveryRate} от остатка</span></p></div><div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/8 pt-2"><MiniMetric label="Residual timeout + отказ" current={current.residual} expected="восстановление" /><MiniMetric label="Не трогаем" current="Прочие отмены" expected="1,82 п.п." /></div></div></div><div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-lg border border-[var(--wb-teal)]/25 bg-[var(--wb-teal)]/7 p-3"><div><p className="text-[9px] text-[var(--wb-muted)]">Текущее count FR</p><p className="mt-1 text-lg font-semibold text-white">75,83%</p></div><ArrowRight className="size-4 text-[var(--wb-teal)]"/><div className="text-right"><p className="text-[9px] text-[var(--wb-muted)]">Ожидаемый count FR Q1</p><p className="mt-1 text-lg font-semibold text-[var(--wb-teal)]">{current.productTarget}</p></div></div></section>

      <section className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5"><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-purple)] uppercase">3. Доказательная связь к экономике</p><div className="mt-3 space-y-2"><ProofNode label="Product tree" metric="count FR" current="75,83%" expected={current.productTarget} status="измеряем напрямую" /><div className="ml-4 flex items-center gap-2"><ArrowRight className="size-4 rotate-90 text-[var(--wb-teal)]"/><span className="text-[9px] text-[var(--wb-muted)]">GMV-weighted join по заказу / кампании</span></div><ProofNode label="Финансовый Fill Rate" metric="GMV-weighted FR" current="59,0% (4Q26)" expected={current.financialFR} status="endpoint Q1; связь к product tree подтверждаем join" /><div className="ml-4 flex items-center gap-2"><ArrowRight className="size-4 rotate-90 text-[var(--wb-teal)]"/><span className="text-[9px] text-[var(--wb-muted)]">Gross Bookings × финансовый FR</span></div><ProofNode label="GMV / CM" metric="конец Q1, млн ₽ / мес." current="2,462 / 0,384" expected={`${current.gmv} / ${current.cm}`} status="CM margin фиксирована: 15,6%" /></div><p className="mt-3 rounded-lg border border-[var(--wb-orange)]/20 bg-[var(--wb-orange)]/6 p-2.5 text-[10px] leading-4 text-white/80">Не приравниваем count FR к финансовому FR. Решение считается доказанным для GMV только после GMV-weighted join: одна и та же единица анализа, cohort/date и outcome published.</p></section>
    </div>
    <div className="mt-3 grid gap-2 md:grid-cols-3"><MeasurementCard title="События" detail="selected → timeout / creator declined → reserve assigned → published; campaign/order ID обязателен." /><MeasurementCard title="Контроль" detail="Сравнение с holdout или до/после по одинаковой когорте; quality guardrail для резерва." /><MeasurementCard title="Решение Q1" detail="Continue / adjust / stop по инкрементальному published rate и GMV-weighted Fill Rate, не по сумме фич." /></div>
  </VisualShell>;
}

function MetricBranch({ label, value, description, muted = false }: { label: string; value: string; description: string; muted?: boolean }) {
  return <div className={cn("grid grid-cols-[1fr_auto] gap-2 border-t border-white/7 py-2.5", muted && "opacity-60")}><div><p className="text-[11px] font-medium text-white">{label}</p><p className="mt-0.5 text-[9px] leading-4 text-[var(--wb-muted)]">{description}</p></div><p className="pt-0.5 text-right text-[11px] font-semibold text-white">{value}</p></div>;
}

function MiniMetric({ label, current, expected }: { label: string; current: string; expected: string }) {
  return <div><p className="text-[9px] leading-3 text-[var(--wb-muted)]">{label}</p><p className="mt-1 text-[10px] text-white/70">{current} <span className="text-[var(--wb-teal)]">→ {expected}</span></p></div>;
}

function ProofNode({ label, metric, current, expected, status }: { label: string; metric: string; current: string; expected: string; status: string }) {
  return <div className="rounded-lg border border-white/8 bg-[rgba(10,18,32,0.28)] p-2.5"><p className="text-[9px] font-semibold tracking-[0.1em] text-[var(--wb-purple)] uppercase">{label}</p><p className="mt-1 text-[11px] font-semibold text-white">{metric}</p><div className="mt-2 flex items-center justify-between gap-2"><p className="text-[10px] text-white/70">{current}</p><ArrowRight className="size-3 shrink-0 text-[var(--wb-teal)]"/><p className="text-right text-[10px] font-semibold text-[var(--wb-teal)]">{expected}</p></div><p className="mt-2 border-t border-white/7 pt-2 text-[9px] leading-3.5 text-[var(--wb-muted)]">{status}</p></div>;
}

function MeasurementCard({ title, detail }: { title: string; detail: string }) {
  return <div className="rounded-lg border border-white/8 bg-white/[0.02] p-2.5"><p className="text-[10px] font-semibold text-white">{title}</p><p className="mt-1 text-[9px] leading-4 text-[var(--wb-muted)]">{detail}</p></div>;
}

function DriverDetailVisual({ driver }: { driver: "retention" | "conversion" }) {
  const isRetention = driver === "retention";
  const data = isRetention ? {
    eyebrow: "Retention / LT · только Q1",
    title: "Retention / LT: сначала фиксируем строгую когорту и события, затем управляем повторным запуском.",
    baseline: "1,51",
    unit: "LT proxy",
    targets: ["1,57", "1,70", "1,85"],
    chain: [
      ["Первый published ≤30 дней после депозита", "Нет baseline", "Событие first published и baseline по новой когорте"],
      ["Closeout → следующий запуск", "Нет baseline", "Единый closeout и событие next campaign"],
      ["RR2 / RR3 без пропуска месяца", "Не калибровано", "Строгая cohort-таблица по published"],
    ],
    actions: [
      ["Надёжный первый маршрут", "Свести first deposit → first published ≤30 дней и причину разрыва с Fill Rate."],
      ["Следующий action после результата", "Минимальный closeout, видимый результат и сценарий следующей кампании."],
      ["Строгая когортная цепочка", "Отдельно считать реактивацию после разрыва; не выдавать её за retention."],
    ],
    proof: ["published по cohort/date", "Activity / Cash Retention", "LT proxy", "повторный GMV → CM при фиксированной марже"],
  } : {
    eyebrow: "CR первого депозита · только Q1",
    title: "CR первого депозита: разбираем путь нового клиента до successful top-up и не приписываем uplift без baseline.",
    baseline: "14,3%",
    unit: "регистрация → первый успешный top-up",
    targets: ["17,1%", "19,0%", "24,2%"],
    chain: [
      ["Регистрация → campaign-ready → полный бриф", "Нет drop-off baseline", "События completion по каждому шагу"],
      ["Релевантный Supply до оплаты", "Не измерено", "Измерить выбор, уверенность и поиск до top-up"],
      ["Payment started → successful top-up", "Нет error baseline", "События started / failed / successful + taxonomy"],
    ],
    actions: [
      ["Guided first-campaign path", "Обязательные этапы, понятный статус и единая точка измерения drop-off."],
      ["Подбор до оплаты", "Структурированные параметры пакета и проверка релевантности Supply."],
      ["Контур платежных ошибок", "Наблюдаемость статусов; устранять только подтверждённый технический барьер."],
    ],
    proof: ["новая регистрация по cohort/date", "campaign-ready / full brief", "successful first top-up", "Gross Bookings → Fill Rate → GMV → CM"],
  } as const;
  return <VisualShell>
    <p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-teal)] uppercase">Детальный экран драйвера · {data.eyebrow}</p>
    <div className="mt-3 grid gap-3 xl:grid-cols-[0.86fr_1.28fr_0.86fr]">
      <section className="rounded-xl border border-white/8 bg-white/[0.02] p-4"><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-orange)] uppercase">1. Endpoint Q1</p><p className="mt-3 text-3xl font-semibold text-white">{data.baseline}</p><p className="mt-1 text-[11px] text-[var(--wb-muted)]">4Q26 · {data.unit}</p><div className="mt-4 grid grid-cols-3 gap-1 rounded-lg border border-white/8 bg-[rgba(10,18,32,0.3)] p-2 text-center">{data.targets.map((target, index) => <div key={target}><p className="text-[9px] text-[var(--wb-muted)]">{["ТБУ-1", "Реал.", "ТБУ-2"][index]}</p><p className="mt-1 text-sm font-semibold text-[var(--wb-teal)]">{target}</p></div>)}</div><p className="mt-3 rounded-lg border border-[var(--wb-orange)]/20 bg-[var(--wb-orange)]/6 p-2.5 text-[10px] leading-4 text-white/80">Endpoint — единый рабочий контракт. До baseline вложенных метрик он не является суммой эффектов решений.</p></section>
      <section className="rounded-xl border border-[var(--wb-teal)]/25 bg-[var(--wb-teal)]/5 p-4"><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-teal)] uppercase">2. Вложенные метрики → Q1-изменение</p><div className="mt-3 space-y-0">{data.chain.map(([metric, current, expected], index) => <div key={metric} className="grid grid-cols-[20px_1fr] gap-3 border-t border-white/8 py-3 first:border-t-0 first:pt-0"><span className="grid size-5 place-items-center rounded-md border border-[var(--wb-teal)]/20 bg-[var(--wb-teal)]/8 text-[10px] font-semibold text-[var(--wb-teal)]">{index + 1}</span><div><p className="text-[11px] font-semibold text-white">{metric}</p><div className="mt-1 grid gap-1 text-[10px] leading-4 sm:grid-cols-2"><p className="text-[var(--wb-muted)]"><span className="text-[var(--wb-orange)]">Сейчас:</span> {current}</p><p className="text-white/80"><span className="text-[var(--wb-teal)]">Q1:</span> {expected}</p></div></div></div>)}</div></section>
      <section className="rounded-xl border border-white/8 bg-white/[0.02] p-4"><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-purple)] uppercase">3. Доказательная связь</p><div className="mt-3 space-y-1.5">{data.proof.map((item, index) => <div key={item} className="flex items-center gap-2"><span className="grid size-5 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-[9px] text-white/70">{index + 1}</span><p className="text-[10px] leading-4 text-white/85">{item}</p>{index < data.proof.length - 1 && <ArrowRight className="ml-auto size-3 shrink-0 text-[var(--wb-teal)]" />}</div>)}</div><p className="mt-4 rounded-lg border border-[var(--wb-purple)]/20 bg-[var(--wb-purple)]/7 p-2.5 text-[10px] leading-4 text-[var(--wb-muted)]">Связь засчитывается только при одинаковых cohort/date, customer ID и определении outcome. До этого Q1-решения — измеряемые гипотезы.</p></section>
    </div>
    <section className="mt-3 rounded-xl border border-white/8 bg-white/[0.02] p-4"><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-teal)] uppercase">3. Q1-пакет и критерий проверки</p><div className="mt-3 grid gap-2 md:grid-cols-3">{data.actions.map(([title, detail]) => <div key={title} className="rounded-lg border border-white/8 bg-[rgba(10,18,32,0.28)] p-3"><p className="text-[11px] font-semibold text-white">{title}</p><p className="mt-1 text-[10px] leading-4 text-[var(--wb-muted)]">{detail}</p></div>)}</div></section>
  </VisualShell>;
}

function DecisionsVisual() {
  const decisions = [
    ["Граница Platform P&L", "Не подменять product growth managed-направлением"],
    ["Fill Rate и LT в приоритете", "Не масштабировать потери и короткую жизнь клиента"],
    ["Demand по gates", "Не увеличивать ручную нагрузку раньше готовности"],
    ["Скауты от CM published", "Не платить за пустые карточки и не ухудшать CM"],
    ["Атрибуция по этапам", "Не обещать универсальный CPA без данных"],
    ["UGC и новые сервисы после PMF", "Не закрывать base plan неподтверждёнными опциями"],
  ];
  return <VisualShell><div className="grid gap-2 md:grid-cols-2">{decisions.map(([decision, risk]) => <div key={decision} className="flex gap-3 rounded-xl border border-white/8 bg-white/[0.025] p-3"><Flag className="mt-0.5 size-4 shrink-0 text-[var(--wb-teal)]" /><div><p className="text-sm font-medium text-white">{decision}</p><p className="mt-1 text-xs leading-5 text-[var(--wb-muted)]">{risk}</p></div></div>)}</div><div className="mt-3 flex items-start gap-2 rounded-xl border border-[var(--wb-purple)]/20 bg-[var(--wb-purple)]/7 p-3 text-sm leading-6 text-white/85"><Database className="mt-0.5 size-4 shrink-0 text-[var(--wb-purple)]" />Следующий расчётный шаг: подтвердить baseline, когорты и сегментный портфель; затем установить численные gates.</div></VisualShell>;
}

function Agenda({ currentIndex, onSelect }: { currentIndex: number; onSelect: (index: number) => void }) {
  return <aside className="absolute top-[94px] right-5 left-5 z-20 max-h-[calc(100vh-150px)] overflow-y-auto rounded-2xl border border-white/10 bg-[rgba(10,18,32,0.98)] p-4 shadow-2xl backdrop-blur sm:left-auto sm:w-[410px] sm:right-8 lg:right-10"><div className="mb-3 flex items-center gap-2"><List className="size-4 text-[var(--wb-teal)]" /><div><p className="text-sm font-semibold text-white">Маршрут Q1-планирования</p><p className="text-xs text-[var(--wb-muted)]">Активные экраны; архив скрыт</p></div></div><div className="space-y-1">{activePresentationSlides.map((item, index) => <button key={item.id} type="button" onClick={() => onSelect(index)} aria-current={currentIndex === index ? "step" : undefined} className={cn("flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors", currentIndex === index ? "bg-white/10" : "hover:bg-white/5")}><span className="pt-0.5 font-mono text-xs text-[var(--wb-muted)]">{String(index + 1).padStart(2, "0")}</span><span><span className="block text-sm font-medium text-white">{item.kicker.replace(/^\d+\s\/\s/, "")}</span><span className="mt-0.5 block text-xs leading-5 text-[var(--wb-muted)]">{item.title}</span></span></button>)}</div></aside>;
}

function SpeakerNotes({ note, sources }: { note: typeof presentationNotes[number] | undefined; sources: typeof evidenceRegistry }) {
  if (!note) return null;
  return <aside className="absolute top-[94px] right-5 left-5 z-20 max-h-[calc(100vh-150px)] overflow-y-auto rounded-2xl border border-white/10 bg-[rgba(10,18,32,0.98)] p-5 shadow-2xl backdrop-blur sm:left-auto sm:w-[440px] sm:right-8 lg:right-10"><div className="flex items-center gap-2"><MessageSquareText className="size-4 text-[var(--wb-purple)]" /><div><p className="text-sm font-semibold text-white">Заметки спикера</p><p className="text-xs text-[var(--wb-muted)]">Видны только при открытой панели</p></div></div><div className="mt-5 rounded-xl border border-[var(--wb-purple)]/20 bg-[var(--wb-purple)]/7 p-4"><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-purple)] uppercase">Тезис экрана</p><p className="mt-2 text-sm leading-6 text-white/90">{note.talkTrack}</p></div><div className="mt-4 rounded-xl border border-[var(--wb-teal)]/20 bg-[var(--wb-teal)]/6 p-4"><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-teal)] uppercase">Вопрос для решения</p><p className="mt-2 text-sm leading-6 text-white/90">{note.founderQuestion}</p></div><div className="mt-5"><div className="flex items-center gap-2"><BookOpenText className="size-3.5 text-[var(--wb-orange)]" /><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-muted)] uppercase">Источники и ограничения</p></div><div className="mt-3 space-y-2">{sources.map((source) => <div key={source.id} className="rounded-xl border border-white/8 bg-white/[0.025] p-3"><div className="flex items-center justify-between gap-3"><p className="text-xs font-medium text-white">{source.area}</p><EvidenceBadge evidence={source.evidence} /></div><p className="mt-2 text-xs text-white/85">{source.period}</p><p className="mt-1 text-xs leading-5 text-[var(--wb-muted)]">{source.source}</p><p className="mt-2 border-t border-white/8 pt-2 text-xs leading-5 text-[var(--wb-muted)]">{source.note}</p></div>)}</div></div></aside>;
}
