const footerLinks = [
  {
    title: "Acerca de TerraNovaMillion",
    links: [
      { label: "Publica tu inmueble", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
  {
    title: "Agentes",
    links: [
      { label: "Directorio de agentes", href: "#" },
      { label: "Únete al equipo", href: "#" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="bg-gray-100 pt-16 pb-8 border-t border-gray-200">
      <div className="container mx-auto px-4 space-y-12">
        <div className="grid gap-10 md:grid-cols-3">
          {footerLinks.map((column) => (
            <div key={column.title}>
              <p className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
                {column.title}
              </p>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
              Sede principal
            </p>
            <div className="mt-4 space-y-2 text-gray-600">
              <p>Carrera 14 #12-78</p>
              <p>Torre Sekí, Oficina 901</p>
              <p>Bogotá, D.C.</p>
              <p>+57 3002649967</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-t border-gray-200 pt-6 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center gap-4 text-gray-600">
            <a href="#" className="hover:text-gray-900 transition-colors">
              Política de privacidad
            </a>
            <span aria-hidden="true">•</span>
            <a href="#" className="hover:text-gray-900 transition-colors">
              Términos y condiciones
            </a>
            <span aria-hidden="true">•</span>
            <a href="#" className="hover:text-gray-900 transition-colors">
              TerraNovaMillion Colombia
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}


