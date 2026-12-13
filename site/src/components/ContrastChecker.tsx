import { Badge } from '@chirag127/oriz-shell/ui/badge'
import { Button } from '@chirag127/oriz-shell/ui/button'
import { Card, CardContent } from '@chirag127/oriz-shell/ui/card'
import { Input } from '@chirag127/oriz-shell/ui/input'
import { Label } from '@chirag127/oriz-shell/ui/label'
import { useMemo, useState } from 'react'
import { normalizeHex, wcagGrade } from '../lib/color'

function Grade({ ok, label }: { ok: boolean; label: string }) {
  return (
    <Badge
      variant={ok ? 'default' : 'outline'}
      className={
        ok
          ? 'h-6 bg-green-700 font-mono text-white'
          : 'h-6 font-mono text-muted-foreground line-through'
      }
    >
      {label} {ok ? 'PASS' : 'fail'}
    </Badge>
  )
}

/** WCAG 2.1 contrast checker with live pass/fail matrix. */
export function ContrastChecker() {
  const [fg, setFg] = useState('#14140f')
  const [bg, setBg] = useState('#fbfbfa')

  const fgHex = normalizeHex(fg) ?? '#000000'
  const bgHex = normalizeHex(bg) ?? '#ffffff'
  const grade = useMemo(() => wcagGrade(fgHex, bgHex), [fgHex, bgHex])

  function swap() {
    setFg(bg)
    setBg(fg)
  }

  return (
    <div className="panel">
      <Card>
        <CardContent>
          <div className="row">
            <div className="field" style={{ flex: '0 0 3.5rem' }}>
              <Label htmlFor="cfgc">Text</Label>
              <Input
                id="cfgc"
                type="color"
                className="h-10 p-1"
                value={fgHex}
                onChange={(e) => setFg(e.target.value)}
              />
            </div>
            <div className="field grow">
              <Label htmlFor="cfg">Text color</Label>
              <Input
                id="cfg"
                className="font-mono"
                value={fg}
                spellCheck={false}
                onChange={(e) => setFg(e.target.value)}
              />
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={swap}
              title="Swap text / background"
            >
              ⇅ swap
            </Button>
            <div className="field" style={{ flex: '0 0 3.5rem' }}>
              <Label htmlFor="cbgc">Bg</Label>
              <Input
                id="cbgc"
                type="color"
                className="h-10 p-1"
                value={bgHex}
                onChange={(e) => setBg(e.target.value)}
              />
            </div>
            <div className="field grow">
              <Label htmlFor="cbg">Background</Label>
              <Input
                id="cbg"
                className="font-mono"
                value={bg}
                spellCheck={false}
                onChange={(e) => setBg(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card style={{ background: bgHex, color: fgHex }}>
        <CardContent className="gap-3 py-6">
          <span className="ratio-big">{grade.ratio}:1</span>
          <h3 className="text-3xl font-semibold">Big heading sample</h3>
          <p>
            The quick brown fox jumps over the lazy dog — body copy at a normal
            reading size to judge legibility on this pairing.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <div className="badges">
            <Grade ok={grade.aaNormal} label="AA normal" />
            <Grade ok={grade.aaLarge} label="AA large" />
            <Grade ok={grade.aaaNormal} label="AAA normal" />
            <Grade ok={grade.aaaLarge} label="AAA large" />
            <Grade ok={grade.uiAA} label="UI / graphics 3:1" />
          </div>
          <p className="hint">
            AA normal ≥ 4.5:1 · AA large / AAA large ≥ 3:1 / 4.5:1 · AAA normal ≥
            7:1 · UI components ≥ 3:1 (WCAG 2.1).
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
