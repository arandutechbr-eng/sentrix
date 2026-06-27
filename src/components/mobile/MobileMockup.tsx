import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import {
  Bell,
  Thermometer,
  MapPin,
  History,
  AlertTriangle,
  ChevronRight,
} from 'lucide-react'
import { Section, SectionHeader } from '../ui/Section'
import { mockSensors, mockAlerts } from '../../data/mockData'

function PhoneFrame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[280px] h-[580px] rounded-[3rem] glass-strong border-2 border-white/10 overflow-hidden shadow-2xl shadow-tech-blue/10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-graphite rounded-b-2xl z-20" />
        <div className="h-full pt-10 pb-6 px-4 overflow-hidden">{children}</div>
      </div>
      <span className="mt-4 text-sm text-muted">{label}</span>
    </div>
  )
}

function HomeScreen() {
  const tempSensor = mockSensors.find((s) => s.type === 'Temperatura')
  const criticalAlert = mockAlerts.find((a) => a.severity === 'critical')

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs text-muted">SentriX Mobile</p>
          <p className="text-sm font-semibold">Fazenda Aquática Sul</p>
        </div>
        <div className="relative">
          <Bell className="w-5 h-5 text-muted" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-danger rounded-full text-[10px] flex items-center justify-center font-bold">
            2
          </span>
        </div>
      </div>

      <div className="glass rounded-2xl p-4 mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Thermometer className="w-4 h-4 text-tech-blue" />
          <span className="text-xs text-muted">Temperatura Atual</span>
        </div>
        <p className="text-4xl font-bold">
          {tempSensor?.value}
          <span className="text-lg text-muted">°C</span>
        </p>
        <p className="text-xs text-online mt-1">● Normal — Tanque A1</p>
      </div>

      {criticalAlert && (
        <div className="bg-danger/10 border border-danger/20 rounded-xl p-3 mb-4">
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle className="w-4 h-4 text-danger" />
            <span className="text-xs font-semibold text-danger">Alerta Crítico</span>
          </div>
          <p className="text-xs text-white/80">{criticalAlert.message}</p>
        </div>
      )}

      <p className="text-xs font-semibold text-muted mb-2 uppercase tracking-wider">Sensores</p>
      <div className="space-y-2 flex-grow overflow-y-auto">
        {mockSensors.slice(0, 4).map((sensor) => (
          <div key={sensor.id} className="flex items-center justify-between glass rounded-lg p-2.5">
            <div className="flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${
                  sensor.status === 'online' ? 'bg-online' : sensor.status === 'warning' ? 'bg-warning' : 'bg-danger'
                }`}
              />
              <span className="text-xs">{sensor.name}</span>
            </div>
            <span className="text-xs font-semibold">
              {sensor.value} {sensor.unit}
            </span>
          </div>
        ))}
      </div>

      <div className="flex justify-around pt-3 border-t border-white/5 mt-auto">
        {[
          { icon: Thermometer, label: 'Home', active: true },
          { icon: MapPin, label: 'Mapa', active: false },
          { icon: History, label: 'Histórico', active: false },
          { icon: Bell, label: 'Alertas', active: false },
        ].map((tab) => (
          <div key={tab.label} className="flex flex-col items-center gap-1">
            <tab.icon className={`w-4 h-4 ${tab.active ? 'text-tech-blue' : 'text-muted'}`} />
            <span className={`text-[10px] ${tab.active ? 'text-tech-blue' : 'text-muted'}`}>
              {tab.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function AlertsScreen() {
  return (
    <div className="h-full flex flex-col">
      <p className="text-sm font-semibold mb-4">Alertas</p>
      <div className="space-y-3 flex-grow overflow-y-auto">
        {mockAlerts.map((alert) => (
          <div
            key={alert.id}
            className={`rounded-xl p-3 ${
              alert.severity === 'critical'
                ? 'bg-danger/10 border border-danger/20'
                : alert.severity === 'warning'
                  ? 'bg-warning/10 border border-warning/20'
                  : 'glass'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold">{alert.sensor}</span>
              <span className="text-[10px] text-muted">{alert.time}</span>
            </div>
            <p className="text-xs text-muted">{alert.message}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function MapScreen() {
  return (
    <div className="h-full flex flex-col">
      <p className="text-sm font-semibold mb-4">Mapa de Sensores</p>
      <div className="flex-grow glass rounded-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-tech-blue/5 to-online/5" />
        {mockSensors.map((sensor, i) => (
          <motion.div
            key={sensor.id}
            className="absolute"
            style={{
              top: `${20 + i * 12}%`,
              left: `${15 + i * 14}%`,
            }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
          >
            <div
              className={`w-4 h-4 rounded-full border-2 border-white ${
                sensor.status === 'online' ? 'bg-online' : sensor.status === 'warning' ? 'bg-warning' : 'bg-danger'
              }`}
            />
          </motion.div>
        ))}
        <div className="absolute bottom-3 left-3 right-3 glass rounded-lg p-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-muted">6 sensores mapeados</span>
            <ChevronRight className="w-3 h-3 text-muted" />
          </div>
        </div>
      </div>
    </div>
  )
}

function HistoryScreen() {
  const data = [
    { time: '14:00', event: 'OD Tanque C3 abaixo do limite', type: 'critical' },
    { time: '13:15', event: 'Bateria sensor pH — 45%', type: 'warning' },
    { time: '12:40', event: 'Sinal LoRa degradado', type: 'warning' },
    { time: '11:00', event: 'Temperatura estável', type: 'info' },
    { time: '10:30', event: 'Gateway reconectado', type: 'info' },
    { time: '09:15', event: 'Backup de dados concluído', type: 'info' },
  ]

  return (
    <div className="h-full flex flex-col">
      <p className="text-sm font-semibold mb-4">Histórico</p>
      <div className="space-y-0 flex-grow overflow-y-auto">
        {data.map((item, i) => (
          <div key={i} className="flex gap-3 py-3 border-b border-white/5 last:border-0">
            <div className="flex flex-col items-center">
              <div
                className={`w-2 h-2 rounded-full mt-1.5 ${
                  item.type === 'critical' ? 'bg-danger' : item.type === 'warning' ? 'bg-warning' : 'bg-tech-blue'
                }`}
              />
              {i < data.length - 1 && <div className="w-px flex-grow bg-white/10 mt-1" />}
            </div>
            <div>
              <span className="text-[10px] text-muted">{item.time}</span>
              <p className="text-xs mt-0.5">{item.event}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function MobileMockup() {
  return (
    <Section id="aplicativo">
      <SectionHeader
        label="Mobile"
        title="Controle total na palma da mão"
        description="Aplicativo nativo para Android e iOS com alertas push, mapa de sensores, histórico e notificações em tempo real."
      />

      <div className="flex flex-wrap justify-center gap-8 md:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0 }}
        >
          <PhoneFrame label="Dashboard">
            <HomeScreen />
          </PhoneFrame>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          <PhoneFrame label="Alertas">
            <AlertsScreen />
          </PhoneFrame>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="hidden md:block"
        >
          <PhoneFrame label="Mapa">
            <MapScreen />
          </PhoneFrame>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45 }}
          className="hidden lg:block"
        >
          <PhoneFrame label="Histórico">
            <HistoryScreen />
          </PhoneFrame>
        </motion.div>
      </div>
    </Section>
  )
}
