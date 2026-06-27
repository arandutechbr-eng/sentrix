import { motion } from 'framer-motion'
import { Section, SectionHeader } from '../ui/Section'
import { solutionFlow } from '../../data/mockData'
import type { FlowStep } from '../../data/mockData'

function HorizontalArchitectureFlow({ steps }: { steps: FlowStep[] }) {
  return (
    <div className="relative">
      <div className="flex flex-wrap justify-center items-start gap-y-8">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <motion.div
              className="flex flex-col items-center w-28 md:w-32"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="relative">
                <div
                  className="w-14 h-14 md:w-16 md:h-16 rounded-2xl glass-strong flex items-center justify-center"
                  style={{ boxShadow: `0 0 25px ${step.color}25` }}
                >
                  <step.icon className="w-6 h-6 md:w-7 md:h-7" style={{ color: step.color }} />
                </div>
                <motion.div
                  className="absolute -inset-1 rounded-2xl opacity-0"
                  style={{ border: `2px solid ${step.color}` }}
                  animate={{ opacity: [0, 0.6, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                />
              </div>
              <span className="mt-3 text-xs md:text-sm font-medium text-center text-white/80 leading-tight">
                {step.label}
              </span>
            </motion.div>

            {index < steps.length - 1 && (
              <div className="hidden md:flex items-center w-8 lg:w-12 relative mx-1">
                <div className="h-px w-full bg-gradient-to-r from-tech-blue/50 to-online/50" />
                <motion.div
                  className="absolute w-2 h-2 rounded-full bg-tech-blue"
                  animate={{ x: [0, 32, 0], opacity: [0, 1, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.4 }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <motion.div
        className="mt-12 h-1 rounded-full overflow-hidden glass max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="h-full bg-gradient-to-r from-tech-blue via-online to-tech-blue rounded-full"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          style={{ width: '50%' }}
        />
      </motion.div>
    </div>
  )
}

export function SolutionSection() {
  return (
    <Section id="solucao">
      <SectionHeader
        label="Nossa Solução"
        title="Arquitetura completa de ponta a ponta"
        description="Da coleta em campo até a decisão inteligente — cada camada da nossa plataforma foi projetada para ambientes sem conectividade confiável."
      />

      <div className="glass-strong rounded-3xl p-8 md:p-12 gradient-border">
        <HorizontalArchitectureFlow steps={solutionFlow} />
      </div>
    </Section>
  )
}
