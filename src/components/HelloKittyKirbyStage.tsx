import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  SANRIO_STICKERS,
  SanrioStickerCard,
  type SanrioStickerDef,
} from './SanrioStickerCards'

type KirbyMode = 'hidden' | 'peek' | 'inhaling' | 'puffy' | 'happy-copy'

interface ActiveCardInstance {
  uid: number
  def: SanrioStickerDef
  index: number
  suckProgress: number
  suckDelay: number
  swallowed: boolean
}

interface SpeedLine {
  id: number
  angleDeg: number
  xOffset: number
  yStart: number
  length: number
  color: string
  delay: number
  duration: number
}

const SPEED_LINES: SpeedLine[] = [
  { id: 1, angleDeg: -19, xOffset: -135, yStart: -380, length: 190, color: '#3b82f6', delay: 0, duration: 0.35 },
  { id: 2, angleDeg: -14, xOffset: -95, yStart: -320, length: 165, color: '#8b5cf6', delay: 0.12, duration: 0.31 },
  { id: 3, angleDeg: 18, xOffset: 132, yStart: -375, length: 185, color: '#ec4899', delay: 0.06, duration: 0.34 },
  { id: 4, angleDeg: 13, xOffset: 92, yStart: -310, length: 160, color: '#3b82f6', delay: 0.18, duration: 0.29 },
  { id: 5, angleDeg: -8, xOffset: -52, yStart: -420, length: 205, color: '#f472b6', delay: 0.08, duration: 0.37 },
  { id: 6, angleDeg: 9, xOffset: 56, yStart: -410, length: 200, color: '#6366f1', delay: 0.21, duration: 0.33 },
]

function KirbyBottomCharacter({
  mode,
  gulpPulse,
  isMobile,
  onClickKirby,
}: {
  mode: KirbyMode
  gulpPulse: number
  isMobile: boolean
  onClickKirby: () => void
}) {
  if (mode === 'hidden') return null

  const imgSizeClass = isMobile ? 'h-34 w-34' : 'h-42 w-42'

  if (mode === 'puffy') {
    return (
      <div className="pointer-events-auto relative flex flex-col items-center animate-[kirbyPop_0.42s_cubic-bezier(0.2,1.3,0.4,1)]">
        <img
          src="/stickers/kirby-puffy.png"
          alt="Kirby"
          draggable={false}
          className={`${imgSizeClass} object-contain drop-shadow-[0_14px_26px_rgba(244,114,182,0.45)]`}
        />
      </div>
    )
  }

  if (mode === 'happy-copy') {
    return (
      <div
        onClick={onClickKirby}
        className="pointer-events-auto relative flex cursor-pointer flex-col items-center animate-[kirbyPop_0.48s_cubic-bezier(0.2,1.35,0.4,1)]"
      >
        <div className="pointer-events-none absolute -top-6 flex items-center gap-12 text-lg">
          <span className="animate-bounce text-pink-400">✦</span>
          <span className="animate-pulse text-amber-400">★</span>
          <span className="animate-bounce text-sky-400">✦</span>
        </div>

        <div className="relative transition-transform duration-200 hover:scale-105 active:scale-95">
          <img
            src="/stickers/kirby-pink.png"
            alt="Kirby"
            draggable={false}
            className={`${imgSizeClass} object-contain drop-shadow-[0_14px_28px_rgba(244,114,182,0.42)]`}
          />
          <img
            src="/stickers/hk-bow.svg"
            alt=""
            draggable={false}
            className={`absolute top-0.5 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.2)] rotate-12 ${
              isMobile ? 'right-4 h-11 w-11' : 'right-5 h-13 w-13'
            }`}
          />
        </div>
      </div>
    )
  }

  const isInhaling = mode === 'inhaling'
  const baseScale = isMobile ? 0.82 : 0.96
  const gulpScale = baseScale * (1 + gulpPulse * 0.14)

  return (
    <div
      onClick={onClickKirby}
      style={{
        transform: `scale(${gulpScale.toFixed(3)})`,
      }}
      className="pointer-events-auto relative flex origin-bottom cursor-pointer flex-col items-center transition-transform duration-75 animate-[kirbyPop_0.38s_cubic-bezier(0.2,1.25,0.4,1)]"
    >
      {isInhaling && (
        <div className="pointer-events-none absolute -top-14 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-pink-400/25 blur-2xl animate-pulse" />
      )}

      <svg
        width="210"
        height="175"
        viewBox="0 0 220 185"
        className="overflow-visible drop-shadow-[0_14px_26px_rgba(236,72,153,0.32)]"
      >
        <defs>
          <radialGradient id="kirbyBodyGrad" cx="42%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#ffc2dc" />
            <stop offset="55%" stopColor="#ff8ec0" />
            <stop offset="100%" stopColor="#f0629e" />
          </radialGradient>
          <radialGradient id="kirbyFootGrad" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ef335a" />
            <stop offset="100%" stopColor="#b31237" />
          </radialGradient>
          <linearGradient id="kirbyEyeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#0e2254" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
          <radialGradient id="kirbyMouthAbyss" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#3b0718" />
            <stop offset="68%" stopColor="#7a1230" />
            <stop offset="100%" stopColor="#be184d" />
          </radialGradient>
        </defs>

        {/* Pieds rouges */}
        <ellipse
          cx="66"
          cy="162"
          rx="34"
          ry="19"
          transform="rotate(-14 66 162)"
          fill="url(#kirbyFootGrad)"
        />
        <ellipse
          cx="154"
          cy="162"
          rx="34"
          ry="19"
          transform="rotate(14 154 162)"
          fill="url(#kirbyFootGrad)"
        />

        {/* Petits bras */}
        <ellipse
          cx={isInhaling ? '26' : '32'}
          cy={isInhaling ? '88' : '106'}
          rx="22"
          ry="18"
          transform={isInhaling ? 'rotate(-38 26 88)' : 'rotate(-20 32 106)'}
          fill="url(#kirbyBodyGrad)"
        />
        <ellipse
          cx={isInhaling ? '194' : '188'}
          cy={isInhaling ? '88' : '106'}
          rx="22"
          ry="18"
          transform={isInhaling ? 'rotate(38 194 88)' : 'rotate(20 188 106)'}
          fill="url(#kirbyBodyGrad)"
        />

        {/* Corps rond rose */}
        <ellipse
          cx="110"
          cy={isInhaling ? '96' : '100'}
          rx={isInhaling ? '82' : '74'}
          ry={isInhaling ? '78' : '70'}
          fill="url(#kirbyBodyGrad)"
          stroke="#ffffff"
          strokeWidth="4"
        />

        {/* Yeux bleus qui regardent les stickers au-dessus */}
        <g transform={isInhaling ? 'translate(0, -18)' : 'translate(0, -6)'}>
          <ellipse
            cx="91"
            cy="64"
            rx="10.5"
            ry={isInhaling ? '17' : '20'}
            fill="url(#kirbyEyeGrad)"
            stroke="#090a0f"
            strokeWidth="2.6"
          />
          <ellipse cx="91" cy="54" rx="6" ry="8.5" fill="#ffffff" />

          <ellipse
            cx="129"
            cy="64"
            rx="10.5"
            ry={isInhaling ? '17' : '20'}
            fill="url(#kirbyEyeGrad)"
            stroke="#090a0f"
            strokeWidth="2.6"
          />
          <ellipse cx="129" cy="54" rx="6" ry="8.5" fill="#ffffff" />
        </g>

        {/* Joues roses */}
        <ellipse
          cx={isInhaling ? '52' : '64'}
          cy={isInhaling ? '78' : '84'}
          rx="13"
          ry="7.5"
          fill="#ff4d8d"
          opacity="0.72"
        />
        <ellipse
          cx={isInhaling ? '168' : '156'}
          cy={isInhaling ? '78' : '84'}
          rx="13"
          ry="7.5"
          fill="#ff4d8d"
          opacity="0.72"
        />

        {/* Bouche : fermée curieuse en `peek` -> géante aspirante en `inhaling` */}
        {!isInhaling ? (
          <rect x="92" y="96" width="36" height="8" rx="4" fill="#2b0914" />
        ) : (
          <g>
            <rect
              x="54"
              y="74"
              width="112"
              height="74"
              rx="37"
              fill="url(#kirbyMouthAbyss)"
              stroke="#ff6ea8"
              strokeWidth="3.5"
            />
            <ellipse
              cx="110"
              cy="132"
              rx="38"
              ry="14"
              fill="#ff5c8a"
              opacity="0.85"
            />
            <ellipse
              cx="110"
              cy="108"
              rx="36"
              ry="22"
              fill="none"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="2"
              strokeDasharray="10 8"
              className="origin-[110px_108px] animate-spin"
            />
          </g>
        )}
      </svg>
    </div>
  )
}

export function HelloKittyKirbyStage() {
  const [kirbyMode, setKirbyMode] = useState<KirbyMode>('hidden')
  const [cards, setCards] = useState<ActiveCardInstance[]>(() => [
    {
      uid: 1,
      def: SANRIO_STICKERS[0],
      index: 0,
      suckProgress: 0,
      suckDelay: 0,
      swallowed: false,
    },
    {
      uid: 2,
      def: SANRIO_STICKERS[1],
      index: 1,
      suckProgress: 0,
      suckDelay: 0,
      swallowed: false,
    },
  ])
  const [cameraY, setCameraY] = useState<number>(0)
  const [gulpPulse, setGulpPulse] = useState<number>(0)
  const [viewport, setViewport] = useState<{ w: number; h: number }>({
    w: 430,
    h: 820,
  })

  const kirbyModeRef = useRef<KirbyMode>(kirbyMode)
  kirbyModeRef.current = kirbyMode

  const cardsRef = useRef<ActiveCardInstance[]>(cards)
  cardsRef.current = cards

  const uidCounterRef = useRef<number>(3)
  const scrollProgressRef = useRef<number>(0) // [0..1] piloté par le scroll natif !
  const cameraTargetYRef = useRef<number>(0)
  const cameraCurrentYRef = useRef<number>(0)

  // Adaptation responsive Mobile / Desktop en temps réel
  useEffect(() => {
    const updateSize = () => {
      setViewport({
        w: window.innerWidth,
        h: window.innerHeight,
      })
    }
    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  const isMobile = viewport.w < 640
  const cardSize = isMobile ? 148 : 184
  const stepY = isMobile ? 88 : 106
  const xSpreadFactor = isMobile
    ? Math.min(0.68, (viewport.w * 0.5 - cardSize * 0.52) / 115)
    : 1

  // Lance l'aspiration Vortex de Kirby
  const startKirbyInhale = useCallback(() => {
    if (
      kirbyModeRef.current === 'inhaling' ||
      kirbyModeRef.current === 'puffy' ||
      kirbyModeRef.current === 'happy-copy'
    ) {
      return
    }
    setCards((prev) => {
      const total = prev.length
      return prev.map((c, idx) => {
        const orderFromBottom = total - 1 - idx
        return {
          ...c,
          suckProgress: 0,
          suckDelay: orderFromBottom * 0.068,
          swallowed: false,
        }
      })
    })
    setKirbyMode('inhaling')
  }, [])

  // Bouton icône circulaire Undo / Reset en haut à droite : remet le scroll tout en haut et relance !
  const handleResetAll = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    scrollProgressRef.current = 0
    cameraTargetYRef.current = 0
    cameraCurrentYRef.current = 0
    setCameraY(0)
    setGulpPulse(0)
    setKirbyMode('hidden')
    uidCounterRef.current = 3
    setCards([
      {
        uid: 1,
        def: SANRIO_STICKERS[0],
        index: 0,
        suckProgress: 0,
        suckDelay: 0,
        swallowed: false,
      },
      {
        uid: 2,
        def: SANRIO_STICKERS[1],
        index: 1,
        suckProgress: 0,
        suckDelay: 0,
        swallowed: false,
      },
    ])
  }, [])

  // Écoute du SCROLL (molette Mac, trackpad, ou swipe tactile sur mobile !) :
  // - Plus tu scrolles vers le bas, plus les stickers Hello Kitty s'affichent un par un et plus la caméra descend !
  // - À ~75% du scroll : Kirby apparaît tout en bas en regardant la pile !
  // - À ~95% (tout en bas du scroll) : Kirby ouvre grand la bouche et ASPIRE TOUT !
  useEffect(() => {
    const onScroll = () => {
      const mode = kirbyModeRef.current
      if (mode === 'inhaling' || mode === 'puffy' || mode === 'happy-copy') {
        return
      }

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      const prog = Math.max(0, Math.min(1, window.scrollY / maxScroll))
      scrollProgressRef.current = prog

      // Nombre de cartes révélées selon la descente du scroll (de 2 au début jusqu'aux 10 cartes !)
      const totalStickers = SANRIO_STICKERS.length
      const revealProg = Math.min(1, prog / 0.78)
      const targetCount = Math.max(
        2,
        Math.min(totalStickers, Math.floor(2 + revealProg * (totalStickers - 1.01))),
      )

      setCards((prev) => {
        if (targetCount <= prev.length) return prev
        const next = [...prev]
        for (let i = prev.length; i < targetCount; i++) {
          next.push({
            uid: uidCounterRef.current++,
            def: SANRIO_STICKERS[i % SANRIO_STICKERS.length],
            index: i,
            suckProgress: 0,
            suckDelay: 0,
            swallowed: false,
          })
        }
        return next
      })

      // Caméra qui descend au fur et à mesure du scroll
      const maxStackHeight = (totalStickers - 1) * stepY
      cameraTargetYRef.current = Math.max(
        0,
        prog * (maxStackHeight - viewport.h * 0.34),
      )

      // Apparition de Kirby à partir de 74% de scroll, puis aspiration automatique en arrivant tout en bas (95%+) !
      if (prog >= 0.95) {
        startKirbyInhale()
      } else if (prog >= 0.72) {
        if (kirbyModeRef.current === 'hidden') {
          setKirbyMode('peek')
        }
      } else {
        if (kirbyModeRef.current === 'peek') {
          setKirbyMode('hidden')
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [stepY, viewport.h, startKirbyInhale])

  // Transition de fin d'aspiration : `puffy` -> `happy-copy`
  useEffect(() => {
    if (kirbyMode === 'puffy') {
      const t = setTimeout(() => {
        setKirbyMode('happy-copy')
      }, 620)
      return () => clearTimeout(t)
    }
  }, [kirbyMode])

  // Boucle physique 60 FPS (Caméra douce + Vortex d'aspiration de Kirby)
  useEffect(() => {
    let animId: number
    let lastTime = performance.now()
    let inhaleElapsed = 0

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - lastTime) / 1000)
      lastTime = now

      if (kirbyModeRef.current === 'inhaling') {
        inhaleElapsed += dt
        // Pendant l'aspiration, la caméra remonte doucement pour voir toute la pile plonger vers Kirby
        cameraTargetYRef.current = Math.max(
          0,
          cameraTargetYRef.current - dt * 280,
        )
      } else {
        inhaleElapsed = 0
      }

      const prevCam = cameraCurrentYRef.current
      const nextCam = prevCam + (cameraTargetYRef.current - prevCam) * 0.14
      if (Math.abs(nextCam - prevCam) > 0.05) {
        cameraCurrentYRef.current = nextCam
        setCameraY(nextCam)
      }

      setGulpPulse((p) => (p > 0.01 ? p * 0.84 : 0))

      if (kirbyModeRef.current === 'inhaling') {
        let newlySwallowed = 0
        let remaining = 0

        setCards((prev) => {
          const updated = prev.map((card) => {
            if (card.swallowed) return card
            if (inhaleElapsed < card.suckDelay) {
              remaining++
              return card
            }

            const speed = 1.55 + card.suckProgress * 2.9
            const nextProg = card.suckProgress + dt * speed

            if (nextProg >= 1) {
              newlySwallowed++
              return { ...card, suckProgress: 1, swallowed: true }
            }

            remaining++
            return { ...card, suckProgress: nextProg }
          })

          if (newlySwallowed > 0) {
            setGulpPulse(1)
          }

          if (remaining === 0 && prev.length > 0) {
            setTimeout(() => {
              setKirbyMode('puffy')
            }, 80)
          }

          return updated
        })
      }

      animId = requestAnimationFrame(tick)
    }

    animId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animId)
  }, [])

  // Coordonnée Y de la bouche de Kirby dans le viewport fixe
  const mouthScreenY = viewport.h - (isMobile ? 95 : 115)

  return (
    <div className="relative w-full select-none">
      {/* PISTE DE SCROLL VIRTUELLE (340vh pour un scroll long, progressif et super agréable sur mobile et desktop) */}
      <div className="h-[340dvh] w-full" />

      {/* SCÈNE FIXE PLEIN ÉCRAN (100dvh pour un support mobile iOS/Android parfait) */}
      <div className="fixed inset-0 flex h-[100dvh] w-screen flex-col items-center overflow-hidden bg-[radial-gradient(circle_at_50%_20%,#fffafc_0%,#f5f3f7_55%,#eceaf1_100%)]">
        {/* BOUTON ICÔNE FLÈCHE CIRCULAIRE SEUL EN HAUT À DROITE (SANS AUCUN TEXTE) */}
        <button
          type="button"
          onClick={handleResetAll}
          aria-label="Reset"
          className="fixed right-5 top-5 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/8 bg-white/85 text-zinc-700 shadow-[0_4px_14px_rgba(0,0,0,0.08)] backdrop-blur-md transition hover:-rotate-90 hover:bg-white hover:text-zinc-950 active:scale-90 sm:right-7 sm:top-6"
        >
          <svg
            className="h-[18px] w-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
            <path d="M3 3v5h5" />
          </svg>
        </button>

        {/* SCÈNE CENTRALE CAMÉRA + CARTES STICKERS */}
        <div
          className="relative h-full w-full max-w-[620px]"
          style={{ perspective: '1000px' }}
        >
          {/* Lignes de vitesse pendant l'aspiration de Kirby */}
          {kirbyMode === 'inhaling' && (
            <div className="pointer-events-none absolute bottom-24 left-1/2 z-20 -translate-x-1/2">
              {SPEED_LINES.map((line) => (
                <div
                  key={line.id}
                  style={{
                    left: `${line.xOffset * (isMobile ? 0.72 : 1)}px`,
                    top: `${line.yStart * (isMobile ? 0.8 : 1)}px`,
                    transform: `rotate(${line.angleDeg}deg)`,
                  }}
                  className="absolute"
                >
                  <div
                    style={{
                      height: `${line.length * (isMobile ? 0.8 : 1)}px`,
                      backgroundColor: line.color,
                      animationDelay: `${line.delay}s`,
                      animationDuration: `${line.duration}s`,
                    }}
                    className="animate-speed-line w-[2.8px] rounded-full opacity-80"
                  />
                </div>
              ))}
            </div>
          )}

          {/* CARTES HELLO KITTY & FRIENDS */}
          <div className="pointer-events-none absolute inset-0 flex justify-center">
            {cards.map((card) => {
              if (card.swallowed) return null

              const worldX = card.def.offsetX * xSpreadFactor
              const worldY = card.index * stepY
              const topMargin = isMobile ? 54 : 64
              const baseScreenY = topMargin + worldY - cameraY

              // Profondeur caméra : les premières cartes restées en haut reculent doucement
              const depthFromBottom = Math.max(
                0,
                viewport.h * 0.48 - baseScreenY,
              ) / viewport.h
              const cameraPerspectiveScale = Math.max(
                0.8,
                1 - depthFromBottom * 0.18,
              )
              const depthFadeOpacity = Math.max(
                0.52,
                1 - depthFromBottom * 0.38,
              )

              // Déformation Vortex & Motion Blur pendant l'aspiration dans la bouche de Kirby
              const p = card.suckProgress
              const easeIn = p * p * p

              const spiralWobble =
                p > 0
                  ? Math.sin(p * Math.PI * 3 + card.index) *
                    (isMobile ? 18 : 26) *
                    (1 - p)
                  : 0
              const currentX = worldX * (1 - easeIn) + spiralWobble
              const currentY =
                baseScreenY + (mouthScreenY - cardSize * 0.5 - baseScreenY) * easeIn

              const stretchY =
                p > 0
                  ? 1 + Math.sin(p * Math.PI) * 1.15 - easeIn * 0.55
                  : cameraPerspectiveScale
              const squashX =
                p > 0
                  ? Math.max(0.18, (1 - p * 0.72) * cameraPerspectiveScale)
                  : cameraPerspectiveScale

              const currentRot =
                card.def.rotation * (1 - p) + currentX * -0.08 * p

              const motionBlurPx = p > 0.08 ? Math.sin(p * Math.PI) * 5 : 0
              const cardOpacity =
                p > 0.82
                  ? ((1 - p) / 0.18) * depthFadeOpacity
                  : depthFadeOpacity

              return (
                <div
                  key={card.uid}
                  style={{
                    zIndex: 10 + card.index,
                    width: `${cardSize}px`,
                    height: `${cardSize}px`,
                    transform: `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) rotate(${currentRot.toFixed(1)}deg) scale(${squashX.toFixed(3)}, ${stretchY.toFixed(3)})`,
                    opacity: cardOpacity,
                    filter:
                      motionBlurPx > 0.3
                        ? `blur(${motionBlurPx.toFixed(1)}px)`
                        : undefined,
                  }}
                  className="animate-sticker-slap absolute top-0 origin-center rounded-[26px] bg-white p-[5px] shadow-[0_14px_32px_rgba(20,15,35,0.12),0_2px_6px_rgba(0,0,0,0.05)] will-change-[transform,opacity,filter] sm:rounded-[28px] sm:p-[6px]"
                >
                  {p > 0.12 && p < 0.9 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-y-7 scale-y-125 rounded-[26px] opacity-40 blur-[2px]"
                    >
                      <SanrioStickerCard card={card.def} />
                    </div>
                  )}

                  <SanrioStickerCard card={card.def} />
                </div>
              )
            })}
          </div>

          {/* Léger fondu atmosphérique tout en haut */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-30 h-16 bg-gradient-to-b from-[#fcf8fa] via-[#fcf8fa]/60 to-transparent"
          />
        </div>

        {/* KIRBY TOUT EN BAS DE L'ÉCRAN */}
        <div className="pointer-events-none absolute inset-x-0 bottom-2 z-40 flex flex-col items-center justify-end sm:bottom-3">
          <KirbyBottomCharacter
            mode={kirbyMode}
            gulpPulse={gulpPulse}
            isMobile={isMobile}
            onClickKirby={() => {
              if (kirbyMode === 'peek') {
                startKirbyInhale()
              } else if (kirbyMode === 'happy-copy') {
                handleResetAll()
              }
            }}
          />
        </div>
      </div>
    </div>
  )
}
