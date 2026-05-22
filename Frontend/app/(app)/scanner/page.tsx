'use client'

import { useState } from 'react'
import { ThreatAlert, type ThreatSeverity } from '@/components/threat-alert'
import { Link as LinkIcon, Copy, ExternalLink, Loader2 } from 'lucide-react'

interface ScanResult {
  url: string
  severity: ThreatSeverity
  threat: string
  confidence: number
  details: {
    domain: string
    registrationDate: string
    reputation: string
    ssl: boolean
  }
  similarThreats: string[]
  recommendation: string
}

export default function ScannerPage() {
  const [url, setUrl] = useState('')
  const [isScanning, setIsScanning] = useState(false)
  const [result, setResult] = useState<ScanResult | null>(null)
  const [recentScans, setRecentScans] = useState<Array<{ url: string; severity: ThreatSeverity; threat: string }>>([
    { url: 'https://example-bank.com/login', severity: 'critical', threat: 'Phishing' },
    { url: 'https://secure-google.com', severity: 'high', threat: 'Spoofing' },
    { url: 'https://github.com', severity: 'safe', threat: 'Verified' },
  ])

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url.trim()) return

    setIsScanning(true)

    // Simulate API call
    setTimeout(() => {
      const mockResults: Record<string, ScanResult> = {
        'https://suspicious-bank-login.com/verify': {
          url: 'https://suspicious-bank-login.com/verify',
          severity: 'critical',
          threat: 'Phishing',
          confidence: 98,
          details: {
            domain: 'suspicious-bank-login.com',
            registrationDate: '2024-05-15',
            reputation: 'Very Poor',
            ssl: true,
          },
          similarThreats: ['suspicious-bank.ru', 'bank-verify.xyz'],
          recommendation: 'This is a confirmed phishing site. Do not enter any credentials.',
        },
        'https://example.com': {
          url: 'https://example.com',
          severity: 'safe',
          threat: 'Verified Safe',
          confidence: 99,
          details: {
            domain: 'example.com',
            registrationDate: '1995-08-01',
            reputation: 'Good',
            ssl: true,
          },
          similarThreats: [],
          recommendation: 'This website has a good reputation and is safe to visit.',
        },
      }

      const scanResult = mockResults[url] || {
        url,
        severity: 'medium' as ThreatSeverity,
        threat: 'Unknown Risk',
        confidence: 45,
        details: {
          domain: new URL(url).hostname,
          registrationDate: 'Unknown',
          reputation: 'Neutral',
          ssl: url.startsWith('https'),
        },
        similarThreats: [],
        recommendation: 'Exercise caution when visiting this site.',
      }

      setResult(scanResult)
      setRecentScans((prev) => [
        { url, severity: scanResult.severity, threat: scanResult.threat },
        ...prev.slice(0, 4),
      ])
      setUrl('')
      setIsScanning(false)
    }, 1500)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">URL Scanner</h1>
        <p className="text-muted-foreground mt-1">Analyze URLs for phishing, malware, and suspicious content</p>
      </div>

      {/* Scanner Input */}
      <div className="bg-card border border-border rounded-lg p-8">
        <form onSubmit={handleScan} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-3">Enter URL to Scan</label>
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full pl-12 pr-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                disabled={isScanning || !url.trim()}
                className="bg-primary hover:bg-primary/90 disabled:bg-primary/50 text-primary-foreground font-semibold px-6 py-3 rounded-lg transition-colors flex items-center gap-2"
              >
                {isScanning ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Scanning...
                  </>
                ) : (
                  'Scan Now'
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Tips */}
        <div className="mt-6 p-4 bg-secondary rounded-lg border border-border">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold">Tip:</span> Always verify the URL in your browser&apos;s address bar before entering credentials. PhishGuard blocks many threats, but staying vigilant is important.
          </p>
        </div>
      </div>

      {/* Scan Result */}
      {result && (
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Scanned URL</p>
                <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg border border-border">
                  <code className="flex-1 text-sm font-mono text-primary">{result.url}</code>
                  <button className="p-2 hover:bg-muted rounded transition-colors">
                    <Copy size={16} />
                  </button>
                  <a href={result.url} target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-muted rounded transition-colors">
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>

              {/* Threat Assessment */}
              <ThreatAlert
                severity={result.severity}
                title={result.threat}
                description={`Confidence: ${result.confidence}%`}
              />

              {/* Recommendation */}
              <div className="p-4 bg-info/10 border border-info/50 rounded-lg">
                <p className="text-sm font-semibold text-foreground mb-1">Recommendation</p>
                <p className="text-sm text-muted-foreground">{result.recommendation}</p>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <p className="text-xs text-muted-foreground font-semibold mb-2">Domain</p>
                  <p className="text-sm font-mono">{result.details.domain}</p>
                </div>
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <p className="text-xs text-muted-foreground font-semibold mb-2">Registration</p>
                  <p className="text-sm">{result.details.registrationDate}</p>
                </div>
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <p className="text-xs text-muted-foreground font-semibold mb-2">Reputation</p>
                  <p className="text-sm">{result.details.reputation}</p>
                </div>
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <p className="text-xs text-muted-foreground font-semibold mb-2">SSL Certificate</p>
                  <p className="text-sm">{result.details.ssl ? '✓ Present' : '✗ Missing'}</p>
                </div>
              </div>

              {/* Similar Threats */}
              {result.similarThreats.length > 0 && (
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <p className="text-xs text-muted-foreground font-semibold mb-3">Similar Threats Detected</p>
                  <div className="space-y-2">
                    {result.similarThreats.map((threat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-destructive">
                        <span>•</span>
                        <code className="font-mono">{threat}</code>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Recent Scans */}
      {recentScans.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold mb-4">Recent Scans</h3>
          <div className="space-y-3">
            {recentScans.map((scan, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-secondary rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-mono text-primary truncate">{scan.url}</p>
                </div>
                <span
                  className={`flex-shrink-0 ml-4 text-xs font-semibold px-2.5 py-1 rounded ${
                    scan.severity === 'critical' || scan.severity === 'high'
                      ? 'bg-destructive/20 text-destructive'
                      : scan.severity === 'medium'
                      ? 'bg-warning/20 text-warning'
                      : 'bg-success/20 text-success'
                  }`}
                >
                  {scan.threat}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
