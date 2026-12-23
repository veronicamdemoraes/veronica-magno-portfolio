/** Superfície ondulada do líquido que enche o logo (viewBox 1286 × 812). */
export function wavePath(level: number, amp: number, phase: number) {
  const width = 1286
  const steps = 48
  let d = ""
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const x = -20 + t * (width + 40)
    const y =
      level +
      Math.sin(t * Math.PI * 4 + phase) * amp +
      Math.sin(t * Math.PI * 2.3 - phase * 0.7) * amp * 0.45
    d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return `${d}L1306 900L-20 900Z`
}
