"use client"

import * as React from "react"

import { asset } from "@/lib/asset"
import { reducedMotion } from "@/lib/motion/gsap"

/** Vídeo sem som, em loop, que só baixa e toca quando está perto da tela.
 *  Com movimento reduzido, fica parado e ganha os controles. */
export function LoopVideo({
  src,
  ...props
}: Omit<React.ComponentProps<"video">, "src"> & { src: string }) {
  const ref = React.useRef<HTMLVideoElement>(null)

  React.useEffect(() => {
    const video = ref.current!
    if (reducedMotion()) {
      video.controls = true
      return
    }
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { rootMargin: "200px" }
    )
    watcher.observe(video)
    return () => watcher.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      src={asset(src)}
      preload="metadata"
      muted
      loop
      playsInline
      disablePictureInPicture
      {...props}
    />
  )
}
