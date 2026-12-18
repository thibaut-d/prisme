import createClient from 'openapi-fetch'
import type { paths } from './schema'

// Les types générés réduisent ce champ à number[]. Le test du formulaire
// compare ces contraintes au schéma OpenAPI publié par l’API.
export const seriesLimits = {
  minItems: 1,
  maxItems: 1000,
  items: { minimum: -1e100, maximum: 1e100 },
} as const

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
