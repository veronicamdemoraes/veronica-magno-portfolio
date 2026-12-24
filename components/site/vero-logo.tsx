import { VERO_LETTERS, VERO_O, VERO_VIEWBOX } from "@/lib/vero-logo"

export function VeroLogo(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox={VERO_VIEWBOX} aria-hidden="true" focusable="false" {...props}>
      <path fill="currentColor" fillRule="evenodd" d={VERO_LETTERS} />
      <path className="fill-emphasis" fillRule="evenodd" d={VERO_O} />
    </svg>
  )
}

export function Sparkle(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path
        fill="currentColor"
        d="M12 0c.9 7.2 4.8 11.1 12 12-7.2.9-11.1 4.8-12 12-.9-7.2-4.8-11.1-12-12 7.2-.9 11.1-4.8 12-12Z"
      />
    </svg>
  )
}
