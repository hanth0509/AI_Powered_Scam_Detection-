# PhishGuard - AI-Powered Scam Detection Dashboard

A modern, dark-themed cybersecurity SaaS dashboard for AI-powered detection of phishing, malware, and SMS scams with real-time threat monitoring and analytics.

## Features

- **URL Scanner**: Analyze suspicious URLs for phishing, malware, and spoofing threats
- **SMS Detection**: Detect scam patterns and phishing attempts in text messages
- **Real-time Dashboard**: Monitor threats and view comprehensive analytics with charts
- **Threat Alerts**: Get instant notifications for critical and high-risk detections
- **Scan History**: Track and filter all your security scans with detailed reports
- **User Settings**: Manage profile, security, API keys, and notification preferences
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: React 19, Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4.2 with OKLch color system
- **Charts & Data Visualization**: Recharts
- **Icons**: Lucide React
- **UI Components**: shadcn/ui
- **Authentication**: Login and registration pages (ready for backend integration)

## Project Structure

```
app/
├── page.tsx                    # Login page
├── register/
│   └── page.tsx               # Registration page
├── (app)/                      # Protected app routes
│   ├── layout.tsx             # App layout with sidebar & navbar
│   ├── dashboard/
│   │   └── page.tsx           # Threat dashboard with analytics
│   ├── scanner/
│   │   └── page.tsx           # URL scanner tool
│   ├── sms/
│   │   └── page.tsx           # SMS detection tool
│   ├── history/
│   │   └── page.tsx           # Scan history and filters
│   └── settings/
│       └── page.tsx           # User settings and preferences
├── layout.tsx                 # Root layout
└── globals.css               # Dark theme with cybersecurity colors

components/
├── app-sidebar.tsx            # Sidebar navigation
├── app-navbar.tsx             # Top navigation bar
├── stat-card.tsx              # Statistics card component
├── threat-alert.tsx           # Threat severity alert component
├── loading-skeleton.tsx        # Loading placeholder skeletons
└── empty-state.tsx            # Empty state component
```

## Color System

The dashboard uses a dark cybersecurity theme with the following color scheme:

- **Background**: Deep black (oklch(0.08 0 0))
- **Card**: Dark gray (oklch(0.12 0 0))
- **Primary**: Blue (oklch(0.5 0.16 264.376))
- **Destructive**: Red (oklch(0.5 0.2 25)) - Phishing/Critical alerts
- **Warning**: Yellow (oklch(0.65 0.2 60)) - Medium severity
- **Success**: Green (oklch(0.6 0.15 140)) - Safe content
- **Info**: Blue (oklch(0.5 0.16 264.376)) - Analytics and data

## Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm/yarn
- Modern web browser

### Installation

1. Clone the repository
2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Default Credentials

- Email: `user@example.com`
- Password: `password`

## Usage

### URL Scanner

1. Navigate to the URL Scanner page
2. Paste a URL in the input field
3. Click "Scan Now" to analyze the URL
4. Review the threat assessment and detailed analysis

### SMS Detection

1. Go to SMS Detection page
2. Paste the text message content
3. Click "Analyze Now" to check for scam patterns
4. Review detected threat indicators and recommendations

### Dashboard

- View real-time threat statistics
- Monitor threat trends over the past 7 days
- Review recent scans with severity levels
- Access critical alerts section

### History

- Filter scans by severity level and type
- Search through scan history
- Export scan records
- Delete individual entries

## Integration Points

The dashboard is designed to work with a FastAPI backend. Key integration points:

- `POST /api/scan/url` - Analyze URLs
- `POST /api/scan/sms` - Analyze SMS messages
- `GET /api/scans/history` - Fetch scan history
- `GET /api/dashboard/stats` - Get dashboard statistics
- `POST /api/auth/login` - User authentication
- `POST /api/auth/register` - User registration

## Future Enhancements

- Backend API integration with FastAPI
- Real database for storing scans and users
- Email notification system
- Browser extension for real-time URL checking
- Advanced ML-based threat detection
- API rate limiting and usage analytics
- Custom threat rules and whitelisting
- Team collaboration features

## Customization

### Changing Colors

Edit the CSS variables in `app/globals.css`:

```css
:root {
  --primary: oklch(0.5 0.16 264.376);
  --destructive: oklch(0.5 0.2 25);
  --warning: oklch(0.65 0.2 60);
  --success: oklch(0.6 0.15 140);
  /* ... other colors ... */
}
```

### Adding New Pages

1. Create new directory in `app/(app)/`
2. Add `page.tsx` with your component
3. Update sidebar navigation in `components/app-sidebar.tsx`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Support

For issues, questions, or feedback, please create an issue in the repository.

---

Built with v0 and modern web technologies.
