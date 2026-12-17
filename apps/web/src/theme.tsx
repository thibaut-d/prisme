import { CssBaseline, ThemeProvider, createTheme, type PaletteMode } from '@mui/material'
import { createContext, useContext, useState, type ReactNode } from 'react'

const storageKey = 'prisme-theme'
const ThemeToggle = createContext<(() => void) | null>(null)

export function useToggleTheme() {
  const toggle = useContext(ThemeToggle)
  if (!toggle) throw new Error('AppTheme est requis')
  return toggle
}

function initialMode(): PaletteMode {
  try {
    return localStorage.getItem(storageKey) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function makeTheme(mode: PaletteMode) {
  const dark = mode === 'dark'
  return createTheme({
    palette: {
      mode,
      primary: { main: dark ? '#D0BCFF' : '#6750A4', contrastText: dark ? '#381E72' : '#FFFFFF' },
      secondary: { main: dark ? '#CCC2DC' : '#625B71' },
      background: { default: dark ? '#141218' : '#FFFBFE', paper: dark ? '#211F26' : '#FFFFFF' },
      text: { primary: dark ? '#E6E0E9' : '#1D1B20', secondary: dark ? '#CAC4D0' : '#49454F' },
      divider: dark ? '#49454F' : '#D8D2DF',
    },
    shape: { borderRadius: 16 },
    typography: {
      fontFamily: '"Roboto Variable", sans-serif',
      h1: { fontWeight: 600, fontSize: 'clamp(2.4rem, 5vw, 3.75rem)', letterSpacing: '-0.04em' },
      h2: { fontWeight: 550, fontSize: '1.65rem', letterSpacing: '-0.025em' },
      body1: { lineHeight: 1.65 },
      button: { textTransform: 'none', fontSize: '0.95rem', fontWeight: 550 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: theme => ({
          ':root': {
            '--primary': theme.palette.primary.main,
            '--surface': theme.palette.background.paper,
            '--line': theme.palette.divider,
            '--container': dark ? '#4F378B' : '#EADDFF',
            '--on-container': dark ? '#EADDFF' : '#21005D',
            '--subtle': dark ? '#2B2930' : '#F3EDF7',
          },
        }),
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: { root: { borderRadius: 40, paddingInline: 22, minHeight: 46 } },
      },
    },
  })
}

const themes = { light: makeTheme('light'), dark: makeTheme('dark') }

export function AppTheme({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState(initialMode)
  function toggle() {
    const next = mode === 'light' ? 'dark' : 'light'
    setMode(next)
    try {
      localStorage.setItem(storageKey, next)
    } catch {
      // La préférence reste active pour cette session si le stockage est bloqué.
    }
  }

  return (
    <ThemeProvider theme={themes[mode]}>
      <ThemeToggle.Provider value={toggle}>
        <CssBaseline enableColorScheme />
        {children}
      </ThemeToggle.Provider>
    </ThemeProvider>
  )
}
