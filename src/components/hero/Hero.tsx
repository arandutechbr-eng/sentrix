import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { heroFlow } from '../../data/mockData'
import { Button } from '../ui/Button'
import { AnimatedFlow } from '../ui/AnimatedFlow'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-graphite">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-tech-blue/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-online/5 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              className="inline-block text-tech-blue text-sm font-semibold tracking-widest uppercase mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Plataforma IoT para Ambientes Remotos
            </motion.span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1] mb-8">
              Monitoramento{' '}
              <span className="gradient-text">Inteligente</span>{' '}
              para Ambientes Remotos
            </h1>

            <p className="text-lg md:text-xl text-muted leading-relaxed mb-10 max-w-xl">
              Conectamos sensores, propriedades e pessoas através de uma plataforma IoT
              preparada para operar onde a internet não chega.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="#solucao" size="lg">
                Conheça a Plataforma
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button href="#contato" variant="secondary" size="lg">
                Solicitar Demonstração
              </Button>
            </div>
          </motion.div>

          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="glass-strong rounded-3xl p-8 md:p-10 gradient-border">
              <AnimatedFlow steps={heroFlow} />
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#problema"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted hover:text-white transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={28} />
      </motion.a>
    </section>
  )
}
