import { Button } from '@chirag127/oriz-shell/ui/button'
import { Card, CardContent } from '@chirag127/oriz-shell/ui/card'
import { Input } from '@chirag127/oriz-shell/ui/input'
import { Label } from '@chirag127/oriz-shell/ui/label'
import { useMemo, useState } from 'react'
import { allFormats, normalizeHex, readableText } from '../lib/color'
import { useCopy } from './useCopy'

const SEED = '#1a56ff'

/** Picker + live 4-format convert (hex / rgb / hsl / oklch). */
export function PickerConvert() {
  const [text, setText] = useState(SEED)
  const [copied, copy] = useCopy()

  const hex = useMemo(() => normalizeHex(text), [text])
  const formats = useMemo(() => (hex ? allFormats(hex) : null), [hex])
  const invalid = Boolean(text && !hex)

  return (
    <div className="panel">
      <div className="swatch-hero">
        <div className="swatch-face" style={{ background: hex ?? '#cccccc' }}>
          <input
            type="color"
            aria-label="Pick a color"
            value={hex ?? '#cccccc'}
            onChange={(e) => setText(e.target.value)}
          />
          <span className="swatch-face__hint">click to pick</span>
        </div>

        <div className="readouts">
          <div className="field">
            <Label htmlFor="anyinput">Any CSS color</Label>
            <Input
              id="anyinput"
              className="font-mono"
              value={text}
              spellCheck={false}
              aria-invalid={invalid}
              placeholder="#1a56ff · rgb(26 86 255) · hsl(224 100% 55%) · rebeccapurple"
              onChange={(e) => setText(e.target.value)}
            />
            {invalid && <span className="error">Not a valid color.</span>}
          </div>

          {formats &&
            (['hex', 'rgb', 'hsl', 'oklch'] as const).map((k) => (
              <div className="readout" key={k}>
                <span className="readout__key">{k}</span>
                <span className="readout__val">{formats[k]}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => copy(k, formats[k])}
                  title={`Copy ${k}`}
                >
                  {copied === k ? '✓' : 'copy'}
                </Button>
              </div>
            ))}

          {hex && (
            <Card size="sm" style={{ background: hex, color: readableText(hex) }}>
              <CardContent className="font-mono text-sm">
                Readable text auto-picks {readableText(hex)} on this color.
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
