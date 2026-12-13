export const TOOLS = [
  { id: 'pick', label: 'Pick and convert', brief: 'Pick a color and convert it between hex, rgb, hsl and oklch.' },
  { id: 'palette', label: 'Palettes', brief: 'Harmony palettes, tint and shade ramps, and an AI brand palette.' },
  { id: 'gradient', label: 'Gradient', brief: 'Multi-stop gradients with oklch blending and CSS export.' },
  { id: 'contrast', label: 'Contrast', brief: 'WCAG 2.1 AA and AAA contrast checks with live samples.' },
  { id: 'extract', label: 'Extract', brief: 'Lift a palette out of any image. Nothing is uploaded.' },
] as const

export type ToolId = (typeof TOOLS)[number]['id']
