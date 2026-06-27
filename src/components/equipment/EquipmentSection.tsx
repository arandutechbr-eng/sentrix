import { Section, SectionHeader } from '../ui/Section'
import { GlassCard } from '../ui/GlassCard'
import { equipment } from '../../data/mockData'

export function EquipmentSection() {
  return (
    <Section id="equipamentos">
      <SectionHeader
        label="Hardware"
        title="Equipamentos e Sensores"
        description="Hardware robusto e calibrado para operação contínua em ambientes adversos, com energia solar e comunicação LoRa de longo alcance."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {equipment.map((item, index) => (
          <GlassCard key={item.id} delay={index * 0.05} className="flex flex-col">
            <div className="aspect-square rounded-xl bg-gradient-to-br from-tech-blue/10 to-online/5 flex items-center justify-center mb-5 border border-white/5">
              <item.icon className="w-16 h-16 text-tech-blue/60" />
            </div>
            <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
            <p className="text-muted text-sm leading-relaxed mb-4 flex-grow">{item.description}</p>

            <div className="space-y-3 mt-auto">
              <div>
                <span className="text-xs font-semibold text-tech-blue uppercase tracking-wider">
                  Aplicações
                </span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {item.applications.map((app) => (
                    <span
                      key={app}
                      className="text-xs px-2 py-1 rounded-md bg-white/5 text-white/70"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-xs font-semibold text-online uppercase tracking-wider">
                  Características
                </span>
                <ul className="mt-1.5 space-y-1">
                  {item.characteristics.map((char) => (
                    <li key={char} className="text-xs text-muted flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-online/60" />
                      {char}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  )
}
