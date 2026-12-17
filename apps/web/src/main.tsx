import '@fontsource-variable/roboto/index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'
import { AppTheme } from './theme'
import { router } from './router'
import './styles.css'

const root = document.getElementById('root')
if (!root) throw new Error("Point de montage de l’application introuvable")

const queryClient = new QueryClient()

createRoot(root).render(
  <StrictMode>
    <AppTheme>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </AppTheme>
  </StrictMode>,
)
