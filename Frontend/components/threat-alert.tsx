import { AlertTriangle, AlertCircle, CheckCircle2 } from 'lucide-react'

export type ThreatSeverity = 'critical' | 'high' | 'medium' | 'low' | 'safe'

interface ThreatAlertProps {
  severity: ThreatSeverity
  title: string
  description: string
  timestamp?: string
}

export function ThreatAlert({ severity, title, description, timestamp }: ThreatAlertProps) {
  const severityConfig = {
    critical: {
      bg: 'bg-destructive/10',
      border: 'border-destructive/50',
      icon: AlertTriangle,
      color: 'text-destructive',
      badge: 'bg-destructive/20',
      label: 'Critical',
    },
    high: {
      bg: 'bg-destructive/5',
      border: 'border-destructive/30',
      icon: AlertTriangle,
      color: 'text-destructive',
      badge: 'bg-destructive/15',
      label: 'High',
    },
    medium: {
      bg: 'bg-warning/10',
      border: 'border-warning/50',
      icon: AlertCircle,
      color: 'text-warning',
      badge: 'bg-warning/20',
      label: 'Medium',
    },
    low: {
      bg: 'bg-info/10',
      border: 'border-info/50',
      icon: AlertCircle,
      color: 'text-info',
      badge: 'bg-info/20',
      label: 'Low',
    },
    safe: {
      bg: 'bg-success/10',
      border: 'border-success/50',
      icon: CheckCircle2,
      color: 'text-success',
      badge: 'bg-success/20',
      label: 'Safe',
    },
  }

  const config = severityConfig[severity]
  const Icon = config.icon

  return (
    <div className={`${config.bg} border ${config.border} rounded-lg p-4`}>
      <div className="flex gap-4">
        <Icon className={`${config.color} flex-shrink-0 mt-0.5`} size={20} />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="font-semibold text-foreground">{title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{description}</p>
            </div>
            <span className={`${config.badge} ${config.color} text-xs font-semibold px-2.5 py-1 rounded whitespace-nowrap flex-shrink-0`}>
              {config.label}
            </span>
          </div>
          {timestamp && <p className="text-xs text-muted-foreground mt-2">{timestamp}</p>}
        </div>
      </div>
    </div>
  )
}
