import { createMemoryHistory, RouterProvider } from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { router } from './router'
import { AppTheme } from './theme'

test('ouvre la documentation depuis l’accueil et mémorise le thème', async () => {
  vi.stubGlobal('scrollTo', vi.fn())
  router.update({ history: createMemoryHistory({ initialEntries: ['/'] }) })
  const user = userEvent.setup()
  render(
    <AppTheme>
      <RouterProvider router={router} />
    </AppTheme>,
  )

  const chapter = await screen.findByRole('link', { name: /Calcul scientifique/ })
  await user.click(chapter)
  await screen.findByRole('heading', { level: 1, name: 'Calcul scientifique' })
  expect(router.state.location.pathname).toBe('/documentation/science')

  await user.click(screen.getByRole('button', { name: 'Activer le thème sombre' }))
  expect(localStorage.getItem('prisme-theme')).toBe('dark')
  screen.getByRole('button', { name: 'Activer le thème clair' })
})
