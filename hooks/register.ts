import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// The terminal window's look: near-black, white monospace text, orange accent.
const { theme, problems } = makeColors({
  label: 'Classic',
  only: 'dark',
  roles: {
    accent: '#d97757',
    danger: '#ff7b72',
    success: '#8ae234',
    warning: '#d7a922',
    pro: '#b48ead',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0c0c0c',
        'surface-1': '#111111',
        'surface-2': '#181818',
        'surface-3': '#202020',
        'text-primary': '#f2f2f2',
        'text-secondary': '#cccccc',
        'text-muted': '#8f8f8f',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      await $.theme.set({
        ...LOOK,
        style: {
          Text: { fontFamily: ['mono'] },
          Heading: { fontFamily: ['mono'] },
          UserMessage: {
            color: '#f2f2f2',
            backgroundColor: '#0c0c0c',
            borderColor: '#767676',
            borderWidth: 1,
            radius: 0,
          },
          ToolUse: { fontFamily: ['mono'] },
        },
      })
    } catch (error) {
      // An older build refuses style: keep the colors.
      $.ui.log(String(error))
      await $.theme.set(LOOK)
    }

    return next(e)
  })
}
