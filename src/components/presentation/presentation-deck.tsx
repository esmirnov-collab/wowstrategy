"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  BriefcaseBusiness,
  Check,
  CircleDollarSign,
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

export function PresentationDeck() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [showAgenda, setShowAgenda] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const slide = presentationSlides[slideIndex];
  const note = presentationNotes.find((item) => item.slideId === slide.id);
  const sources = useMemo(
    () => evidenceRegistry.filter((record) => note?.sourceIds.includes(record.id)),
    [note]
  );
  const isFirst = slideIndex === 0;
  const isLast = slideIndex === presentationSlides.length - 1;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const initial = Number(new URLSearchParams(window.location.search).get("slide"));
      if (Number.isInteger(initial) && initial >= 1 && initial <= presentationSlides.length) setSlideIndex(initial - 1);
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams(window.location.search);
    params.set("slide", String(slideIndex + 1));
    window.history.replaceState({}, "", `${window.location.pathname}?${params.toString()}`);
  }, [hydrated, slideIndex]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setSlideIndex((current) => Math.min(current + 1, presentationSlides.length - 1));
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
              <p className="truncate text-xs text-[var(--wb-muted)]">Стратегия Platform · {String(slideIndex + 1).padStart(2, "0")} / {String(presentationSlides.length).padStart(2, "0")}</p>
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
          <div className={cn("h-full transition-all duration-300", slide.accent === "teal" ? "bg-[var(--wb-teal)]" : slide.accent === "purple" ? "bg-[var(--wb-purple)]" : "bg-[var(--wb-orange)]")} style={{ width: `${((slideIndex + 1) / presentationSlides.length) * 100}%` }} />
        </div>

        {showAgenda && <Agenda currentIndex={slideIndex} onSelect={selectSlide} />}
        {showNotes && <SpeakerNotes note={note} sources={sources} />}

        <section className="flex flex-1 flex-col justify-center py-8 lg:py-11" aria-live="polite">
          <div className="max-w-6xl">
            <p className={cn("text-xs font-semibold tracking-[0.16em] uppercase", accentTextClasses[slide.accent])}>{slide.kicker}</p>
            <h1 className="mt-4 max-w-6xl text-[28px] font-semibold tracking-[-0.055em] text-white sm:text-[34px] lg:text-[46px] lg:leading-[1.03]">{slide.title}</h1>
            <p className="mt-4 max-w-4xl text-base leading-7 text-[var(--wb-muted)] lg:text-lg lg:leading-8">{slide.statement}</p>
          </div>

          <SlideVisual slideId={slide.id} />

          <Button className={cn("mt-7 w-fit", accentClasses[slide.accent])} asChild>
            <Link href={slide.href}>{slide.detailLabel}<ArrowRight className="size-4" /></Link>
          </Button>
        </section>

        <footer className="flex flex-col gap-4 border-t border-white/8 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--wb-muted)]">← / → - навигация · M - маршрут · N - заметки · F - полный экран · Esc - закрыть</p>
          <div className="flex gap-2">
            <Button variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white" onClick={() => setSlideIndex((current) => Math.max(current - 1, 0))} disabled={isFirst}><ArrowLeft className="size-4" />Назад</Button>
            <Button className={accentClasses[slide.accent]} onClick={() => setSlideIndex((current) => Math.min(current + 1, presentationSlides.length - 1))} disabled={isLast}>Далее<ArrowRight className="size-4" /></Button>
          </div>
        </footer>
      </div>
    </main>
  );
}

function SlideVisual({ slideId }: { slideId: string }) {
  switch (slideId) {
    case "choice": return <ChoiceVisual />;
    case "transition": return <TransitionVisual />;
    case "q1-step-2": return <DriverModelVisual />;
    case "platform": return <PlatformVisual />;
    case "segments": return <SegmentsVisual />;
    case "economics-architecture": return <EconomicsVisual />;
    case "readiness": return <ReadinessVisual />;
    case "drivers": return <DriversVisual />;
    case "initiatives": return <InitiativesVisual />;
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
    ["ТБУ-1", "8,10", "1,264", "border-white/10 bg-white/[0.025]"],
    ["Реалистичный", "14,91", "2,326", "border-[var(--wb-teal)]/30 bg-[var(--wb-teal)]/8"],
    ["ТБУ-2", "29,69", "4,632", "border-[var(--wb-purple)]/30 bg-[var(--wb-purple)]/9"],
  ] as const;
  const runRates = [
    ["ТБУ-1", "3,167 / 0,494", "4,811 / 0,751", "6,456 / 1,007", "8,100 / 1,264"],
    ["Реалистичный", "4,018 / 0,627", "7,649 / 1,193", "11,280 / 1,760", "14,911 / 2,326"],
    ["ТБУ-2", "5,866 / 0,915", "13,807 / 2,154", "21,749 / 3,393", "29,690 / 4,632"],
  ] as const;
  return <VisualShell>
    <div className="grid gap-3 xl:grid-cols-[0.86fr_2.14fr]">
      <StateCard title="AS-IS · октябрь 2026" tone="border-[var(--wb-red)]/25 bg-[var(--wb-red)]/7" items={["GMV 2,462 млн ₽ / мес.", "CM 0,384 млн ₽ / мес.", "CM margin 15,6% фиксирована"]} />
      <div className="grid gap-3 sm:grid-cols-3">{scenarios.map(([label, gmv, cm, tone]) => <div key={label} className={cn("rounded-xl border p-4", tone)}><p className="text-xs font-semibold text-white">{label}</p><p className="mt-4 text-2xl font-semibold tracking-tight text-white">{gmv} млн ₽</p><p className="text-[11px] text-[var(--wb-muted)]">GMV / мес. на годовой цели</p><p className="mt-3 border-t border-white/8 pt-3 text-sm font-medium text-[var(--wb-teal)]">{cm} млн ₽ CM</p></div>)}</div>
    </div>
    <div className="mt-4 overflow-x-auto rounded-xl border border-white/8 bg-white/[0.02] p-3">
      <div className="mb-2 flex flex-wrap items-end justify-between gap-2"><p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-orange)] uppercase">Квартальный выходной темп</p><p className="text-[11px] text-[var(--wb-muted)]">GMV / CM, млн ₽ в месяц; Q1 — мартовский ориентир</p></div>
      <table className="w-full min-w-[720px] text-left"><thead className="text-[10px] font-semibold tracking-[0.1em] text-[var(--wb-muted)] uppercase"><tr><th className="pb-2 pr-3">Сценарий</th><th className="pb-2 pr-3">Q1 · март</th><th className="pb-2 pr-3">Q2 · июнь</th><th className="pb-2 pr-3">Q3 · сентябрь</th><th className="pb-2">Q4 · декабрь</th></tr></thead><tbody>{runRates.map((row) => <tr key={row[0]} className="border-t border-white/7"><td className="py-2.5 pr-3 text-xs font-medium text-white">{row[0]}</td>{row.slice(1).map((value) => <td key={value} className="py-2.5 pr-3 text-xs text-white/85">{value}</td>)}</tr>)}</tbody></table>
    </div>
    <p className="mt-3 text-[11px] leading-5 text-[var(--wb-muted)]">Q2–Q4 — плановая интерполяция выходного темпа до годовой цели; это не сумма эффектов фич и требует перебазирования после каждого квартала.</p>
  </VisualShell>;
}

function DriverModelVisual() {
  const driverRows = [
    ["Fill Rate", "59,0%", "70,0%", "80,0%", "85,0%", "Рычаг 1"],
    ["Retention / эффективный LT", "1,51", "2,0", "3,0", "4,2", "Рычаг 2"],
    ["CR новых в 1-й депозит", "14,3%", "29,9%", "32,1%", "43,0%", "Рычаг 3"],
  ] as const;
  const isolated = [
    ["AS-IS", "2,462 / 0,384", "2,462 / 0,384", "2,462 / 0,384"],
    ["Только Fill Rate", "2,921 / 0,456", "3,338 / 0,521", "3,547 / 0,553"],
    ["Только Retention/LT", "3,262 / 0,509", "4,893 / 0,763", "6,850 / 1,069"],
    ["Только CR 1-го депозита", "5,153 / 0,804", "5,534 / 0,863", "7,407 / 1,155"],
    ["Все три драйвера", "8,100 / 1,264", "14,911 / 2,326", "29,690 / 4,632"],
  ] as const;
  const outcome = [["AS-IS", "2,462", "0,384"], ["ТБУ-1", "8,100", "1,264"], ["Реалистичный", "14,911", "2,326"], ["ТБУ-2", "29,690", "4,632"]] as const;
  return <VisualShell>
    <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">{outcome.map(([label, gmv, cm], index) => <div key={label} className={cn("rounded-xl border p-3", index === 0 ? "border-white/10 bg-white/[0.025]" : label === "Реалистичный" ? "border-[var(--wb-teal)]/30 bg-[var(--wb-teal)]/8" : "border-white/8 bg-white/[0.02]")}><p className="text-[11px] font-medium text-white">{label}</p><p className="mt-3 text-lg font-semibold text-white">{gmv} <span className="text-xs font-normal text-[var(--wb-muted)]">GMV</span></p><p className="text-sm text-[var(--wb-teal)]">{cm} <span className="text-[11px] text-[var(--wb-muted)]">CM</span></p></div>)}</div>
    <div className="mt-3 grid gap-3 xl:grid-cols-[0.9fr_1.1fr]">
      <div className="overflow-x-auto rounded-xl border border-white/8 bg-white/[0.02] p-3"><p className="mb-2 text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-teal)] uppercase">Три управляемых переменные</p><table className="w-full min-w-[620px] text-left"><thead className="text-[9px] font-semibold tracking-[0.08em] text-[var(--wb-muted)] uppercase"><tr><th className="pb-2 pr-2">Драйвер</th><th className="pb-2 pr-2">AS-IS</th><th className="pb-2 pr-2">ТБУ-1</th><th className="pb-2 pr-2">Реал.</th><th className="pb-2 pr-2">ТБУ-2</th><th className="pb-2">Статус</th></tr></thead><tbody>{driverRows.map((row) => <tr key={row[0]} className="border-t border-white/7"><td className="py-2 pr-2 text-[11px] font-medium text-white">{row[0]}</td>{row.slice(1).map((value) => <td key={value} className="py-2 pr-2 text-[11px] text-white/80">{value}</td>)}</tr>)}</tbody></table><div className="mt-3 grid gap-2 border-t border-white/8 pt-3 text-[11px] leading-4 text-[var(--wb-muted)]"><p><span className="font-medium text-white/85">CM margin 15,6%</span> — обязательная фиксированная метрика, не рычаг.</p><p><span className="font-medium text-white/85">75,8% count FR зрелой independent-когорты</span> — продуктовая метрика наблюдения, не финансовый GMV-драйвер.</p></div></div>
      <div className="overflow-x-auto rounded-xl border border-white/8 bg-white/[0.02] p-3"><div className="mb-2 flex flex-wrap items-end justify-between gap-2"><p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-orange)] uppercase">Изолированная замена одного драйвера</p><p className="text-[10px] text-[var(--wb-muted)]">GMV / CM, млн ₽ в месяц</p></div><table className="w-full min-w-[630px] text-left"><thead className="text-[9px] font-semibold tracking-[0.08em] text-[var(--wb-muted)] uppercase"><tr><th className="pb-2 pr-2">Расчёт</th><th className="pb-2 pr-2">ТБУ-1</th><th className="pb-2 pr-2">Реалистичный</th><th className="pb-2">ТБУ-2</th></tr></thead><tbody>{isolated.map((row, index) => <tr key={row[0]} className={cn("border-t border-white/7", index === isolated.length - 1 && "bg-[var(--wb-teal)]/7")}><td className="py-2 pr-2 text-[11px] font-medium text-white">{row[0]}</td>{row.slice(1).map((value) => <td key={value} className="py-2 pr-2 text-[11px] text-white/85">{value}</td>)}</tr>)}</tbody></table><p className="mt-3 border-t border-white/8 pt-3 text-[11px] leading-4 text-[var(--wb-muted)]">Совместный результат не равен сумме строк: три переменные перемножаются. Это взаимодействие модели, а не четвёртый драйвер.</p></div>
    </div>
  </VisualShell>;
}

function StateCard({ title, items, tone }: { title: string; items: string[]; tone: string }) {
  return <div className={cn("rounded-xl border p-4", tone)}><p className="text-[10px] font-semibold tracking-[0.14em] text-white/55 uppercase">{title}</p><div className="mt-4 space-y-3">{items.map((item) => <div key={item} className="flex gap-2.5 text-sm leading-5 text-white/90"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-white/70" />{item}</div>)}</div></div>;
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

function InitiativesVisual() {
  const losses = [
    ["Timeout", "16,52 п.п.", "2 537", "Подтверждённый loss bucket"],
    ["Отказ блогера", "5,83 п.п.", "896", "Подтверждённый loss bucket"],
    ["Прочие отмены", "1,82 п.п.", "280", "Сначала выяснить actor + reason"],
    ["Нет данных / WIP", "1,41% / 1,09%", "222 / 172", "Исключены из mature baseline"],
  ] as const;
  const mechanisms = [
    ["1", "Пессимизация timeout", "30 дней после timeout"],
    ["2", "Positive reliability tag", "Видимый сигнал надёжности"],
    ["3", "Reliability в WOW Score", "≈10% веса в выдаче, карточках и визарде"],
    ["4", "Automatic overbooking", "Резерв автоматически подставляется при timeout / отказе"],
  ] as const;
  const outcomes = [["Конс.", "+2,61 п.п.", "78,44%"], ["Рабочая", "+4,06 п.п.", "79,89%"], ["Верхняя", "+5,86 п.п.", "81,69%"]] as const;
  return <VisualShell>
    <div className="grid gap-3 xl:grid-cols-[0.95fr_1.25fr_0.8fr]">
      <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3"><div className="flex items-end justify-between gap-2"><div><p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-orange)] uppercase">Текущее: разложение потерь</p><p className="mt-2 text-2xl font-semibold text-white">75,83%</p><p className="text-[11px] text-[var(--wb-muted)]">count FR зрелой independent-когорты</p></div><p className="text-right text-[10px] leading-4 text-[var(--wb-muted)]">N = 15 755<br/>без 222 no-data и 172 WIP</p></div><div className="mt-3 space-y-0">{losses.map(([label, share, count, note]) => <div key={label} className="grid grid-cols-[1fr_auto] gap-2 border-t border-white/7 py-2.5"><div><p className="text-xs font-medium text-white">{label}</p><p className="mt-0.5 text-[10px] leading-4 text-[var(--wb-muted)]">{note}</p></div><div className="text-right"><p className="text-sm font-semibold text-white">{share}</p><p className="text-[10px] text-[var(--wb-muted)]">{count}</p></div></div>)}</div></div>
      <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3"><p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-teal)] uppercase">Механизм: надёжный выбор → восстановление</p><div className="mt-3 grid gap-2 sm:grid-cols-2">{mechanisms.map(([number, title, detail], index) => <div key={title} className={cn("rounded-lg border p-3", index === 3 ? "border-[var(--wb-purple)]/25 bg-[var(--wb-purple)]/8" : "border-white/8 bg-white/[0.025]")}><div className="flex items-center gap-2"><span className="grid size-5 place-items-center rounded-md bg-white/10 text-[10px] font-semibold text-white">{number}</span><p className="text-xs font-medium text-white">{title}</p></div><p className="mt-2 text-[11px] leading-4 text-[var(--wb-muted)]">{detail}</p></div>)}</div><p className="mt-3 rounded-lg border border-[var(--wb-orange)]/20 bg-[var(--wb-orange)]/6 p-2.5 text-[11px] leading-4 text-white/80">Сначала снижаем вероятность первичного плохого выбора; затем восстановление возвращает только остаток потерь. Это один совместный пакет, не четыре независимых uplift.</p></div>
      <div className="rounded-xl border border-[var(--wb-teal)]/20 bg-[var(--wb-teal)]/6 p-3"><p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--wb-teal)] uppercase">Ожидаемый: проверяемая гипотеза</p><p className="mt-2 text-sm leading-5 text-white/85">Цель — count FR после пакета, не прогноз GMV/CM.</p><div className="mt-3 space-y-2">{outcomes.map(([label, delta, target], index) => <div key={label} className={cn("rounded-lg border p-3", index === 1 ? "border-[var(--wb-teal)]/30 bg-[var(--wb-teal)]/10" : "border-white/8 bg-white/[0.025]")}><div className="flex items-center justify-between gap-2"><p className="text-xs font-medium text-white">{label}</p><p className="text-xs font-semibold text-[var(--wb-teal)]">{delta}</p></div><p className="mt-1 text-lg font-semibold text-white">{target} FR</p></div>)}</div></div>
    </div>
    <p className="mt-3 flex items-start gap-2 text-[11px] leading-5 text-[var(--wb-muted)]"><CircleDollarSign className="mt-0.5 size-3.5 shrink-0 text-[var(--wb-orange)]" />Формула: ΔFR selection = S × p; ΔFR overbooking = (S − ΔFR selection) × r; S = timeout + отказ. Рабочая гипотеза: p = 7%, r = 12%. Эффект подтверждается инкрементальным published rate при сохранении качества.</p>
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
  return <aside className="absolute top-[94px] right-5 left-5 z-20 max-h-[calc(100vh-150px)] overflow-y-auto rounded-2xl border border-white/10 bg-[rgba(10,18,32,0.98)] p-4 shadow-2xl backdrop-blur sm:left-auto sm:w-[410px] sm:right-8 lg:right-10"><div className="mb-3 flex items-center gap-2"><List className="size-4 text-[var(--wb-teal)]" /><div><p className="text-sm font-semibold text-white">Маршрут защиты</p><p className="text-xs text-[var(--wb-muted)]">Десять управленческих экранов</p></div></div><div className="space-y-1">{presentationSlides.map((item, index) => <button key={item.id} type="button" onClick={() => onSelect(index)} aria-current={currentIndex === index ? "step" : undefined} className={cn("flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors", currentIndex === index ? "bg-white/10" : "hover:bg-white/5")}><span className="pt-0.5 font-mono text-xs text-[var(--wb-muted)]">{String(index + 1).padStart(2, "0")}</span><span><span className="block text-sm font-medium text-white">{item.kicker.replace(/^\d+\s\/\s/, "")}</span><span className="mt-0.5 block text-xs leading-5 text-[var(--wb-muted)]">{item.title}</span></span></button>)}</div></aside>;
}

function SpeakerNotes({ note, sources }: { note: typeof presentationNotes[number] | undefined; sources: typeof evidenceRegistry }) {
  if (!note) return null;
  return <aside className="absolute top-[94px] right-5 left-5 z-20 max-h-[calc(100vh-150px)] overflow-y-auto rounded-2xl border border-white/10 bg-[rgba(10,18,32,0.98)] p-5 shadow-2xl backdrop-blur sm:left-auto sm:w-[440px] sm:right-8 lg:right-10"><div className="flex items-center gap-2"><MessageSquareText className="size-4 text-[var(--wb-purple)]" /><div><p className="text-sm font-semibold text-white">Заметки спикера</p><p className="text-xs text-[var(--wb-muted)]">Видны только при открытой панели</p></div></div><div className="mt-5 rounded-xl border border-[var(--wb-purple)]/20 bg-[var(--wb-purple)]/7 p-4"><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-purple)] uppercase">Тезис экрана</p><p className="mt-2 text-sm leading-6 text-white/90">{note.talkTrack}</p></div><div className="mt-4 rounded-xl border border-[var(--wb-teal)]/20 bg-[var(--wb-teal)]/6 p-4"><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-teal)] uppercase">Вопрос для решения</p><p className="mt-2 text-sm leading-6 text-white/90">{note.founderQuestion}</p></div><div className="mt-5"><div className="flex items-center gap-2"><BookOpenText className="size-3.5 text-[var(--wb-orange)]" /><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-muted)] uppercase">Источники и ограничения</p></div><div className="mt-3 space-y-2">{sources.map((source) => <div key={source.id} className="rounded-xl border border-white/8 bg-white/[0.025] p-3"><div className="flex items-center justify-between gap-3"><p className="text-xs font-medium text-white">{source.area}</p><EvidenceBadge evidence={source.evidence} /></div><p className="mt-2 text-xs text-white/85">{source.period}</p><p className="mt-1 text-xs leading-5 text-[var(--wb-muted)]">{source.source}</p><p className="mt-2 border-t border-white/8 pt-2 text-xs leading-5 text-[var(--wb-muted)]">{source.note}</p></div>)}</div></div></aside>;
}
