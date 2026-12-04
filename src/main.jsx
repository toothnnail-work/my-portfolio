import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Analytics } from '@vercel/analytics/react'

// Report ?ref=name visits as /ref/name so each application link shows up in Web Analytics
const withRef = (event) => {
  const url = new URL(event.url)
  const ref = url.searchParams.get('ref')
  if (!ref) return event
  url.pathname = '/ref/' + ref.toLowerCase().replace(/[^a-z0-9-]/g, '')
  url.search = ''
  return { ...event, url: url.toString() }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Analytics beforeSend={withRef} />
  </StrictMode>,
)
