import { useState } from 'react'
import { Link, Outlet } from '@tanstack/react-router'
import { Divider, Drawer, IconButton, Tooltip, useTheme } from '@mui/material'
import MenuRounded from '@mui/icons-material/MenuRounded'
import CloseRounded from '@mui/icons-material/CloseRounded'
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined'
import LightModeOutlined from '@mui/icons-material/LightModeOutlined'
import { useToggleTheme } from './theme'

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/exemple', label: 'Exemple' },
  { to: '/documentation', label: 'Documentation' },
  { to: '/a-propos', label: 'À propos' },
] as const

export function Layout() {
  const [open, setOpen] = useState(false)
  const toggle = useToggleTheme()
  const dark = useTheme().palette.mode === 'dark'
  const themeLabel = dark ? 'Activer le thème clair' : 'Activer le thème sombre'

  const navigation = (
    <nav aria-label="Menu principal" className="navigation">
      {links.map(({ to, label }) => (
        <Link key={to} to={to} activeOptions={{ exact: to === '/' }} onClick={() => { setOpen(false) }}>
          {label}
        </Link>
      ))}
    </nav>
  )

  return (
    <>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <header>
        <div className="container toolbar">
          <Link to="/" className="brand"><img src="/prisme.svg" alt="" width="37" height="37" />Prisme</Link>
          <div className="desktop">{navigation}</div>
          <Tooltip title={themeLabel}>
            <IconButton aria-label={themeLabel} onClick={toggle} color="inherit">
              {dark ? <LightModeOutlined /> : <DarkModeOutlined />}
            </IconButton>
          </Tooltip>
          <div className="mobile">
            <IconButton onClick={() => { setOpen(true) }} aria-label="Ouvrir le menu" aria-expanded={open}>
              <MenuRounded />
            </IconButton>
            <Drawer
              anchor="right"
              open={open}
              onClose={() => { setOpen(false) }}
              slotProps={{ paper: { 'aria-label': 'Menu principal' } }}
            >
              <div className="menu">
                <IconButton aria-label="Fermer le menu" onClick={() => { setOpen(false) }}>
                  <CloseRounded />
                </IconButton>
                {navigation}
              </div>
            </Drawer>
          </div>
        </div>
        <Divider />
      </header>
      <main id="contenu" className="container" tabIndex={-1}><Outlet /></main>
      <footer className="container">
        <Divider />
        <div><span>Prisme</span><Link to="/a-propos">À propos du modèle</Link></div>
      </footer>
    </>
  )
}
