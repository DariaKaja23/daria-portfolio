import { useEffect, useRef } from 'react'
import figurineSrc from '../assets/daria_figurine.mp4'

/**
 * A turntable video scrubbed by the page scroll position.
 * Scrolling DOWN advances the clip (figure rotates forward);
 * scrolling UP rewinds it (figure rotates backward).
 *
 * The mapping is smoothed with a per-frame lerp so the rotation
 * eases toward the scroll target instead of snapping frame to frame.
 *
 * ROTATIONS controls how many full turntable loops happen across the
 * whole page scroll — the source clip is a single seamless 360°, so we
 * wrap currentTime with a modulo and the loop boundary is invisible.
 */
const ROTATIONS = 3

/**
 * PARALLAX is how much the figure "lags" behind the page scroll, giving a depth
 * cue. The offset is anchored to viewport ENTRY: it is 0 (or barely positive)
 * when the section sits low in the viewport, and grows DOWNWARD as you scroll
 * the section upward — the figure trails the rising content. It never goes
 * negative, so the figure is never pushed UP into the hero (which would cover
 * it). Disabled below the mobile breakpoint (820px).
 */
const PARALLAX = 0.15
const PARALLAX_MAX = 180 // px clamp so the figure never drifts out of frame

export default function ScrollVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const avatarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const video = videoRef.current
    const avatar = avatarRef.current
    if (!video || !avatar) return

    const mobile = window.matchMedia('(max-width: 820px)')

    let duration = 0
    // We lerp an UNBOUNDED virtual time (progress * ROTATIONS * duration) and
    // only wrap it with a modulo when assigning currentTime — that keeps the
    // easing continuous across loop boundaries instead of rewinding the clip.
    let target = 0 // virtual seconds the scroll says we should be at
    let current = 0 // smoothed virtual seconds
    let raf = 0
    let ready = false

    const scrollProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max <= 0) return 0
      return Math.min(1, Math.max(0, window.scrollY / max))
    }

    const wrap = (t: number) => ((t % duration) + duration) % duration

    const onMeta = () => {
      duration = video.duration || 0
      ready = true
      target = scrollProgress() * ROTATIONS * duration
      current = target
      try {
        video.currentTime = wrap(current)
      } catch {
        /* ignore seek before ready */
      }
    }

    const onScroll = () => {
      if (!ready) return
      target = scrollProgress() * ROTATIONS * duration
    }

    // Parallax: offset the figure relative to its layout box. We read the
    // parent's rect (transforming the child never moves the parent) so the
    // measurement stays stable frame to frame.
    const applyParallax = () => {
      if (mobile.matches) {
        avatar.style.transform = ''
        return
      }
      const box = avatar.parentElement
      if (!box) return
      const r = box.getBoundingClientRect()
      // 0 when the section's top sits at the bottom of the viewport, growing as
      // it scrolls upward. Clamped to [0, MAX] — only ever pushes the figure
      // DOWN, so it trails the scroll and never rises onto the hero.
      let ty = PARALLAX * (window.innerHeight - r.top)
      if (ty < 0) ty = 0
      else if (ty > PARALLAX_MAX) ty = PARALLAX_MAX
      avatar.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`
    }

    const tick = () => {
      if (ready && duration > 0) {
        // ease the shown time toward the scroll target
        current += (target - current) * 0.12
        if (Math.abs(target - current) < 0.001) current = target
        const shown = wrap(current)
        if (!video.seeking && Math.abs(video.currentTime - shown) > 0.01) {
          try {
            video.currentTime = shown
          } catch {
            /* seek not ready yet */
          }
        }
      }
      applyParallax()
      raf = requestAnimationFrame(tick)
    }

    // The clip must never autoplay — we drive currentTime ourselves.
    video.pause()

    if (video.readyState >= 1) onMeta()
    else video.addEventListener('loadedmetadata', onMeta)

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      video.removeEventListener('loadedmetadata', onMeta)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="avatar" ref={avatarRef}>
      <div className="avatar-bob">
        <video
          ref={videoRef}
          src={figurineSrc}
          muted
          playsInline
          preload="auto"
          // no autoplay / no loop — scrubbed by scroll
        />
      </div>
    </div>
  )
}
