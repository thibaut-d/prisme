import { createMemoryHistory, RouterProvider } from '@tanstack/react-router'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { router } from './router'
import { AppTheme } from './theme'

function openHome() {
  vi.stubGlobal('scrollTo', vi.fn())
  router.update({ history: createMemoryHistory({ initialEntries: ['/'] }) })
  render(
    <AppTheme>
      <RouterProvider router={router} />
    </AppTheme>,
  )
  return userEvent.setup()
}

test('ouvre la documentation depuis l’accueil et mémorise le thème', async () => {
  const user = openHome()

  const chapter = await screen.findByRole('link', { name: /Calcul scientifique/ })
  await user.click(chapter)
  await screen.findByRole('heading', { level: 1, name: 'Calcul scientifique' })
  expect(router.state.location.pathname).toBe('/documentation/science')

  await user.click(screen.getByRole('button', { name: 'Activer le thème sombre' }))
  expect(localStorage.getItem('prisme-theme')).toBe('dark')
  screen.getByRole('button', { name: 'Activer le thème clair' })
})

test('le tiroir mobile donne accès aux mêmes pages et se ferme après navigation', async () => {
  const user = openHome()
  const desktop = await screen.findByRole('navigation', { name: 'Menu principal' })
  const destinations = (menu: HTMLElement) => within(menu).getAllByRole('link')
    .map(link => [link.textContent, link.getAttribute('href')])
  const expected = destinations(desktop)
  const open = screen.getByRole('button', { name: 'Ouvrir le menu' })
  await user.click(open)
  const panel = await screen.findByRole('dialog', { name: 'Menu principal' })
  const mobile = within(panel).getByRole('navigation', { name: 'Menu principal' })
  expect(destinations(mobile)).toEqual(expected)

  await user.click(within(mobile).getByRole('link', { name: 'À propos' }))
  await screen.findByRole('heading', { level: 1, name: 'À propos de Prisme' })
  expect(router.state.location.pathname).toBe('/a-propos')
  expect(open.getAttribute('aria-expanded')).toBe('false')
})
