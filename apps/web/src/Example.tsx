import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Alert, Button, Paper, TextField, Typography } from '@mui/material'
import { calculateMean, seriesLimits } from './api/mean'

const { minItems, maxItems, items: { minimum, maximum } } = seriesLimits
const lengths = [minItems, maxItems].map(n => n.toLocaleString('fr-FR')).join(' à ')
const range = [minimum, maximum].join(' et ').replaceAll('e+', 'e').replace('-', '−')
const invalidSeries = `Saisissez ${lengths} nombres entre ${range}, séparés par des espaces.`

function preservesPrecision(token: string, value: number) {
  // Compare absolute values in scientific notation, ignoring insignificant zeros.
  const [mantissa = '', exponent = '0'] = token.replace(/^[+-]/, '').split(/e/i)
  const [whole = '', fraction = ''] = mantissa.split('.')
  const digits = (whole + fraction).replace(/^0+/, '')
  if (!digits) return value === 0

  const power = Number(exponent) - fraction.length + digits.length - 1
  const [coefficient = '', roundedPower] = Math.abs(value).toExponential().split('e')
  return power === Number(roundedPower)
    && digits === coefficient.replace('.', '').padEnd(digits.length, '0')
}

function parseValues(text: string) {
  const parts = text.trim().replaceAll('−', '-').replaceAll(',', '.').split(/\s+/)
  if (parts.length < minItems || parts.length > maxItems) return { error: invalidSeries }
  const numbers: number[] = []
  for (const [index, part] of parts.entries()) {
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(part)) return { error: invalidSeries }
    const n = Number(part)
    if (n < minimum || n > maximum) return { error: invalidSeries }
    if (!preservesPrecision(part, n)) {
      return {
        error: `La mesure ${String(index + 1)} serait arrondie avant l’envoi. Vérifiez ses chiffres et son exposant.`,
      }
    }
    numbers.push(n)
  }
  return { values: numbers }
}

export function Example() {
  const [text, setText] = useState('2 4 6 8')
  const [error, setError] = useState<string>()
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
          const { values, error } = parseValues(text)
          setError(error)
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
              setError(undefined)
              mean.reset()
            }}
            error={!!error}
            helperText={error ?? 'Séparez les nombres par des espaces. Utilisez une virgule ou un point pour les décimales.'}
          />
          <Button type="submit" variant="contained" disabled={mean.isPending}>
            {mean.isPending ? 'Calcul en cours…' : 'Calculer'}
          </Button>
        </form>
        <div role="status">
          {mean.isSuccess && (
            <div className="result">
              Moyenne
              <Typography variant="h2" component="p">{String(mean.data.mean).replace('.', ',')}</Typography>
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
