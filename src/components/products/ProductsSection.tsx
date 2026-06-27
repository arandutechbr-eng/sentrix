import { ArrowUpRight } from 'lucide-react'
import { Section, SectionHeader } from '../ui/Section'
import { GlassCard } from '../ui/GlassCard'
import { products } from '../../data/mockData'

export function ProductsSection() {
  return (
    <Section id="produtos" dark>
      <SectionHeader
        label="Produtos"
        title="Ecossistema SentriX"
        description="Uma suite completa de produtos integrados para monitoramento, análise e automação de ativos remotos."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product, index) => (
          <GlassCard key={product.id} delay={index * 0.1} className="group">
            <div className="flex items-start justify-between mb-5">
              <div className="w-12 h-12 rounded-xl bg-tech-blue/10 flex items-center justify-center group-hover:bg-tech-blue/20 transition-colors">
                <product.icon className="w-6 h-6 text-tech-blue" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-tech-blue transition-colors" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
            <p className="text-muted text-sm leading-relaxed mb-5">{product.description}</p>
            <ul className="space-y-2">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-white/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-online" />
                  {feature}
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </Section>
  )
}
