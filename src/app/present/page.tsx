import { PresentationDeck } from "@/components/presentation/presentation-deck";

// Слайд и сценарий выбираются query-параметрами; маршрут рендерится по запросу.
export const instant = false;

type PresentPageProps = {
  searchParams: Promise<{ slide?: string; scenario?: string }>
};

export default async function PresentPage({ searchParams }: PresentPageProps) {
  const { slide, scenario } = await searchParams;
  const parsedSlide = Number(slide);
  const initialSlide = Number.isInteger(parsedSlide) && parsedSlide >= 1 ? parsedSlide : 1;
  const initialScenario = scenario === "tbu1" || scenario === "tbu2" ? scenario : "realistic";
  return <PresentationDeck key={`${initialSlide}-${initialScenario}`} initialSlide={initialSlide} initialScenario={initialScenario} />;
}
