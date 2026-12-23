import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const EASE = "expo.out"

const matches = (query: string) =>
  typeof window !== "undefined" && window.matchMedia(query).matches

export const reducedMotion = () => matches("(prefers-reduced-motion: reduce)")
export const finePointer = () => matches("(hover: hover) and (pointer: fine)")

export { gsap, ScrollTrigger, useGSAP }
