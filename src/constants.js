/**
 * @fileoverview Shared constants for Evertz Quartz Router Control
 *
 * @module constants
 */

/**
 * Legal Quartz level characters (MAGNUM / full set).
 * 8-level: V,A,B,C,D,E,F,G
 * 16-level: V,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O
 * MAGNUM (26): V,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,W,X,Y,Z
 *
 * @readonly
 * @type {string}
 */
const VALID_LEVELS = 'VABCDEFGHIJKLMNOPQRSTUWXYZ'

/**
 * Preset level systems, as the level letters stored in xpt_levels. The
 * dropdown also accepts any other letters typed in (e.g. `VAB`).
 *
 * @readonly
 * @enum {string}
 */
const XptLevelSystem = {
	VIDEO: 'V',
	EIGHT: 'VABCDEFG',
	SIXTEEN: 'VABCDEFGHIJKLMNO',
	MAGNUM: VALID_LEVELS,
}

/**
 * xpt_levels values from before it stored level letters, mapped to the letters
 * they stand for. Only used by the upgrade script that converts them.
 *
 * @readonly
 * @type {Object.<string, string>}
 */
const LEGACY_XPT_LEVEL_IDS = {
	8: XptLevelSystem.EIGHT,
	16: XptLevelSystem.SIXTEEN,
	magnum: XptLevelSystem.MAGNUM,
}

/**
 * Default level system for new connections.
 *
 * @readonly
 * @type {string}
 */
const DEFAULT_XPT_LEVEL_SYSTEM = XptLevelSystem.VIDEO

/**
 * Level system for connections created before xpt_levels existed, and the
 * fallback for an unrecognised xpt_levels value. Kept at 8 levels so existing
 * connections behave as they always have.
 *
 * @readonly
 * @type {string}
 */
const LEGACY_XPT_LEVEL_SYSTEM = XptLevelSystem.EIGHT

/**
 * Dropdown choices for the xpt_levels config field.
 *
 * @readonly
 * @type {{ id: string, label: string }[]}
 */
const XPT_LEVEL_CHOICES = [
	{ id: XptLevelSystem.VIDEO, label: 'Video Only (V)' },
	{ id: XptLevelSystem.EIGHT, label: '8 Level (V,A–G)' },
	{ id: XptLevelSystem.SIXTEEN, label: '16 Level (V,A–O)' },
	{ id: XptLevelSystem.MAGNUM, label: 'MAGNUM (26 Level)' },
]

/**
 * Resolves configured level system into unique valid level characters.
 *
 * xpt_levels holds level letters, either a preset's or typed in (e.g. `VAB`).
 * The Buttons XY middleware reads xpt_levels itself and resolves it the same way.
 *
 * @param {string|undefined|null} levelsConfig - Config value from xpt_levels
 * @returns {string[]} Level characters (e.g. ['V', 'A', 'B', 'C'])
 */
function parseLevelsConfig(levelsConfig) {
	const raw = typeof levelsConfig === 'string' && levelsConfig.length > 0 ? levelsConfig.toUpperCase() : ''

	const seen = new Set()
	const levels = []

	for (const ch of raw) {
		if (!VALID_LEVELS.includes(ch) || seen.has(ch)) {
			continue
		}
		seen.add(ch)
		levels.push(ch)
	}

	return levels.length > 0 ? levels : LEGACY_XPT_LEVEL_SYSTEM.split('')
}

/**
 * Levels that get xpt_* variables for the given config.
 *
 * Returns an empty list when 'Expose Crosspoint Variables' is off, so that
 * turning the option off removes every xpt_* variable, video included.
 * 'V' is always present when the option is on, even if a legacy freeform
 * xpt_levels string omits it, so xpt_v_* stays available.
 *
 * @param {{ enable_xpt_variables?: boolean, xpt_levels?: string }|undefined|null} config - Module config
 * @returns {string[]} Level characters (e.g. ['V', 'A', 'B'])
 */
function getXptVariableLevels(config) {
	if (!config || !config.enable_xpt_variables) {
		return []
	}

	const levels = new Set(['V'])
	for (const level of parseLevelsConfig(config.xpt_levels)) {
		levels.add(level)
	}

	return [...levels]
}

module.exports = {
	VALID_LEVELS,
	XptLevelSystem,
	LEGACY_XPT_LEVEL_IDS,
	DEFAULT_XPT_LEVEL_SYSTEM,
	LEGACY_XPT_LEVEL_SYSTEM,
	XPT_LEVEL_CHOICES,
	parseLevelsConfig,
	getXptVariableLevels,

	/**
	 * Human-readable lock labels for Companion variables / router middleware.
	 * Maps Quartz .BA status values.
	 */
	LockState: {
		UNLOCKED: 'Unlocked',
		LOCKED: 'Locked',
		OWNED: 'Owned',
	},

	/**
	 * Converts a Quartz lock status code to a label.
	 *
	 * @param {number} status - 0=unlocked, 1-254=panel lock, 255=unprotected lock
	 * @returns {string}
	 */
	lockStatusToLabel(status) {
		if (status === 0) return 'Unlocked'
		if (status === 255) return 'Locked'
		if (status >= 1 && status <= 254) return 'Owned'
		return 'Unlocked'
	},

	/**
	 * Whether a Quartz lock status means the destination is locked.
	 *
	 * @param {number|undefined} status
	 * @returns {boolean}
	 */
	isDestinationLocked(status) {
		return typeof status === 'number' && status !== 0
	},
}
