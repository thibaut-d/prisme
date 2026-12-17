import { Link } from '@tanstack/react-router'
import { Typography } from '@mui/material'
import FunctionsRounded from '@mui/icons-material/FunctionsRounded'
import DashboardOutlined from '@mui/icons-material/DashboardOutlined'
import CloudOutlined from '@mui/icons-material/CloudOutlined'

export const chapters = [
  {
    slug: 'science',
    icon: FunctionsRounded,
    title: 'Calcul scientifique',
    description: 'Suivre une série de nombres du paquet Python à l’API FastAPI.',
    content: (
      <>
        <p>Le calcul de la moyenne se trouve dans <code>packages/science</code>.
          Il reste indépendant de FastAPI. Ce paquet définit aussi les modèles Pydantic <code>MeanRequest</code> et <code>MeanResult</code>.
          L’API de <code>apps/api</code> les réutilise pour valider les données échangées.</p>
        <h2>Vérifier le calcul</h2>
        <p>Depuis la racine, exécutez les tests avec <code>uv run pytest</code>.
          Lancez ensuite <Link to="/exemple">l’exemple interactif</Link> avec les valeurs 2, 4 et 6.
          La moyenne attendue est 4.</p>
        <h2>À compléter</h2>
        <p>Documentez les unités, les hypothèses, les limites numériques et un exemple de référence pour chaque nouveau calcul.
          Pour un premier paquet sans API, partez de <code>packages/hello</code>.</p>
      </>
    ),
  },
  {
    slug: 'interface',
    icon: DashboardOutlined,
    title: 'Interface web',
    description: 'Adapter le thème Material, la navigation et les appels à l’API.',
    content: (
      <>
        <p>Dans <code>apps/web/src</code>, modifiez les couleurs dans <code>theme.tsx</code>.
          Déclarez une page dans <code>router.tsx</code>, puis ajoutez son lien dans <code>Layout.tsx</code>.</p>
        <h2>Partager les données</h2>
        <p>Le choix du thème reste dans le navigateur. TanStack Query suit le calcul, son résultat et les erreurs réseau.
          Les types TypeScript proviennent du contrat OpenAPI.</p>
        <p>Après une modification du contrat, régénérez les types et lancez les tests depuis la racine.</p>
        <pre>uv run python scripts/openapi.py{'\n'}npm --prefix apps/web run generate:api{'\n'}npm --prefix apps/web test</pre>
        <h2>À compléter</h2>
        <p>Indiquez les parcours de vos utilisateurs et décrivez l’apparence de chaque écran à vide, en chargement et en cas d’erreur.</p>
      </>
    ),
  },
  {
    slug: 'deploiement',
    icon: CloudOutlined,
    title: 'Déploiement local',
    description: 'Essayer l’application sur un cluster Kubernetes local avec K3s.',
    content: (
      <>
        <p>Pour tester l’ensemble de l’application, démarrez Docker et installez k3d et kubectl.
          k3d exécute K3s dans des conteneurs Docker.</p>
        <h2>Démarrer et vérifier</h2>
        <pre>uv run python scripts/local.py up</pre>
        <p>Ouvrez l’adresse indiquée par le script et vérifiez que l’exemple renvoie une moyenne.</p>
        <h2>Supprimer le cluster de test</h2>
        <pre>uv run python scripts/local.py down</pre>
        <h2>À compléter</h2>
        <p>Précisez les environnements cibles, les ressources nécessaires et la procédure de retour à la version précédente.</p>
      </>
    ),
  },
]

function GettingStarted() {
  return (
    <>
      <p>Installez uv et Node.js 24. Exécutez ces commandes depuis la racine du dépôt.</p>
      <pre>uv sync --locked --all-packages{'\n'}npm --prefix apps/web ci</pre>
      <h2>Lancer l’application</h2>
      <p>Dans un premier terminal, démarrez l’API.</p>
      <pre>uv run uvicorn prisme_api.main:app --reload</pre>
      <p>Dans un deuxième terminal, démarrez le serveur web et ouvrez l’adresse indiquée.</p>
      <pre>npm --prefix apps/web run dev</pre>
      <p>Essayez <Link to="/exemple">le calcul de moyenne</Link> pour vérifier la connexion entre les deux services.</p>
      <h2>Adapter cette documentation</h2>
      <p>Remplacez les exemples de <code>apps/web/src/Documentation.tsx</code> par les étapes propres à votre projet.
        Chaque chapitre précise ce qu’il reste à renseigner.</p>
    </>
  )
}

export function Documentation({ chapter }: { chapter?: (typeof chapters)[number] }) {
  const title = chapter?.title ?? 'Premiers pas'
  return (
    <div className="page docs">
      <title>{title} · Documentation · Prisme</title>
      <nav className="navigation" aria-label="Documentation">
        <strong>Documentation</strong>
        <Link to="/documentation" activeOptions={{ exact: true }}>Premiers pas</Link>
        {chapters.map(item => (
          <Link key={item.slug} to="/documentation/$slug" params={{ slug: item.slug }}>{item.title}</Link>
        ))}
      </nav>
      <article>
        <Typography variant="h1">{title}</Typography>
        {chapter?.content ?? <GettingStarted />}
      </article>
    </div>
  )
}

export function About() {
  return (
    <article className="page narrow">
      <title>À propos · Prisme</title>
      <Typography variant="h1">À propos de Prisme</Typography>
      <p>Prisme est un modèle d’application scientifique. Son exemple suit un calcul de moyenne
        depuis une interface React jusqu’à un paquet Python, en passant par une API FastAPI.</p>
      <h2>En faire votre projet</h2>
      <p>Choisissez un nom, remplacez l’illustration et adaptez les couleurs.
        Décrivez ici votre objectif, les personnes à qui s’adresse le projet et la façon de vous contacter.</p>
      <Link to="/documentation">Consulter le guide de démarrage</Link>
    </article>
  )
}
