'use client'

import { useState } from 'react'
import { ThreatAlert, type ThreatSeverity } from '@/components/threat-alert'
import { MessageSquare, AlertTriangle, Copy, Loader2, CheckCircle2 } from 'lucide-react'

interface AnalysisResult {
  severity: ThreatSeverity
  threat: string
  confidence: number
  keywords: Array<{ word: string; type: 'phishing' | 'urgency' | 'credential' | 'scam' }>
  details: {
    sender: string
    contentLength: number
    urlCount: number
    timestamp: string
  }
  recommendation: string
}

const scamPatterns = {
  'verify account': { type: 'phishing', category: 'Credential Request' },
  'confirm identity': { type: 'phishing', category: 'Credential Request' },
  'update payment': { type: 'phishing', category: 'Financial' },
  'act now': { type: 'urgency', category: 'Urgency Tactic' },
  'limited time': { type: 'urgency', category: 'Urgency Tactic' },
  'claim reward': { type: 'scam', category: 'Prize Scam' },
  'you won': { type: 'scam', category: 'Prize Scam' },
  'click here': { type: 'phishing', category: 'Malicious Link' },
  'suspicious activity': { type: 'phishing', category: 'False Alert' },
}

export default function SMSDetectionPage() {
  const [message, setMessage] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [recentMessages, setRecentMessages] = useState<Array<{ message: string; severity: ThreatSeverity; threat: string; time: string }>>([
    {
      message: 'Your bank account has suspicious activity. Verify now: bit.ly/bank-verify',
      severity: 'critical',
      threat: 'Phishing',
      time: '5 mins ago',
    },
    {
      message: 'Congratulations! You won $1000. Claim now: example.com/claim',
      severity: 'high',
      threat: 'Prize Scam',
      time: '2 hours ago',
    },
    {
      message: 'Hi, this is Amazon confirming your order #12345',
      severity: 'safe',
      threat: 'Legitimate',
      time: '1 day ago',
    },
  ])

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return

    setIsAnalyzing(true)

    try {
      const response = await fetch('http://localhost:8000/api/v1/predict-sms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      })

      if (!response.ok) {
        throw new Error('Analysis failed')
      }

      const analysisResult = await response.json()
      setResult(analysisResult)
      
      setRecentMessages((prev) => [
        {
          message: message.substring(0, 80) + (message.length > 80 ? '...' : ''),
          severity: analysisResult.severity as ThreatSeverity,
          threat: analysisResult.threat,
          time: 'now',
        },
        ...prev.slice(0, 4),
      ])
      setMessage('')
    } catch (error) {
      console.error('Error analyzing message:', error)
      // You might want to add a toast notification here
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">SMS Detection</h1>
        <p className="text-muted-foreground mt-1">Analyze text messages and SMS for phishing and scam patterns</p>
      </div>

      {/* Analysis Input */}
      <div className="bg-card border border-border rounded-lg p-8">
        <form onSubmit={handleAnalyze} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-3">Paste Message to Analyze</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Paste SMS or message content here..."
              className="w-full p-4 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={5}
            />
            <div className="flex justify-between items-center mt-3">
              <span className="text-xs text-muted-foreground">{message.length} characters</span>
              <button
                type="submit"
                disabled={isAnalyzing || !message.trim()}
                className="bg-primary hover:bg-primary/90 disabled:bg-primary/50 text-primary-foreground font-semibold px-6 py-2 rounded-lg transition-colors flex items-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Analyze Now'
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Tips */}
        <div className="mt-6 p-4 bg-secondary rounded-lg border border-border">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold">Tip:</span> Common scam indicators include urgency tactics, requests for personal information, suspicious links, and offers that seem too good to be true.
          </p>
        </div>
      </div>

      {/* Analysis Result */}
      {result && (
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="space-y-4">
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
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <p className="text-xs text-muted-foreground font-semibold mb-2">Length</p>
                  <p className="text-sm">{result.details.contentLength} chars</p>
                </div>
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <p className="text-xs text-muted-foreground font-semibold mb-2">Links Detected</p>
                  <p className="text-sm">{result.details.urlCount}</p>
                </div>
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <p className="text-xs text-muted-foreground font-semibold mb-2">Sender</p>
                  <p className="text-sm text-muted-foreground">Unknown</p>
                </div>
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <p className="text-xs text-muted-foreground font-semibold mb-2">Status</p>
                  <p className="text-sm text-destructive font-semibold">Flagged</p>
                </div>
              </div>

              {/* Detected Keywords */}
              {result.keywords.length > 0 && (
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <p className="text-xs text-muted-foreground font-semibold mb-3">Detected Threat Indicators</p>
                  <div className="flex flex-wrap gap-2">
                    {result.keywords.map((kw, idx) => (
                      <span
                        key={idx}
                        className={`text-xs font-medium px-2.5 py-1.5 rounded-full ${
                          kw.type === 'phishing'
                            ? 'bg-destructive/20 text-destructive'
                            : kw.type === 'urgency'
                            ? 'bg-warning/20 text-warning'
                            : 'bg-destructive/20 text-destructive'
                        }`}
                      >
                        {kw.word}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* No Keywords Found */}
              {result.keywords.length === 0 && result.severity === 'safe' && (
                <div className="p-4 bg-success/10 border border-success/50 rounded-lg flex items-start gap-3">
                  <CheckCircle2 className="text-success flex-shrink-0 mt-0.5" size={20} />
                  <div>
                    <p className="text-sm font-semibold text-foreground">No threat indicators detected</p>
                    <p className="text-sm text-muted-foreground mt-1">This message does not match known scam patterns.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Recent Messages */}
      {recentMessages.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold mb-4">Recent Analyses</h3>
          <div className="space-y-3">
            {recentMessages.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-secondary rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground truncate">{item.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.time}</p>
                </div>
                <span
                  className={`flex-shrink-0 ml-4 text-xs font-semibold px-2.5 py-1 rounded ${
                    item.severity === 'critical' || item.severity === 'high'
                      ? 'bg-destructive/20 text-destructive'
                      : item.severity === 'medium'
                      ? 'bg-warning/20 text-warning'
                      : 'bg-success/20 text-success'
                  }`}
                >
                  {item.threat}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
