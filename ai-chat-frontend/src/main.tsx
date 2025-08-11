import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ErrorBoundary from './components/ErrorBoundary'
import { ThemeProvider } from './context/ThemeContext'
import App from '@/App.tsx'
import ReactBasics from './examples/ReactBasics'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <ThemeProvider>
        {/* <App /> */}
        <ReactBasics />
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>,
)
