import { createRootRoute, createRoute, createRouter, lazyRouteComponent, Link, notFound } from '@tanstack/react-router'
import { Typography } from '@mui/material'
import { Layout } from './Layout'
import { Home } from './Home'
import { About, Documentation, chapters } from './Documentation'

const root = createRootRoute({
  component: Layout,
  notFoundComponent: () => (
    <section className="page">
      <title>Page introuvable · Prisme</title>
      <Typography variant="h1">Page introuvable</Typography>
      <Link to="/">Revenir à l’accueil</Link>
    </section>
  ),
})

const home = createRoute({ getParentRoute: () => root, path: '/', component: Home })
const about = createRoute({ getParentRoute: () => root, path: '/a-propos', component: About })
const example = createRoute({
  getParentRoute: () => root,
  path: '/exemple',
  component: lazyRouteComponent(() => import('./Example'), 'Example'),
})
const docs = createRoute({
  getParentRoute: () => root,
  path: '/documentation',
  component: () => <Documentation />,
})
const chapter = createRoute({
  getParentRoute: () => root,
  path: '/documentation/$slug',
  loader: ({ params }) => {
    const entry = chapters.find(item => item.slug === params.slug)
    // eslint-disable-next-line @typescript-eslint/only-throw-error -- TanStack reconnaît cet objet pour afficher la page 404.
    if (!entry) throw notFound()
    return entry
  },
  component: () => <Documentation chapter={chapter.useLoaderData()} />,
})

export const router = createRouter({
  routeTree: root.addChildren([home, example, docs, chapter, about]),
  scrollRestoration: true,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
