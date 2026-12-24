/** O asterisco da marca. */
export function Asterisk(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path
        fill="currentColor"
        d="M14.75 12.00 L14.75 0.70 L9.25 0.70 L9.25 12.00ZM12.85 14.62 L23.60 11.12 L21.90 5.89 L11.15 9.38ZM9.78 13.62 L16.42 22.76 L20.87 19.53 L14.22 10.38ZM9.78 10.38 L3.13 19.53 L7.58 22.76 L14.22 13.62ZM12.85 9.38 L2.10 5.89 L0.40 11.12 L11.15 14.62ZM12 12m-3.6 0a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0Z"
      />
    </svg>
  )
}

/** Tira o cinza da textura de papel e deixa só o relevo, para usar sobre branco. */
export function PaperFilter() {
  const curve = [
    ["feFuncR", ".63 .67 .72 .78 .87 .975 1 1 1 1 1"],
    ["feFuncG", ".62 .66 .71 .77 .86 .97 1 1 1 1 1"],
    ["feFuncB", ".6 .64 .69 .75 .845 .96 1 1 1 1 1"],
  ] as const
  return (
    <svg aria-hidden="true" focusable="false" className="absolute size-0">
      <filter
        id="paper-white"
        x="0"
        y="0"
        width="100%"
        height="100%"
        colorInterpolationFilters="sRGB"
      >
        <feColorMatrix
          in="SourceGraphic"
          type="saturate"
          values="0"
          result="p"
        />
        <feGaussianBlur in="p" stdDeviation="64" result="b" />
        <feComponentTransfer in="b" result="n">
          {curve.map(([Func]) => (
            <Func key={Func} type="table" tableValues="1 0" />
          ))}
        </feComponentTransfer>
        <feComposite
          in="p"
          in2="n"
          operator="arithmetic"
          k1="0"
          k2=".5"
          k3=".5"
          k4="0"
          result="r"
        />
        <feComponentTransfer in="r">
          {curve.map(([Func, values]) => (
            <Func key={Func} type="table" tableValues={values} />
          ))}
        </feComponentTransfer>
      </filter>
    </svg>
  )
}
