import { Suspense } from "react";
import PropertySearchContent from "@/components/properties/PropertySearchContent";
import WhyTerraNovaSection from "@/components/sections/WhyTerraNovaSection";
import GrowBusinessSection from "@/components/sections/GrowBusinessSection";
import SiteFooter from "@/components/layout/SiteFooter";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Suspense fallback={<LoadingSpinner size="lg" />}>
        <PropertySearchContent />
      </Suspense>
      <WhyTerraNovaSection />
      <GrowBusinessSection />
      <SiteFooter />
    </main>
  );
}
