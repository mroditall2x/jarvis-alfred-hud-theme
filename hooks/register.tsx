import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

const { theme, problems } = makeColors({
  label: 'Jarvis HUD',
  only: 'dark',
  roles: { accent: '#7fe9ff', danger: '#ff4d5e', success: '#9dffcf', warning: '#ffc46b', pro: '#b9a6ff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#03111a',
        'surface-1': '#071c27',
        'surface-2': '#0a2230',
        'surface-3': '#0c2735',
        'text-primary': '#e8fbff',
        'text-secondary': '#bfe3ee',
        'text-muted': '#8fbccb',
      },
    },
  },
})

const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.spin{transform-box:view-box;transform-origin:200px 200px;animation:r 90s linear infinite}
.rev{animation-duration:140s;animation-direction:reverse}
.fast{animation-duration:50s}
.sweep{transform-box:view-box;transform-origin:150px 150px;animation:r 12s linear infinite}
.pulse{animation:p 7s ease-in-out infinite}
@keyframes r{to{transform:rotate(360deg)}}
@keyframes p{0%,100%{opacity:.35}50%{opacity:.7}}
</style>
<defs>
<radialGradient id="g" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#06202d"/><stop offset="0.7" stop-color="#03111a"/></radialGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#7fe9ff" stop-opacity=".22"/><stop offset="1" stop-color="#7fe9ff" stop-opacity="0"/></radialGradient>
<linearGradient id="sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fe9ff" stop-opacity="0"/><stop offset="1" stop-color="#7fe9ff" stop-opacity=".35"/></linearGradient>
<pattern id="scan" width="8" height="4" patternUnits="userSpaceOnUse"><rect width="8" height="1" fill="#7fe9ff" fill-opacity=".035"/></pattern>
</defs>
<rect width="1600" height="1000" fill="url(#g)"/>
<g stroke="#7fe9ff" stroke-opacity=".05" stroke-width="1">
<path d="M0 200H1600M0 400H1600M0 600H1600M0 800H1600M200 0V1000M400 0V1000M600 0V1000M800 0V1000M1000 0V1000M1200 0V1000M1400 0V1000"/>
</g>
<rect width="1600" height="1000" fill="url(#scan)"/>
<svg x="0" y="0" width="1600" height="1000" viewBox="0 0 400 400" preserveAspectRatio="xMaxYMin meet">
<g transform="translate(150 -60)">
<circle cx="200" cy="200" r="150" fill="url(#glow)" class="pulse"/>
<g class="spin" fill="none" stroke="#7fe9ff">
<circle cx="200" cy="200" r="175" stroke-opacity=".18" stroke-width="1"/>
<circle cx="200" cy="200" r="160" stroke-opacity=".22" stroke-width="7" stroke-dasharray="90 30 20 40 160 50 50 30"/>
</g>
<g class="spin rev" fill="none" stroke="#7fe9ff">
<circle cx="200" cy="200" r="138" stroke-opacity=".3" stroke-width="2" stroke-dasharray="2 7"/>
<circle cx="200" cy="200" r="118" stroke-opacity=".28" stroke-width="3" stroke-dasharray="220 90 60 30"/>
</g>
<g class="spin fast" fill="none">
<circle cx="200" cy="200" r="92" stroke="#7fe9ff" stroke-opacity=".2" stroke-width="10" stroke-dasharray="5 6"/>
<circle cx="200" cy="200" r="80" stroke="#ff4d5e" stroke-opacity=".45" stroke-width="2" stroke-dasharray="36 470"/>
</g>
<circle cx="200" cy="200" r="62" fill="#03111a" fill-opacity=".6" stroke="#7fe9ff" stroke-opacity=".35"/>
</g>
</svg>
<svg x="0" y="0" width="1600" height="1000" viewBox="0 0 400 400" preserveAspectRatio="xMinYMax meet">
<g transform="translate(-40 130)" fill="none" stroke="#7fe9ff" stroke-opacity=".14">
<circle cx="150" cy="150" r="120"/><circle cx="150" cy="150" r="80"/><circle cx="150" cy="150" r="40"/>
<path d="M30 150H270M150 30V270"/>
<path class="sweep" d="M150 150L270 150A120 120 0 0 0 253.9 90Z" fill="url(#sw)" stroke="none"/>
</g>
</svg>
</svg>`

const STYLE: ThemeSetArgs['style'] = {
  Text: { fontFamily: ['sans'], fontSize: 15, lineHeight: 23, color: '#e8fbff' },
  Heading: { fontFamily: ['mono'], fontWeight: 'semibold', color: '#7fe9ff', letterSpacing: 0.5 },
  UserMessage: {
    backgroundColor: '#0e3446f5',
    borderColor: '#7fe9ff66',
    borderWidth: 1,
    radius: [16, 16, 4, 16],
    paddingX: 14,
    paddingY: 10,
    shadow: { y: 0, blur: 14, color: '#7fe9ff22' },
  },
  AssistantMessage: {
    backgroundColor: '#071c27f2',
    borderColor: '#7fe9ff40',
    borderWidth: 1,
    radius: 16,
    padding: 16,
    shadow: { y: 0, blur: 18, color: '#7fe9ff18' },
  },
  ToolUse: { color: '#8fbccb', fontFamily: ['mono'], backgroundColor: '#03111af0', borderColor: '#7fe9ff30', borderWidth: 1, radius: 10, paddingX: 10 },
}

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'jarvis-hud', glass: { blur: 14, tint: '#03111a', opacity: 0.55 } },
  overrideColorScheme: 'dark',
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    let set
    try {
      set = await $.theme.set({ ...BASE, style: STYLE })
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="Holographic HUD rings and a radar sweep on a deep blue-black grid" isInteractive />
  })
}
