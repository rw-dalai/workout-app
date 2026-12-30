import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {QueryClientProvider} from '@tanstack/react-query'
import {RouterProvider} from 'react-router/dom'
import '@/index.css'
import {router} from '@/app/router.tsx'
import {queryClient} from '@/lib/query-client.ts'

const root = createRoot(document.getElementById('root')!);

root.render(
  <StrictMode>
    {/* TANSTACK: der Provider gibt den Client an alle Komponenten darunter */}
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router}/>
    </QueryClientProvider>
  </StrictMode>,
)
