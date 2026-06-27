export const theme = {
  colors: {
    graphite: '#0a0a0f',
    graphiteLight: '#12121a',
    graphiteCard: '#161622',
    techBlue: '#3b82f6',
    techBlueLight: '#60a5fa',
    techBlueDark: '#2563eb',
    online: '#22c55e',
    onlineDim: '#16a34a',
    warning: '#f59e0b',
    danger: '#ef4444',
    muted: '#94a3b8',
    white: '#ffffff',
    border: 'rgba(255, 255, 255, 0.08)',
  },
  spacing: {
    section: '6rem',
    sectionMobile: '4rem',
  },
  animation: {
    duration: 0.6,
    ease: [0.25, 0.46, 0.45, 0.94] as const,
  },
} as const

export type Theme = typeof theme
