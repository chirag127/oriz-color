import { useEffect, useState } from 'react'
import { TOOLS, type ToolId } from '../lib/tools'
import '../styles/studio.css'
import { ContrastChecker } from './ContrastChecker'
import { ExtractPalette } from './ExtractPalette'
import { GradientGen } from './GradientGen'
import { PaletteGen } from './PaletteGen'
import { PickerConvert } from './PickerConvert'

const VIEWS: Record<ToolId, () => React.ReactNode> = {
  pick: () => <PickerConvert />,
  palette: () => <PaletteGen />,
  gradient: () => <GradientGen />,
  contrast: () => <ContrastChecker />,
  extract: () => <ExtractPalette />,
}

const fromHash = (): ToolId | null => {
  const id = window.location.hash.slice(1)
  return TOOLS.some((t) => t.id === id) ? (id as ToolId) : null
}

/** Root color-studio island. The active tool follows the URL hash. */
export default function Studio() {
  const [active, setActive] = useState<ToolId>('pick')

  useEffect(() => {
    const sync = () => {
      const id = fromHash()
      if (id) setActive(id)
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    document.querySelectorAll<HTMLElement>('[data-tool-link]').forEach((a) => {
      if (a.dataset.toolLink === active) a.setAttribute('aria-current', 'page')
      else a.removeAttribute('aria-current')
    })
  }, [active])

  const tool = TOOLS.find((t) => t.id === active) ?? TOOLS[0]
  return (
    <div className="studio">
      <h2 className="text-xl font-semibold">{tool.label}</h2>
      {VIEWS[active]()}
    </div>
  )
}
