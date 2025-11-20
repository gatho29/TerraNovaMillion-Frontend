const reasons = [
  {
    title: "Alianzas con las mejores agencias",
    description:
      "En TerraNovaMillion colaboramos con agentes y agencias destacadas de Colombia para ofrecerte propiedades verificadas y exclusivas.",
  },
  {
    title: "Acompañamiento integral",
    description:
      "Nuestro equipo comercial y de back-office te guía en cada paso del proceso para que tomes decisiones con confianza.",
  },
  {
    title: "Portafolio curado y actualizado",
    description:
      "Encuentra todo en un solo lugar con información confiable, sin perder tiempo revisando múltiples portales.",
  },
];

export default function WhyTerraNovaSection() {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4 text-center space-y-10">
        <p className="text-sm font-semibold tracking-[0.4em] text-pink-500">
          ¿POR QUÉ TERRANOVAMILLION?
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
          Vivimos el proceso inmobiliario contigo
        </h2>
        <div className="grid gap-10 md:grid-cols-3 text-left">
          {reasons.map((reason) => (
            <article key={reason.title} className="space-y-3">
              <h3 className="text-xl font-semibold text-gray-900">{reason.title}</h3>
              <p className="text-base text-gray-600 leading-relaxed">{reason.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


