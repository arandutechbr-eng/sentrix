import { motion } from 'framer-motion'
import { Section, SectionHeader } from '../ui/Section'
import { roadmap } from '../../data/mockData'

export function RoadmapSection() {
  return (
    <Section id="roadmap" dark>
      <SectionHeader
        label="Roadmap"
        title="Nossa jornada de crescimento"
        description="Um plano estratégico de expansão vertical por setor, consolidando expertise antes de avançar para novos mercados."
      />

      <div className="relative max-w-4xl mx-auto">
        <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-tech-blue via-online to-tech-blue/30" />

        <div className="space-y-12">
          {roadmap.map((item, index) => (
            <motion.div
              key={item.year}
              className={`relative flex items-start gap-8 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} pl-12 md:pl-0`}>
                <div className={`glass rounded-2xl p-6 inline-block ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                  <span className="text-tech-blue font-bold text-2xl">{item.year}</span>
                  <h3 className="text-lg font-semibold mt-2 mb-2">{item.title}</h3>
                  <p className="text-muted text-sm leading-relaxed max-w-sm">{item.description}</p>
                </div>
              </div>

              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-tech-blue border-4 border-graphite-light z-10 mt-6" />

              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
