import { Button, Typography } from '@mui/material'
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded'
import MenuBookRounded from '@mui/icons-material/MenuBookRounded'
import { Link } from '@tanstack/react-router'
import { chapters } from './Documentation'

export function Home() {
  return (
    <>
      <title>Accueil · Prisme</title>
      <section className="hero">
        <div>
          <Typography variant="h1">
            Votre projet<br /><span>commence ici.</span>
          </Typography>
          <Typography className="lead" color="text.secondary">
            Prisme est un modèle d’application scientifique à adapter.
            Un calcul en Python, une API et une interface React sont déjà reliés.
          </Typography>
          <div className="actions">
            <Button component={Link} to="/documentation" variant="contained" startIcon={<MenuBookRounded />}>
              Documentation
            </Button>
            <Button component={Link} to="/exemple" variant="outlined" endIcon={<ArrowForwardRounded />}>
              Voir l’exemple
            </Button>
          </div>
        </div>
        <img className="illustration" src="/layers.svg" width="520" height="400" alt="" />
      </section>
      <section className="explore" aria-labelledby="explorer">
        <Typography variant="h2" id="explorer">Explorer le projet</Typography>
        <div className="cards">
          {chapters.map(({ slug, icon: Icon, title, description }) => (
            <Link key={slug} className="card" to="/documentation/$slug" params={{ slug }}>
              <span className="card-heading">
                <span className={`badge ${slug}`}><Icon /></span>
                <ArrowOutwardRounded fontSize="small" />
              </span>
              <Typography component="h3" variant="h6">{title}</Typography>
              <Typography color="text.secondary">{description}</Typography>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
