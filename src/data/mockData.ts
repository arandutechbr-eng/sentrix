import type { LucideIcon } from 'lucide-react'
import {
  WifiOff,
  Eye,
  MapPin,
  Cpu,
  DollarSign,
  TrendingDown,
  Radio,
  Cloud,
  Server,
  Smartphone,
  Bell,
  Brain,
  Monitor,
  Zap,
  Sun,
  Battery,
  Antenna,
  Thermometer,
  Droplets,
  Wind,
  Gauge,
  Waves,
  Activity,
  Power,
  Fish,
  Wheat,
  Beef,
  Droplet,
  Factory,
  Truck,
  Shield,
  BarChart3,
  Wrench,
  LineChart,
  Bot,
  Code,
  Signal,
  BatteryLow,
} from 'lucide-react'

export interface ProblemItem {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

export interface FlowStep {
  id: string
  label: string
  icon: LucideIcon
  color: string
}

export interface ProductItem {
  id: string
  name: string
  description: string
  icon: LucideIcon
  features: string[]
}

export interface EquipmentItem {
  id: string
  name: string
  description: string
  icon: LucideIcon
  applications: string[]
  characteristics: string[]
}

export interface SectorItem {
  id: string
  name: string
  description: string
  icon: LucideIcon
  gradient: string
}

export interface AIFeature {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

export interface RoadmapItem {
  year: number
  title: string
  description: string
}

export interface DifferentialItem {
  id: string
  title: string
  icon: LucideIcon
}

export interface SensorData {
  id: string
  name: string
  type: string
  value: number
  unit: string
  status: 'online' | 'offline' | 'warning'
  battery: number
  signal: number
  lastCommunication: string
  lat: number
  lng: number
}

export interface AlertData {
  id: string
  sensor: string
  message: string
  severity: 'critical' | 'warning' | 'info'
  time: string
}

export interface ChartPoint {
  time: string
  temperature: number
  oxygen: number
  ph: number
}

export const problems: ProblemItem[] = [
  {
    id: 'production-loss',
    title: 'Perda de produção',
    description: 'Falhas não detectadas a tempo geram prejuízos significativos em tanques, cultivos e processos industriais.',
    icon: TrendingDown,
  },
  {
    id: 'no-internet',
    title: 'Falta de internet',
    description: 'Propriedades rurais e instalações remotas operam sem conectividade confiável ou contínua.',
    icon: WifiOff,
  },
  {
    id: 'manual-monitoring',
    title: 'Monitoramento manual',
    description: 'Equipes percorrem longas distâncias para coletar dados, aumentando custos e atrasando decisões.',
    icon: Eye,
  },
  {
    id: 'long-distances',
    title: 'Longas distâncias',
    description: 'Ativos distribuídos em áreas extensas dificultam a supervisão centralizada e a resposta rápida.',
    icon: MapPin,
  },
  {
    id: 'isolated-equipment',
    title: 'Equipamentos isolados',
    description: 'Sensores e gateways operam sem integração, gerando silos de informação e baixa visibilidade.',
    icon: Cpu,
  },
  {
    id: 'high-cost',
    title: 'Alto custo operacional',
    description: 'Infraestrutura tradicional de telemetria exige investimentos elevados em energia, rede e manutenção.',
    icon: DollarSign,
  },
]

export const solutionFlow: FlowStep[] = [
  { id: 'sensors', label: 'Sensores', icon: Radio, color: '#22c55e' },
  { id: 'lora', label: 'LoRa', icon: Signal, color: '#3b82f6' },
  { id: 'gateway', label: 'Gateway', icon: Antenna, color: '#60a5fa' },
  { id: 'mqtt', label: 'MQTT', icon: Activity, color: '#818cf8' },
  { id: 'fastapi', label: 'FastAPI', icon: Server, color: '#a78bfa' },
  { id: 'cloud', label: 'Cloud', icon: Cloud, color: '#38bdf8' },
  { id: 'dashboard', label: 'Dashboard', icon: Monitor, color: '#3b82f6' },
  { id: 'app', label: 'Aplicativo', icon: Smartphone, color: '#22c55e' },
  { id: 'alerts', label: 'Alertas Inteligentes', icon: Bell, color: '#f59e0b' },
]

export const heroFlow: FlowStep[] = [
  { id: 'sensors', label: 'Sensores', icon: Radio, color: '#22c55e' },
  { id: 'gateway', label: 'Gateway LoRa', icon: Antenna, color: '#3b82f6' },
  { id: 'cloud', label: 'Nuvem', icon: Cloud, color: '#60a5fa' },
  { id: 'dashboard', label: 'Dashboard', icon: Monitor, color: '#818cf8' },
  { id: 'app', label: 'Aplicativo', icon: Smartphone, color: '#22c55e' },
]

export const products: ProductItem[] = [
  {
    id: 'monitor',
    name: 'SentriX Monitor',
    description: 'Monitoramento em tempo real de todos os seus ativos com visualização unificada e alertas instantâneos.',
    icon: Monitor,
    features: ['Dashboard web responsivo', 'Mapas interativos', 'Alertas configuráveis', 'Histórico completo'],
  },
  {
    id: 'gateway',
    name: 'SentriX Gateway',
    description: 'Gateway LoRaWAN robusto para coleta de dados em ambientes remotos com baixo consumo energético.',
    icon: Antenna,
    features: ['LoRaWAN Class A/C', 'Alcance até 15 km', 'Energia solar', 'MQTT nativo'],
  },
  {
    id: 'cloud',
    name: 'SentriX Cloud',
    description: 'Plataforma SaaS escalável para ingestão, processamento e armazenamento de telemetria IoT.',
    icon: Cloud,
    features: ['Multi-tenant', 'API REST aberta', 'Retenção de dados', 'Integrações externas'],
  },
  {
    id: 'mobile',
    name: 'SentriX Mobile',
    description: 'Aplicativo Android e iOS para monitoramento em campo, alertas push e controle remoto.',
    icon: Smartphone,
    features: ['Notificações push', 'Modo offline', 'Mapa de sensores', 'Relatórios mobile'],
  },
  {
    id: 'ai',
    name: 'SentriX AI',
    description: 'Predição de falhas e detecção de anomalias utilizando inteligência artificial avançada.',
    icon: Brain,
    features: ['Detecção de anomalias', 'Predição de falhas', 'Manutenção preventiva', 'Análise de tendências'],
  },
]

export const equipment: EquipmentItem[] = [
  {
    id: 'esp32',
    name: 'ESP32 LoRa',
    description: 'Microcontrolador com rádio LoRa integrado para sensores de baixo consumo e longo alcance.',
    icon: Cpu,
    applications: ['Nós sensores', 'Coleta de dados', 'Automação local'],
    characteristics: ['Dual-core 240MHz', 'LoRa 868/915 MHz', 'Wi-Fi/BLE', 'Deep sleep'],
  },
  {
    id: 'gateway-lora',
    name: 'Gateway LoRaWAN',
    description: 'Concentrador de rede para recepção e encaminhamento de pacotes de múltiplos sensores.',
    icon: Antenna,
    applications: ['Hub de rede', 'Backhaul MQTT', 'Edge computing'],
    characteristics: ['8 canais simultâneos', 'IP67', 'PoE/Solar', 'GPS integrado'],
  },
  {
    id: 'solar',
    name: 'Painel Solar',
    description: 'Sistema fotovoltaico para alimentação autônoma de sensores e gateways em campo.',
    icon: Sun,
    applications: ['Energia autônoma', 'Instalações remotas', 'Sustentabilidade'],
    characteristics: ['20W monocristalino', 'Controlador MPPT', 'Proteção IP65', '20+ anos'],
  },
  {
    id: 'battery',
    name: 'Bateria',
    description: 'Banco de baterias LiFePO4 para operação contínua durante períodos sem insolação.',
    icon: Battery,
    applications: ['Backup energético', 'Operação noturna', 'Redundância'],
    characteristics: ['LiFePO4 12V', '3000+ ciclos', 'BMS integrado', 'Baixa autodescarga'],
  },
  {
    id: 'antenna',
    name: 'Antena',
    description: 'Antenas direcionais e omnidirecionais otimizadas para comunicação LoRa de longo alcance.',
    icon: Signal,
    applications: ['Extensão de alcance', 'Ambientes difíceis', 'Links ponto-a-ponto'],
    characteristics: ['Ganho 5-9 dBi', 'IP67', 'Conectores N-Type', 'Resistente a vento'],
  },
  {
    id: 'temp',
    name: 'Sensor de Temperatura',
    description: 'Sensor de precisão para monitoramento de temperatura ambiente e de processo.',
    icon: Thermometer,
    applications: ['Piscicultura', 'Câmaras frias', 'Processos industriais'],
    characteristics: ['±0.1°C precisão', 'Range -40 a 125°C', 'IP68', 'Calibrado de fábrica'],
  },
  {
    id: 'ph',
    name: 'Sensor de pH',
    description: 'Eletrodo industrial para medição contínua de pH em água e soluções.',
    icon: Droplets,
    applications: ['Piscicultura', 'Tratamento de água', 'Agricultura'],
    characteristics: ['Range 0-14 pH', 'Compensação térmica', 'Auto-calibração', 'IP68'],
  },
  {
    id: 'oxygen',
    name: 'Sensor de Oxigênio Dissolvido',
    description: 'Sensor óptico para medição de OD em tanques, rios e reservatórios.',
    icon: Wind,
    applications: ['Piscicultura', 'Saneamento', 'Monitoramento ambiental'],
    characteristics: ['Sensor óptico', 'Sem consumíveis', 'Range 0-20 mg/L', 'Baixa deriva'],
  },
  {
    id: 'level',
    name: 'Sensor de Nível',
    description: 'Sensor ultrassônico ou radar para medição de nível em reservatórios e silos.',
    icon: Gauge,
    applications: ['Reservatórios', 'Silos', 'Estações de bombeamento'],
    characteristics: ['Ultrassônico/Radar', 'Range até 10m', 'Sem contato', 'Auto-compensação'],
  },
  {
    id: 'conductivity',
    name: 'Sensor de Condutividade',
    description: 'Medição de condutividade elétrica para avaliação de qualidade da água.',
    icon: Activity,
    applications: ['Agricultura', 'Indúna', 'Saneamento'],
    characteristics: ['4 eletrodos', 'Compensação térmica', 'Range amplo', 'Baixa manutenção'],
  },
  {
    id: 'turbidity',
    name: 'Sensor de Turbidez',
    description: 'Sensor óptico para medição de turbidez em processos de tratamento de água.',
    icon: Waves,
    applications: ['Saneamento', 'Indústria', 'Monitoramento ambiental'],
    characteristics: ['Nefelométrico', 'Range 0-1000 NTU', 'Limpeza automática', 'IP68'],
  },
  {
    id: 'flow',
    name: 'Sensor de Vazão',
    description: 'Medidor de vazão eletromagnético ou ultrassônico para tubulações.',
    icon: Droplet,
    applications: ['Irrigação', 'Saneamento', 'Indústria'],
    characteristics: ['Sem partes móveis', 'Alta precisão', 'DN 25-600', 'Saída digital'],
  },
  {
    id: 'energy',
    name: 'Sensor de Energia',
    description: 'Medidor trifásico para monitoramento de consumo e qualidade de energia.',
    icon: Power,
    applications: ['Energia', 'Indústria', 'Infraestrutura'],
    characteristics: ['Trifásico', 'Harmônicos', 'Modbus/LoRa', 'Classe 0.5S'],
  },
]

export const sectors: SectorItem[] = [
  {
    id: 'piscicultura',
    name: 'Piscicultura',
    description: 'Monitoramento de oxigênio, temperatura e pH em tanques e viveiros para maximizar produção.',
    icon: Fish,
    gradient: 'from-blue-600/20 to-cyan-500/10',
  },
  {
    id: 'agricultura',
    name: 'Agricultura',
    description: 'Sensores de solo, clima e irrigação para agricultura de precisão em grandes propriedades.',
    icon: Wheat,
    gradient: 'from-green-600/20 to-emerald-500/10',
  },
  {
    id: 'pecuaria',
    name: 'Pecuária',
    description: 'Controle de bebedouros, cercas elétricas e condições ambientais em pastagens extensas.',
    icon: Beef,
    gradient: 'from-amber-600/20 to-orange-500/10',
  },
  {
    id: 'saneamento',
    name: 'Saneamento',
    description: 'Telemetria de ETA, ETE e redes de distribuição para gestão eficiente de recursos hídricos.',
    icon: Droplet,
    gradient: 'from-sky-600/20 to-blue-500/10',
  },
  {
    id: 'energia',
    name: 'Energia',
    description: 'Monitoramento de subestações, geradores e ativos de geração distribuída.',
    icon: Zap,
    gradient: 'from-yellow-600/20 to-amber-500/10',
  },
  {
    id: 'industria',
    name: 'Indústria',
    description: 'Supervisão de processos, máquinas e variáveis críticas em plantas industriais.',
    icon: Factory,
    gradient: 'from-purple-600/20 to-violet-500/10',
  },
  {
    id: 'logistica',
    name: 'Logística',
    description: 'Rastreamento de ativos, controle de temperatura e monitoramento de cadeia fria.',
    icon: Truck,
    gradient: 'from-indigo-600/20 to-blue-500/10',
  },
]

export const aiFeatures: AIFeature[] = [
  {
    id: 'anomaly',
    title: 'Detecção de anomalias',
    description: 'Algoritmos de machine learning identificam padrões fora do normal em tempo real.',
    icon: Shield,
  },
  {
    id: 'prediction',
    title: 'Predição de falhas',
    description: 'Modelos preditivos antecipam falhas de equipamentos antes que ocorram.',
    icon: BarChart3,
  },
  {
    id: 'maintenance',
    title: 'Manutenção preventiva',
    description: 'Agendamento inteligente de manutenções baseado em condição real dos ativos.',
    icon: Wrench,
  },
  {
    id: 'trends',
    title: 'Análise de tendências',
    description: 'Visualização de tendências históricas para decisões estratégicas informadas.',
    icon: LineChart,
  },
  {
    id: 'automation',
    title: 'Automação',
    description: 'Regras inteligentes que acionam respostas automáticas a eventos críticos.',
    icon: Bot,
  },
]

export const roadmap: RoadmapItem[] = [
  { year: 2026, title: 'MVP Piscicultura', description: 'Lançamento do produto mínimo viável focado em piscicultura com sensores de OD, pH e temperatura.' },
  { year: 2027, title: 'Agronegócio', description: 'Expansão para agricultura e pecuária com módulos de irrigação e monitoramento ambiental.' },
  { year: 2028, title: 'Saneamento', description: 'Entrada no mercado de saneamento com telemetria de ETA, ETE e redes de distribuição.' },
  { year: 2029, title: 'Energia', description: 'Soluções para monitoramento de subestações, geradores e geração distribuída.' },
  { year: 2030, title: 'Indústria', description: 'Plataforma completa para supervisão industrial com integração SCADA e MES.' },
]

export const differentials: DifferentialItem[] = [
  { id: 'offline', title: 'Operação sem internet contínua', icon: WifiOff },
  { id: 'lora', title: 'LoRa de longo alcance', icon: Signal },
  { id: 'low-power', title: 'Baixo consumo energético', icon: BatteryLow },
  { id: 'solar', title: 'Energia solar', icon: Sun },
  { id: 'alerts', title: 'Alertas inteligentes', icon: Bell },
  { id: 'dashboard', title: 'Dashboard em tempo real', icon: Monitor },
  { id: 'mobile', title: 'Aplicativo mobile', icon: Smartphone },
  { id: 'scale', title: 'Arquitetura escalável', icon: Cloud },
  { id: 'ai', title: 'Inteligência Artificial', icon: Brain },
  { id: 'telemetry', title: 'Telemetria', icon: Activity },
  { id: 'automation', title: 'Automação', icon: Bot },
  { id: 'api', title: 'API aberta', icon: Code },
]

export const mockSensors: SensorData[] = [
  { id: 's1', name: 'Tanque A1 - OD', type: 'Oxigênio Dissolvido', value: 6.8, unit: 'mg/L', status: 'online', battery: 87, signal: 92, lastCommunication: '2 min', lat: -27.5954, lng: -48.5480 },
  { id: 's2', name: 'Tanque A1 - Temp', type: 'Temperatura', value: 24.3, unit: '°C', status: 'online', battery: 91, signal: 88, lastCommunication: '1 min', lat: -27.5956, lng: -48.5478 },
  { id: 's3', name: 'Tanque A2 - pH', type: 'pH', value: 7.2, unit: 'pH', status: 'warning', battery: 45, signal: 76, lastCommunication: '5 min', lat: -27.5960, lng: -48.5482 },
  { id: 's4', name: 'Reservatório B1', type: 'Nível', value: 78, unit: '%', status: 'online', battery: 72, signal: 85, lastCommunication: '3 min', lat: -27.5948, lng: -48.5490 },
  { id: 's5', name: 'Bomba Principal', type: 'Energia', value: 12.4, unit: 'kW', status: 'online', battery: 100, signal: 95, lastCommunication: '30 seg', lat: -27.5952, lng: -48.5485 },
  { id: 's6', name: 'Tanque C3 - OD', type: 'Oxigênio Dissolvido', value: 4.1, unit: 'mg/L', status: 'offline', battery: 12, signal: 0, lastCommunication: '2h', lat: -27.5965, lng: -48.5475 },
]

export const mockAlerts: AlertData[] = [
  { id: 'a1', sensor: 'Tanque C3 - OD', message: 'Oxigênio dissolvido abaixo do limite crítico (4.1 mg/L)', severity: 'critical', time: '14:32' },
  { id: 'a2', sensor: 'Tanque A2 - pH', message: 'Bateria do sensor abaixo de 50%', severity: 'warning', time: '13:15' },
  { id: 'a3', sensor: 'Gateway Norte', message: 'Sinal LoRa degradado — verificar antena', severity: 'warning', time: '12:40' },
  { id: 'a4', sensor: 'Tanque A1 - Temp', message: 'Temperatura estável dentro dos parâmetros', severity: 'info', time: '11:00' },
]

export const mockChartData: ChartPoint[] = [
  { time: '00:00', temperature: 22.1, oxygen: 7.2, ph: 7.1 },
  { time: '04:00', temperature: 21.5, oxygen: 6.9, ph: 7.0 },
  { time: '08:00', temperature: 23.8, oxygen: 6.5, ph: 7.2 },
  { time: '12:00', temperature: 25.2, oxygen: 6.2, ph: 7.3 },
  { time: '16:00', temperature: 24.8, oxygen: 6.8, ph: 7.2 },
  { time: '20:00', temperature: 23.5, oxygen: 7.0, ph: 7.1 },
  { time: '24:00', temperature: 22.8, oxygen: 7.1, ph: 7.0 },
]

export const navLinks = [
  { label: 'Problema', href: '#problema' },
  { label: 'Solução', href: '#solucao' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Equipamentos', href: '#equipamentos' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Setores', href: '#setores' },
  { label: 'IA', href: '#ia' },
  { label: 'Contato', href: '#contato' },
]
