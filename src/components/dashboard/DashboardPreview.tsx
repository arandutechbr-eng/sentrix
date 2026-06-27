import { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  Battery,
  Signal,
  Clock,
  Thermometer,
  Activity,
} from 'lucide-react'
import { Section, SectionHeader } from '../ui/Section'
import { mockSensors, mockAlerts, mockChartData } from '../../data/mockData'
import type { SensorData } from '../../data/mockData'

function StatusBadge({ status }: { status: SensorData['status'] }) {
  const config = {
    online: { label: 'Online', color: 'bg-online/20 text-online' },
    offline: { label: 'Offline', color: 'bg-danger/20 text-danger' },
    warning: { label: 'Alerta', color: 'bg-warning/20 text-warning' },
  }
  const { label, color } = config[status]
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${color}`}>
      {label}
    </span>
  )
}

function SensorRow({ sensor }: { sensor: SensorData }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-2 h-2 rounded-full shrink-0 ${
            sensor.status === 'online'
              ? 'bg-online'
              : sensor.status === 'warning'
                ? 'bg-warning'
                : 'bg-danger'
          }`}
        />
        <div className="min-w-0">
          <p className="text-sm font-medium truncate">{sensor.name}</p>
          <p className="text-xs text-muted">{sensor.type}</p>
        </div>
      </div>
      <div className="text-right shrink-0 ml-4">
        <p className="text-sm font-semibold">
          {sensor.value}
          <span className="text-xs text-muted ml-1">{sensor.unit}</span>
        </p>
        <StatusBadge status={sensor.status} />
      </div>
    </div>
  )
}

export function DashboardPreview() {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'))
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  const onlineCount = mockSensors.filter((s) => s.status === 'online').length
  const alertCount = mockAlerts.filter((a) => a.severity === 'critical' || a.severity === 'warning').length
  const avgTemp = (mockSensors.filter((s) => s.type === 'Temperatura').reduce((a, s) => a + s.value, 0) / 1).toFixed(1)

  return (
    <Section id="dashboard" dark>
      <SectionHeader
        label="Dashboard"
        title="Visão completa da operação"
        description="Dashboard em tempo real com mapa interativo, sensores, alertas e gráficos — tudo em uma única interface."
      />

      <motion.div
        className="glass-strong rounded-3xl overflow-hidden gradient-border"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5 bg-white/[0.02]">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-danger/60" />
            <div className="w-3 h-3 rounded-full bg-warning/60" />
            <div className="w-3 h-3 rounded-full bg-online/60" />
          </div>
          <span className="text-sm text-muted ml-4">SentriX Monitor — Fazenda Aquática Sul</span>
        </div>

        <div className="p-4 md:p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Sensores Online', value: `${onlineCount}/${mockSensors.length}`, icon: Activity, color: 'text-online' },
              { label: 'Alertas Ativos', value: alertCount.toString(), icon: AlertTriangle, color: 'text-warning' },
              { label: 'Temperatura Média', value: `${avgTemp}°C`, icon: Thermometer, color: 'text-tech-blue' },
              { label: 'Uptime', value: '99.7%', icon: Signal, color: 'text-online' },
            ].map((stat) => (
              <div key={stat.label} className="glass rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                  <span className="text-xs text-muted">{stat.label}</span>
                </div>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 glass rounded-xl overflow-hidden" ref={mapRef}>
              <div className="px-4 py-3 border-b border-white/5">
                <h4 className="text-sm font-semibold">Mapa da Propriedade</h4>
              </div>
              <div className="h-64 md:h-80">
                <MapContainer
                  center={[-27.5954, -48.548]}
                  zoom={16}
                  className="h-full w-full"
                  zoomControl={false}
                  attributionControl={false}
                >
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  {mockSensors.map((sensor) => (
                    <CircleMarker
                      key={sensor.id}
                      center={[sensor.lat, sensor.lng]}
                      radius={8}
                      pathOptions={{
                        color:
                          sensor.status === 'online'
                            ? '#22c55e'
                            : sensor.status === 'warning'
                              ? '#f59e0b'
                              : '#ef4444',
                        fillColor:
                          sensor.status === 'online'
                            ? '#22c55e'
                            : sensor.status === 'warning'
                              ? '#f59e0b'
                              : '#ef4444',
                        fillOpacity: 0.7,
                        weight: 2,
                      }}
                    >
                      <Popup>
                        <strong>{sensor.name}</strong>
                        <br />
                        {sensor.value} {sensor.unit}
                      </Popup>
                    </CircleMarker>
                  ))}
                </MapContainer>
              </div>
            </div>

            <div className="glass rounded-xl">
              <div className="px-4 py-3 border-b border-white/5">
                <h4 className="text-sm font-semibold">Sensores</h4>
              </div>
              <div className="px-4 max-h-80 overflow-y-auto">
                {mockSensors.map((sensor) => (
                  <SensorRow key={sensor.id} sensor={sensor} />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
            <div className="glass rounded-xl p-4">
              <h4 className="text-sm font-semibold mb-4">Temperatura e Oxigênio — 24h</h4>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={mockChartData}>
                  <defs>
                    <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="oxyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      background: '#161622',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Area type="monotone" dataKey="temperature" stroke="#3b82f6" fill="url(#tempGrad)" name="Temp (°C)" />
                  <Area type="monotone" dataKey="oxygen" stroke="#22c55e" fill="url(#oxyGrad)" name="OD (mg/L)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="glass rounded-xl p-4">
              <h4 className="text-sm font-semibold mb-4">pH — Tendência</h4>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={mockChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
                  <YAxis domain={[6.5, 7.5]} stroke="#94a3b8" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      background: '#161622',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Line type="monotone" dataKey="ph" stroke="#818cf8" strokeWidth={2} dot={false} name="pH" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
            <div className="glass rounded-xl p-4">
              <h4 className="text-sm font-semibold mb-4">Alertas Recentes</h4>
              <div className="space-y-3">
                {mockAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`flex items-start gap-3 p-3 rounded-lg ${
                      alert.severity === 'critical'
                        ? 'bg-danger/10 border border-danger/20'
                        : alert.severity === 'warning'
                          ? 'bg-warning/10 border border-warning/20'
                          : 'bg-white/5 border border-white/5'
                    }`}
                  >
                    <AlertTriangle
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        alert.severity === 'critical'
                          ? 'text-danger'
                          : alert.severity === 'warning'
                            ? 'text-warning'
                            : 'text-muted'
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{alert.sensor}</p>
                      <p className="text-xs text-muted mt-0.5">{alert.message}</p>
                    </div>
                    <span className="text-xs text-muted shrink-0">{alert.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass rounded-xl p-4">
              <h4 className="text-sm font-semibold mb-4">Status dos Dispositivos</h4>
              <div className="space-y-3">
                {mockSensors.map((sensor) => (
                  <div key={sensor.id} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02]">
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{sensor.name}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-xs text-muted">
                          <Battery className="w-3 h-3" />
                          {sensor.battery}%
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted">
                          <Signal className="w-3 h-3" />
                          {sensor.signal}%
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted">
                          <Clock className="w-3 h-3" />
                          {sensor.lastCommunication}
                        </span>
                      </div>
                    </div>
                    <StatusBadge status={sensor.status} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  )
}
