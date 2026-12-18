import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { Example } from './Example'
import { seriesLimits } from './api/mean'

function setup() {
  const client = new QueryClient()
  render(
    <QueryClientProvider client={client}>
      <Example />
    </QueryClientProvider>,
  )
  const user = userEvent.setup()
  const input = screen.getByRole('textbox', { name: 'Série de nombres' })
  const submit = screen.getByRole('button', { name: 'Calculer' })
  return { client, user, input, submit }
}

test('accepte les bornes publiées par l’API et refuse une valeur de trop', async () => {
  const path = resolve(import.meta.dirname, '../../../contracts/openapi.json')
  const schema: unknown = JSON.parse(readFileSync(path, 'utf8'))
  expect(schema).toMatchObject({
    components: { schemas: { MeanRequest: { properties: { values: seriesLimits } } } },
  })

  const { maxItems, items } = seriesLimits
  const values = [items.minimum, items.maximum, ...Array<number>(maxItems - 2).fill(0)]
  const post = vi.fn().mockResolvedValue(Response.json({ count: maxItems, mean: 0 }))
  vi.stubGlobal('fetch', post)
  const { user, input, submit } = setup()
  await user.clear(input)
  await user.paste(values.join(' '))
  await user.click(submit)
  await screen.findByText(`${String(maxItems)} valeurs`)
  await user.type(input, ' 0')
  await user.click(submit)
  expect(input.getAttribute('aria-invalid')).toBe('true')
  expect(post).toHaveBeenCalledTimes(1)
})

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

test('accepte le signe moins affiché dans l’aide et un zéro explicite', async () => {
  const post = vi.fn<(request: Request) => Promise<Response>>()
    .mockResolvedValue(Response.json({ count: 2, mean: -5e99 }))
  vi.stubGlobal('fetch', post)
  const { user, input, submit } = setup()
  await user.clear(input)
  await user.paste('−1e100 0e-400')
  await user.click(submit)
  expect(post).toHaveBeenCalledTimes(1)
  expect(await post.mock.calls[0]?.[0].json()).toEqual({ values: [-1e100, 0] })
})

test.each(['9007199254740993', '−1,0000000000000001', '0.10000000000000001', '1e-400', '4e-324'])(
  'signale la première perte de précision pour %s avant tout envoi',
  async token => {
    const post = vi.fn()
    vi.stubGlobal('fetch', post)
    const { user, input, submit } = setup()
    await user.clear(input)
    await user.paste(`+001,2300e+2 ${token} 0,10`)
    await user.click(submit)
    expect(post).not.toHaveBeenCalled()
    expect(input.getAttribute('aria-invalid')).toBe('true')
    screen.getByText(/mesure 2 serait arrondie/i)
  },
)

test.each([
  ['+0009007199254740992,00', 9007199254740992, '9007199254740992'],
  ['−,012300456789012344E+2', -1.2300456789012344, '-1,2300456789012344'],
  ['50e-325', 5e-324, '5e-324'],
] as const)('permet de réutiliser la moyenne de %s sans perte', async (text, value, display) => {
  const post = vi.fn<(request: Request) => Promise<Response>>()
    .mockImplementation(() => Promise.resolve(Response.json({ count: 1, mean: value })))
  vi.stubGlobal('fetch', post)
  const { user, input, submit } = setup()
  await user.clear(input)
  await user.paste(text)
  await user.click(submit)
  const output = within(screen.getByRole('status'))
  const result = (await output.findByText(display)).textContent
  await user.clear(input)
  await user.paste(result)
  await user.click(submit)
  await output.findByText(display)
  output.getByText('1 valeur')
  expect(post).toHaveBeenCalledTimes(2)
  for (const [request] of post.mock.calls) {
    expect(await request.json()).toEqual({ values: [value] })
  }
})

test.each(['', 'abc', '1e101', '-1e101', '1 2,3,4'])('bloque une série invalide "%s"', async text => {
  const post = vi.fn()
  vi.stubGlobal('fetch', post)
  const { user, input, submit } = setup()
  await user.clear(input)
  if (text) await user.type(input, text)
  await user.click(submit)

  expect(input.getAttribute('aria-invalid')).toBe('true')
  expect(post).not.toHaveBeenCalled()
})

test('ignore le résultat tardif de la saisie précédente', async () => {
  let release: (() => void) | undefined
  const previous = new Promise<Response>(resolve => {
    release = () => { resolve(Response.json({ count: 4, mean: 5 })) }
  })
  const post = vi.fn().mockReturnValueOnce(previous).mockResolvedValueOnce(Response.json({ count: 1, mean: 8 }))
  vi.stubGlobal('fetch', post)
  const { client, user, input, submit } = setup()
  await user.click(submit)
  expect(submit.hasAttribute('disabled')).toBe(true)
  await user.clear(input)
  await user.type(input, '8')
  await user.click(submit)
  await screen.findByText('1 valeur')

  release?.()
  await waitFor(() => { expect(client.isMutating()).toBe(0) })
  screen.getByText('1 valeur')
  expect(screen.queryByText('4 valeurs')).toBeNull()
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
