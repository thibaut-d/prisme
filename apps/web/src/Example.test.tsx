import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { Example } from './Example'

function setup() {
  render(
    <QueryClientProvider client={new QueryClient()}>
      <Example />
    </QueryClientProvider>,
  )
  const user = userEvent.setup()
  const input = screen.getByRole('textbox', { name: 'Série de nombres' })
  const submit = screen.getByRole('button', { name: 'Calculer' })
  return { user, input, submit }
}

test('accepte les décimales françaises et efface le résultat après modification', async () => {
  const post = vi.fn<(request: Request) => Promise<Response>>()
    .mockResolvedValue(Response.json({ count: 2, mean: 3.25 }))
  vi.stubGlobal('fetch', post)

  const { user, input, submit } = setup()
  await user.clear(input)
  await user.type(input, '2,5 4')
  await user.click(submit)

  await screen.findByText('3,25')
  screen.getByText('2 valeurs')
  expect(post).toHaveBeenCalledTimes(1)
  const request = post.mock.calls[0]?.[0]
  expect(request?.method).toBe('POST')
  expect(request?.url).toBe(new URL('/api/mean', location.origin).href)
  expect(await request?.json()).toEqual({ values: [2.5, 4] })

  await user.clear(input)
  expect(screen.queryByText('3,25')).toBeNull()
})

test.each(['', 'abc', '1e101', '1 2,3,4'])('bloque une série invalide "%s"', async text => {
  const post = vi.fn()
  vi.stubGlobal('fetch', post)
  const { user, input, submit } = setup()
  await user.clear(input)
  if (text) await user.type(input, text)
  await user.click(submit)

  expect(input.getAttribute('aria-invalid')).toBe('true')
  expect(post).not.toHaveBeenCalled()
})

test('distingue la validation côté serveur et une panne de connexion', async () => {
  const post = vi.fn()
    .mockResolvedValueOnce(Response.json({ detail: [] }, { status: 422 }))
    .mockRejectedValueOnce(new TypeError())
  vi.stubGlobal('fetch', post)
  const { user, submit } = setup()
  await user.click(submit)
  await screen.findByText(/refusé la série/)
  await user.click(submit)
  await screen.findByText(/Calcul indisponible/)
})
