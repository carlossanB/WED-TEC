import { useLayoutEffect, type RefObject } from "react"
import { gsap, ScrollTrigger } from "@/shared/lib/gsap"

export function useProcessProgress(scope: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const section = scope.current
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const progress = Array.from(section.querySelectorAll<HTMLElement>("[data-process-progress]"))
    const copies = Array.from(section.querySelectorAll<HTMLElement>(".step-copy"))
    const numbers = Array.from(section.querySelectorAll<HTMLElement>("[data-step-number]"))
    const fills = Array.from(section.querySelectorAll<HTMLElement>("[data-step-fill]"))
    if (progress.length !== copies.length - 1 || copies.length < 2 || numbers.length !== copies.length || fills.length !== copies.length) return

    const media = gsap.matchMedia()
    const buildTimeline = (axis: "scaleX" | "scaleY") => {
      const headerHeight = () => document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0
      const canPin = section.offsetHeight + headerHeight() + 24 <= window.innerHeight

      numbers.forEach((numberEl) => numberEl.classList.remove("is-filled"))
      gsap.set(progress, { scaleX: axis === "scaleX" ? 0 : 1, scaleY: axis === "scaleY" ? 0 : 1 })
      gsap.set(fills, {
        scale: 0,
        transformOrigin: "center center",
      })
      gsap.set(copies.slice(1), { opacity: 0.78, y: 10 })

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: canPin ? () => `top ${headerHeight()}px` : "top 70%",
          end: canPin ? () => `+=${Math.max(650, Math.round(window.innerHeight * 0.9))}` : "bottom 45%",
          pin: canPin,
          pinSpacing: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      const addStepFill = (stepIndex: number, position: number) => {
        const numberEl = numbers[stepIndex]
        const fillEl = fills[stepIndex]
        timeline.to(
          fillEl,
          {
            scale: 1,
            ease: "power2.out",
            duration: 0.35,
            onUpdate() {
              const isFilled = this.progress() >= 0.25
              numberEl.classList.toggle("is-filled", isFilled)
            },
          },
          position,
        )
      }

      // Step 01 fills immediately when section starts
      addStepFill(0, 0)

      progress.forEach((line, index) => {
        const lineStart = 0.25 + index * 1.3
        timeline
          .to(line, { [axis]: 1, ease: "none", duration: 1.0 }, lineStart)
          .to(copies[index + 1], { opacity: 1, y: 0, ease: "power2.out", duration: 0.35 }, lineStart + 0.6)

        // As the line arrives at next step circle, fill it!
        addStepFill(index + 1, lineStart + 0.85)
      })

      return () => {
        numbers.forEach((numberEl) => numberEl.classList.remove("is-filled"))
      }
    }

    media.add("(min-width: 761px)", () => buildTimeline("scaleX"))
    media.add("(max-width: 760px)", () => buildTimeline("scaleY"))

    let active = true
    void document.fonts.ready.then(() => { if (active) ScrollTrigger.refresh() })
    const services = document.querySelector<HTMLElement>("#servicios")
    const observer = services && new ResizeObserver(() => requestAnimationFrame(() => { if (active) ScrollTrigger.refresh() }))
    if (services && observer) observer.observe(services)

    return () => {
      active = false
      observer?.disconnect()
      media.revert()
    }
  }, [scope])
}
