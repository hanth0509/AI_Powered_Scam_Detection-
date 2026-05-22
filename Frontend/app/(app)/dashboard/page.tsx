'use client'

import { StatCard } from '@/components/stat-card'
import { ThreatAlert } from '@/components/threat-alert'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { AlertTriangle, ShieldCheck, TrendingUp, Zap } from 'lucide-react'

// Mock data
const threatTrendData = [
  { date: 'Mon', phishing: 12, malware: 8, spam: 15 },
  { date: 'Tue', phishing: 19, malware: 5, spam: 12 },
  { date: 'Wed', phishing: 8, malware: 12, spam: 18 },
  { date: 'Thu', phishing: 24, malware: 15, spam: 22 },
  { date: 'Fri', phishing: 15, malware: 9, spam: 14 },
  { date: 'Sat', phishing: 10, malware: 6, spam: 11 },
  { date: 'Sun', phishing: 18, malware: 11, spam: 16 },
]

const detectionTypeData = [
  { name: 'Phishing', value: 35, color: '#ff4444' },
  { name: 'Malware', value: 25, color: '#ffaa00' },
  { name: 'Spam', value: 20, color: '#0099ff' },
  { name: 'Safe', value: 920, color: '#00cc44' },
]

const recentScans = [
  {
    id: 1,
    url: 'https://suspicious-bank-login.com/verify',
    threat: 'Phishing',
    severity: 'critical',
    confidence: '98%',
    time: '2 minutes ago',
  },
  {
    id: 2,
    url: 'https://example.com/download.exe',
    threat: 'Malware',
    severity: 'high',
    confidence: '87%',
    time: '15 minutes ago',
  },
  {
    id: 3,
    url: 'https://promo-offer-today.xyz',
    threat: 'Spam',
    severity: 'medium',
    confidence: '72%',
    time: '1 hour ago',
  },
  {
    id: 4,
    url: 'https://google.com',
    threat: 'Safe',
    severity: 'safe',
    confidence: '99%',
    time: '2 hours ago',
  },
]

const severityMap = {
  critical: 'destructive',
  high: 'destructive',
  medium: 'warning',
  low: 'info',
  safe: 'success',
} as const

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Threat Dashboard</h1>
        <p className="text-muted-foreground mt-1">Real-time threat monitoring and analytics</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Scans"
          value="1,247"
          change="↑ 24% this week"
          changeType="increase"
          icon={TrendingUp}
          color="primary"
        />
        <StatCard
          label="Threats Detected"
          value="287"
          change="↓ 12% vs last week"
          changeType="decrease"
          icon={AlertTriangle}
          color="destructive"
        />
        <StatCard
          label="Safe URLs"
          value="960"
          change="↑ 5% this week"
          changeType="increase"
          icon={ShieldCheck}
          color="success"
        />
        <StatCard
          label="Detection Rate"
          value="98.2%"
          change="↑ 2.1% this week"
          changeType="increase"
          icon={Zap}
          color="warning"
        />
      </div>

      {/* Recent Alerts */}
      <div>
        <h2 className="text-xl font-bold mb-4">Recent Critical Alerts</h2>
        <div className="space-y-3">
          <ThreatAlert
            severity="critical"
            title="Phishing Attempt Detected"
            description="High-risk phishing URL targeting bank credentials detected in incoming email"
            timestamp="2 minutes ago"
          />
          <ThreatAlert
            severity="high"
            title="Suspicious Domain Activity"
            description="Domain registered 3 days ago showing phishing patterns similar to known attacks"
            timestamp="15 minutes ago"
          />
          <ThreatAlert
            severity="medium"
            title="Suspicious Message Pattern"
            description="SMS message matches keywords associated with common scams"
            timestamp="1 hour ago"
          />
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Threat Trends */}
        <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold mb-4">Threat Trends (7 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={threatTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="date" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip 
                contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)' }}
                labelStyle={{ color: 'var(--foreground)' }}
              />
              <Legend />
              <Line type="monotone" dataKey="phishing" stroke="var(--destructive)" strokeWidth={2} />
              <Line type="monotone" dataKey="malware" stroke="var(--warning)" strokeWidth={2} />
              <Line type="monotone" dataKey="spam" stroke="var(--info)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Detection Type Distribution */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold mb-4">Detection Types</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={detectionTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {detectionTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)' }}
                labelStyle={{ color: 'var(--foreground)' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Scans Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-bold">Recent Scans</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">URL</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Threat Type</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Confidence</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Time</th>
              </tr>
            </thead>
            <tbody>
              {recentScans.map((scan) => (
                <tr key={scan.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono text-primary truncate">{scan.url}</td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        scan.severity === 'critical'
                          ? 'bg-destructive/20 text-destructive'
                          : scan.severity === 'high'
                          ? 'bg-destructive/15 text-destructive'
                          : scan.severity === 'medium'
                          ? 'bg-warning/20 text-warning'
                          : 'bg-success/20 text-success'
                      }`}
                    >
                      {scan.threat}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{scan.confidence}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{scan.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
