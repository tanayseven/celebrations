import type {Translation} from "../i18n-types"

// Santali, in Ol Chiki
const sat = {
	title: "ᱯᱚᱨᱚᱵ ᱠᱚ",
	diwaliTitle: "ᱫᱤᱣᱟᱞᱤ ᱯᱚᱨᱚᱵ",
	loading: "ᱞᱳᱰ ᱦᱩᱭᱩᱜ ᱠᱟᱱᱟ…",
	festivals: {
		heading: "ᱟᱢ ᱪᱮᱫ ᱯᱚᱨᱚᱵ ᱢᱟᱱᱟᱣᱮᱫᱟ?",
		diwali: "ᱫᱤᱣᱟᱞᱤ",
		diwaliAbout: "ᱫᱤᱭᱟ ᱥᱮᱸᱜᱮᱞ ᱢᱮ, ᱯᱟᱴᱟᱠᱷᱟ ᱚᱛᱟᱭ ᱢᱮ ᱟᱨ ᱨᱚᱝᱜᱚᱞᱤ ᱛᱮᱭᱟᱨ ᱢᱮ",
		christmas: "ᱠᱨᱤᱥᱢᱟᱥ",
		christmasAbout: "ᱫᱟᱨᱮ ᱫᱚᱦᱚ ᱢᱮ, ᱵᱚᱞ ᱚᱞᱚᱝ ᱢᱮ ᱟᱨ ᱢᱟᱨᱥᱟᱞ ᱞᱟᱜᱟᱣ ᱢᱮ",
	},
	christmas: {
		decorations: "ᱠᱨᱤᱥᱢᱟᱥ ᱫᱟᱨᱮ",
		tree: "ᱠᱨᱤᱥᱢᱟᱥ ᱫᱟᱨᱮ",
		treeHint: "ᱱᱚᱶᱟ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
		star: "ᱤᱯᱤᱞ",
		starHint: "ᱪᱮᱛᱟᱱ ᱨᱮ ᱫᱚᱦᱚ ᱞᱟᱹᱜᱤᱫ ᱱᱚᱶᱟ ᱢᱤᱫᱴᱟᱝ ᱫᱟᱨᱮ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
		bauble: "ᱥᱟᱡᱟᱣ ᱵᱚᱞ",
		baubleHint: "ᱚᱞᱚᱝ ᱞᱟᱹᱜᱤᱫ ᱱᱚᱶᱟ ᱢᱤᱫᱴᱟᱝ ᱫᱟᱨᱮ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
		treeLights: "ᱫᱟᱨᱮ ᱢᱟᱨᱥᱟᱞ",
		treeLightsHint: "ᱫᱟᱨᱮ ᱢᱟᱨᱥᱟᱞ ᱞᱟᱹᱜᱤᱫ ᱱᱚᱶᱟ ᱠᱚ ᱢᱤᱫᱴᱟᱝ ᱫᱟᱨᱮ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
		gift: "ᱩᱯᱦᱟᱨ",
		giftHint: "ᱱᱚᱶᱟ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
		// The outdoor decorations, for the house and the porch in front of it
		outdoor: "ᱵᱟᱦᱨᱮ ᱥᱟᱡᱟᱣ",
		wreath: "ᱠᱨᱤᱥᱢᱟᱥ ᱢᱟᱞᱟ",
		wreathHint: "ᱱᱚᱶᱟ ᱟᱢᱟᱜ ᱫᱩᱣᱟᱨ ᱥᱮ ᱚᱲᱟᱜ ᱵᱷᱤᱛ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
		bells: "ᱜᱷᱟᱱᱴᱤ ᱠᱚ",
		bellsHint: "ᱱᱚᱶᱟ ᱠᱚ ᱟᱢᱟᱜ ᱫᱩᱣᱟᱨ ᱥᱮ ᱚᱲᱟᱜ ᱵᱷᱤᱛ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
		santa: "ᱥᱟᱱᱴᱟ ᱠᱞᱚᱡᱽ",
		santaHint: "ᱩᱱᱤ ᱚᱲᱟᱜ ᱥᱟᱢᱟᱝ ᱨᱮ, ᱟᱢᱟᱜ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
		reindeer: "ᱨᱮᱱᱰᱤᱭᱟᱨ",
		reindeerHint: "ᱱᱚᱶᱟ ᱚᱲᱟᱜ ᱥᱟᱢᱟᱝ ᱨᱮ, ᱟᱢᱟᱜ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
		sleigh: "ᱦᱤᱢ ᱜᱟᱹᱰᱤ",
		sleighHint: "ᱱᱚᱶᱟ ᱚᱲᱟᱜ ᱥᱟᱢᱟᱝ ᱨᱮ, ᱟᱢᱟᱜ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
		// A snowman, built a step at a time, a part from the bar at each
		snowman: "ᱦᱤᱢ ᱦᱚᱲ ᱵᱮᱱᱟᱣ ᱢᱮ",
		// A snowman put on the porch, as its tooltip names it
		snowmanName: "ᱦᱤᱢ ᱦᱚᱲ",
		// Shown above the bar, with what to do at that step
		step: "ᱫᱷᱟᱯ {step} / {steps}",
		// Said by a part that can't be taken yet, naming the part to put on first
		notYet: "ᱱᱤᱛ ᱫᱚ ᱵᱟᱝ: ᱢᱟᱲᱟᱝ ᱨᱮ {part}",
		// Shown above the bar once a snowman's finished
		finished: "ᱟᱢᱟᱜ ᱦᱤᱢ ᱦᱚᱲ ᱵᱮᱱᱟᱣ ᱪᱟᱵᱟ ᱮᱱᱟ! ᱟᱨᱦᱚᱸ ᱢᱤᱫᱴᱟᱝ ᱵᱮᱱᱟᱣ ᱞᱟᱹᱜᱤᱫ ᱮᱴᱟᱜ ᱢᱤᱫᱴᱟᱝ ᱢᱟᱨᱟᱝ ᱦᱤᱢ ᱵᱚᱞ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
		parts: {
			base: "ᱢᱟᱨᱟᱝ ᱦᱤᱢ ᱵᱚᱞ",
			baseHint: "ᱦᱤᱢ ᱦᱚᱲ ᱮᱦᱚᱵ ᱞᱟᱹᱜᱤᱫ ᱱᱚᱶᱟ ᱟᱢᱟᱜ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
			middle: "ᱦᱤᱢ ᱵᱚᱞ",
			middleHint: "ᱪᱮᱛᱟᱱ ᱨᱮ ᱫᱚᱦᱚ ᱞᱟᱹᱜᱤᱫ ᱱᱚᱶᱟ ᱢᱟᱨᱟᱝ ᱦᱤᱢ ᱵᱚᱞ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
			head: "ᱦᱩᱰᱤᱧ ᱦᱤᱢ ᱵᱚᱞ",
			headHint: "ᱵᱚᱦᱚᱜ ᱞᱟᱹᱜᱤᱫ ᱱᱚᱶᱟ ᱦᱤᱢ ᱦᱚᱲ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
			eyes: "ᱠᱚᱭᱞᱟ ᱢᱮᱫ ᱟᱨ ᱞᱟᱱᱫᱟ",
			eyesHint: "ᱱᱚᱶᱟ ᱠᱚ ᱦᱤᱢ ᱦᱚᱲ ᱟᱜ ᱵᱚᱦᱚᱜ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
			nose: "ᱜᱟᱡᱚᱨ ᱢᱩ",
			noseHint: "ᱱᱚᱶᱟ ᱦᱤᱢ ᱦᱚᱲ ᱟᱜ ᱢᱚᱪᱟ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
			buttons: "ᱠᱚᱭᱞᱟ ᱵᱩᱛᱟᱢ",
			buttonsHint: "ᱱᱚᱶᱟ ᱠᱚ ᱦᱤᱢ ᱦᱚᱲ ᱟᱜ ᱥᱟᱢᱟᱝ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
			arms: "ᱫᱟᱨ ᱛᱤ",
			armsHint: "ᱱᱚᱶᱟ ᱠᱚ ᱦᱤᱢ ᱦᱚᱲ ᱟᱜ ᱫᱷᱟᱨᱮ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
			scarf: "ᱢᱟᱯᱷᱞᱟᱨ",
			scarfHint: "ᱱᱚᱶᱟ ᱦᱤᱢ ᱦᱚᱲ ᱟᱜ ᱦᱚᱴᱚᱜ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
			hat: "ᱴᱩᱯᱤ",
			hatHint: "ᱱᱚᱶᱟ ᱦᱤᱢ ᱦᱚᱲ ᱟᱜ ᱵᱚᱦᱚᱜ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
		},
		// A Christmas crib, the nativity in its stable, put together a step at a time, a
		// figure from the bar at each
		crib: "ᱠᱨᱤᱵ ᱵᱮᱱᱟᱣ ᱢᱮ",
		// A crib put on the porch, as its tooltip names it
		cribName: "ᱠᱨᱤᱥᱢᱟᱥ ᱠᱨᱤᱵ",
		// Shown above the bar at the first step, and at every one after it
		cribStart: "ᱠᱨᱤᱵ ᱮᱦᱚᱵ ᱞᱟᱹᱜᱤᱫ ᱱᱚᱶᱟ ᱟᱢᱟᱜ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
		cribPlace: "ᱱᱚᱶᱟ ᱠᱨᱤᱵ ᱵᱷᱤᱛᱨᱤ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
		// Shown above the bar once a crib's finished
		cribFinished: "ᱟᱢᱟᱜ ᱠᱨᱤᱵ ᱵᱮᱱᱟᱣ ᱪᱟᱵᱟ ᱮᱱᱟ! ᱟᱨᱦᱚᱸ ᱢᱤᱫᱴᱟᱝ ᱵᱮᱱᱟᱣ ᱞᱟᱹᱜᱤᱫ ᱮᱴᱟᱜ ᱢᱤᱫᱴᱟᱝ ᱜᱚᱲᱟ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱚᱨ ᱟᱹᱜᱩ ᱢᱮ",
		// The crib's parts, in the order they're put in
		cribParts: {
			stable: "ᱜᱚᱲᱟ",
			manger: "ᱪᱟᱨᱱᱤ",
			baby: "ᱜᱤᱫᱽᱨᱤ ᱡᱤᱥᱩ",
			mary: "ᱢᱟᱨᱤᱭᱟᱢ",
			joseph: "ᱡᱚᱥᱮᱯᱷ",
			animals: "ᱰᱟᱝᱨᱟ ᱟᱨ ᱜᱟᱫᱷᱟ",
			shepherd: "ᱵᱷᱮᱰᱟ ᱜᱩᱯᱤᱭᱟᱹ ᱟᱨ ᱵᱷᱮᱰᱟ ᱦᱚᱯᱚᱱ",
			kings: "ᱯᱮ ᱡᱚᱱ ᱨᱟᱡᱟ",
			angel: "ᱥᱮᱨᱢᱟ ᱫᱩᱛ",
			star: "ᱵᱮᱛᱞᱮᱦᱮᱢ ᱨᱮᱭᱟᱜ ᱤᱯᱤᱞ",
		},
		housePickerHint: "ᱠᱨᱤᱥᱢᱟᱥ ᱞᱟᱹᱜᱤᱫ ᱱᱚᱶᱟ ᱥᱟᱡᱟᱣ ᱢᱮ᱾ ᱟᱢᱟᱜ ᱯᱟᱲᱚᱥᱤ ᱠᱚ ᱫᱚ ᱟᱡᱟᱜ ᱫᱟᱨᱮ ᱟᱨ ᱢᱟᱨᱥᱟᱞ ᱢᱟᱲᱟᱝ ᱠᱷᱚᱱ ᱜᱮ ᱞᱟᱜᱟᱣ ᱠᱮᱫᱟ ᱠᱚᱣᱟ, ᱟᱨ ᱦᱤᱢ ᱧᱩᱨᱩᱜ ᱠᱟᱱᱟ᱾",
	},
	tools: {
		diyas: "ᱫᱤᱭᱟ",
		fireworks: "ᱯᱟᱴᱟᱠᱟ",
		kandil: "ᱠᱟᱱᱰᱤᱞ ᱵᱮᱱᱟᱣ ᱢᱮ",
		decorate: "ᱚᱲᱟᱜ ᱥᱟᱡᱟᱣ ᱢᱮ",
		rangoli: "ᱨᱟᱝᱜᱚᱞᱤ ᱚᱞ ᱢᱮ",
	},
	houses: {
		deepaNiwas: "ᱫᱤᱯᱟ ᱱᱤᱣᱟᱥ",
		lakshmiSadan: "ᱞᱚᱠᱥᱢᱤ ᱥᱚᱫᱚᱱ",
		thulasiMana: "ᱛᱩᱞᱚᱥᱤ ᱢᱚᱱᱟ",
		saiKrupa: "ᱥᱟᱤ ᱠᱨᱤᱯᱟ",
		ganeshKunj: "ᱜᱚᱱᱮᱥ ᱠᱩᱧᱡ",
		anandVilla: "ᱟᱱᱚᱱᱫ ᱣᱤᱞᱟ",
	},
	zoom: {
		in: "ᱡᱩᱢ ᱤᱱ",
		out: "ᱡᱩᱢ ᱟᱣᱩᱴ",
	},
	hud: {
		hide: "ᱯᱟᱴᱤ ᱩᱠᱩ ᱢᱮ",
		show: "ᱯᱟᱴᱤ ᱩᱫᱩᱜ ᱢᱮ",
	},
	screenshot: {
		take: "ᱦᱟᱹᱴᱤᱧ ᱞᱟᱹᱜᱤᱫ ᱯᱷᱳᱴᱳ ᱦᱟᱛᱟᱣ ᱢᱮ",
		shareText: "ᱤᱧᱟᱜ ᱫᱤᱣᱟᱞᱤ ᱯᱚᱨᱚᱵ, {url} ᱨᱮ",
	},
	splashWarning: {
		heading: "ᱦᱩᱥᱤᱭᱟᱹᱨ",
		message: "ᱱᱚᱶᱟ ᱮᱯ ᱨᱮ ᱡᱷᱤᱞᱢᱤᱞ ᱟᱨ ᱡᱷᱚᱠᱢᱚᱠ ᱢᱟᱨᱥᱟᱞ ᱢᱮᱱᱟᱜᱼᱟ, ᱡᱟᱦᱟᱸ ᱛᱮ ᱯᱷᱳᱴᱳᱥᱮᱱᱥᱤᱴᱤᱵᱷ ᱢᱤᱨᱜᱤ ᱨᱩᱣᱟᱹ ᱢᱮᱱᱟᱜ ᱦᱚᱲ ᱠᱚ ᱫᱟᱣᱨᱟ ᱦᱩᱭ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ᱾ ᱡᱩᱫᱤ ᱟᱢ ᱢᱤᱨᱜᱤ ᱢᱮᱱᱟᱜᱼᱟᱢ ᱥᱮ ᱞᱟᱦᱟ ᱨᱮ ᱫᱟᱣᱨᱟ ᱦᱩᱭ ᱟᱠᱟᱱᱟᱢ, ᱮᱱᱠᱷᱟᱱ ᱵᱮᱵᱷᱟᱨ ᱡᱚᱠᱷᱚᱱ ᱦᱩᱥᱤᱭᱟᱹᱨ ᱛᱟᱦᱮᱸᱱ ᱢᱮ, ᱟᱨ ᱵᱟᱝ ᱵᱮᱥ ᱵᱩᱡᱷᱟᱹᱣ ᱞᱮᱠᱷᱟᱱ ᱛᱩᱨᱩᱛ ᱵᱚᱸᱫᱽ ᱢᱮ᱾",
	},
	soundSplash: {
		heading: "ᱥᱴᱮᱨᱤᱭᱳ ᱥᱟᱰᱮ ᱵᱮᱵᱷᱟᱨ ᱢᱮ",
		message: "ᱵᱮᱥ ᱟᱱᱩᱵᱷᱚᱵ ᱞᱟᱹᱜᱤᱫ ᱦᱮᱰᱯᱷᱚᱱ ᱥᱮ ᱥᱴᱮᱨᱤᱭᱳ ᱥᱟᱣᱱᱰ ᱥᱤᱥᱴᱚᱢ ᱵᱮᱵᱷᱟᱨ ᱢᱮ᱾ ᱡᱚᱛᱚ ᱥᱟᱰᱮ ᱡᱟᱦᱟᱸ ᱠᱷᱚᱱ ᱦᱤᱡᱩᱜᱼᱟ ᱚᱱᱟ ᱠᱷᱚᱱ ᱜᱮ, ᱟᱢᱟᱜ ᱞᱮᱝᱜᱟ ᱥᱮ ᱡᱚᱡᱚᱢ ᱥᱮᱫ ᱠᱷᱚᱱ ᱟᱸᱡᱚᱢᱚᱜᱼᱟ᱾",
	},
	portraitWarning: {
		heading: "ᱯᱚᱨᱴᱨᱮᱴ ᱢᱳᱰ ᱵᱟᱝ ᱪᱟᱞᱟᱜᱼᱟ",
		message: "ᱱᱚᱶᱟ ᱮᱯ ᱯᱚᱨᱴᱨᱮᱴ ᱢᱳᱰ ᱨᱮ ᱵᱟᱝ ᱧᱮᱞᱚᱜᱼᱟ᱾ ᱞᱟᱦᱟ ᱪᱟᱞᱟᱜ ᱞᱟᱹᱜᱤᱫ ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱟᱢᱟᱜ ᱰᱤᱵᱟᱭᱤᱥ ᱜᱷᱩᱨᱟᱹᱣ ᱠᱟᱛᱮ ᱞᱮᱱᱰᱥᱠᱮᱯ ᱢᱳᱰ ᱨᱮ ᱫᱚᱦᱚ ᱢᱮ᱾",
	},
	footer: {
		credit: "{author} {love} ᱥᱟᱶ ᱵᱮᱱᱟᱣ ᱠᱟᱫᱟᱭ",
		love: "ᱫᱩᱞᱟᱹᱨ",
		privacy: "ᱯᱨᱟᱭᱣᱮᱥᱤ",
	},
	audio: {
		mute: "ᱥᱮᱨᱮᱧ ᱵᱚᱸᱫᱽ ᱢᱮ",
		unmute: "ᱥᱮᱨᱮᱧ ᱮᱦᱚᱵ ᱢᱮ",
		volume: "ᱟᱲᱟᱝ",
	},
	// A guided first run, a step at a time, shown on the first visit and from the settings
	tour: {
		diya: "ᱯᱟᱴᱤ ᱠᱷᱚᱱ ᱢᱤᱫᱴᱟᱝ ᱫᱤᱭᱟ ᱚᱨ ᱠᱟᱛᱮ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱫᱚᱦᱚ ᱢᱮ",
		lightDiya: "ᱱᱤᱛᱚᱜ ᱵᱟᱛᱤ ᱟᱨ ᱥᱩᱱᱩᱢ ᱱᱚᱶᱟ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ, ᱛᱟᱭᱚᱢ ᱫᱮᱥᱞᱟᱭ ᱠᱟᱴᱤ ᱛᱮ ᱡᱚᱞ ᱢᱮ",
		pickFireworks: "ᱞᱮᱸᱜᱟ ᱥᱮᱫ ᱠᱷᱚᱱ ᱯᱟᱴᱟᱠᱟ ᱵᱟᱪᱷᱟᱣ ᱢᱮ",
		firework: "ᱢᱤᱫᱴᱟᱝ ᱟᱱᱟᱨ ᱚᱨ ᱠᱟᱛᱮ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱫᱚᱦᱚ ᱢᱮ, ᱛᱟᱭᱚᱢ ᱫᱮᱥᱞᱟᱭ ᱠᱟᱴᱤ ᱛᱮ ᱡᱚᱞ ᱢᱮ",
		more: "ᱱᱚᱶᱟ ᱠᱚ ᱛᱮ ᱟᱠᱟᱥ ᱠᱟᱱᱰᱤᱞ ᱵᱮᱱᱟᱣ ᱢᱮ, ᱵᱤᱡᱞᱤ ᱢᱟᱨᱥᱟᱞ ᱚᱛᱚᱝ ᱢᱮ ᱟᱨ ᱨᱟᱝᱜᱚᱞᱤ ᱚᱞ ᱢᱮ᱾ ᱫᱤᱣᱟᱞᱤ ᱨᱮᱭᱟᱜ ᱥᱟᱹᱜᱩᱱ!",
		skip: "ᱟᱲᱟᱜ ᱢᱮ",
		done: "ᱪᱟᱵᱟ ᱮᱱᱟ",
		// In the settings, to go through it again
		title: "ᱦᱚᱨ ᱫᱮᱠᱷᱟᱣ",
		replay: "ᱫᱩᱦᱲᱟᱹᱣ ᱩᱫᱩᱜ ᱢᱮ",
	},
	// Rating the app in its store, in the Android app only: a row in the settings, and now
	// and then, after something's been made, a card asking
	rating: {
		title: "ᱮᱯ ᱨᱮᱴᱤᱝ ᱮᱢ ᱢᱮ",
		rate: "ᱨᱮᱴᱤᱝ ᱮᱢ ᱢᱮ",
		ask: "ᱫᱤᱣᱟᱞᱤ ᱯᱚᱨᱚᱵ ᱫᱚ ᱱᱟᱯᱟᱭ ᱧᱮᱞ ᱠᱟᱱᱟ ᱥᱮ? ᱨᱮᱴᱤᱝ ᱮᱢ ᱢᱮ, ᱡᱮᱢᱚᱱ ᱮᱴᱟᱜ ᱦᱚᱲ ᱦᱚᱸ ᱱᱚᱶᱟ ᱧᱟᱢ ᱫᱟᱲᱮᱭᱟᱜ ᱟ",
		later: "ᱱᱤᱛᱚᱜ ᱫᱚ ᱵᱟᱝ",
		never: "ᱫᱩᱦᱲᱟᱹᱣ ᱟᱞᱚᱢ ᱠᱩᱞᱤᱭᱤᱧ",
	},
	// Shown at the start, the first time, to pick the house to decorate
	housePicker: {
		heading: "ᱟᱢᱟᱜ ᱚᱲᱟᱜ ᱵᱟᱪᱷᱟᱣ ᱢᱮ",
		hint: "ᱫᱤᱣᱟᱞᱤ ᱞᱟᱹᱜᱤᱫ ᱱᱚᱶᱟ ᱥᱟᱡᱟᱣ ᱢᱮ᱾ ᱟᱢᱟᱜ ᱯᱟᱲᱚᱥᱤ ᱠᱚ ᱫᱚ ᱟᱡᱟᱜ ᱚᱲᱟᱜ ᱢᱟᱲᱟᱝ ᱠᱷᱚᱱ ᱜᱮ ᱥᱟᱡᱟᱣ ᱠᱮᱫᱟ ᱠᱚᱣᱟ, ᱟᱨ ᱩᱱᱠᱩᱣᱟᱜ ᱜᱷᱟᱨᱚᱧᱡᱽ ᱠᱚ ᱵᱟᱦᱨᱮ ᱨᱮ ᱯᱚᱨᱚᱵ ᱠᱚ ᱢᱟᱱᱟᱣᱮᱫᱟ᱾",
	},
	modeMenu: {
		heading: "ᱟᱢ ᱫᱚ ᱪᱮᱫ ᱞᱮᱠᱟᱛᱮ ᱢᱟᱱᱟᱣᱟᱢ?",
		freePlay: "ᱢᱩᱠᱛᱤ ᱮᱱᱮᱡ",
		freePlayAbout: "ᱟᱢᱟᱜ ᱚᱲᱟᱜ ᱟᱢᱟᱜ ᱛᱮᱡᱤ ᱛᱮ ᱥᱟᱡᱟᱣ ᱢᱮ",
		greeting: "ᱡᱚᱦᱟᱨ",
		greetingAbout: "ᱠᱩᱞ ᱞᱟᱹᱜᱤᱫ ᱵᱷᱤᱰᱤᱭᱳ ᱡᱚᱦᱟᱨ ᱨᱮᱠᱚᱨᱰ ᱢᱮ",
	},
	// Recording a video greeting, picked from the menu, to send someone
	greeting: {
		heading: "ᱫᱤᱣᱟᱞᱤ ᱡᱚᱦᱟᱨ ᱠᱩᱞ ᱢᱮ",
		from: "ᱟᱢᱟᱜ ᱧᱩᱛᱩᱢ",
		to: "ᱚᱠᱟᱭ ᱞᱟᱹᱜᱤᱫ",
		hint: "{min} ᱠᱷᱚᱱ {max} ᱥᱮᱠᱮᱱᱰ ᱨᱮᱠᱚᱨᱰ ᱢᱮ",
		record: "ᱨᱮᱠᱚᱨᱰ",
		stop: "ᱛᱤᱝᱜᱩ",
		again: "ᱫᱚᱦᱲᱟ ᱨᱮᱠᱚᱨᱰ ᱢᱮ",
		send: "ᱠᱩᱞ ᱢᱮ",
		back: "ᱛᱟᱭᱚᱢ",
		noCamera: "ᱠᱮᱢᱮᱨᱟ ᱵᱟᱝ ᱡᱷᱤᱡᱽ ᱫᱟᱲᱮᱭᱟᱫᱼᱟ᱾ ᱡᱚᱦᱟᱨ ᱨᱮᱠᱚᱨᱰ ᱞᱟᱹᱜᱤᱫ ᱠᱮᱢᱮᱨᱟ ᱟᱨ ᱢᱟᱭᱠᱨᱚᱯᱷᱚᱱ ᱦᱩᱠᱩᱢ ᱮᱢ ᱢᱮ᱾",
		wish: "ᱫᱤᱣᱟᱞᱤ ᱡᱚᱦᱟᱨ, {to}!",
		signed: "ᱫᱩᱞᱟᱹᱲ ᱥᱟᱶ, {from}",
		shareText: "ᱫᱤᱣᱟᱞᱤ ᱡᱚᱦᱟᱨ, {to}! {from} ᱴᱷᱮᱱ ᱠᱷᱚᱱ ᱫᱤᱣᱟᱞᱤ ᱡᱚᱦᱟᱨ, {url} ᱨᱮ ᱛᱮᱭᱟᱨ",
	},
	// The settings panel, opened with the gear button in the top right corner
	settings: {
		open: "ᱥᱮᱴᱤᱝᱥ",
		close: "ᱵᱚᱸᱫᱽ ᱢᱮ",
		music: "ᱥᱮᱨᱮᱧ",
		musicVolume: "ᱥᱮᱨᱮᱧ ᱟᱲᱟᱝ",
		effects: "ᱥᱟᱰᱮ ᱤᱯᱷᱮᱠᱴ",
		nextTrack: "ᱤᱱᱟᱹ ᱛᱟᱭᱚᱢ ᱥᱮᱨᱮᱧ",
		language: "ᱯᱟᱹᱨᱥᱤ",
		// Also on the photosensitivity warning shown at the start
		reduceFlashing: "ᱡᱷᱤᱞᱢᱤᱞ ᱠᱚᱢ ᱢᱮ",
		// The house picked at the start; tapping it starts the game again, to pick another
		house: "ᱟᱢᱟᱜ ᱚᱲᱟᱜ",
	},
	tooltip: {
		hintButton: "ᱤᱱᱟᱹ ᱛᱟᱭᱚᱢ ᱪᱮᱫ ᱠᱟᱹᱢᱤ",
		next: {
			addWickAndOil: "ᱤᱱᱟᱹ ᱛᱟᱭᱚᱢ: \"ᱫᱤᱭᱟ\" ᱯᱟᱴᱤ ᱠᱷᱚᱱ ᱵᱟᱛᱤ ᱟᱨ ᱥᱩᱱᱩᱢ ᱱᱚᱶᱟ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ, ᱡᱟᱦᱟᱸ ᱜᱮ ᱢᱟᱲᱟᱝ",
			addWick: "ᱤᱱᱟᱹ ᱛᱟᱭᱚᱢ: \"ᱫᱤᱭᱟ\" ᱯᱟᱴᱤ ᱠᱷᱚᱱ ᱵᱟᱛᱤ ᱱᱚᱶᱟ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ",
			addOil: "ᱤᱱᱟᱹ ᱛᱟᱭᱚᱢ: \"ᱫᱤᱭᱟ\" ᱯᱟᱴᱤ ᱠᱷᱚᱱ ᱥᱩᱱᱩᱢ ᱱᱚᱶᱟ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ",
			lightDiya: "ᱤᱱᱟᱹ ᱛᱟᱭᱚᱢ: \"ᱫᱤᱭᱟ\" ᱯᱟᱴᱤ ᱠᱷᱚᱱ ᱫᱮᱥᱞᱟᱭ ᱠᱟᱴᱤ ᱱᱚᱶᱟ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ, ᱟᱨ ᱡᱚᱞ ᱞᱟᱹᱜᱤᱫ ᱚᱱᱰᱮ ᱜᱮ ᱥᱟᱵ ᱛᱟᱦᱮᱸᱱ ᱢᱮ, ᱥᱮ ᱫᱮᱥᱞᱟᱭ ᱠᱟᱴᱤ ᱴᱮᱯ ᱢᱮ, ᱛᱟᱭᱚᱢ ᱛᱮ ᱱᱚᱶᱟ",
			lightFirework: "ᱤᱱᱟᱹ ᱛᱟᱭᱚᱢ: \"ᱯᱟᱴᱟᱠᱟ\" ᱯᱟᱴᱤ ᱠᱷᱚᱱ ᱫᱮᱥᱞᱟᱭ ᱠᱟᱴᱤ ᱱᱚᱶᱟ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ, ᱟᱨ ᱡᱚᱞ ᱞᱟᱹᱜᱤᱫ ᱚᱱᱰᱮ ᱜᱮ ᱥᱟᱵ ᱛᱟᱦᱮᱸᱱ ᱢᱮ, ᱥᱮ ᱫᱮᱥᱞᱟᱭ ᱠᱟᱴᱤ ᱴᱮᱯ ᱢᱮ, ᱛᱟᱭᱚᱢ ᱛᱮ ᱱᱚᱶᱟ",
			addPaper: "ᱤᱱᱟᱹ ᱛᱟᱭᱚᱢ: ᱜᱩᱴᱤᱭᱟᱹᱣ ᱞᱟᱹᱜᱤᱫ \"ᱠᱟᱱᱰᱤᱞ ᱵᱮᱱᱟᱣ ᱢᱮ\" ᱯᱟᱴᱤ ᱠᱷᱚᱱ ᱠᱟᱜᱚᱡ ᱱᱚᱶᱟ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ, ᱥᱮ ᱱᱚᱶᱟ ᱴᱮᱯ ᱢᱮ, ᱛᱟᱭᱚᱢ ᱛᱮ ᱠᱟᱜᱚᱡ",
			addTails: "ᱤᱱᱟᱹ ᱛᱟᱭᱚᱢ: \"ᱠᱟᱱᱰᱤᱞ ᱵᱮᱱᱟᱣ ᱢᱮ\" ᱯᱟᱴᱤ ᱠᱷᱚᱱ ᱞᱚᱴᱠᱚᱱ ᱱᱚᱶᱟ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ, ᱥᱮ ᱱᱚᱶᱟ ᱴᱮᱯ ᱢᱮ, ᱛᱟᱭᱚᱢ ᱛᱮ ᱞᱚᱴᱠᱚᱱ",
			addBulb: "ᱤᱱᱟᱹ ᱛᱟᱭᱚᱢ: ᱥᱟᱨᱟ ᱞᱟᱹᱜᱤᱫ \"ᱠᱟᱱᱰᱤᱞ ᱵᱮᱱᱟᱣ ᱢᱮ\" ᱯᱟᱴᱤ ᱠᱷᱚᱱ ᱵᱟᱞᱵ ᱱᱚᱶᱟ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ, ᱥᱮ ᱱᱚᱶᱟ ᱴᱮᱯ ᱢᱮ, ᱛᱟᱭᱚᱢ ᱛᱮ ᱵᱟᱞᱵ",
		},
		diya: {
			name: "ᱫᱤᱭᱟ",
			stack: "ᱥᱩᱱᱩᱢ ᱫᱤᱭᱟ᱾ ᱢᱤᱫᱴᱟᱝ ᱚᱨ ᱠᱟᱛᱮ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱫᱚᱦᱚ ᱢᱮ",
			needsWickAndOil: "ᱵᱟᱛᱤ ᱟᱨ ᱥᱩᱱᱩᱢ ᱞᱟᱹᱠᱛᱤ",
			needsWick: "ᱵᱟᱛᱤ ᱞᱟᱹᱠᱛᱤ",
			needsOil: "ᱥᱩᱱᱩᱢ ᱞᱟᱹᱠᱛᱤ",
			ready: "ᱫᱮᱥᱞᱟᱭ ᱛᱮ ᱡᱚᱞ ᱞᱟᱹᱜᱤᱫ ᱛᱮᱭᱟᱨ",
			lit: "ᱡᱚᱞ ᱠᱟᱱᱟ",
			turn: "ᱜᱷᱩᱨᱟᱹᱣ ᱞᱟᱹᱜᱤᱫ ᱴᱮᱯ ᱢᱮ",
		},
		wick: {
			name: "ᱵᱟᱛᱤ",
			hint: "ᱫᱤᱭᱟ ᱪᱮᱛᱟᱱ ᱚᱨ ᱠᱟᱛᱮ ᱵᱚᱞᱚᱭ ᱢᱮ",
		},
		oil: {
			name: "ᱥᱩᱱᱩᱢ",
			hint: "ᱫᱤᱭᱟ ᱪᱮᱛᱟᱱ ᱚᱨ ᱠᱟᱛᱮ ᱯᱮᱨᱮᱡ ᱢᱮ",
		},
		matchstick: {
			name: "ᱫᱮᱥᱞᱟᱭ ᱠᱟᱴᱤ",
			diyaHint: "ᱵᱟᱛᱤ ᱟᱨ ᱥᱩᱱᱩᱢ ᱢᱮᱱᱟᱜ ᱫᱤᱭᱟ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ, ᱟᱨ ᱡᱚᱞ ᱞᱟᱹᱜᱤᱫ ᱚᱱᱰᱮ ᱜᱮ ᱥᱟᱵ ᱛᱟᱦᱮᱸᱱ ᱢᱮ, ᱥᱮ ᱱᱚᱶᱟ ᱴᱮᱯ ᱢᱮ, ᱛᱟᱭᱚᱢ ᱛᱮ ᱫᱤᱭᱟ",
			fireworkHint: "ᱯᱟᱴᱟᱠᱟ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ, ᱟᱨ ᱡᱚᱞ ᱞᱟᱹᱜᱤᱫ ᱚᱱᱰᱮ ᱜᱮ ᱥᱟᱵ ᱛᱟᱦᱮᱸᱱ ᱢᱮ, ᱥᱮ ᱱᱚᱶᱟ ᱴᱮᱯ ᱢᱮ, ᱛᱟᱭᱚᱢ ᱛᱮ ᱯᱟᱴᱟᱠᱟ",
		},
		anar: {
			name: "ᱟᱱᱟᱨ",
			stack: "ᱵᱟᱦᱟ ᱞᱮᱠᱟ ᱯᱟᱴᱟᱠᱟ᱾ ᱢᱤᱫᱴᱟᱝ ᱚᱨ ᱠᱟᱛᱮ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱫᱚᱦᱚ ᱢᱮ",
		},
		laddi: {
			name: "ᱞᱚᱲᱤ",
			stack: "ᱯᱟᱴᱟᱠᱟ ᱨᱮᱭᱟᱜ ᱞᱚᱲᱤ᱾ ᱢᱤᱫᱴᱟᱝ ᱚᱨ ᱠᱟᱛᱮ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱫᱚᱦᱚ ᱢᱮ",
		},
		chakri: {
			name: "ᱪᱚᱠᱨᱤ",
			stack: "ᱚᱛ ᱨᱮ ᱜᱷᱩᱨᱟᱹᱣᱜ ᱯᱟᱴᱟᱠᱟ᱾ ᱢᱤᱫᱴᱟᱝ ᱚᱨ ᱠᱟᱛᱮ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱫᱚᱦᱚ ᱢᱮ",
		},
		sutli: {
			name: "ᱥᱩᱛᱞᱤ ᱵᱚᱢ",
			stack: "ᱥᱩᱛᱞᱤ ᱛᱮ ᱠᱚᱥᱟ ᱠᱟᱛᱮ ᱵᱟᱱᱫᱷᱟᱣ ᱟᱠᱟᱱ ᱯᱟᱴᱟᱠᱟ᱾ ᱢᱤᱫᱴᱟᱝ ᱚᱨ ᱠᱟᱛᱮ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱫᱚᱦᱚ ᱢᱮ",
		},
		rocket: {
			name: "ᱨᱚᱠᱮᱴ",
			stack: "ᱠᱟᱴᱤ ᱢᱮᱱᱟᱜ ᱨᱚᱠᱮᱴ, ᱠᱷᱟᱹᱞᱤ ᱵᱚᱛᱚᱞ ᱨᱮ ᱛᱤᱝᱜᱩ ᱟᱠᱟᱱ᱾ ᱢᱤᱫᱴᱟᱝ ᱚᱨ ᱠᱟᱛᱮ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱫᱚᱦᱚ ᱢᱮ",
		},
		skyshot: {
			name: "ᱥᱠᱟᱭ ᱥᱚᱴ",
			stack: "ᱥᱮᱨᱢᱟ ᱨᱮ ᱩᱥᱩᱞ ᱜᱚᱞᱟ ᱪᱟᱞᱟᱣ ᱤᱡ ᱱᱚᱞ, ᱚᱱᱰᱮ ᱜᱚᱞᱟ ᱯᱚᱴᱟᱣᱜ ᱠᱟᱱᱟ᱾ ᱢᱤᱫᱴᱟᱝ ᱚᱨ ᱠᱟᱛᱮ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱫᱚᱦᱚ ᱢᱮ",
		},
		kandil: {
			name: "ᱟᱠᱟᱥ ᱠᱟᱱᱰᱤᱞ",
			needsPaper: "ᱠᱟᱜᱚᱡ ᱞᱟᱹᱠᱛᱤ",
			needsTails: "ᱞᱚᱴᱠᱚᱱ ᱞᱟᱹᱠᱛᱤ",
			ready: "ᱵᱟᱞᱵ ᱞᱟᱹᱜᱤᱫ ᱛᱮᱭᱟᱨ",
			lit: "ᱥᱟᱨᱟ ᱠᱟᱱᱟ",
			move: "ᱵᱟᱨᱟᱱᱰᱟ ᱥᱮ ᱚᱲᱟᱜ ᱪᱮᱛᱟᱱ ᱩᱪᱟᱹᱲ ᱞᱟᱹᱜᱤᱫ ᱚᱨ ᱢᱮ, ᱥᱮ ᱯᱷᱨᱮᱢ ᱨᱩᱣᱟᱹᱲ ᱫᱚᱦᱚ ᱞᱟᱹᱜᱤᱫ \"ᱠᱟᱱᱰᱤᱞ ᱵᱮᱱᱟᱣ ᱢᱮ\" ᱯᱟᱴᱤ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ",
			frame: {
				name: "ᱠᱟᱱᱰᱤᱞ ᱯᱷᱨᱮᱢ",
				stack: "ᱟᱠᱟᱥ ᱠᱟᱱᱰᱤᱞ ᱞᱟᱹᱜᱤᱫ ᱢᱟᱹᱲ ᱯᱷᱨᱮᱢ᱾ ᱵᱮᱱᱟᱣ ᱞᱟᱹᱜᱤᱫ ᱢᱤᱫᱴᱟᱝ ᱚᱨ ᱠᱟᱛᱮ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮ ᱫᱚᱦᱚ ᱢᱮ, ᱥᱮ ᱚᱛᱚᱝ ᱞᱟᱹᱜᱤᱫ ᱚᱲᱟᱜ ᱨᱮ",
			},
			paper: {
				red: "ᱟᱨᱟᱜ ᱠᱟᱜᱚᱡ",
				orange: "ᱠᱚᱢᱞᱟ ᱠᱟᱜᱚᱡ",
				blue: "ᱞᱤᱞ ᱠᱟᱜᱚᱡ",
				mixed: "ᱟᱭᱢᱟ ᱨᱚᱝ ᱠᱟᱜᱚᱡ",
				hint: "ᱜᱩᱴᱤᱭᱟᱹᱣ ᱞᱟᱹᱜᱤᱫ ᱠᱟᱱᱰᱤᱞ ᱯᱷᱨᱮᱢ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ",
			},
			tails: {
				green: "ᱦᱟᱹᱨᱭᱟᱹᱲ ᱞᱚᱴᱠᱚᱱ",
				red: "ᱟᱨᱟᱜ ᱞᱚᱴᱠᱚᱱ",
				gold: "ᱥᱚᱱᱟ ᱨᱚᱝ ᱞᱚᱴᱠᱚᱱ",
				mixed: "ᱟᱭᱢᱟ ᱨᱚᱝ ᱞᱚᱴᱠᱚᱱ",
				hint: "ᱠᱟᱜᱚᱡ ᱜᱩᱴᱤᱭᱟᱹᱣ ᱠᱟᱱᱰᱤᱞ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ, ᱚᱱᱟ ᱨᱮᱭᱟᱜ ᱞᱟᱛᱟᱨ ᱨᱮ ᱚᱛᱚᱝᱚᱜᱼᱟ",
			},
			bulb: {
				name: "ᱵᱟᱞᱵ",
				hint: "ᱥᱟᱨᱟ ᱞᱟᱹᱜᱤᱫ ᱠᱟᱜᱚᱡ ᱟᱨ ᱞᱚᱴᱠᱚᱱ ᱢᱮᱱᱟᱜ ᱠᱟᱱᱰᱤᱞ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ",
			},
		},
		noneLeft: "ᱢᱤᱫᱴᱟᱝ ᱦᱚᱸ ᱵᱟᱹᱱᱩᱜᱼᱟ",
		move: "ᱩᱪᱟᱹᱲ ᱞᱟᱹᱜᱤᱫ ᱚᱨ ᱢᱮ, ᱥᱮ ᱨᱩᱣᱟᱹᱲ ᱫᱚᱦᱚ ᱞᱟᱹᱜᱤᱫ ᱯᱟᱴᱤ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ",
		unlit: "ᱫᱮᱥᱞᱟᱭ ᱛᱮ ᱡᱚᱞ ᱢᱮ",
		spent: "ᱡᱚᱞ ᱪᱟᱵᱟ ᱮᱱᱟ᱾ ᱚᱪᱚᱜ ᱞᱟᱹᱜᱤᱫ ᱵᱟᱨᱟᱱᱰᱟ ᱨᱮᱭᱟᱜ ᱰᱟᱥᱴᱵᱤᱱ ᱛᱮ ᱚᱨ ᱢᱮ",
		// The waste bin on the porch, for burnt-out fireworks
		bin: {
			name: "ᱰᱟᱥᱴᱵᱤᱱ",
			hint: "ᱡᱚᱞ ᱪᱟᱵᱟ ᱠᱟᱱ ᱯᱟᱴᱟᱠᱟ ᱚᱪᱚᱜ ᱞᱟᱹᱜᱤᱫ ᱱᱚᱸᱰᱮ ᱚᱨ ᱢᱮ",
		},
		lights: {
			name: "ᱵᱤᱡᱞᱤ ᱢᱟᱨᱥᱟᱞ",
			red: "ᱟᱨᱟᱜ ᱵᱤᱡᱞᱤ ᱢᱟᱨᱥᱟᱞ",
			orange: "ᱠᱚᱢᱞᱟ ᱵᱤᱡᱞᱤ ᱢᱟᱨᱥᱟᱞ",
			yellow: "ᱥᱟᱥᱟᱝ ᱵᱤᱡᱞᱤ ᱢᱟᱨᱥᱟᱞ",
			green: "ᱦᱟᱹᱨᱭᱟᱹᱲ ᱵᱤᱡᱞᱤ ᱢᱟᱨᱥᱟᱞ",
			blue: "ᱞᱤᱞ ᱵᱤᱡᱞᱤ ᱢᱟᱨᱥᱟᱞ",
			white: "ᱯᱩᱸᱰ ᱵᱤᱡᱞᱤ ᱢᱟᱨᱥᱟᱞ",
			mixed: "ᱟᱭᱢᱟ ᱨᱚᱝ ᱵᱤᱡᱞᱤ ᱢᱟᱨᱥᱟᱞ",
			hint: "ᱵᱟᱪᱷᱟᱣ ᱢᱮ, ᱮᱱᱟ ᱛᱟᱭᱚᱢ ᱚᱲᱟᱜ ᱨᱮ ᱢᱤᱫᱴᱟᱝ ᱡᱟᱭᱜᱟ ᱠᱷᱚᱱ ᱮᱴᱟᱜ ᱡᱟᱭᱜᱟ ᱦᱟᱹᱵᱤᱡ ᱚᱨ ᱠᱟᱛᱮ ᱚᱛᱚᱝ ᱢᱮ",
			move: "ᱩᱪᱟᱹᱲ ᱞᱟᱹᱜᱤᱫ ᱚᱨ ᱢᱮ, ᱥᱮ ᱚᱪᱚᱜ ᱞᱟᱹᱜᱤᱫ \"ᱚᱲᱟᱜ ᱥᱟᱡᱟᱣ ᱢᱮ\" ᱯᱟᱴᱤ ᱪᱮᱛᱟᱱ ᱚᱨ ᱢᱮ",
		},
		rangoli: {
			// The first slot of the Draw Rangoli bar, which shows the design picked
			design: "ᱟᱢᱟᱜ ᱰᱤᱡᱟᱭᱤᱱ ᱵᱮᱱᱟᱣ ᱞᱟᱹᱜᱤᱫ ᱴᱮᱯ ᱢᱮ, ᱛᱟᱭᱚᱢ ᱫᱚᱦᱚ ᱞᱟᱹᱜᱤᱫ ᱵᱟᱨᱟᱱᱰᱟ ᱚᱛ ᱨᱮ ᱴᱮᱯ ᱢᱮ",
			clear: "ᱯᱷᱟᱨᱪᱟ ᱢᱮ",
			clearHint: "ᱚᱛ ᱠᱷᱚᱱ ᱡᱚᱛᱚ ᱨᱟᱝᱜᱚᱞᱤ ᱢᱮᱴᱟᱣ ᱮᱫᱟ",
		},
	},
} satisfies Translation

export default sat
