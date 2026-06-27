import { Section, SectionHeader } from '../ui/Section'
import { differentials } from '../../data/mockData'

export function DifferentialsSection() {
  return (
    <Section id="diferenciais">
      <SectionHeader
        label="Diferenciais"
        title="Por que escolher a SentriX"
        description="Tecnologia pensada desde o início para operar onde outros falham — remotos, sem infraestrutura e com exigência de confiabilidade."
      />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {differentials.map((item, index) => (
          <div
            key={item.id}
            className="glass rounded-xl p-5 text-center hover:bg-white/5 transition-colors group"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="w-10 h-10 rounded-lg bg-tech-blue/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-tech-blue/20 transition-colors">
              <item.icon className="w-5 h-5 text-tech-blue" />
            </div>
            <p className="text-sm font-medium leading-snug">{item.title}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
