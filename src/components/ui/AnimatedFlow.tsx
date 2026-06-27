import { motion } from 'framer-motion'
import type { FlowStep } from '../../data/mockData'

interface AnimatedFlowProps {
  steps: FlowStep[]
  vertical?: boolean
  showPulse?: boolean
}

export function AnimatedFlow({ steps, vertical = true, showPulse = true }: AnimatedFlowProps) {
  return (
    <div
      className={`flex ${vertical ? 'flex-col items-center' : 'flex-row flex-wrap justify-center items-center'} gap-0`}
    >
      {steps.map((step, index) => (
        <div
          key={step.id}
          className={`flex ${vertical ? 'flex-col items-center' : 'flex-row items-center'}`}
        >
          <motion.div
            className="relative flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.15 }}
          >
            <div
              className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl glass-strong flex items-center justify-center"
              style={{ boxShadow: `0 0 30px ${step.color}20` }}
            >
              <step.icon className="w-7 h-7 md:w-8 md:h-8" style={{ color: step.color }} />
              {showPulse && (
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  style={{ border: `2px solid ${step.color}` }}
                  animate={{ opacity: [0.5, 0, 0.5], scale: [1, 1.15, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                />
              )}
            </div>
            <span className="mt-3 text-sm font-medium text-white/90 text-center max-w-[120px]">
              {step.label}
            </span>
          </motion.div>

          {index < steps.length - 1 && (
            <motion.div
              className={`relative ${vertical ? 'h-10 w-px my-1' : 'w-10 h-px mx-2'}`}
              initial={{ scaleY: 0, scaleX: 0 }}
              whileInView={{ scaleY: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 + 0.1 }}
            >
              <div
                className={`absolute bg-gradient-to-b from-tech-blue/60 to-online/60 ${
                  vertical ? 'w-full h-full' : 'w-full h-full bg-gradient-to-r'
                }`}
              />
              {showPulse && (
                <motion.div
                  className={`absolute rounded-full bg-tech-blue ${
                    vertical ? 'w-2 h-2 -left-[3px]' : 'w-2 h-2 -top-[3px]'
                  }`}
                  animate={vertical ? { y: [0, 40, 0] } : { x: [0, 40, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.4 }}
                />
              )}
            </motion.div>
          )}
        </div>
      ))}
    </div>
  )
}
