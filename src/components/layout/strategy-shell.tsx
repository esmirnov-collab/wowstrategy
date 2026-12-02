"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleDotDashed, Command, Menu, Presentation, Search, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { navigation, strategyMeta } from "@/content/navigation";

function NavLinks({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className={cn("flex flex-col gap-1", compact ? "p-3" : "px-3")}> 
      {navigation.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
              active
                ? "bg-white/10 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                : "text-[var(--wb-muted)] hover:bg-white/5 hover:text-white"
            )}
          >
            <span className={cn("grid size-6 place-items-center rounded-md text-[10px] font-semibold", active ? "bg-[var(--wb-purple)] text-[var(--wb-navy)]" : "bg-white/5 text-[var(--wb-muted)]")}>{item.short}</span>
            <Icon className={cn("size-4", active ? "text-[var(--wb-teal)]" : "text-current")} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function StrategyShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[var(--wb-navy)] text-white">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[280px] border-r border-white/8 bg-[rgba(10,18,32,0.94)] backdrop-blur-xl lg:block">
        <div className="flex h-[78px] items-center gap-3 border-b border-white/8 px-6">
          <div className="grid size-9 place-items-center rounded-xl bg-[var(--wb-purple)] text-[var(--wb-navy)] shadow-[0_0_25px_rgba(128,100,255,0.4)]"><Sparkles className="size-5" /></div>
          <div>
            <p className="text-sm font-semibold tracking-tight">WOWBLOGGER</p>
            <p className="text-xs text-[var(--wb-muted)]">Platform Strategy 2027</p>
          </div>
        </div>
        <div className="flex h-[calc(100vh-78px)] flex-col justify-between py-5">
          <div>
            <div className="px-6 pb-3 text-[10px] font-semibold tracking-[0.16em] text-[var(--wb-muted)] uppercase">Стратегический контур</div>
            <NavLinks />
          </div>
          <div className="mx-4 rounded-xl border border-white/8 bg-white/[0.035] p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--wb-teal)]"><CircleDotDashed className="size-3.5" /> {strategyMeta.version}</div>
            <p className="mt-2 text-xs leading-5 text-[var(--wb-muted)]">Содержательная версия до финальной вычитки и сборки экспортов.</p>
          </div>
        </div>
      </aside>

      <div className="lg:pl-[280px]">
        <header className="sticky top-0 z-20 flex h-[78px] items-center justify-between border-b border-white/8 bg-[rgba(10,18,32,0.78)] px-5 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-3">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger render={<Button variant="ghost" size="icon" className="lg:hidden" />}>
                <Menu className="size-5" />
              </SheetTrigger>
              <SheetContent side="left" className="w-[280px] border-white/10 bg-[var(--wb-navy)] p-0 text-white">
                <div className="flex h-[78px] items-center gap-3 border-b border-white/8 px-6">
                  <div className="grid size-9 place-items-center rounded-xl bg-[var(--wb-purple)] text-[var(--wb-navy)]"><Sparkles className="size-5" /></div>
                  <div><p className="text-sm font-semibold">WOWBLOGGER</p><p className="text-xs text-[var(--wb-muted)]">Platform Strategy 2027</p></div>
                </div>
                <NavLinks compact onNavigate={() => setOpen(false)} />
              </SheetContent>
            </Sheet>
            <div className="hidden text-sm text-[var(--wb-muted)] sm:block">{strategyMeta.date}</div>
          </div>
          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger render={<Button variant="ghost" size="icon" className="hidden text-[var(--wb-muted)] md:inline-flex" />}>
                <Search className="size-4" />
              </TooltipTrigger>
              <TooltipContent>Поиск метрик - следующий этап</TooltipContent>
            </Tooltip>
            <Button variant="outline" className="hidden border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white sm:inline-flex" asChild>
              <Link href="/present"><Presentation className="size-4" />Режим защиты</Link>
            </Button>
            <Button className="bg-[var(--wb-teal)] text-[var(--wb-navy)] hover:bg-[var(--wb-teal)]/90" asChild>
              <Link href="/metric-tree"><Command className="size-4" />Дерево метрик</Link>
            </Button>
          </div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
