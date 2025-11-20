import { Suspense, lazy } from "react";
import PropertySearchContent from "@/components/properties/PropertySearchContent";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

// Lazy load de secciones no críticas para mejorar TBT
const WhyTerraNovaSection = lazy(() => import("@/components/sections/WhyTerraNovaSection"));
const GrowBusinessSection = lazy(() => import("@/components/sections/GrowBusinessSection"));
const SiteFooter = lazy(() => import("@/components/layout/SiteFooter"));

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Suspense fallback={<LoadingSpinner size="lg" />}>
        <PropertySearchContent />
      </Suspense>
      <Suspense fallback={null}>
        <WhyTerraNovaSection />
      </Suspense>
      <Suspense fallback={null}>
        <GrowBusinessSection />
      </Suspense>
      <Suspense fallback={null}>
        <SiteFooter />
      </Suspense>
    </main>
  );
}
