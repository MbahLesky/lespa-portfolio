import { getService, services } from "@/content/services";
import { shareCard } from "@/lib/shareCard";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function GET(_request, { params }) {
  const { slug } = await params;
  const service = getService(slug);
  return shareCard({
    title: service.name,
    subtitle: "By Lespa, in Cameroon and worldwide",
    photo: service.image.src,
  });
}
