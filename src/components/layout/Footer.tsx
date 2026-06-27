import { navLinks } from '../../data/mockData'

export function Footer() {
  return (
    <footer className="bg-graphite-light border-t border-white/5 py-16 px-6 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-tech-blue/20 flex items-center justify-center">
                <span className="text-tech-blue font-bold text-lg">S</span>
              </div>
              <span className="text-xl font-bold">SentriX</span>
            </div>
            <p className="text-muted max-w-md leading-relaxed">
              Transformamos dados coletados em campo em decisões inteligentes através de sensores,
              telemetria, automação e inteligência artificial.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-muted hover:text-white transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>contato@sentrix.io</li>
              <li>+55 (48) 99999-0000</li>
              <li>Florianópolis, SC — Brasil</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} SentriX. Todos os direitos reservados.
          </p>
          <p className="text-sm text-muted">
            Conectando ativos. Antecipando decisões.
          </p>
        </div>
      </div>
    </footer>
  )
}
