import { Section, SectionHeader } from '../ui/Section'
import { GlassCard } from '../ui/GlassCard'
import { problems } from '../../data/mockData'

export function ProblemSection() {
  return (
    <Section id="problema" dark>
      <SectionHeader
        label="O Desafio"
        title="Problemas que o mercado enfrenta"
        description="Empresas em setores críticos operam com limitações que impactam diretamente produtividade, segurança e rentabilidade."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {problems.map((problem, index) => (
          <GlassCard key={problem.id} delay={index * 0.1}>
            <div className="w-12 h-12 rounded-xl bg-danger/10 flex items-center justify-center mb-5">
              <problem.icon className="w-6 h-6 text-danger" />
            </div>
            <h3 className="text-xl font-semibold mb-3">{problem.title}</h3>
            <p className="text-muted leading-relaxed">{problem.description}</p>
          </GlassCard>
        ))}
      </div>
    </Section>
  )
}
