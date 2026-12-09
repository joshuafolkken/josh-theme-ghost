import type { ThemeAddon } from '@joshuafolkken/kit/theme'
import { data } from './data'
import { sound } from './sound'
import { theme } from './theme'

// The package's one export kit reads: the ghost theme as an add-on — its names, its row of the theme
// definitions as data and its factory.

const { ASSEMBLE } = data
const { GHOST, GHOST_END, GHOST_LETTER } = sound

const ADDON: ThemeAddon<'ghost'> = {
	api: 1,
	value: 'ghost',
	aliases: ['gits', 'shell'],
	def: {
		name: 'josh-ghost',
		// The wave of digits, a letter a tick for as long as the wave runs.
		intro: { line: ASSEMBLE.line, letter_ms: ASSEMBLE.letter_ms },
		sound: { palette: GHOST, letter: GHOST_LETTER, end: GHOST_END },
	},
	factory: theme.theme,
}

export { ADDON }
