import React from 'react'

export interface SanrioStickerDef {
  id: string
  title: string
  subtitle?: string
  image: string
  offsetX: number
  rotation: number
  variant:
    | 'mug-retro'
    | 'pink-gingham'
    | 'yellow-grid'
    | 'meadow-sky'
    | 'ramen-pop'
    | 'halftone-pink'
    | 'sunburst-blue'
    | 'peach-sunset'
    | 'comic-purple'
    | 'cosmos-night'
}

export const SANRIO_STICKERS: SanrioStickerDef[] = [
  {
    id: 'hello-kitty-retro',
    title: 'KITTY',
    subtitle: '1974 · TOKYO',
    image: '/stickers/hello-kitty-official.png',
    offsetX: 38,
    rotation: 2.5,
    variant: 'mug-retro',
  },
  {
    id: 'my-melody',
    title: 'MELODY',
    image: '/stickers/my-melody.svg',
    offsetX: -42,
    rotation: -4.2,
    variant: 'pink-gingham',
  },
  {
    id: 'pompompurin',
    title: 'Purin',
    image: '/stickers/pompompurin.svg',
    offsetX: 102,
    rotation: 5.5,
    variant: 'yellow-grid',
  },
  {
    id: 'keroppi',
    title: 'KEROPPI',
    image: '/stickers/keroppi.svg',
    offsetX: -76,
    rotation: 3.2,
    variant: 'meadow-sky',
  },
  {
    id: 'gudetama',
    title: 'GUDETAMA',
    subtitle: 'Lazy Egg',
    image: '/stickers/gudetama.svg',
    offsetX: 36,
    rotation: -2.8,
    variant: 'ramen-pop',
  },
  {
    id: 'iconic-bow',
    title: 'RIBBON',
    image: '/stickers/hk-bow.svg',
    offsetX: -88,
    rotation: -5.4,
    variant: 'halftone-pink',
  },
  {
    id: 'cinnamoroll',
    title: 'CINNAMON',
    image: '/stickers/cinnamoroll.svg',
    offsetX: 6,
    rotation: 2.2,
    variant: 'sunburst-blue',
  },
  {
    id: 'pochacco',
    title: 'Pochacco',
    image: '/stickers/pochacco.svg',
    offsetX: 112,
    rotation: -3.8,
    variant: 'peach-sunset',
  },
  {
    id: 'kuromi',
    title: 'KUROMI!',
    subtitle: 'CHEEKY',
    image: '/stickers/kuromi.svg',
    offsetX: -82,
    rotation: -3.5,
    variant: 'comic-purple',
  },
  {
    id: 'twin-stars',
    title: 'TWIN STARS',
    image: '/stickers/twin-stars.svg',
    offsetX: 24,
    rotation: 3.4,
    variant: 'cosmos-night',
  },
]

export function SanrioStickerCard({ card }: { card: SanrioStickerDef }) {
  switch (card.variant) {
    case 'mug-retro':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[20px] bg-[#f4efe1] p-2 text-[#30607a] sm:rounded-[22px] sm:p-2.5">
          <div className="flex items-center justify-center rounded-t-lg border-x-2 border-t-2 border-[#3b768f] pt-0.5 sm:rounded-t-xl">
            <span className="text-[14px] font-black tracking-[0.2em] text-[#3b768f] sm:text-[17px]">
              {card.title}
            </span>
          </div>
          <div className="relative flex flex-1 items-center justify-center overflow-hidden border-2 border-[#3b768f] bg-gradient-to-b from-[#ffe259] via-[#ffa751] to-[#ff7eb3]">
            <div
              className="absolute inset-x-0 bottom-0 h-6 opacity-90 sm:h-8"
              style={{
                backgroundImage:
                  'conic-gradient(#2c6e8a 90deg, #f7f3e8 90deg 180deg, #2c6e8a 180deg 270deg, #f7f3e8 270deg)',
                backgroundSize: '14px 14px',
              }}
            />
            <img
              src={card.image}
              alt={card.title}
              draggable={false}
              className="relative z-10 h-[78px] w-[78px] rounded-xl object-cover shadow-md ring-2 ring-white/80 sm:h-[102px] sm:w-[102px]"
            />
          </div>
          <div className="flex items-center justify-between rounded-b-lg border-x-2 border-b-2 border-[#3b768f] px-1.5 py-0.5 text-[9px] font-extrabold tracking-widest sm:rounded-b-xl sm:px-2 sm:text-[10px]">
            <span>SANRIO</span>
            <span>{card.subtitle}</span>
          </div>
        </div>
      )

    case 'pink-gingham':
      return (
        <div
          className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[20px] sm:rounded-[22px]"
          style={{
            backgroundColor: '#ffd4d8',
            backgroundImage:
              'linear-gradient(45deg, #ff8da1 25%, transparent 25%, transparent 75%, #ff8da1 75%, #ff8da1), linear-gradient(45deg, #ff8da1 25%, transparent 25%, transparent 75%, #ff8da1 75%, #ff8da1)',
            backgroundSize: '26px 26px',
            backgroundPosition: '0 0, 13px 13px',
          }}
        >
          <div className="relative flex flex-col items-center">
            <img
              src={card.image}
              alt={card.title}
              draggable={false}
              className="h-[88px] w-[88px] object-contain drop-shadow-[0_3px_0_#ffffff] sm:h-[114px] sm:w-[114px]"
            />
            <span className="mt-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-black tracking-wider text-[#e04868] shadow-xs sm:px-3 sm:text-[11px]">
              {card.title}
            </span>
          </div>
        </div>
      )

    case 'yellow-grid':
      return (
        <div
          className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[20px] p-2.5 sm:rounded-[22px] sm:p-3"
          style={{
            backgroundColor: '#ffef5c',
            backgroundImage:
              'linear-gradient(to right, rgba(185,140,20,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(185,140,20,0.28) 1px, transparent 1px)',
            backgroundSize: '13px 13px',
          }}
        >
          <div className="mt-1 flex flex-1 items-center justify-center">
            <img
              src={card.image}
              alt={card.title}
              draggable={false}
              className="h-[86px] w-[86px] object-contain drop-shadow-[0_6px_10px_rgba(140,90,0,0.18)] sm:h-[110px] sm:w-[110px]"
            />
          </div>
          <span className="font-serif text-[15px] font-bold italic tracking-tight text-[#9e3b24] sm:text-[18px]">
            {card.title}
          </span>
        </div>
      )

    case 'meadow-sky':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-b from-[#3f8efc] via-[#7eb6ff] to-[#cbe5ff] sm:rounded-[22px]">
          <div className="px-2 pt-2 text-center leading-none sm:px-3 sm:pt-2.5">
            <div className="text-[19px] font-black tracking-tight text-white sm:text-[23px]">
              {card.title}
            </div>
            <div className="-mt-1 text-[19px] font-black tracking-tight text-white/35 sm:text-[23px]">
              {card.title}
            </div>
          </div>
          <div className="relative flex h-[76px] w-full items-end justify-center bg-gradient-to-b from-[#74b843] to-[#4b8a24] pt-1 sm:h-[96px] sm:pt-2">
            <img
              src={card.image}
              alt={card.title}
              draggable={false}
              className="mb-1.5 h-[74px] w-[74px] object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.22)] sm:mb-2 sm:h-[94px] sm:w-[94px]"
            />
          </div>
        </div>
      )

    case 'ramen-pop':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[20px] bg-[#ff5733] p-2 sm:rounded-[22px] sm:p-2.5">
          <div
            className="absolute inset-0 opacity-90"
            style={{
              background:
                'repeating-conic-gradient(from 0deg, #ffbe0b 0deg 18deg, #3a86ff 18deg 36deg, #ff006e 36deg 54deg)',
            }}
          />
          <div className="relative z-10 mt-0.5 rounded-md bg-zinc-950 px-2 py-0.5 text-[12px] font-black tracking-tight text-white shadow-sm sm:px-2.5 sm:text-[15px]">
            {card.title}
          </div>
          <div className="relative z-10 mb-1 flex h-[84px] w-[84px] items-center justify-center rounded-full border-3 border-white bg-[#fff8e7] shadow-lg sm:h-[106px] sm:w-[106px] sm:border-4">
            <img
              src={card.image}
              alt={card.title}
              draggable={false}
              className="h-[66px] w-[66px] object-contain sm:h-[82px] sm:w-[82px]"
            />
          </div>
        </div>
      )

    case 'halftone-pink':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[20px] bg-[#ffe0e9] p-2.5 sm:rounded-[22px] sm:p-3">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-20 opacity-55 sm:h-24"
            style={{
              backgroundImage:
                'radial-gradient(#2d6a6e 2px, transparent 2.1px)',
              backgroundSize: '7px 7px',
              maskImage: 'linear-gradient(to bottom, black 25%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, black 25%, transparent 100%)',
            }}
          />
          <div className="relative z-10 mt-3 flex flex-1 items-center justify-center sm:mt-4">
            <img
              src={card.image}
              alt={card.title}
              draggable={false}
              className="h-[84px] w-[84px] object-contain drop-shadow-[0_8px_14px_rgba(225,45,95,0.28)] sm:h-[106px] sm:w-[106px]"
            />
          </div>
          <span className="relative z-10 text-[10px] font-black tracking-[0.16em] text-[#b8294b] sm:text-[11px]">
            {card.title}
          </span>
        </div>
      )

    case 'sunburst-blue':
      return (
        <div
          className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[20px] p-2.5 sm:rounded-[22px] sm:p-3"
          style={{
            background:
              'repeating-conic-gradient(from 10deg, #38bdf8 0deg 15deg, #bae6fd 15deg 30deg)',
          }}
        >
          <span className="mt-0.5 rounded-full bg-[#0369a1]/90 px-2.5 py-0.5 text-[12px] font-black tracking-tight text-[#fef08a] shadow-xs sm:px-3 sm:text-[15px]">
            {card.title}
          </span>
          <div className="mb-1 flex h-[86px] w-[86px] items-center justify-center rounded-full bg-white/85 p-1.5 shadow-md backdrop-blur-xs sm:mb-2 sm:h-[110px] sm:w-[110px] sm:p-2">
            <img
              src={card.image}
              alt={card.title}
              draggable={false}
              className="h-[74px] w-[74px] object-contain sm:h-[96px] sm:w-[96px]"
            />
          </div>
        </div>
      )

    case 'peach-sunset':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[20px] bg-gradient-to-b from-[#ff758f] via-[#ff9ebb] to-[#ffe5b4] p-2.5 sm:rounded-[22px] sm:p-3">
          <span className="mt-0.5 font-serif text-[17px] font-bold tracking-tight text-white drop-shadow-xs sm:text-[21px]">
            {card.title}
          </span>
          <img
            src={card.image}
            alt={card.title}
            draggable={false}
            className="mb-1.5 h-[86px] w-[86px] object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.16)] sm:mb-2 sm:h-[110px] sm:w-[110px]"
          />
        </div>
      )

    case 'comic-purple':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[20px] bg-gradient-to-br from-[#fef08a] via-[#fde047] to-[#a855f7] p-2 sm:rounded-[22px] sm:p-2.5">
          <div className="mt-0.5 -rotate-2 rounded-lg border-2 border-zinc-950 bg-white px-2 py-0.5 text-[11.5px] font-black tracking-tight text-zinc-950 shadow-[2px_2px_0_#18181b] sm:mt-1 sm:px-2.5 sm:text-[14px]">
            {card.title}
          </div>
          <div className="mb-1 flex h-[86px] w-[86px] items-center justify-center rounded-full bg-[#ec4899] p-1.5 ring-2 ring-zinc-950 sm:mb-1.5 sm:h-[110px] sm:w-[110px] sm:p-2 sm:ring-3">
            <img
              src={card.image}
              alt={card.title}
              draggable={false}
              className="h-[72px] w-[72px] object-contain sm:h-[92px] sm:w-[92px]"
            />
          </div>
        </div>
      )

    case 'cosmos-night':
    default:
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[20px] bg-gradient-to-b from-[#1d6fa5] via-[#2b8cc4] to-[#0f3d5e] p-2.5 sm:rounded-[22px] sm:p-3">
          <span className="text-[13px] font-black tracking-[0.12em] text-white sm:text-[16px]">
            {card.title}
          </span>
          <div className="relative mb-1 flex h-[86px] w-[86px] items-center justify-center rounded-full bg-[#fde047] shadow-[0_0_25px_rgba(253,224,71,0.5)] sm:h-[110px] sm:w-[110px]">
            <img
              src={card.image}
              alt={card.title}
              draggable={false}
              className="h-[70px] w-[70px] object-contain sm:h-[90px] sm:w-[90px]"
            />
          </div>
        </div>
      )
  }
}
