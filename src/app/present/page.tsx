import { PresentationDeck } from "@/components/presentation/presentation-deck";

// Слайд выбирается query-параметром; маршрут рендерится по запросу, а не прегенерируется.
export const instant = false;

type PresentPageProps = {
  searchParams: Promise<{ slide?: string }>
};

export default async function PresentPage({ searchParams }: PresentPageProps) {
  const { slide } = await searchParams;
  const parsedSlide = Number(slide);
  const initialSlide = Number.isInteger(parsedSlide) && parsedSlide >= 1 ? parsedSlide : 1;
  return <PresentationDeck key={initialSlide} initialSlide={initialSlide} />;
}
