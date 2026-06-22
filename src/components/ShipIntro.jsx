import { useEffect, useMemo, useRef, Suspense } from 'react'
import { Canvas, extend, useFrame, useLoader, useThree } from '@react-three/fiber'
import { useGLTF, Sky } from '@react-three/drei'
import * as THREE from 'three'
import { Water } from 'three/examples/jsm/objects/Water.js'
import Icon from './Icon.jsx'

// Register three's example Water object for use as a JSX element (<water />).
extend({ Water })

/* ============================================================================
 * Scene tuning constants — adjust these to fine-tune the shot.
 * Model bbox: ~1.0 (length, X) x 0.28 (height, Y) x 0.33 (width, Z), centered.
 * ==========================================================================*/

// Sun direction (shared by the Sky dome and the key light).
const SUN = new THREE.Vector3(8, 4, 6)

// Waterline height — set so the hull sits IN the water (no flying gap) while
// the painted "ADK" stays above the surface. Higher = more submerged.
const WATER_Y = -0.105

// START shot: zoomed onto the hull side where "ADK" is painted.
//   - target: the point we stare at (nudge x toward the "D")
//   - dir:    unit direction from target to camera (which side we view from;
//             flip the Z sign if the lettering is on the opposite side)
//   - fit:    half-size of the framed region (smaller = tighter zoom)
const START = {
  // Framed to fit the whole "ADK" wordmark on the hull.
  // Nudge target.x to center it; raise/lower target.y to pan; `fit` = zoom.
  target: new THREE.Vector3(0.38, -0.02, 0),
  dir: new THREE.Vector3(0.04, 0.03, 1).normalize(),
  fit: 0.08,
}

// END shot: the cinematic 3/4 hero view of the whole ship at sea.
const END = {
  target: new THREE.Vector3(0, -0.01, 0),
  dir: new THREE.Vector3(0.85, 0.42, 1).normalize(),
  fit: 0.62,
}

// ABOUT shot: swing around to the right (starboard, -Z) side of the hull and
// zoom onto the "ADK" painted there. Tune target.x to center the lettering and
// flip dir.z if it's on the other side.
const ABOUT = {
  target: new THREE.Vector3(0.3, -0.02, 0),
  dir: new THREE.Vector3(0.22, 0.1, -1).normalize(),
  fit: 0.12,
}

const FOV = 35

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const lerp = (a, b, t) => a + (b - a) * t
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// Camera keyframes across the locked scroll (progress 0 -> 1):
// open on ADK -> ease out to the hero -> swing to the right-side ADK + About.
const CAM = [
  { p: 0.0, k: START },
  { p: 0.5, k: END },
  { p: 1.0, k: ABOUT },
]

// Sample the keyframe path at progress p; writes target/dir, returns fit.
function sampleCam(p, outTarget, outDir) {
  let i = 0
  while (i < CAM.length - 2 && p > CAM[i + 1].p) i++
  const a = CAM[i]
  const b = CAM[i + 1]
  const t = easeInOut(clamp((p - a.p) / (b.p - a.p), 0, 1))
  outTarget.copy(a.k.target).lerp(b.k.target, t)
  outDir.copy(a.k.dir).lerp(b.k.dir, t).normalize()
  return lerp(a.k.fit, b.k.fit, t)
}

// Swell rhythm shared by the ocean and the ship so they bob in sync.
const SWELL_FREQ = 0.6
// Base vertical lift so the hull bottom rides a little higher out of the water.
const SHIP_Y = 0.02

function Ship() {
  const { scene } = useGLTF('/ship_oil.glb')
  const ref = useRef()
  // Gentle but clearly visible rocking matched to the swell:
  // roll (side-to-side) is the dominant motion, with a softer pitch and a
  // small heave so the hull stays seated in the water.
  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (ref.current) {
      ref.current.position.y = SHIP_Y + Math.sin(t * SWELL_FREQ) * 0.008
      ref.current.rotation.x = Math.sin(t * SWELL_FREQ * 0.9) * 0.05 // roll ~2.9°
      ref.current.rotation.z = Math.sin(t * SWELL_FREQ * 0.65) * 0.03 // pitch ~1.7°
    }
  })
  return <primitive ref={ref} object={scene} />
}

// Realistic animated ocean using three's example Water shader: it renders a
// live reflection of the sky/ship, refracts a normal map for ripples, and adds
// a sun specular glint.
function Ocean() {
  const ref = useRef()
  const waterNormals = useLoader(THREE.TextureLoader, '/waternormals.jpg')
  waterNormals.wrapS = waterNormals.wrapT = THREE.RepeatWrapping

  const geom = useMemo(() => new THREE.PlaneGeometry(2000, 2000), [])
  const config = useMemo(
    () => ({
      textureWidth: 512,
      textureHeight: 512,
      waterNormals,
      sunDirection: SUN.clone().normalize(),
      sunColor: 0xbfd4e8, // softer glint = less mirror-like reflection
      waterColor: 0x10618f, // solid sea blue
      distortionScale: 0.1, // gentler ripples
      fog: true,
    }),
    [waterNormals],
  )

  // Calmer swell, and force the surface fully opaque (no see-through water).
  useEffect(() => {
    if (ref.current) {
      const m = ref.current.material
      m.uniforms.size.value = 2.5
      m.uniforms.alpha.value = 1.0
      m.transparent = false
    }
  }, [])
  useFrame((_, delta) => {
    if (ref.current) ref.current.material.uniforms.time.value += delta * 0.18
  })

  return (
    <water ref={ref} args={[geom, config]} rotation-x={-Math.PI / 2} position-y={WATER_Y} />
  )
}

// Scroll-driven camera rig: dollies from the START shot to the END shot.
// `progressRef` is the scroll target; the rig damps toward it for smoothness.
function CameraRig({ progressRef }) {
  const { camera, size } = useThree()
  const target = useRef(new THREE.Vector3())
  const dir = useRef(new THREE.Vector3())
  const smooth = useRef(0)

  useFrame((_, delta) => {
    // Critically-damped follow — small lambda = slower, more cinematic glide.
    smooth.current = THREE.MathUtils.damp(smooth.current, clamp(progressRef.current, 0, 1), 1.8, delta)
    const aspect = size.width / size.height

    const fit = sampleCam(smooth.current, target.current, dir.current)

    // Distance so `fit` is framed both vertically and horizontally.
    const halfFov = (FOV * Math.PI) / 180 / 2
    const dist = (fit / Math.tan(halfFov)) * Math.max(1, 1 / aspect)

    camera.position.copy(target.current).addScaledVector(dir.current, dist)
    camera.lookAt(target.current)
    camera.fov = FOV
    camera.updateProjectionMatrix()
  })
  return null
}

useGLTF.preload('/ship_oil.glb')

// Scroll sensitivity: progress gained per pixel of wheel / touch movement.
// Lower = more scrolling needed to complete the zoom (slower, gentler).
const WHEEL_SENS = 0.00034
const TOUCH_SENS = 0.0007

// Board of directors (MCA records).
const directors = [
  'Natarajan Thirunavukarasu',
  'Kaviyarasan Jayapaul',
  'Natarajan Kamalakannan',
  'Balraj Arunraj',
  'Govindappa Naidu Dilliraj',
  'Kamalakannan Devikala',
]

export default function ShipIntro() {
  const heroRef = useRef(null)
  const heroContentRef = useRef(null)
  const aboutRef = useRef(null)
  const aboutContentRef = useRef(null)
  const hintRef = useRef(null)
  const progressRef = useRef(0)
  const lockedRef = useRef(true)

  useEffect(() => {
    let progress = 0
    // Once true, the intro is finished and the camera lock never re-engages
    // (e.g. when deep-linking to /#products the page just scrolls normally).
    let introDone = false

    // Fade the whole overlay (including the dark gradient) via `el`, but move ONLY
    // the inner `contentEl` — the gradient backdrop stays perfectly still while the
    // text/panel rises through it. The content carries a CSS transition (set in JSX)
    // so it glides slowly toward its target instead of snapping with the scroll.
    const setOverlay = (el, contentEl, o, ty) => {
      if (!el) return
      el.style.opacity = String(o)
      el.style.pointerEvents = o > 0.5 ? 'auto' : 'none'
      if (contentEl) contentEl.style.transform = `translateY(${ty}px)`
    }
    // Drive the vertical offset from the fade-IN and fade-OUT phases so the content
    // travels a full screen height: it enters from the BOTTOM of the screen
    // (`+SHIFT` -> 0) and exits past the TOP (0 -> `-SHIFT`), fading at both ends.
    // SHIFT ~= half the viewport so the vertically-centered content starts at the
    // bottom edge and ends at the top.
    const phaseY = (fadeIn, fadeOut) => {
      const SHIFT = window.innerHeight * 0.5
      return (1 - fadeIn) * SHIFT - (1 - fadeOut) * SHIFT
    }
    const renderOverlay = (p) => {
      // Hero: rises in after the zoom-out, holds, then lifts up and out toward About.
      const heroIn = clamp((p - 0.3) / 0.12, 0, 1)
      const heroOut = clamp((0.6 - p) / 0.1, 0, 1)
      setOverlay(heroRef.current, heroContentRef.current, Math.min(heroIn, heroOut), phaseY(heroIn, heroOut))
      // About: rises in at the end of the right-side ADK move, then lifts away as the
      // intro completes and hands control back to the page.
      const aboutIn = clamp((p - 0.82) / 0.15, 0, 1)
      const aboutOut = clamp((1 - p) / 0.015, 0, 1)
      setOverlay(aboutRef.current, aboutContentRef.current, Math.min(aboutIn, aboutOut), phaseY(aboutIn, aboutOut))
      if (hintRef.current) {
        hintRef.current.style.opacity = String(clamp(1 - p * 5, 0, 1))
      }
    }
    const apply = (p) => {
      progress = clamp(p, 0, 1)
      progressRef.current = progress
      renderOverlay(progress)
    }
    const lock = () => {
      document.body.style.overflow = 'hidden'
      lockedRef.current = true
    }
    const unlock = () => {
      document.body.style.overflow = ''
      lockedRef.current = false
    }

    // Dwell gates: the scroll pauses here for `dwell` ms so the hero and the
    // About content stay on screen ~2.5s before the camera moves on.
    const gates = [
      { value: 0.5, dwell: 1000, arrival: null, released: false }, // hero
      { value: 0.985, dwell: 1000, arrival: null, released: false }, // about
    ]
    const resetGates = (aboveP) => {
      for (const g of gates) {
        if (aboveP < g.value) {
          g.arrival = null
          g.released = false
        }
      }
    }

    // Convert a vertical delta (px, positive = scroll down) into camera progress.
    const handleDelta = (deltaPx, e) => {
      if (lockedRef.current) {
        if (e.cancelable) e.preventDefault()
        if (deltaPx >= 0) {
          let newP = progress + deltaPx
          const now = performance.now()
          for (const g of gates) {
            if (!g.released && progress <= g.value && newP >= g.value) {
              if (g.arrival == null) g.arrival = now
              if (now - g.arrival >= g.dwell) g.released = true
              else newP = g.value // hold at the gate until the dwell elapses
              break
            }
          }
          apply(newP)
          if (progress >= 1) unlock() // fully zoomed out -> hand control to the page
        } else {
          resetGates(progress + deltaPx)
          apply(progress + deltaPx)
        }
      } else if (!introDone && deltaPx < 0 && window.scrollY <= 0) {
        // Back at the top and scrolling up -> re-engage the zoom.
        if (e.cancelable) e.preventDefault()
        lock()
        resetGates(0)
        apply(progress + deltaPx)
      }
    }

    const onWheel = (e) => {
      const px = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY
      handleDelta(px * WHEEL_SENS, e)
    }

    let touchY = null
    const onTouchStart = (e) => {
      touchY = e.touches[0].clientY
    }
    const onTouchMove = (e) => {
      if (touchY == null) return
      const y = e.touches[0].clientY
      const dy = touchY - y // swipe up = scroll down = positive
      touchY = y
      handleDelta(dy * TOUCH_SENS, e)
    }

    // Decide the initial state from the URL hash:
    //  - #about        -> lock onto the in-canvas About view
    //  - other hashes  -> skip the intro, park on the hero, scrolling free
    //  - no hash       -> play the intro from the start
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hash = window.location.hash
    if (hash === '#about') {
      lock()
      apply(0.985)
    } else if (reduce || hash) {
      introDone = true
      unlock()
      apply(0.5)
    } else {
      lock()
      apply(0)
    }

    // Nav menu / buttons leaving the intro: finish it and free the page.
    const onRelease = () => {
      introDone = true
      unlock()
      apply(0.5)
    }
    // Nav "About Us": re-arm and lock onto the in-canvas About view.
    const onAbout = () => {
      introDone = false
      window.scrollTo(0, 0)
      lock()
      apply(0.985)
    }
    // Nav "Home": restart the intro and show the initial content.
    const onHome = () => {
      introDone = false
      window.scrollTo(0, 0)
      resetGates(0)
      lock()
      apply(0)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: false })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('intro:release', onRelease)
    window.addEventListener('intro:about', onAbout)
    window.addEventListener('intro:home', onHome)
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('intro:release', onRelease)
      window.removeEventListener('intro:about', onAbout)
      window.removeEventListener('intro:home', onHome)
      document.body.style.overflow = '' // never leave the page locked
    }
  }, [])

  return (
    <section className="relative h-screen w-full">
      <div className="absolute inset-0 h-screen w-full overflow-hidden bg-[#bfe0ff]">
        <Canvas
          className="absolute inset-0"
          camera={{ fov: FOV, position: [0, 0, 1], near: 0.02, far: 6000 }}
          gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
          dpr={[1, 2]}
        >
          <Suspense fallback={null}>
            <fog attach="fog" args={['#cfe6ff', 6, 40]} />
            <Sky
              distance={4500}
              sunPosition={SUN.toArray()}
              turbidity={6}
              rayleigh={1.2}
              mieCoefficient={0.005}
            />
            <hemisphereLight args={['#dff0ff', '#244766', 0.7]} />
            <ambientLight intensity={0.6} />
            <directionalLight position={SUN.toArray()} intensity={2.4} castShadow={false} />

            <Ship />
            <Ocean />
            <CameraRig progressRef={progressRef} />
          </Suspense>
        </Canvas>

        {/* Headline overlay — fades in as the camera pulls back */}
        <div
          ref={heroRef}
          className="absolute inset-0 flex items-center"
          style={{
            opacity: 0,
            pointerEvents: 'none',
            transition: 'opacity 1.1s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent" />
          <div
            ref={heroContentRef}
            className="relative px-gutter max-w-7xl mx-auto w-full"
            style={{ transition: 'transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)', willChange: 'transform' }}
          >
            <div className="flex flex-col gap-lg max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-sm py-xs rounded-full w-max border border-white/25">
                <Icon name="public" className="text-white" filled />
                <span className="font-label-md text-label-md text-white">Global Trade Execution</span>
              </div>
              <h1 className="font-display-lg text-display-lg text-white drop-shadow-lg">
                Precision Execution in <span className="text-secondary-fixed-dim">Core Commodities.</span>
              </h1>
              <p className="font-body-lg text-body-lg text-white/90 max-w-lg drop-shadow">
                Advanced trading infrastructure and market intelligence for professional portfolios.
                Securing supply chains with unparalleled institutional reliability.
              </p>
              <a
                href="#products"
                onClick={() => window.dispatchEvent(new Event('intro:release'))}
                className="bg-white text-primary font-label-md text-label-md px-lg py-sm rounded-lg jiggle-hover w-max"
              >
                Explore Markets
              </a>
            </div>
          </div>
        </div>

        {/* About Us overlay — vibrant glass panel on the right-side ADK shot */}
        <div
          ref={aboutRef}
          className="absolute inset-0 flex items-center"
          style={{
            opacity: 0,
            pointerEvents: 'none',
            transition: 'opacity 1.1s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />
          <div
            ref={aboutContentRef}
            className="relative px-gutter max-w-7xl mx-auto w-full"
            style={{ transition: 'transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)', willChange: 'transform' }}
          >
            <div className="relative max-w-xl overflow-hidden rounded-2xl border border-white/20 bg-white/10 backdrop-blur-2xl p-8 shadow-2xl ring-1 ring-white/5">
              {/* vibrant accent glow + edge */}
              <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-secondary-fixed-dim/30 blur-3xl" />
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-secondary-fixed-dim via-primary-fixed-dim to-transparent" />

              <div className="relative flex flex-col gap-md">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-secondary-fixed-dim/25 to-primary-fixed-dim/15 px-sm py-xs rounded-full w-max border border-white/25">
                  <Icon name="groups" className="text-secondary-fixed-dim" filled />
                  <span className="font-label-md text-label-md text-white">About Us</span>
                </div>

                <h2 className="font-headline-lg text-headline-lg font-bold text-white drop-shadow-lg">
                  Securing supply chains from Chennai{' '}
                  <span className="bg-gradient-to-r from-secondary-fixed-dim to-primary-fixed-dim bg-clip-text text-transparent">
                    to the world.
                  </span>
                </h2>

                <p className="font-body-md text-body-md text-white/85">
                  ADK International Private Limited is a private limited company incorporated on
                  28 April 2024 and registered with the Registrar of Companies, Chennai — trading
                  edible oils, oilseeds, and agricultural pulses with a focus on precision execution,
                  verified provenance, and dependable logistics.
                </p>

                {/* quick stats */}
                <div className="grid grid-cols-3 gap-sm">
                  {[
                    { v: '6', l: 'Directors' },
                    { v: '2024', l: 'Incorporated' },
                    { v: 'Chennai', l: 'Headquarters' },
                  ].map((s) => (
                    <div
                      key={s.l}
                      className="rounded-xl border border-white/15 bg-white/5 px-sm py-sm text-center"
                    >
                      <div className="font-headline-md text-[20px] font-bold text-white leading-none">
                        {s.v}
                      </div>
                      <div className="mt-xs font-label-sm text-label-sm text-white/60 uppercase tracking-wider">
                        {s.l}
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="font-label-md text-label-md text-white/70 uppercase tracking-wider mb-sm">
                    Board of Directors
                  </h3>
                  <div className="flex flex-wrap gap-xs">
                    {directors.map((name) => (
                      <span
                        key={name}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-sm py-xs font-body-sm text-body-sm text-white"
                      >
                        <Icon name="person" className="text-secondary-fixed-dim text-[16px]" />
                        {name}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="#products"
                  onClick={() => window.dispatchEvent(new Event('intro:release'))}
                  className="mt-xs inline-flex items-center gap-2 bg-gradient-to-r from-primary-container to-primary text-on-primary font-label-md text-label-md px-lg py-sm rounded-lg jiggle-hover w-max shadow-lg"
                >
                  View Products <Icon name="arrow_forward" className="text-sm" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div
          ref={hintRef}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-xs text-white"
        >
          <span className="font-label-sm text-label-sm uppercase tracking-wider drop-shadow">
            Scroll to set sail
          </span>
          <Icon name="keyboard_double_arrow_down" className="animate-float drop-shadow" />
        </div>
      </div>
    </section>
  )
}
