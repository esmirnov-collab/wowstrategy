"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpenText, Expand, List, MessageSquareText, Presentation, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { EvidenceBadge } from "@/components/strategy/evidence-badge";
import { Button } from "@/components/ui/button";
import { evidenceRegistry } from "@/content/evidence-registry";
import { presentationNotes } from "@/content/presentation-notes";
import { presentationSlides } from "@/content/presentation";
import { cn } from "@/lib/utils";

const accentClasses = {
  teal: "bg-[var(--wb-teal)] text-[var(--wb-navy)]",
  purple: "bg-[var(--wb-purple)] text-white",
  orange: "bg-[var(--wb-orange)] text-[var(--wb-navy)]",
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
  };
  const requestFullScreen = () => document.documentElement.requestFullscreen?.();
  const toggleAgenda = () => { setShowAgenda((current) => !current); setShowNotes(false); };
  const toggleNotes = () => { setShowNotes((current) => !current); setShowAgenda(false); };

  return (
    <main className="min-h-screen bg-[var(--wb-navy)] px-5 py-5 text-white sm:px-8 sm:py-8 lg:px-14 lg:py-10">
      <div className="relative mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-7xl flex-col rounded-3xl border border-white/8 bg-[radial-gradient(circle_at_88%_8%,rgba(128,100,255,0.18),transparent_28%),radial-gradient(circle_at_8%_92%,rgba(54,213,197,0.1),transparent_25%),rgba(21,36,60,0.45)] p-5 sm:p-8 lg:p-11">
        <header className="flex items-center justify-between gap-4"><div className="flex min-w-0 items-center gap-3"><span className={cn("grid size-9 shrink-0 place-items-center rounded-xl", accentClasses[slide.accent])}><Presentation className="size-5" /></span><div className="min-w-0"><p className="truncate text-sm font-semibold">WOWBLOGGER</p><p className="truncate text-xs text-[var(--wb-muted)]">Platform Strategy 2027 · {String(slideIndex + 1).padStart(2, "0")} / {String(presentationSlides.length).padStart(2, "0")}</p></div></div><div className="flex items-center gap-1.5 sm:gap-2"><Button variant="ghost" size="icon" className="text-[var(--wb-muted)] hover:bg-white/5 hover:text-white md:hidden" onClick={toggleAgenda} aria-label="Маршрут" aria-expanded={showAgenda}><List className="size-4" /></Button><Button variant="ghost" size="icon" className="text-[var(--wb-muted)] hover:bg-white/5 hover:text-white md:hidden" onClick={toggleNotes} aria-label="Заметки" aria-expanded={showNotes}><MessageSquareText className="size-4" /></Button><Button variant="ghost" size="sm" className="hidden text-[var(--wb-muted)] hover:bg-white/5 hover:text-white md:inline-flex" onClick={toggleAgenda} aria-expanded={showAgenda}><List className="size-4" />Маршрут</Button><Button variant="ghost" size="sm" className="hidden text-[var(--wb-muted)] hover:bg-white/5 hover:text-white md:inline-flex" onClick={toggleNotes} aria-expanded={showNotes}><MessageSquareText className="size-4" />Заметки</Button><Button variant="ghost" size="icon" className="text-[var(--wb-muted)] hover:bg-white/5 hover:text-white" onClick={requestFullScreen} aria-label="Полный экран"><Expand className="size-4" /></Button><Button variant="outline" className="hidden border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white sm:inline-flex" asChild><Link href="/"><X className="size-4" />Выйти</Link></Button></div></header>

        <div className="mt-7 h-1 overflow-hidden rounded-full bg-white/7"><div className={cn("h-full transition-all duration-300", slide.accent === "teal" ? "bg-[var(--wb-teal)]" : slide.accent === "purple" ? "bg-[var(--wb-purple)]" : "bg-[var(--wb-orange)]")} style={{ width: `${((slideIndex + 1) / presentationSlides.length) * 100}%` }} /></div>

        {showAgenda && <Agenda currentIndex={slideIndex} onSelect={selectSlide} />}
        {showNotes && <SpeakerNotes note={note} sources={sources} />}

        <section className="flex flex-1 flex-col justify-center py-12 lg:py-16"><p className={cn("text-xs font-semibold tracking-[0.16em] uppercase", slide.accent === "teal" ? "text-[var(--wb-teal)]" : slide.accent === "purple" ? "text-[var(--wb-purple)]" : "text-[var(--wb-orange)]")}>{slide.kicker}</p><h1 className="mt-6 max-w-5xl text-4xl font-semibold tracking-[-0.06em] text-white sm:text-5xl lg:text-7xl lg:leading-[1.01]">{slide.title}</h1><p className="mt-7 max-w-3xl text-lg leading-8 text-[var(--wb-muted)] lg:text-xl lg:leading-9">{slide.statement}</p><div className="mt-9 grid max-w-4xl gap-3 md:grid-cols-3">{slide.points.map((point, index) => <div key={point} className="rounded-xl border border-white/8 bg-white/[0.035] p-4"><p className="font-mono text-xs text-white/35">0{index + 1}</p><p className="mt-3 text-sm leading-6 text-white/90">{point}</p></div>)}</div><Button className={cn("mt-10 w-fit", accentClasses[slide.accent])} asChild><Link href={slide.href}>{slide.detailLabel}<ArrowRight className="size-4" /></Link></Button></section>

        <footer className="flex flex-col gap-4 border-t border-white/8 pt-5 sm:flex-row sm:items-center sm:justify-between"><p className="text-xs text-[var(--wb-muted)]">← / → — навигация · M — маршрут · N — заметки · F — полный экран · Esc — закрыть</p><div className="flex gap-2"><Button variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white" onClick={() => setSlideIndex((current) => Math.max(current - 1, 0))} disabled={isFirst}><ArrowLeft className="size-4" />Назад</Button><Button className={accentClasses[slide.accent]} onClick={() => setSlideIndex((current) => Math.min(current + 1, presentationSlides.length - 1))} disabled={isLast}>Далее<ArrowRight className="size-4" /></Button></div></footer>
      </div>
    </main>
  );
}

function Agenda({ currentIndex, onSelect }: { currentIndex: number; onSelect: (index: number) => void }) {
  return <aside className="absolute top-[94px] right-5 left-5 z-20 max-h-[calc(100vh-150px)] overflow-y-auto rounded-2xl border border-white/10 bg-[rgba(10,18,32,0.98)] p-4 shadow-2xl backdrop-blur sm:left-auto sm:w-[380px] sm:right-8 lg:right-11"><div className="mb-3 flex items-center gap-2"><List className="size-4 text-[var(--wb-teal)]" /><div><p className="text-sm font-semibold text-white">Маршрут защиты</p><p className="text-xs text-[var(--wb-muted)]">Выберите экран для быстрого перехода</p></div></div><div className="space-y-1">{presentationSlides.map((item, index) => <button key={item.id} type="button" onClick={() => onSelect(index)} className={cn("flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors", currentIndex === index ? "bg-white/10" : "hover:bg-white/5")}><span className="pt-0.5 font-mono text-xs text-[var(--wb-muted)]">{String(index + 1).padStart(2, "0")}</span><span><span className="block text-sm font-medium text-white">{item.kicker.replace(/^\d+\s\/\s/, "")}</span><span className="mt-0.5 block text-xs leading-5 text-[var(--wb-muted)]">{item.title}</span></span></button>)}</div></aside>;
}

function SpeakerNotes({ note, sources }: { note: typeof presentationNotes[number] | undefined; sources: typeof evidenceRegistry }) {
  if (!note) return null;
  return <aside className="absolute top-[94px] right-5 left-5 z-20 max-h-[calc(100vh-150px)] overflow-y-auto rounded-2xl border border-white/10 bg-[rgba(10,18,32,0.98)] p-5 shadow-2xl backdrop-blur sm:left-auto sm:w-[440px] sm:right-8 lg:right-11"><div className="flex items-center gap-2"><MessageSquareText className="size-4 text-[var(--wb-purple)]" /><div><p className="text-sm font-semibold text-white">Заметки спикера</p><p className="text-xs text-[var(--wb-muted)]">Видны только при открытой панели</p></div></div><div className="mt-5 rounded-xl border border-[var(--wb-purple)]/20 bg-[var(--wb-purple)]/7 p-4"><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-purple)] uppercase">Как провести тезис</p><p className="mt-2 text-sm leading-6 text-white/90">{note.talkTrack}</p></div><div className="mt-4 rounded-xl border border-[var(--wb-teal)]/20 bg-[var(--wb-teal)]/6 p-4"><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-teal)] uppercase">Вопрос фаундеру</p><p className="mt-2 text-sm leading-6 text-white/90">{note.founderQuestion}</p></div><div className="mt-5"><div className="flex items-center gap-2"><BookOpenText className="size-3.5 text-[var(--wb-orange)]" /><p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--wb-muted)] uppercase">Источники и предпосылки</p></div><div className="mt-3 space-y-2">{sources.map((source) => <div key={source.id} className="rounded-xl border border-white/8 bg-white/[0.025] p-3"><div className="flex items-center justify-between gap-3"><p className="text-xs font-medium text-white">{source.area}</p><EvidenceBadge evidence={source.evidence} /></div><p className="mt-2 text-xs text-white/85">{source.period}</p><p className="mt-1 text-xs leading-5 text-[var(--wb-muted)]">{source.source}</p><p className="mt-2 border-t border-white/8 pt-2 text-xs leading-5 text-[var(--wb-muted)]">{source.note}</p></div>)}</div></div></aside>;
}
