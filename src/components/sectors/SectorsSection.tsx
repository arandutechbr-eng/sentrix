import { Section, SectionHeader } from '../ui/Section'
import { GlassCard } from '../ui/GlassCard'
import { sectors } from '../../data/mockData'

export function SectorsSection() {
  return (
    <Section id="setores" dark>
      <SectionHeader
        label="Mercados"
        title="Setores atendidos"
        description="Soluções adaptadas para as necessidades específicas de cada segmento, com hardware e software customizáveis."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sectors.map((sector, index) => (
          <GlassCard key={sector.id} delay={index * 0.08} className="group overflow-hidden">
            <div
              className={`aspect-[4/3] rounded-xl bg-gradient-to-br ${sector.gradient} flex items-center justify-center mb-5 border border-white/5 relative overflow-hidden`}
            >
              <sector.icon className="w-16 h-16 text-white/30 group-hover:text-white/50 transition-colors relative z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite-card/80 to-transparent" />
            </div>
            <h3 className="text-lg font-semibold mb-2">{sector.name}</h3>
            <p className="text-muted text-sm leading-relaxed">{sector.description}</p>
          </GlassCard>
        ))}
      </div>
    </Section>
  )
}
