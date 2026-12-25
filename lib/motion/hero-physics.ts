// Peças de interface com física (Matter.js): caem, empilham ao lado do nome,
// dá para arrastar, jogar e tocar. "Generate" cria peças e o botão liga e desliga.
import type { Body, Constraint } from "matter-js"

import { reducedMotion } from "./gsap"

const STEP = 1000 / 60
const MAX_MADE = 10
const MADE_LOOKS = ["", "band", "emphasis", "primary", "ink"]

type Item = { el: HTMLElement; body: Body; w: number; h: number }

const visible = (el: HTMLElement) => el.offsetWidth > 0
const isDesktop = () => window.innerWidth >= 1024
/** "Magno." é um pouco maior que "Veronica". */
const lastScale = () => (isDesktop() ? 1.25 : 1.225)

/** As duas linhas gigantes ocupam a largura toda e o pôster cabe na primeira tela. */
export function fitHero(hero: HTMLElement) {
  const [first, last] = hero.querySelectorAll<HTMLElement>(".hero-letters")
  if (!first || !last || !visible(first)) return
  const room = (el: HTMLElement) => el.parentElement!.clientWidth
  const measure = (el: HTMLElement) => {
    el.style.marginLeft = ""
    el.style.fontSize = "100px"
    return (100 * room(el)) / el.offsetWidth
  }
  let size = Math.min(measure(first), measure(last) / lastScale())

  const apply = () => {
    first.style.fontSize = `${size}px`
    last.style.fontSize = `${size * lastScale()}px`
    last.style.marginLeft = ""
    // No celular, as duas linhas começam na mesma margem.
    if (!isDesktop()) return 0
    // "Magno." começa embaixo do "o" de "Veronica"
    const text = first.firstChild as Text
    const o = text.data.toLowerCase().indexOf("o")
    if (o < 0) return 0
    const range = document.createRange()
    range.setStart(text, o)
    range.setEnd(text, o + 1)
    const offset =
      range.getBoundingClientRect().left - last.getBoundingClientRect().left
    last.style.marginLeft = `${Math.max(0, offset)}px`
    return Math.max(0, offset)
  }
  const used = apply() + last.offsetWidth
  if (used > room(last)) {
    size *= (room(last) / used) * 0.99
    apply()
  }
  if (!isDesktop()) return
  for (let i = 0; i < 6; i++) {
    const over = hero.offsetHeight - window.innerHeight
    if (over <= 1) break
    size = Math.max(size * 0.5, size - over / 1.5)
    apply()
  }
}

export function heroPhysics(
  hero: HTMLElement,
  play: HTMLElement,
  floorBand: HTMLElement,
  generated: string[]
) {
  const still = reducedMotion()
  const events = new AbortController()
  let M: typeof import("matter-js")
  let engine: import("matter-js").Engine | null = null
  let items: Item[] = []
  let width = 0
  let height = 0
  let raf = 0
  let last = 0
  let rest = 0
  let made = 0
  let onScreen = false
  let stopped = false
  let started = false
  let drag: {
    item: Item
    link: Constraint
    id: number
    x: number
    y: number
    moved: boolean
  } | null = null

  /** Vão à esquerda de "Magno.", onde as peças caem no computador. */
  function gap() {
    if (!isDesktop()) return 0
    const magno = hero.querySelectorAll<HTMLElement>(".hero-letters")[1]
    const x =
      magno.getBoundingClientRect().left -
      hero.getBoundingClientRect().left -
      10
    return x > 160 ? x : 0
  }

  function makeItem(el: HTMLElement): Item {
    const w = el.offsetWidth
    const h = el.offsetHeight
    const options = {
      restitution: 0.32,
      friction: 0.45,
      frictionAir: 0.014,
      density: 0.0016,
    }
    const round = el.dataset.round
    const radius = Math.min(round ? Number(round) : h / 2, h / 2, w / 2) - 0.5
    const body =
      el.dataset.shape === "circle"
        ? M.Bodies.circle(0, 0, w / 2, options)
        : M.Bodies.rectangle(0, 0, w, h, {
            chamfer: { radius: Math.max(0, radius) },
            ...options,
          })
    return { el, body, w, h }
  }

  function drop(item: Item, i: number) {
    const limit = gap() || width
    M.Body.setPosition(item.body, {
      x: item.w / 2 + Math.random() * Math.max(1, limit - item.w),
      y: -item.h - i * 60 - Math.random() * 50,
    })
    M.Body.setVelocity(item.body, { x: (Math.random() - 0.5) * 2, y: 0 })
    M.Body.setAngle(item.body, (Math.random() - 0.5) * 0.9)
    M.Body.setAngularVelocity(item.body, (Math.random() - 0.5) * 0.04)
  }

  /** No celular e no tablet as peças param em cima de "Veronica", que fica sempre legível. */
  function floorY() {
    if (isDesktop()) return floorBand.offsetTop
    const name = hero.querySelector<HTMLElement>(".hero-letters")!
    const box = name.getBoundingClientRect()
    const capitals = parseFloat(getComputedStyle(name).fontSize) * 0.76
    const top = box.top - hero.getBoundingClientRect().top
    return top + (box.height - capitals) / 2 - 2
  }

  function walls() {
    const thick = 300
    const floor = floorY()
    const block = (
      x: number,
      y: number,
      w: number,
      h: number,
      friction = 0.1
    ) => M.Bodies.rectangle(x, y, w, h, { isStatic: true, friction })
    const out = [
      block(width / 2, floor + thick / 2, width + 2 * thick, thick, 0.8),
      block(-thick / 2, floor / 2 - 1500, thick, floor + 3000),
      block(width + thick / 2, floor / 2 - 1500, thick, floor + 3000),
    ]
    // Mureta baixa que segura a pilha; dá para jogar por cima.
    const limit = gap()
    const middle = floorBand.previousElementSibling as HTMLElement
    const tall = Math.max(40, floor - middle.offsetTop)
    if (limit) out.push(block(limit + 6, floor - tall / 2, 12, tall, 0.6))
    return out
  }

  function render() {
    for (const { el, body, w, h } of items)
      el.style.transform = `translate3d(${(body.position.x - w / 2).toFixed(1)}px,${(body.position.y - h / 2).toFixed(1)}px,0) rotate(${body.angle.toFixed(4)}rad)`
  }

  function keepInside() {
    for (const item of items) {
      const { velocity: v, position: p } = item.body
      const speed = Math.hypot(v.x, v.y)
      if (speed > 40)
        M.Body.setVelocity(item.body, {
          x: (v.x * 40) / speed,
          y: (v.y * 40) / speed,
        })
      if (p.y > height + 300 || p.x < -300 || p.x > width + 300) drop(item, 0)
    }
  }

  function frame(now: number) {
    rest += Math.min(now - (last || now), 100)
    last = now
    while (rest >= STEP) {
      M.Engine.update(engine!, STEP)
      keepInside()
      rest -= STEP
    }
    render()
    raf = requestAnimationFrame(frame)
  }
  function run() {
    if (raf || !engine || still) return
    last = 0
    rest = 0
    raf = requestAnimationFrame(frame)
  }
  function pause() {
    cancelAnimationFrame(raf)
    raf = 0
  }

  function removeMade() {
    play.querySelectorAll("[data-made]").forEach((el) => el.remove())
  }

  function build(settled: boolean) {
    if (!M || !hero.clientWidth) return
    drag = null
    removeMade()
    if (engine) M.Engine.clear(engine)
    engine = M.Engine.create()
    engine.gravity.y = 1.1
    width = hero.clientWidth
    height = hero.clientHeight
    M.Composite.add(engine.world, walls())
    items = [...play.querySelectorAll<HTMLElement>(".piece")]
      .filter(visible)
      .map(makeItem)
    items.forEach(drop)
    M.Composite.add(
      engine.world,
      items.map((item) => item.body)
    )
    if (settled || still)
      for (let i = 0; i < 900; i++) M.Engine.update(engine, STEP)
    render()
    hero.dataset.physics = ""
    if (onScreen) run()
  }

  function tap(item: Item) {
    const act = item.el.dataset.act
    if (act === "toggle") item.el.toggleAttribute("data-on")
    if (act === "generate") generate(item)
    M.Body.setVelocity(item.body, { x: item.body.velocity.x, y: -7 })
  }

  function generate(source: Item) {
    const mine = items.filter((item) => "made" in item.el.dataset)
    if (mine.length >= MAX_MADE) {
      M.Composite.remove(engine!.world, mine[0].body)
      mine[0].el.remove()
      items = items.filter((item) => item !== mine[0])
    }
    const el = document.createElement("div")
    el.className = "piece"
    el.dataset.made = ""
    el.dataset.look = MADE_LOOKS[made % MADE_LOOKS.length]
    el.textContent = generated[made % generated.length]
    made++
    play.appendChild(el)
    const item = makeItem(el)
    const { x, y } = source.body.position
    M.Body.setPosition(item.body, { x, y: y - source.h })
    M.Body.setVelocity(item.body, { x: (Math.random() - 0.5) * 14, y: -13 })
    M.Body.setAngularVelocity(item.body, (Math.random() - 0.5) * 0.3)
    items.push(item)
    M.Composite.add(engine!.world, item.body)
    render()
  }

  const local = (e: PointerEvent) => {
    const box = hero.getBoundingClientRect()
    return { x: e.clientX - box.left, y: e.clientY - box.top }
  }
  const on = (
    target: EventTarget,
    type: string,
    listener: (e: PointerEvent) => void
  ) =>
    target.addEventListener(type, listener as EventListener, {
      signal: events.signal,
    })

  on(play, "pointerdown", (e) => {
    const el = (e.target as Element).closest(".piece")
    const item = items.find((i) => i.el === el)
    if (!item || drag || !engine || still) return
    e.preventDefault()
    item.el.setPointerCapture(e.pointerId)
    const point = local(e)
    const link = M.Constraint.create({
      pointA: point,
      bodyB: item.body,
      pointB: {
        x: point.x - item.body.position.x,
        y: point.y - item.body.position.y,
      },
      stiffness: 0.22,
      damping: 0.08,
      length: 0,
    })
    M.Composite.add(engine.world, link)
    drag = {
      item,
      link,
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      moved: false,
    }
    item.el.dataset.dragging = ""
    run()
  })
  on(play, "pointermove", (e) => {
    if (drag?.id !== e.pointerId) return
    drag.link.pointA = local(e)
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6)
      drag.moved = true
  })
  const release = (e: PointerEvent) => {
    if (drag?.id !== e.pointerId) return
    M.Composite.remove(engine!.world, drag.link)
    delete drag.item.el.dataset.dragging
    if (!drag.moved) tap(drag.item)
    drag = null
  }
  on(play, "pointerup", release)
  on(play, "pointercancel", release)

  let timer: ReturnType<typeof setTimeout>
  on(window, "resize", () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      fitHero(hero)
      const moved =
        Math.abs(hero.clientWidth - width) > 40 ||
        Math.abs(hero.clientHeight - height) > 40
      if (engine && moved) build(true)
    }, 200)
  })

  const watcher = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    if (onScreen) run()
    else pause()
  })
  watcher.observe(hero)

  return {
    /** Solta as peças. A biblioteca de física só é baixada agora. */
    async start() {
      if (started) return
      started = true
      const loaded = await import("matter-js")
      if (stopped) return
      M = loaded.default ?? loaded
      build(false)
    },
    stop() {
      stopped = true
      clearTimeout(timer)
      pause()
      events.abort()
      watcher.disconnect()
      if (engine) M.Engine.clear(engine)
      removeMade()
      delete hero.dataset.physics
    },
  }
}
