import { Button } from '@chirag127/oriz-shell/ui/button'
import { Card, CardContent } from '@chirag127/oriz-shell/ui/card'
import { Input } from '@chirag127/oriz-shell/ui/input'
import { Label } from '@chirag127/oriz-shell/ui/label'
import {
  NativeSelect,
  NativeSelectOption,
} from '@chirag127/oriz-shell/ui/native-select'
import { useMemo, useState } from 'react'
import {
  type GradientStop,
  cssGradient,
  gradientSamples,
  normalizeHex,
} from '../lib/color'
import { SwatchChip } from './SwatchChip'
import { useCopy } from './useCopy'

type Space = 'oklch' | 'oklab' | 'hsl' | 'srgb'

/** Multi-stop gradient generator with oklch-smooth interpolation + CSS export. */
export function GradientGen() {
  const [stops, setStops] = useState<GradientStop[]>([
    { color: '#1a56ff', pos: 0 },
    { color: '#ff4d6d', pos: 100 },
  ])
  const [angle, setAngle] = useState(90)
  const [space, setSpace] = useState<Space>('oklch')
  const [steps, setSteps] = useState(8)
  const [copied, copy] = useCopy()

  const css = useMemo(
    () => cssGradient(stops, angle, space),
    [stops, angle, space],
  )
  const swatches = useMemo(
    () =>
      gradientSamples(
        stops,
        steps,
        space === 'srgb' ? 'rgb' : (space as 'oklch' | 'oklab' | 'hsl'),
      ),
    [stops, steps, space],
  )

  function setStop(i: number, patch: Partial<GradientStop>) {
    setStops((s) => s.map((st, idx) => (idx === i ? { ...st, ...patch } : st)))
  }
  function addStop() {
    setStops((s) => [...s, { color: '#ffd000', pos: 50 }])
  }
  function removeStop(i: number) {
    setStops((s) => (s.length > 2 ? s.filter((_, idx) => idx !== i) : s))
  }

  return (
    <div className="panel">
      <div className="gradient-preview" style={{ background: css }} />

      <Card>
        <CardContent>
          <div className="row">
            <div className="field" style={{ flex: '1 1 8rem' }}>
              <Label htmlFor="gangle">Angle {angle}°</Label>
              <input
                id="gangle"
                type="range"
                min={0}
                max={360}
                value={angle}
                onChange={(e) => setAngle(+e.target.value)}
              />
            </div>
            <div className="field" style={{ flex: '1 1 8rem' }}>
              <Label htmlFor="gspace">Interpolation</Label>
              <NativeSelect
                id="gspace"
                className="w-full"
                value={space}
                onChange={(e) => setSpace(e.target.value as Space)}
              >
                <NativeSelectOption value="oklch">
                  oklch (smoothest)
                </NativeSelectOption>
                <NativeSelectOption value="oklab">oklab</NativeSelectOption>
                <NativeSelectOption value="hsl">hsl</NativeSelectOption>
                <NativeSelectOption value="srgb">srgb</NativeSelectOption>
              </NativeSelect>
            </div>
            <div className="field" style={{ flex: '1 1 6rem' }}>
              <Label htmlFor="gsteps">Sample steps {steps}</Label>
              <input
                id="gsteps"
                type="range"
                min={3}
                max={16}
                value={steps}
                onChange={(e) => setSteps(+e.target.value)}
              />
            </div>
          </div>

          <div className="stop-list">
            {stops.map((st, i) => {
              const hex = normalizeHex(st.color) ?? '#000000'
              return (
                <div className="stop" key={i}>
                  <Input
                    type="color"
                    className="h-10 p-1"
                    aria-label={`Stop ${i + 1} color`}
                    value={hex}
                    onChange={(e) => setStop(i, { color: e.target.value })}
                  />
                  <Input
                    className="font-mono"
                    aria-label={`Stop ${i + 1} value`}
                    value={st.color}
                    spellCheck={false}
                    onChange={(e) => setStop(i, { color: e.target.value })}
                  />
                  <Input
                    type="number"
                    min={0}
                    max={100}
                    aria-label={`Stop ${i + 1} position`}
                    value={st.pos}
                    onChange={(e) =>
                      setStop(i, {
                        pos: Math.min(100, Math.max(0, +e.target.value)),
                      })
                    }
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeStop(i)}
                    disabled={stops.length <= 2}
                    title="Remove stop"
                    aria-label={`Remove stop ${i + 1}`}
                  >
                    ✕
                  </Button>
                </div>
              )
            })}
          </div>

          <div>
            <Button type="button" variant="outline" onClick={addStop}>
              + add stop
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <div className="section-title">
            <h2 style={{ fontSize: '1.05rem' }}>CSS</h2>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => copy('css', `background: ${css};`)}
            >
              {copied === 'css' ? 'copied ✓' : 'copy'}
            </Button>
          </div>
          <code className="readout__val" style={{ display: 'block' }}>
            background: {css};
          </code>
        </CardContent>
      </Card>

      <section>
        <div className="section-title">
          <h2 style={{ fontSize: '1.05rem' }}>Sampled stops</h2>
          <span className="hint">click to copy each</span>
        </div>
        <div className="grid-swatches" style={{ marginTop: '0.75rem' }}>
          {swatches.map((c, i) => (
            <SwatchChip key={`${c}-${i}`} hex={c} />
          ))}
        </div>
      </section>
    </div>
  )
}
