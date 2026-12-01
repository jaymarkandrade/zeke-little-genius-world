import { CATEGORIES } from "@/data/categories";
import { ActivityRouter } from "@/modules/registry";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.filter((c) => c.ready).flatMap((c) => c.activities.map((a) => ({ category: c.id, activity: a.id })));
}

export default async function Page({ params }: { params: Promise<{ category: string; activity: string }> }) {
  const { category, activity } = await params;
  return <ActivityRouter category={category} activity={activity} />;
}
