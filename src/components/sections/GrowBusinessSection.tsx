import Image from "next/image";
import Button from "@/components/ui/Button";

export default function GrowBusinessSection() {
  return (
    <section className="bg-gray-50 py-8 md:py-10 lg:py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-0 lg:grid-cols-2 items-center rounded-[32px] bg-white shadow-lg overflow-hidden">
  
          <div className="p-5 md:p-6 lg:p-8 space-y-3 md:space-y-4 lg:space-y-4 order-2 lg:order-1">
            <p className="text-xs md:text-sm font-semibold tracking-[0.4em] text-pink-500">
              AGENTES
            </p>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-gray-900 leading-tight">
              Acelera tu negocio inmobiliario
            </h2>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              ¿Eres agente inmobiliario? Conoce cómo TerraNovaMillion puede potenciar tus
              resultados con herramientas tecnológicas, acompañamiento comercial y un
              ecosistema de clientes reales sin perder tu independencia.
            </p>
            <Button
              type="button"
              className="rounded-full px-6 py-2.5 text-sm md:text-base font-semibold w-full sm:w-auto"
            >
              Me interesa
            </Button>
          </div>
          
          <div className="ml-10 relative w-full aspect-[4/3] md:aspect-[3/2] lg:aspect-auto lg:min-h-[350px] xl:min-h-[400px] 2xl:min-h-[450px] order-1 lg:order-2">
            <Image
              src="/image/Agente-inmbiliari.png"
              alt="Agente inmobiliaria"
              fill
              className="object-cover lg:object-contain"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
              loading="lazy"
              quality={60}
              fetchPriority="low"
              priority={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}


