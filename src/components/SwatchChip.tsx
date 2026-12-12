import { Button } from '@chirag127/oriz-shell/ui/button'
import { readableText } from '../lib/color'
import { useCopy } from './useCopy'

/** Clickable color chip that copies its code on click. */
export function SwatchChip({ hex, label }: { hex: string; label?: string }) {
  const [copied, copy] = useCopy()
  const code = label ?? hex
  const isCopied = copied === hex
  return (
    <Button
      type="button"
      variant="ghost"
      className="chip h-auto flex-col items-stretch gap-2 p-1 text-left"
      onClick={() => copy(hex, hex)}
      title={`Copy ${hex}`}
    >
      <span
        className="chip__face"
        style={{ background: hex, color: readableText(hex) }}
      />
      <span className={`chip__code${isCopied ? ' chip__copied' : ''}`}>
        {isCopied ? 'copied ✓' : code}
      </span>
    </Button>
  )
}
