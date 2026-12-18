import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Alert, Button, Paper, TextField, Typography } from '@mui/material'
import { calculateMean, seriesLimits } from './api/mean'

const { minItems, maxItems, items: { minimum, maximum } } = seriesLimits
const lengths = [minItems, maxItems].map(n => n.toLocaleString('fr-FR')).join(' à ')
const range = [minimum, maximum].join(' et ').replaceAll('e+', 'e').replace('-', '−')

function parseValues(text: string) {
  const parts = text.trim().replaceAll('−', '-').split(/\s+/)
  if (parts.length < minItems || parts.length > maxItems) return null
  if (parts.some(part => !/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(part))) {
    return null
  }
  const numbers: number[] = []
  for (const part of parts) {
    const n = Number(part.replace(',', '.'))
    if (n < minimum || n > maximum) return null
    // A nonzero significand can round to zero before the request is even sent.
    if (n === 0 && /[1-9]/.test(part.replace(/e.*$/i, ''))) return null
    numbers.push(n)
  }
  return numbers
}

const format = new Intl.NumberFormat('fr-FR', { maximumSignificantDigits: 12 })

export function Example() {
  const [text, setText] = useState('2 4 6 8')
  const [invalid, setInvalid] = useState(false)
  const mean = useMutation({ mutationFn: calculateMean, networkMode: 'always' })

  return (
    <section className="page narrow">
      <title>Exemple · Prisme</title>
      <Typography variant="h1">Calculer une moyenne</Typography>
      <Typography color="text.secondary" className="lead">
        Modifiez la série, puis lancez le calcul. L’API transmet les valeurs au paquet scientifique Python.
      </Typography>
      <Paper variant="outlined" className="example">
        <form onSubmit={event => {
          event.preventDefault()
          const values = parseValues(text)
          setInvalid(!values)
          if (values) mean.mutate(values)
        }}>
          <TextField
            label="Série de nombres"
            fullWidth
            multiline
            maxRows={6}
            value={text}
            onChange={event => {
              setText(event.target.value)
              setInvalid(false)
              mean.reset()
            }}
            error={invalid}
            helperText={invalid
              ? `Saisissez ${lengths} nombres entre ${range}, séparés par des espaces. Vérifiez aussi les valeurs trop petites pour être représentées.`
              : 'Séparez les nombres par des espaces. Utilisez une virgule ou un point pour les décimales.'}
          />
          <Button type="submit" variant="contained" disabled={mean.isPending}>
            {mean.isPending ? 'Calcul en cours…' : 'Calculer'}
          </Button>
        </form>
        <div role="status">
          {mean.isSuccess && (
            <div className="result">
              Moyenne
              <Typography variant="h2" component="p">{format.format(mean.data.mean)}</Typography>
              <span>{mean.data.count} {mean.data.count === 1 ? 'valeur' : 'valeurs'}</span>
            </div>
          )}
        </div>
        {mean.isError && (
          <Alert severity="error">
            {mean.error.message === 'invalid'
              ? 'L’API a refusé la série. Vérifiez le format des nombres.'
              : 'Calcul indisponible. Vérifiez que l’API est démarrée, puis réessayez.'}
          </Alert>
        )}
      </Paper>
    </section>
  )
}
