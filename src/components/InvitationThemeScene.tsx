import type { InvitationThemeId } from '@/lib/invitationThemes';
import type { ReactElement } from 'react';

const fallingFlowers = [
  [112, 28], [206, 11], [313, 32], [428, 14], [546, 36], [628, 18],
] as const;

function PalaceScene() {
  return <>
    <path d="M74 240V119c0-70 105-99 286-99s286 29 286 99v121" />
    <path d="M98 240V126c0-53 94-79 262-79s262 26 262 79v114M118 239V130c0-39 86-61 242-61s242 22 242 61v109" />
    <path d="M74 104h42M648 104h-42M58 240h604M144 240V136m392 104V136" />
    <path className="scene-solid" d="M258 240V146c0-45 44-74 102-74s102 29 102 74v94z" />
    <path d="M276 240v-93c0-35 35-57 84-57s84 22 84 57v93M340 90v150" />
    <path d="M190 68v30m-11-15h22m128-65v21m-12-10h24m134 12v28m-11-14h22" />
    <circle cx="190" cy="100" r="5"/><circle cx="328" cy="56" r="5"/><circle cx="450" cy="100" r="5"/>
  </>;
}

function DiyaScene() {
  return <>
    <circle cx="576" cy="55" r="30" className="scene-moon" />
    <path d="M0 192c90-35 164-36 242 0s154 35 234 0 157-35 244 0M0 221c90-35 164-36 242 0s154 35 234 0 157-35 244 0" />
    {fallingFlowers.map(([x, y], index) => <g key={`${x}-${y}`} className={`scene-star scene-star-${index}`}><circle cx={x} cy={y} r="2.5"/><path d={`M${x} ${y - 7}v14m-7-7h14`} /></g>)}
    <path className="scene-lantern" d="M128 50h30l7 37-22 18-22-18zM133 48V29m20 19V29m-10 77v14m-28-13h56" />
    <path className="scene-lantern" d="M500 94h24l6 31-18 15-18-15zM505 92V78m14 14V78m-7 62v12m-22-11h44" />
    <path className="scene-lamp" d="M286 204c8-26 24-42 54-46 30 4 46 20 54 46-19 14-42 20-54 20s-35-6-54-20zM272 226h136m-119 9h102" />
    <path className="scene-flame" d="M340 157c-17-20 2-35 6-49 18 18 25 31 9 50 19-6 25-19 21-32 23 27 9 52-19 59-30-6-41-21-17-47z" />
  </>;
}

function LotusScene() {
  return <>
    <path d="M24 222c66-33 130-33 196 0s130 33 196 0 130-33 196 0 130 33 196 0M24 241c66-33 130-33 196 0s130 33 196 0 130-33 196 0 130 33 196 0" />
    <path d="M360 211c-62-43-108-46-146-4 55 8 93 11 146 4zm0 0c62-43 108-46 146-4-55 8-93 11-146 4z" />
    <g className="scene-lotus-petals" transform="translate(360 183)">
      <path d="M0 0C-38-21-41-62 0-101 41-62 38-21 0 0z" />
      <path d="M0 0C-38-21-41-62 0-101 41-62 38-21 0 0z" transform="rotate(45)" />
      <path d="M0 0C-38-21-41-62 0-101 41-62 38-21 0 0z" transform="rotate(90)" />
      <path d="M0 0C-38-21-41-62 0-101 41-62 38-21 0 0z" transform="rotate(135)" />
      <path d="M0 0C-38-21-41-62 0-101 41-62 38-21 0 0z" transform="rotate(180)" />
      <path d="M0 0C-38-21-41-62 0-101 41-62 38-21 0 0z" transform="rotate(225)" />
      <path d="M0 0C-38-21-41-62 0-101 41-62 38-21 0 0z" transform="rotate(270)" />
      <path d="M0 0C-38-21-41-62 0-101 41-62 38-21 0 0z" transform="rotate(315)" />
      <circle r="14" className="scene-solid" />
    </g>
    <circle cx="360" cy="79" r="116" className="scene-halo" />
  </>;
}

function ElephantScene() {
  return <>
    <path d="M26 228h668M60 228V110c0-56 55-88 300-88s300 32 300 88v118M83 228V114c0-42 48-67 277-67s277 25 277 67v114" />
    <path d="M116 228v-86m488 86v-86M60 136h56m488 0h56" />
    <g className="scene-elephant" transform="translate(132 87)">
      <path className="scene-solid" d="M4 104c0-38 26-63 70-63s69 26 69 63v42H4z" />
      <path d="M18 94c-4-24 5-42 28-48-24 17-20 44-9 58m35-63c21-18 46-12 57 9-22-10-40-8-57 5m25 47c4 20 15 29 31 29" />
      <path d="M75 48c-3-20 8-32 20-45 9 18 9 32-4 45" className="scene-crown" />
      <path d="M31 144v25m35-25v25m38-25v25" />
      <circle cx="113" cy="82" r="4" className="scene-eye" />
      <path d="M13 108h124M28 87h93" />
    </g>
    <g className="scene-elephant scene-elephant-right" transform="translate(420 87) scale(.86)">
      <path className="scene-solid" d="M4 104c0-38 26-63 70-63s69 26 69 63v42H4z" />
      <path d="M18 94c-4-24 5-42 28-48-24 17-20 44-9 58m35-63c21-18 46-12 57 9-22-10-40-8-57 5m25 47c4 20 15 29 31 29" />
      <path d="M75 48c-3-20 8-32 20-45 9 18 9 32-4 45" className="scene-crown" />
      <path d="M31 144v25m35-25v25m38-25v25" />
      <circle cx="113" cy="82" r="4" className="scene-eye" />
      <path d="M13 108h124M28 87h93" />
    </g>
    <path d="M330 36v36m-14-18h28m-14-14v28" />
  </>;
}

function ThreadScene() {
  return <>
    <path d="M226 0v92c0 26 30 26 30 0V34m238-34v92c0 26-30 26-30 0V34" />
    <path d="M256 35c20 19 40 34 104 34s84-15 104-34M256 51c24 19 44 28 104 28s80-9 104-28" />
    <path className="scene-knot" d="M360 76c-47-37-77 13-30 27-40 17-6 53 30 17 36 36 70 0 30-17 47-14 17-64-30-27z" />
    <path d="M360 120v48m-32-4h64l-7 42h-50zM328 164c2-17 16-26 32-26s30 9 32 26m-72 42h80" />
    <path d="M360 105v31m-11-28h22m-11-13v16" />
    <circle cx="360" cy="184" r="5" className="scene-solid" />
  </>;
}

function GarlandScene() {
  return <>
    <path d="M58 236V106C58 35 178 20 360 20s302 15 302 86v130M80 236V110C80 55 192 42 360 42s280 13 280 68v126" />
    <path d="M92 62c47 111 96 113 143 1m50-17c35 125 105 129 150 5m41-4c51 122 101 124 152 14" />
    {fallingFlowers.map(([x, y], index) => <g key={`${x}-${y}`} className={`scene-flower scene-flower-${index}`} transform={`translate(${x + (index * 9)} ${78 + (index % 3) * 25})`}>
      <circle r="4" className="scene-solid" />
      <ellipse cy="-8" rx="5" ry="9" /><ellipse cx="8" cy="-2" rx="5" ry="9" transform="rotate(65 8 -2)" />
      <ellipse cx="5" cy="7" rx="5" ry="9" transform="rotate(135 5 7)" /><ellipse cx="-5" cy="7" rx="5" ry="9" transform="rotate(225 -5 7)" />
      <ellipse cx="-8" cy="-2" rx="5" ry="9" transform="rotate(295 -8 -2)" />
    </g>)}
    <path className="scene-leaf" d="M180 142c-24-28-47-21-44-2 15 12 29 10 44 2zm360 0c24-28 47-21 44-2-15 12-29 10-44 2z" />
    <path d="M360 86v154" />
  </>;
}

const scenes: Record<InvitationThemeId, () => ReactElement> = {
  jaipur: PalaceScene,
  diya: DiyaScene,
  lotus: LotusScene,
  elephant: ElephantScene,
  thread: ThreadScene,
  garland: GarlandScene,
};

export default function InvitationThemeScene({ themeId, stage }: { themeId: InvitationThemeId; stage: 'cover' | 'scene' }) {
  const Scene = scenes[themeId];
  return <svg className={`invitation-theme-art invitation-theme-art--${stage}`} viewBox="0 0 720 260" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <Scene />
  </svg>;
}
