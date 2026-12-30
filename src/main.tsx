import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {QueryClientProvider} from '@tanstack/react-query'
import './index.css'
import {App} from './App.tsx'
import {queryClient} from './lib/query-client.ts'

const root = createRoot(document.getElementById('root')!);

root.render(
  <StrictMode>
    {/* TANSTACK: der Provider gibt den Client an alle Komponenten darunter */}
    <QueryClientProvider client={queryClient}>
      <App/>
    </QueryClientProvider>
  </StrictMode>,
)
