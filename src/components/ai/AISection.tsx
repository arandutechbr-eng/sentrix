import { motion } from 'framer-motion'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'
import { Section, SectionHeader } from '../ui/Section'
import { GlassCard } from '../ui/GlassCard'
import { aiFeatures } from '../../data/mockData'

const anomalyData = [
  { time: '1', value: 45, predicted: 44 },
  { time: '2', value: 46, predicted: 45 },
  { time: '3', value: 44, predicted: 46 },
  { time: '4', value: 47, predicted: 45 },
  { time: '5', value: 43, predicted: 46 },
  { time: '6', value: 48, predicted: 45 },
  { time: '7', value: 62, predicted: 46 },
  { time: '8', value: 45, predicted: 46 },
  { time: '9', value: 44, predicted: 45 },
  { time: '10', value: 46, predicted: 46 },
]

export function AISection() {
  return (
    <Section id="ia">
      <SectionHeader
        label="Inteligência Artificial"
        title="Decisões antecipadas com IA"
        description="Algoritmos avançados de machine learning transformam telemetria bruta em insights acionáveis e automação inteligente."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {aiFeatures.map((feature, index) => (
            <GlassCard key={feature.id} delay={index * 0.1}>
              <div className="w-10 h-10 rounded-lg bg-tech-blue/10 flex items-center justify-center mb-3">
                <feature.icon className="w-5 h-5 text-tech-blue" />
              </div>
              <h3 className="text-base font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{feature.description}</p>
            </GlassCard>
          ))}
        </div>

        <motion.div
          className="glass-strong rounded-2xl p-6 gradient-border"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-sm font-semibold">Detecção de Anomalias</h4>
              <p className="text-xs text-muted">Sensor de Oxigênio — Tanque C3</p>
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-danger/20 text-danger font-medium">
              Anomalia detectada
            </span>
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={anomalyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} label={{ value: 'Horas', position: 'bottom', fill: '#94a3b8', fontSize: 10 }} />
              <YAxis stroke="#94a3b8" fontSize={11} domain={[30, 70]} />
              <Tooltip
                contentStyle={{
                  background: '#161622',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <ReferenceLine y={55} stroke="#ef4444" strokeDasharray="5 5" label={{ value: 'Limite', fill: '#ef4444', fontSize: 10 }} />
              <Line type="monotone" dataKey="predicted" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Previsto" />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#22c55e"
                strokeWidth={2}
                dot={(props) => {
                  const { cx, cy, payload } = props
                  if (payload.value > 55) {
                    return (
                      <circle key={`dot-${payload.time}`} cx={cx} cy={cy} r={6} fill="#ef4444" stroke="#ef4444" />
                    )
                  }
                  return <circle key={`dot-${payload.time}`} cx={cx} cy={cy} r={3} fill="#22c55e" />
                }}
                name="Real"
              />
            </LineChart>
          </ResponsiveContainer>

          <div className="mt-4 p-3 rounded-lg bg-danger/10 border border-danger/20">
            <p className="text-xs">
              <span className="font-semibold text-danger">Ação recomendada:</span>{' '}
              <span className="text-muted">
                Ativar aerador do Tanque C3 — probabilidade de mortalidade elevada em 4h se nenhuma ação for tomada.
              </span>
            </p>
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
