import PropertyDetailContent from "@/components/properties/detail/PropertyDetailContent";
import SiteFooter from "@/components/layout/SiteFooter";

export interface PropertyDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-gray-50">
      <PropertyDetailContent id={id} />
      <SiteFooter />
    </main>
  );
}
