import { run_board_theme_addon_testing } from '@joshuafolkken/kit/theme/testing'
import { ADDON } from './index.ts'

// The ghost add-on through kit's motion check: every board size, every scene.

run_board_theme_addon_testing.motion_suite(ADDON)
