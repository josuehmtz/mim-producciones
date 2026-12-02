/** Barra fina en la parte superior que avanza con el scroll, como la línea de tiempo de un video. */
export function ScrollProgress() {
  return (
    <div
      aria-hidden="true"
      className="scroll-progress fixed inset-x-0 top-0 z-(--z-progress) h-0.5 bg-brand-gradient shadow-dot"
    />
  )
}
