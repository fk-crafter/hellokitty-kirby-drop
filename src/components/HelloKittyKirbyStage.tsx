import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  SANRIO_STICKERS,
  SanrioStickerCard,
  type SanrioStickerDef,
} from './SanrioStickerCards'

type KirbyMode = 'hidden' | 'peek' | 'inhaling' | 'finished'

interface ActiveCardInstance {
  uid: number
  def: SanrioStickerDef
  index: number
  suckProgress: number
  swallowed: boolean
}

const VID_W = 1280
const VID_H = 720

/**
 * Calque léger de premier plan (Z-30) : extrait UNIQUEMENT les volutes d'air de la tornade
 * situées au-dessus de la bouche (y < 0.66) pour que des filets de vent passent devant
 * les cartes lorsqu'elles tourbillonnent, SANS jamais toucher au corps ni aux yeux de Kirby !
 */
function TornadoWhispsForeground({
  videoRef,
  active,
  widthPx,
}: {
  videoRef: React.RefObject<HTMLVideoElement | null>
  active: boolean
  widthPx: number
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    if (!active) return
    let animId: number
    const cw = 640
    const ch = 360

    const offscreen = document.createElement('canvas')
    offscreen.width = cw
    offscreen.height = ch
    const offCtx = offscreen.getContext('2d', { willReadFrequently: true })

    const renderWhisps = () => {
      const video = videoRef.current
      const canvas = canvasRef.current
      if (video && canvas && offCtx && video.readyState >= 2) {
        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.clearRect(0, 0, cw, ch)
          // Uniquement pendant que la tornade tourne (entre 1.5s et 7.6s)
          if (video.currentTime > 1.4 && video.currentTime < 7.65) {
            const maxTornadoRow = Math.floor(ch * 0.68)
            offCtx.drawImage(
              video,
              0,
              0,
              VID_W,
              VID_H * 0.68,
              0,
              0,
              cw,
              maxTornadoRow,
            )
            const frame = offCtx.getImageData(0, 0, cw, maxTornadoRow)
            const data = frame.data

            for (let y = 0; y < maxTornadoRow; y++) {
              const topFade = y < ch * 0.14 ? y / (ch * 0.14) : 1
              const bottomFade =
                y > ch * 0.56 ? 1 - (y - ch * 0.56) / (ch * 0.12) : 1
              const verticalMask = Math.max(0, topFade * bottomFade)
              const rowIdx = y * cw * 4

              for (let x = 0; x < cw; x++) {
                const i = rowIdx + x * 4
                const r = data[i]
                const g = data[i + 1]
                const b = data[i + 2]

                // Ne garde QUE les volutes grises neutres du vent (ignore le rose de la tête et le bleu des yeux !)
                const maxC = Math.max(r, g, b)
                const minC = Math.min(r, g, b)
                const saturation = maxC - minC
                const darkness = 253 - minC

                if (saturation < 16 && darkness > 10) {
                  // Volute de vent grise -> on l'éclaircit en filet d'air semi-transparent devant la carte
                  data[i] = 245
                  data[i + 1] = 247
                  data[i + 2] = 250
                  data[i + 3] = Math.min(
                    155,
                    Math.round(darkness * 2.1 * verticalMask),
                  )
                } else {
                  data[i + 3] = 0
                }
              }
            }
            ctx.putImageData(frame, 0, 0)
          }
        }
      }
      animId = requestAnimationFrame(renderWhisps)
    }

    animId = requestAnimationFrame(renderWhisps)
    return () => cancelAnimationFrame(animId)
  }, [active, videoRef])

  const heightPx = Math.round((widthPx * VID_H) / VID_W)

  if (!active) return null

  return (
    <canvas
      ref={canvasRef}
      width={640}
      height={360}
      style={{
        width: `${widthPx}px`,
        height: `${heightPx}px`,
      }}
      className="pointer-events-none"
    />
  )
}

export function HelloKittyKirbyStage() {
  const [kirbyMode, setKirbyMode] = useState<KirbyMode>('hidden')
  const [isMuted, setIsMuted] = useState<boolean>(false)
  const [cards, setCards] = useState<ActiveCardInstance[]>(() => [
    {
      uid: 1,
      def: SANRIO_STICKERS[0],
      index: 0,
      suckProgress: 0,
      swallowed: false,
    },
    {
      uid: 2,
      def: SANRIO_STICKERS[1],
      index: 1,
      suckProgress: 0,
      swallowed: false,
    },
  ])
  const [cameraY, setCameraY] = useState<number>(0)
  const [viewport, setViewport] = useState<{ w: number; h: number }>({
    w: 430,
    h: 820,
  })

  const videoRef = useRef<HTMLVideoElement | null>(null)
  const kirbyModeRef = useRef<KirbyMode>(kirbyMode)
  kirbyModeRef.current = kirbyMode

  const uidCounterRef = useRef<number>(3)
  const cameraTargetYRef = useRef<number>(0)
  const cameraCurrentYRef = useRef<number>(0)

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
  const cardSize = isMobile ? 146 : 182
  const stepY = isMobile ? 86 : 104
  const xSpreadFactor = isMobile
    ? Math.min(0.68, (viewport.w * 0.5 - cardSize * 0.52) / 115)
    : 1

  // Dimensions exactes de la vidéo de Kirby en bas de l'écran
  const kirbyVideoWidth = isMobile
    ? Math.min(viewport.w * 1.48, 640)
    : Math.min(viewport.w * 0.96, 820)
  const kirbyVideoHeight = (kirbyVideoWidth * VID_H) / VID_W

  const videoBottomOffsetPx = isMobile ? -8 : -12
  const videoTopScreenY = viewport.h - kirbyVideoHeight - videoBottomOffsetPx

  // Coordonnée mesurée au pixel près du GOUFFRE NOIR de la bouche ouverte de Kirby dans la vidéo (y = 68.5%, x = 50%) !
  const mouthThroatCenterY = videoTopScreenY + kirbyVideoHeight * 0.685
  // Ligne exacte de la lèvre inférieure de Kirby (y = 77.5%) au-delà de laquelle AUCUN pixel de carte ne peut dépasser !
  const mouthLowerLipClipBottomPx = Math.max(
    0,
    viewport.h - (videoTopScreenY + kirbyVideoHeight * 0.775),
  )

  const startKirbyInhale = useCallback(() => {
    if (
      kirbyModeRef.current === 'inhaling' ||
      kirbyModeRef.current === 'finished'
    ) {
      return
    }
    setKirbyMode('inhaling')

    const vid = videoRef.current
    if (vid) {
      if (vid.currentTime < 0.85 || vid.currentTime > 2.0) {
        vid.currentTime = 0.95
      }
      vid.muted = isMuted
      vid.play().catch(() => {
        vid.muted = true
        setIsMuted(true)
        vid.play().catch(() => {})
      })
    }
  }, [isMuted])

  const handleResetAll = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    cameraTargetYRef.current = 0
    cameraCurrentYRef.current = 0
    setCameraY(0)
    setKirbyMode('hidden')

    const vid = videoRef.current
    if (vid) {
      vid.pause()
      vid.currentTime = 0.15
    }

    uidCounterRef.current = 3
    setCards([
      {
        uid: 1,
        def: SANRIO_STICKERS[0],
        index: 0,
        suckProgress: 0,
        swallowed: false,
      },
      {
        uid: 2,
        def: SANRIO_STICKERS[1],
        index: 1,
        suckProgress: 0,
        swallowed: false,
      },
    ])
  }, [])

  // Boucle d'attente douce de Kirby (0.05s -> 0.80s) avant l'aspiration
  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return

    if (kirbyMode === 'peek') {
      vid.currentTime = 0.05
      vid.muted = true
      vid.play().catch(() => {})

      const checkPeekLoop = () => {
        if (kirbyModeRef.current === 'peek' && vid.currentTime >= 0.8) {
          vid.currentTime = 0.05
        }
      }
      vid.addEventListener('timeupdate', checkPeekLoop)
      return () => vid.removeEventListener('timeupdate', checkPeekLoop)
    }
  }, [kirbyMode])

  // Déroulement au scroll
  useEffect(() => {
    const onScroll = () => {
      const mode = kirbyModeRef.current
      if (mode === 'inhaling' || mode === 'finished') return

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      const prog = Math.max(0, Math.min(1, window.scrollY / maxScroll))

      const totalStickers = SANRIO_STICKERS.length
      const revealProg = Math.min(1, prog / 0.78)
      const targetCount = Math.max(
        2,
        Math.min(
          totalStickers,
          Math.floor(2 + revealProg * (totalStickers - 1.01)),
        ),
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
            swallowed: false,
          })
        }
        return next
      })

      const maxStackHeight = (totalStickers - 1) * stepY
      const topMarginPx = isMobile ? 52 : 62
      const kirbyHeadTopScreenY = videoTopScreenY + kirbyVideoHeight * 0.44
      const desiredLastCardBottomY = kirbyHeadTopScreenY - (isMobile ? 36 : 52)
      const neededMaxCameraY = Math.max(
        120,
        topMarginPx + maxStackHeight + cardSize - desiredLastCardBottomY,
      )
      cameraTargetYRef.current = Math.max(0, prog * neededMaxCameraY)

      if (prog >= 0.94) {
        startKirbyInhale()
      } else if (prog >= 0.68) {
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
  }, [
    stepY,
    isMobile,
    cardSize,
    videoTopScreenY,
    kirbyVideoHeight,
    startKirbyInhale,
  ])

  // Synchronisation 60 FPS sur `video.currentTime`
  useEffect(() => {
    let animId: number
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - lastTime) / 1000)
      lastTime = now

      const vid = videoRef.current
      const mode = kirbyModeRef.current

      if (mode === 'inhaling' && vid) {
        const vTime = vid.currentTime

        if (vTime > 1.6 && vTime < 7.5) {
          cameraTargetYRef.current = Math.max(
            0,
            cameraTargetYRef.current - dt * 170,
          )
        }

        // Fenêtre exacte où la grande bouche de Kirby est ouverte : 1.75s -> 7.35s !
        setCards((prev) => {
          const total = prev.length
          if (total === 0) return prev

          const windowStart = 1.75
          const flightDuration = 0.88
          const latestStart = 7.35 - flightDuration
          const staggerSpan = Math.max(0.1, latestStart - windowStart)

          return prev.map((card, idx) => {
            const orderFromBottom = total - 1 - idx
            const ratio = total > 1 ? orderFromBottom / (total - 1) : 0
            const cardStartT = windowStart + ratio * staggerSpan

            if (vTime < cardStartT) {
              return card.suckProgress === 0 && !card.swallowed
                ? card
                : { ...card, suckProgress: 0, swallowed: false }
            }

            const p = Math.min(1, (vTime - cardStartT) / flightDuration)
            if (p >= 1) {
              return card.swallowed
                ? card
                : { ...card, suckProgress: 1, swallowed: true }
            }

            return { ...card, suckProgress: p, swallowed: false }
          })
        })

        if (vid.ended || vTime >= 9.85) {
          vid.pause()
          setKirbyMode('finished')
        }
      }

      const prevCam = cameraCurrentYRef.current
      const nextCam = prevCam + (cameraTargetYRef.current - prevCam) * 0.14
      if (Math.abs(nextCam - prevCam) > 0.05) {
        cameraCurrentYRef.current = nextCam
        setCameraY(nextCam)
      }

      animId = requestAnimationFrame(tick)
    }

    animId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animId)
  }, [])

  return (
    <div className="relative w-full select-none bg-[#fdfdfd]">
      {/* Piste de scroll (340dvh) */}
      <div className="h-[340dvh] w-full" />

      {/* SCÈNE PLEIN ÉCRAN #FDFDFD (Même blanc exact `rgb(253,253,253)` que le studio de la vidéo Kirby !) */}
      <div className="fixed inset-0 flex h-[100dvh] w-screen flex-col items-center overflow-hidden bg-[#fdfdfd]">
        {/* BOUTONS ICÔNES RONDS SANS TEXTE EN HAUT À DROITE */}
        <div className="fixed right-5 top-5 z-50 flex items-center gap-2 sm:right-7 sm:top-6">
          <button
            type="button"
            onClick={() => {
              const next = !isMuted
              setIsMuted(next)
              if (videoRef.current) {
                videoRef.current.muted = next
              }
            }}
            aria-label={isMuted ? 'Unmute' : 'Mute'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/8 bg-white/90 text-zinc-700 shadow-[0_4px_14px_rgba(0,0,0,0.07)] backdrop-blur-md transition hover:bg-white hover:text-zinc-950 active:scale-90"
          >
            {isMuted ? (
              <svg
                className="h-[17px] w-[17px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <path d="m22 9-6 6" />
                <path d="m16 9 6 6" />
              </svg>
            ) : (
              <svg
                className="h-[17px] w-[17px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={handleResetAll}
            aria-label="Reset"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/8 bg-white/90 text-zinc-700 shadow-[0_4px_14px_rgba(0,0,0,0.07)] backdrop-blur-md transition hover:-rotate-90 hover:bg-white hover:text-zinc-950 active:scale-90"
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
        </div>

        {/* ===================================================================
            COUCHE 1 (Z-10) : VRAIE VIDÉO KIRBY 100% OPAQUE & INTACTE
            - Yeux blancs et corps 100% solides (plus jamais transparents !)
            - Masque dégradé doux sur les bords haut/côtés pour 0 ligne de coupe sur la tornade !
           =================================================================== */}
        <div
          onClick={() => {
            if (kirbyMode === 'peek') {
              startKirbyInhale()
            } else if (kirbyMode === 'finished') {
              handleResetAll()
            }
          }}
          style={{
            bottom: `${videoBottomOffsetPx}px`,
            width: `${kirbyVideoWidth}px`,
            height: `${kirbyVideoHeight}px`,
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 16%, black 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 16%, black 100%)',
          }}
          className={`absolute left-1/2 z-10 -translate-x-1/2 transition-all duration-500 ${
            kirbyMode !== 'hidden'
              ? 'translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none translate-y-24 scale-90 opacity-0'
          } ${
            kirbyMode === 'peek' || kirbyMode === 'finished'
              ? 'cursor-pointer'
              : 'pointer-events-none'
          }`}
        >
          <video
            ref={videoRef}
            src="/kirby-inhale.mp4"
            playsInline
            preload="auto"
            muted={isMuted}
            className="h-full w-full object-contain"
          />
        </div>

        {/* ===================================================================
            COUCHE 2 (Z-20) : CARTES STICKERS HELLO KITTY QUI ENTRENT VRAIMENT DANS LA BOUCHE !
            - Devant le trou noir de la bouche de Kirby, mais coupées net par la lèvre inférieure (`clipPath`)
              et aspirées en entonnoir jusqu'à `scale(0.04)` + ombre de gorge au centre exact `mouthThroatCenterY` !
           =================================================================== */}
        <div
          className="pointer-events-none relative z-20 h-full w-full max-w-[620px]"
          style={{
            perspective: '1000px',
            clipPath:
              kirbyMode === 'inhaling'
                ? `inset(0px -200px ${mouthLowerLipClipBottomPx.toFixed(0)}px -200px)`
                : undefined,
          }}
        >
          <div className="pointer-events-none absolute inset-0 flex justify-center">
            {cards.map((card) => {
              if (card.swallowed) return null

              const worldX = card.def.offsetX * xSpreadFactor
              const worldY = card.index * stepY
              const topMargin = isMobile ? 52 : 62
              const baseScreenY = topMargin + worldY - cameraY

              const depthFromBottom =
                Math.max(0, viewport.h * 0.48 - baseScreenY) / viewport.h
              const cameraPerspectiveScale = Math.max(
                0.8,
                1 - depthFromBottom * 0.18,
              )
              const depthFadeOpacity = Math.max(
                0.55,
                1 - depthFromBottom * 0.35,
              )

              const p = card.suckProgress

              // À partir de p = 0.65, l'entonnoir se resserre à 0px exactement dans l'ouverture de la bouche (pas sur les joues ni les yeux !)
              const funnelEnvelope =
                p < 0.65 ? 1 - p * 0.85 : Math.max(0, 1 - (p - 0.65) / 0.25) * 0.45
              const tornadoSwirlX =
                p > 0
                  ? Math.sin(p * Math.PI * 4 + card.index * 1.4) *
                    (isMobile ? 38 : 56) *
                    funnelEnvelope
                  : 0

              const windTrembleX =
                kirbyMode === 'inhaling' && p === 0
                  ? Math.sin(performance.now() * 0.04 + card.index * 2) * 3
                  : 0

              // Converge à X = 0 (centre exact de la bouche de Kirby) dès p = 0.72 avant de franchir les lèvres !
              const xConverge = Math.max(0, 1 - Math.min(1, p / 0.72))
              const currentX =
                worldX * (xConverge * xConverge) + tornadoSwirlX + windTrembleX

              // Cible Y = le centre exact du trou noir de la bouche de Kirby (`mouthThroatCenterY`)
              const targetCardTopY = mouthThroatCenterY - cardSize * 0.5
              const yEase = p * p
              const currentY =
                baseScreenY + (targetCardTopY - baseScreenY) * yEase

              // Rétrécissement physique en entrant dans la bouche :
              // - p = 0 -> 0.55 : la carte s'étire en hauteur dans la tornade au-dessus de la tête de Kirby
              // - p = 0.55 -> 1.0 : elle passe devant ses lèvres et rétrécit jusqu'à 0.04 au fond noir de sa bouche !
              const throatShrink =
                p < 0.52
                  ? 1 - p * 0.35
                  : Math.max(0.03, 0.818 * Math.pow(1 - (p - 0.52) / 0.48, 1.55))

              const stretchY =
                p > 0
                  ? (1 + Math.sin(Math.min(1, p * 1.25) * Math.PI) * 0.85) *
                    throatShrink
                  : cameraPerspectiveScale
              const squashX =
                p > 0
                  ? Math.max(0.03, cameraPerspectiveScale * throatShrink * (1 - p * 0.38))
                  : cameraPerspectiveScale

              const currentRot =
                card.def.rotation * (1 - p) + tornadoSwirlX * 0.35 * p

              // Légère ombre d'assombrissement dans les derniers 20% quand la carte s'enfonce dans l'ombre de la gorge !
              const throatDarkness = p > 0.76 ? 1 - ((p - 0.76) / 0.24) * 0.72 : 1
              const motionBlurPx =
                p > 0.1 && p < 0.85 ? Math.sin(p * Math.PI) * 3.8 : 0
              const cardOpacity =
                p > 0.88
                  ? ((1 - p) / 0.12) * depthFadeOpacity
                  : depthFadeOpacity

              const filters: string[] = []
              if (motionBlurPx > 0.3) {
                filters.push(`blur(${motionBlurPx.toFixed(1)}px)`)
              }
              if (throatDarkness < 0.98) {
                filters.push(`brightness(${throatDarkness.toFixed(2)})`)
              }

              return (
                <div
                  key={card.uid}
                  style={{
                    zIndex: 10 + card.index,
                    width: `${cardSize}px`,
                    height: `${cardSize}px`,
                    transform: `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) rotate(${currentRot.toFixed(1)}deg) scale(${squashX.toFixed(3)}, ${stretchY.toFixed(3)})`,
                    opacity: cardOpacity,
                    filter: filters.length > 0 ? filters.join(' ') : undefined,
                  }}
                  className="animate-sticker-slap absolute top-0 origin-center rounded-[26px] bg-white p-[5px] shadow-[0_14px_32px_rgba(20,15,35,0.12),0_2px_6px_rgba(0,0,0,0.05)] will-change-[transform,opacity,filter] sm:rounded-[28px] sm:p-[6px]"
                >
                  {p > 0.12 && p < 0.72 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-y-7 scale-y-125 rounded-[26px] opacity-35 blur-[2px]"
                    >
                      <SanrioStickerCard card={card.def} />
                    </div>
                  )}

                  <SanrioStickerCard card={card.def} />
                </div>
              )
            })}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-30 h-14 bg-gradient-to-b from-[#fdfdfd] via-[#fdfdfd]/60 to-transparent"
          />
        </div>

        {/* ===================================================================
            COUCHE 3 (Z-30) : VOLUTES D'AIR DE PREMIER PLAN DE LA TORNADE
            Passe devant les cartes pendant qu'elles tourbillonnent au-dessus de Kirby !
           =================================================================== */}
        <div
          style={{
            bottom: `${videoBottomOffsetPx}px`,
          }}
          className="pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 flex items-end justify-center"
        >
          <TornadoWhispsForeground
            videoRef={videoRef}
            active={kirbyMode === 'inhaling'}
            widthPx={kirbyVideoWidth}
          />
        </div>
      </div>
    </div>
  )
}
