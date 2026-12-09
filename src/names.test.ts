import { describe, expect, it } from 'vitest'
import { ADDON } from './index'

// The ghost add-on's names, read by kit's names table.

describe('ADDON names', () => {
	it('names the board ghost, also read as gits and shell', () => {
		expect({ value: ADDON.value, aliases: ADDON.aliases }).toStrictEqual({
			value: 'ghost',
			aliases: ['gits', 'shell'],
		})
	})
})
