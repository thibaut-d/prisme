import createClient from 'openapi-fetch'
import type { paths } from './schema'

const client = createClient<paths>({
  baseUrl: window.location.origin,
  fetch: request => fetch(request),
})

export async function calculateMean(values: number[]) {
  const { data, response } = await client.POST('/api/mean', {
    body: { values },
    signal: AbortSignal.timeout(15_000),
  })
  if (!data) {
    throw new Error(response.status === 422 ? 'invalid' : 'unavailable')
  }
  return data
}
