import { CATEGORIES } from "@/data/categories";
import { CategoryHub } from "@/components/game/CategoryHub";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.filter((c) => c.ready).map((c) => ({ category: c.id }));
}

export default async function Page({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  return <CategoryHub id={category} />;
}
