import './index.css';
import { hydrate, render } from 'preact';
import App from './App.tsx';

const rootEl = document.getElementById('root')!;

if (rootEl.hasChildNodes()) {
  hydrate(<App />, rootEl);
} else {
  render(<App />, rootEl);
}

// Optional Umami installation. No analytics script loads without both build variables.
const scriptUrl = import.meta.env.VITE_UMAMI_SCRIPT_URL
const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID
if (websiteId && scriptUrl?.startsWith('https://')) {
  const script = document.createElement('script')
  script.src = scriptUrl
  script.dataset.websiteId = websiteId
  document.head.append(script)
}