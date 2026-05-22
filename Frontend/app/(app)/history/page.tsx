'use client'

import { useState } from 'react'
import { Search, Trash2, Download, Filter } from 'lucide-react'

interface HistoryEntry {
  id: number
  type: 'url' | 'sms'
  content: string
  threat: string
  severity: 'critical' | 'high' | 'medium' | 'low' | 'safe'
  confidence: number
  timestamp: string
  date: Date
}

const mockHistory: HistoryEntry[] = [
  {
    id: 1,
    type: 'url',
    content: 'https://suspicious-bank-login.com/verify',
    threat: 'Phishing',
    severity: 'critical',
    confidence: 98,
    timestamp: 'Today 2:15 PM',
    date: new Date(),
  },
  {
    id: 2,
    type: 'sms',
    content: 'Your account needs verification. Click here: [link]',
    threat: 'Phishing',
    severity: 'high',
    confidence: 87,
    timestamp: 'Today 1:45 PM',
    date: new Date(Date.now() - 30 * 60000),
  },
  {
    id: 3,
    type: 'url',
    content: 'https://example-download.xyz/file.exe',
    threat: 'Malware',
    severity: 'high',
    confidence: 92,
    timestamp: 'Today 12:30 PM',
    date: new Date(Date.now() - 2 * 60 * 60000),
  },
  {
    id: 4,
    type: 'sms',
    content: 'Congratulations! You won $1000. Claim now!',
    threat: 'Prize Scam',
    severity: 'high',
    confidence: 85,
    timestamp: 'Yesterday 11:20 AM',
    date: new Date(Date.now() - 24 * 60 * 60000),
  },
  {
    id: 5,
    type: 'url',
    content: 'https://google.com',
    threat: 'Safe',
    severity: 'safe',
    confidence: 99,
    timestamp: 'Yesterday 9:15 AM',
    date: new Date(Date.now() - 24 * 60 * 60000),
  },
  {
    id: 6,
    type: 'url',
    content: 'https://github.com',
    threat: 'Safe',
    severity: 'safe',
    confidence: 99,
    timestamp: '2 days ago',
    date: new Date(Date.now() - 48 * 60 * 60000),
  },
]

export default function HistoryPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterSeverity, setFilterSeverity] = useState<string | 'all'>('all')
  const [filterType, setFilterType] = useState<string | 'all'>('all')

  const filteredHistory = mockHistory.filter((entry) => {
    const matchSearch = entry.content.toLowerCase().includes(searchTerm.toLowerCase()) || entry.threat.toLowerCase().includes(searchTerm.toLowerCase())
    const matchSeverity = filterSeverity === 'all' || entry.severity === filterSeverity
    const matchType = filterType === 'all' || entry.type === filterType
    return matchSearch && matchSeverity && matchType
  })

  const severityColors = {
    critical: 'bg-destructive/20 text-destructive',
    high: 'bg-destructive/15 text-destructive',
    medium: 'bg-warning/20 text-warning',
    low: 'bg-info/20 text-info',
    safe: 'bg-success/20 text-success',
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Scan History</h1>
        <p className="text-muted-foreground mt-1">Review all your previous scans and analyses</p>
      </div>

      {/* Filters and Search */}
      <div className="bg-card border border-border rounded-lg p-6 space-y-4">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium mb-3">Search History</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by URL, message, or threat type..."
              className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Severity</label>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Severities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
              <option value="safe">Safe</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Type</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Types</option>
              <option value="url">URL Scans</option>
              <option value="sms">SMS Analysis</option>
            </select>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center pt-2">
          <p className="text-sm text-muted-foreground">
            Showing {filteredHistory.length} of {mockHistory.length} results
          </p>
          <button className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary rounded-lg transition-colors">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* History Table */}
      {filteredHistory.length > 0 ? (
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Content</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Threat</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Confidence</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Date/Time</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredHistory.map((entry) => (
                  <tr key={entry.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                    <td className="px-6 py-4 text-sm">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/20 text-primary">
                        {entry.type === 'url' ? 'URL' : 'SMS'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-mono text-primary max-w-xs truncate">{entry.content}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${severityColors[entry.severity]}`}>
                        {entry.threat}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">{entry.confidence}%</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{entry.timestamp}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-muted-foreground hover:text-destructive transition-colors p-1">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-lg p-12 text-center">
          <p className="text-muted-foreground mb-2">No results found</p>
          <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  )
}
