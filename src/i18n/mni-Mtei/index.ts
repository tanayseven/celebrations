import type {Translation} from "../i18n-types"

// Manipuri (Meiteilon), in Meetei Mayek
const mni = {
	title: "ꯀꯨꯝꯍꯩꯁꯤꯡ",
	diwaliTitle: "ꯗꯤꯋꯥꯂꯤ ꯀꯨꯝꯍꯩ",
	loading: "ꯂꯣꯗ ꯇꯧꯔꯤ…",
	festivals: {
		heading: "ꯅꯍꯥꯛ ꯀꯔꯤ ꯀꯨꯝꯍꯩ ꯄꯥꯡꯊꯣꯛꯂꯤꯕꯒꯦ?",
		diwali: "ꯗꯤꯋꯥꯂꯤ",
		diwaliAbout: "ꯊꯥꯎꯃꯩ ꯊꯥꯕꯤꯌꯨ, ꯄꯇꯥꯈꯥ ꯀꯥꯏꯕꯤꯌꯨ ꯑꯃꯁꯨꯡ ꯔꯪꯒꯣꯂꯤ ꯌꯦꯛꯕꯤꯌꯨ",
		christmas: "ꯀ꯭ꯔꯤꯁꯃꯁ",
		christmasAbout: "ꯎꯄꯥꯜ ꯊꯝꯕꯤꯌꯨ, ꯕꯣꯜ ꯂꯣꯟꯊꯣꯛꯄꯤꯌꯨ ꯑꯃꯁꯨꯡ ꯃꯩꯔꯥ ꯊꯥꯕꯤꯌꯨ",
	},
	christmas: {
		decorations: "ꯀ꯭ꯔꯤꯁꯃꯁ ꯎꯄꯥꯜ",
		tree: "ꯀ꯭ꯔꯤꯁꯃꯁ ꯎꯄꯥꯜ",
		treeHint: "ꯃꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
		star: "ꯊꯋꯥꯟꯃꯤꯆꯥꯛ",
		starHint: "ꯃꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯎꯄꯥꯜ ꯑꯃꯒꯤ ꯃꯊꯛꯇꯥ ꯊꯝꯕꯤꯌꯨ",
		bauble: "ꯁꯦꯃꯖꯤꯟꯕꯒꯤ ꯕꯣꯜ",
		baubleHint: "ꯃꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯎꯄꯥꯜ ꯑꯃꯗꯥ ꯂꯣꯟꯊꯣꯛꯄꯤꯌꯨ",
		treeLights: "ꯎꯄꯥꯂꯒꯤ ꯃꯩꯔꯥ",
		treeLightsHint: "ꯃꯁꯤꯡ ꯑꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯎꯄꯥꯜ ꯑꯃꯗꯥ ꯊꯝꯕꯤꯌꯨ, ꯃꯉꯥꯜ ꯊꯣꯛꯅꯕꯥ",
		gift: "ꯈꯨꯗꯣꯜ",
		giftHint: "ꯃꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
		// The outdoor decorations, for the house and the porch in front of it
		outdoor: "ꯃꯄꯥꯟꯒꯤ ꯁꯦꯃꯖꯤꯟ-ꯁꯥꯖꯤꯟꯕꯁꯤꯡ",
		wreath: "ꯔꯤꯊ",
		wreathHint: "ꯃꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯅꯍꯥꯛꯀꯤ ꯊꯣꯡꯗꯥ ꯅꯠꯔꯒꯥ ꯌꯨꯃꯒꯤ ꯐꯥꯛꯇꯥ ꯊꯝꯕꯤꯌꯨ",
		bells: "ꯕꯦꯜꯁꯤꯡ",
		bellsHint: "ꯃꯁꯤꯡ ꯑꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯅꯍꯥꯛꯀꯤ ꯊꯣꯡꯗꯥ ꯅꯠꯔꯒꯥ ꯌꯨꯃꯒꯤ ꯐꯥꯛꯇꯥ ꯊꯝꯕꯤꯌꯨ",
		santa: "ꯁꯥꯟꯇꯥ ꯀ꯭ꯂꯣꯖ",
		santaHint: "ꯃꯍꯥꯀꯄꯨ ꯆꯤꯡꯗꯨꯅꯥ ꯌꯨꯃꯒꯤ ꯃꯃꯥꯡꯗꯥ, ꯅꯍꯥꯛꯀꯤ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
		reindeer: "ꯔꯦꯟꯗꯤꯌꯔ",
		reindeerHint: "ꯃꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯌꯨꯃꯒꯤ ꯃꯃꯥꯡꯗꯥ, ꯅꯍꯥꯛꯀꯤ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
		sleigh: "ꯁ꯭ꯂꯦ",
		sleighHint: "ꯃꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯌꯨꯃꯒꯤ ꯃꯃꯥꯡꯗꯥ, ꯅꯍꯥꯛꯀꯤ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
		// A snowman, built a step at a time, a part from the bar at each
		snowman: "ꯁ꯭ꯅꯣꯃꯦꯟ ꯁꯥꯕꯤꯌꯨ",
		// A snowman put on the porch, as its tooltip names it
		snowmanName: "ꯁ꯭ꯅꯣꯃꯦꯟ",
		// Shown above the bar, with what to do at that step
		step: "{steps} ꯒꯤ ꯃꯅꯨꯡꯗꯒꯤ ꯈꯣꯡꯊꯥꯡ {step}",
		// Said by a part that can't be taken yet, naming the part to put on first
		notYet: "ꯍꯧꯖꯤꯛ ꯅꯠꯇꯦ: ꯑꯍꯥꯅꯕꯗꯥ {part}",
		// Shown above the bar once a snowman's finished
		finished: "ꯅꯍꯥꯛꯀꯤ ꯁ꯭ꯅꯣꯃꯦꯟ ꯂꯣꯏꯔꯦ! ꯑꯃꯨꯛ ꯁꯥꯅꯕꯥ ꯑꯆꯧꯕ ꯁ꯭ꯅꯣꯕꯣꯜ ꯑꯃꯨꯛ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
		parts: {
			base: "ꯑꯆꯧꯕ ꯁ꯭ꯅꯣꯕꯣꯜ",
			baseHint: "ꯁ꯭ꯅꯣꯃꯦꯟ ꯍꯧꯗꯣꯛꯅꯕꯥ ꯃꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
			middle: "ꯁ꯭ꯅꯣꯕꯣꯜ",
			middleHint: "ꯃꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯑꯆꯧꯕ ꯁ꯭ꯅꯣꯕꯣꯜꯒꯤ ꯃꯊꯛꯇꯥ ꯊꯝꯕꯤꯌꯨ",
			head: "ꯑꯄꯤꯛꯄ ꯁ꯭ꯅꯣꯕꯣꯜ",
			headHint: "ꯃꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯁ꯭ꯅꯣꯃꯦꯟꯒꯤ ꯃꯀꯣꯛ ꯑꯣꯏꯅꯥ ꯊꯝꯕꯤꯌꯨ",
			eyes: "ꯀꯣꯌꯂꯥꯒꯤ ꯃꯤꯠ ꯑꯃꯁꯨꯡ ꯃꯤꯅꯣꯛ",
			eyesHint: "ꯃꯁꯤꯡ ꯑꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯁ꯭ꯅꯣꯃꯦꯟꯒꯤ ꯃꯀꯣꯛꯇꯥ ꯊꯝꯕꯤꯌꯨ",
			nose: "ꯒꯥꯖꯔꯒꯤ ꯅꯥꯇꯣꯜ",
			noseHint: "ꯃꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯁ꯭ꯅꯣꯃꯦꯟꯒꯤ ꯃꯃꯥꯏꯗꯥ ꯊꯝꯕꯤꯌꯨ",
			buttons: "ꯀꯣꯌꯂꯥꯒꯤ ꯕꯇꯟꯁꯤꯡ",
			buttonsHint: "ꯃꯁꯤꯡ ꯑꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯁ꯭ꯅꯣꯃꯦꯟꯒꯤ ꯃꯃꯥꯡꯗꯥ ꯊꯝꯕꯤꯌꯨ",
			arms: "ꯎꯒꯤ ꯈꯨꯠ",
			armsHint: "ꯃꯁꯤꯡ ꯑꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯁ꯭ꯅꯣꯃꯦꯟꯒꯤ ꯃꯅꯥꯛ ꯑꯅꯤꯗꯥ ꯊꯝꯕꯤꯌꯨ",
			scarf: "ꯁ꯭ꯀꯥꯔꯐ",
			scarfHint: "ꯃꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯁ꯭ꯅꯣꯃꯦꯟꯗꯥ ꯀꯣꯏꯕꯤꯌꯨ",
			hat: "ꯇꯨꯄꯤ",
			hatHint: "ꯃꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯁ꯭ꯅꯣꯃꯦꯟꯒꯤ ꯃꯀꯣꯛꯇꯥ ꯊꯝꯕꯤꯌꯨ",
		},
		// A Christmas crib, the nativity in its stable, put together a step at a time, a
		// figure from the bar at each
		crib: "ꯀ꯭ꯔꯤꯕ ꯁꯥꯕꯤꯌꯨ",
		// A crib put on the porch, as its tooltip names it
		cribName: "ꯀ꯭ꯔꯤꯁꯃꯁ ꯀ꯭ꯔꯤꯕ",
		// Shown above the bar at the first step, and at every one after it
		cribStart: "ꯀ꯭ꯔꯤꯕ ꯍꯧꯗꯣꯛꯅꯕꯥ ꯃꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
		cribPlace: "ꯃꯁꯤ ꯆꯤꯡꯗꯨꯅꯥ ꯀ꯭ꯔꯤꯕꯇꯥ ꯊꯝꯕꯤꯌꯨ",
		// Shown above the bar once a crib's finished
		cribFinished: "ꯅꯍꯥꯛꯀꯤ ꯀ꯭ꯔꯤꯕ ꯂꯣꯏꯔꯦ! ꯑꯃꯨꯛ ꯁꯥꯅꯕꯥ ꯁꯟꯒꯣꯜ ꯑꯃꯨꯛ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
		// The crib's parts, in the order they're put in
		cribParts: {
			stable: "ꯁꯟꯒꯣꯜ",
			manger: "ꯃꯦꯟꯖꯔ",
			baby: "ꯑꯉꯥꯡ ꯌꯤꯁꯨ",
			mary: "ꯃꯦꯔꯤ",
			joseph: "ꯌꯣꯁꯦꯐ",
			animals: "ꯁꯟ ꯑꯃꯁꯨꯡ ꯒꯙꯥ",
			shepherd: "ꯌꯥꯝꯕꯤ ꯌꯦꯡꯕ ꯑꯃꯁꯨꯡ ꯌꯥꯝꯕꯤ ꯃꯆꯥ",
			kings: "ꯅꯤꯡꯊꯧ ꯑꯍꯨꯝ",
			angel: "ꯁ꯭ꯋꯔꯒꯗꯨꯠ",
			star: "ꯕꯦꯊꯂꯦꯍꯦꯃꯒꯤ ꯊꯋꯥꯟꯃꯤꯆꯥꯛ",
		},
		housePickerHint: "ꯀ꯭ꯔꯤꯁꯃꯁꯀꯤꯗꯃꯛ ꯃꯗꯨ ꯁꯦꯃꯖꯤꯟꯕꯤꯌꯨ꯫ ꯅꯍꯥꯛꯀꯤ ꯌꯨꯝꯂꯣꯟꯅꯕꯁꯤꯡꯅꯥ ꯃꯈꯣꯌꯒꯤ ꯎꯄꯥꯜ ꯑꯃꯁꯨꯡ ꯃꯩꯔꯥ ꯍꯥꯟꯅꯅꯥ ꯊꯥꯔꯦ, ꯑꯃꯁꯨꯡ ꯁ꯭ꯅꯣ ꯇꯥꯔꯤ꯫",
	},
	tools: {
		diyas: "ꯊꯥꯎꯃꯩꯁꯤꯡ",
		fireworks: "ꯄꯇꯥꯀꯥꯁꯤꯡ",
		kandil: "ꯑꯇꯤꯌꯥ ꯊꯥꯎꯃꯩ ꯁꯦꯝꯕꯤꯌꯨ",
		decorate: "ꯌꯨꯝ ꯁꯦꯃꯖꯤꯟꯕꯤꯌꯨ",
		rangoli: "ꯔꯪꯒꯣꯂꯤ ꯌꯦꯛꯄꯤꯌꯨ",
	},
	houses: {
		deepaNiwas: "ꯗꯤꯄꯥ ꯅꯤꯕꯥꯁ",
		lakshmiSadan: "ꯂꯛꯁꯃꯤ ꯁꯗꯟ",
		thulasiMana: "ꯊꯨꯂꯁꯤ ꯃꯅꯥ",
		saiKrupa: "ꯁꯥꯏ ꯀ꯭ꯔꯤꯄꯥ",
		ganeshKunj: "ꯒꯅꯦꯁ ꯀꯨꯟꯖ",
		anandVilla: "ꯑꯥꯅꯟꯗ ꯚꯤꯂꯥ",
	},
	zoom: {
		in: "ꯖꯨꯝ ꯏꯟ",
		out: "ꯖꯨꯝ ꯑꯥꯎꯠ",
	},
	hud: {
		hide: "ꯕꯥꯔ ꯂꯣꯠꯄꯤꯌꯨ",
		show: "ꯕꯥꯔ ꯎꯠꯄꯤꯌꯨ",
	},
	screenshot: {
		take: "ꯁꯦꯌꯥꯔ ꯇꯧꯅꯕꯥ ꯐꯣꯇꯣ ꯂꯧꯕꯤꯌꯨ",
		shareText: "ꯑꯩꯒꯤ ꯗꯤꯋꯥꯂꯤ ꯀꯨꯝꯍꯩ, {url} ꯗꯥ",
	},
	splashWarning: {
		heading: "ꯆꯦꯛꯁꯤꯟꯍꯟꯕ",
		message: "ꯑꯦꯞ ꯑꯁꯤꯗꯥ ꯃꯤꯟꯖꯤꯟ-ꯃꯤꯟꯖꯤꯟ ꯇꯧꯕ ꯑꯃꯁꯨꯡ ꯃꯩꯅꯥ ꯆꯥꯛꯄ ꯃꯉꯥꯜꯁꯤꯡ ꯌꯥꯎꯔꯤ, ꯃꯁꯤꯅꯥ ꯐꯣꯇꯣꯁꯦꯟꯁꯤꯇꯤꯕ ꯑꯦꯄꯤꯂꯦꯞꯁꯤ (ꯃꯔꯥ ꯂꯥꯏꯅꯥ) ꯂꯩꯕ ꯃꯤꯑꯣꯏꯁꯤꯡꯗꯥ ꯁꯤꯖꯔ (ꯐꯤꯠ) ꯊꯣꯛꯍꯅꯕ ꯌꯥꯏ꯫ ꯅꯍꯥꯛꯇꯥ ꯑꯦꯄꯤꯂꯦꯞꯁꯤ ꯂꯩꯔꯕꯗꯤ ꯅꯠꯔꯒꯥ ꯃꯃꯥꯡꯗꯥ ꯁꯤꯖꯔ ꯊꯣꯛꯂꯝꯕꯗꯤ, ꯃꯁꯤ ꯁꯤꯖꯤꯟꯅꯔꯤꯉꯩꯗꯥ ꯆꯦꯛꯁꯤꯟꯕꯤꯌꯨ, ꯑꯃꯁꯨꯡ ꯍꯛꯆꯥꯡ ꯐꯖꯗꯕ ꯐꯥꯑꯣꯔꯕꯗꯤ ꯈꯨꯗꯛꯇꯥ ꯂꯦꯞꯄꯤꯌꯨ꯫",
	},
	soundSplash: {
		heading: "ꯁ꯭ꯇꯤꯔꯤꯑꯣ ꯈꯣꯟꯖꯦꯜ ꯁꯤꯖꯤꯟꯅꯧ",
		message: "ꯍꯦꯟꯅꯥ ꯐꯕ ꯑꯦꯛꯁꯄꯔꯤꯌꯦꯟꯁ ꯐꯪꯅꯕꯒꯤꯗꯃꯛ ꯍꯦꯗꯐꯣꯟ ꯅꯠꯔꯒꯥ ꯁ꯭ꯇꯤꯔꯤꯑꯣ ꯁꯥꯎꯟꯗ ꯁꯤꯁ꯭ꯇꯦꯝ ꯁꯤꯖꯤꯟꯅꯧ꯫ ꯈꯣꯟꯖꯦꯜ ꯈꯨꯗꯤꯡꯃꯛ ꯃꯗꯨ ꯂꯩꯔꯤꯕ ꯃꯐꯝ ꯑꯗꯨꯗꯒꯤ, ꯅꯍꯥꯛꯀꯤ ꯑꯣꯏ ꯅꯠꯔꯒꯥ ꯌꯦꯠ ꯊꯪꯕꯗꯒꯤ ꯇꯥꯕꯥ ꯐꯪꯏ꯫",
	},
	portraitWarning: {
		heading: "ꯄꯣꯔꯠꯔꯦꯠ ꯃꯣꯗ ꯁꯄꯣꯔꯠ ꯇꯧꯗꯦ",
		message: "ꯑꯦꯞ ꯑꯁꯤ ꯄꯣꯔꯠꯔꯦꯠ ꯃꯣꯗꯇꯥ ꯎꯠꯄ ꯉꯝꯗꯦ꯫ ꯃꯈꯥ ꯆꯠꯊꯅꯕꯥ ꯅꯍꯥꯛꯀꯤ ꯗꯤꯕꯥꯏꯁ ꯑꯗꯨ ꯀꯣꯏꯍꯟꯗꯨꯅꯥ ꯂꯦꯟꯗꯁ꯭ꯀꯦꯞ ꯃꯣꯗꯇꯥ ꯊꯝꯕꯤꯌꯨ꯫",
	},
	footer: {
		credit: "{author} ꯅꯥ {love} ꯒꯥ ꯂꯣꯌꯅꯅꯥ ꯁꯦꯃꯈꯤ",
		love: "ꯅꯨꯡꯁꯤꯕ",
		privacy: "ꯄ꯭ꯔꯥꯏꯚꯦꯁꯤ",
	},
	audio: {
		mute: "ꯏꯁꯩ ꯂꯦꯞꯄꯤꯌꯨ",
		unmute: "ꯏꯁꯩ ꯍꯧꯗꯣꯛꯄꯤꯌꯨ",
		volume: "ꯈꯣꯟꯖꯦꯜ",
	},
	// A guided first run, a step at a time, shown on the first visit and from the settings
	tour: {
		diya: "ꯕꯥꯔꯗꯒꯤ ꯊꯥꯎꯃꯩ ꯑꯃꯥ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
		lightDiya: "ꯍꯧꯖꯤꯛ ꯕꯇꯤ ꯑꯃꯁꯨꯡ ꯊꯥꯎ ꯃꯁꯤꯒꯤ ꯃꯊꯛꯇꯥ ꯆꯤꯡꯕꯤꯌꯨ, ꯃꯗꯨꯒꯤ ꯃꯇꯨꯡꯗꯥ ꯃꯦꯆ ꯆꯩꯅꯥ ꯃꯩ ꯊꯥꯕꯤꯌꯨ",
		pickFireworks: "ꯑꯣꯏ ꯃꯥꯏꯀꯩꯗꯒꯤ ꯄꯇꯥꯀꯥꯁꯤꯡ ꯈꯟꯕꯤꯌꯨ",
		firework: "ꯑꯅꯥꯔ ꯑꯃꯥ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ, ꯃꯗꯨꯒꯤ ꯃꯇꯨꯡꯗꯥ ꯃꯦꯆ ꯆꯩꯅꯥ ꯃꯩ ꯊꯥꯕꯤꯌꯨ",
		more: "ꯃꯁꯤꯁꯤꯡꯅꯥ ꯑꯇꯤꯌꯥ ꯊꯥꯎꯃꯩ ꯁꯦꯝꯕꯤꯌꯨ, ꯃꯉꯥꯜ ꯃꯔꯤ ꯌꯥꯡꯕꯤꯌꯨ ꯑꯃꯁꯨꯡ ꯔꯪꯒꯣꯂꯤ ꯌꯦꯛꯄꯤꯌꯨ꯫ ꯅꯨꯡꯉꯥꯏꯕꯥ ꯗꯤꯋꯥꯂꯤ!",
		skip: "ꯊꯥꯗꯣꯛꯄꯤꯌꯨ",
		done: "ꯂꯣꯏꯔꯦ",
		// In the settings, to go through it again
		title: "ꯂꯝꯖꯤꯡꯕꯤ",
		replay: "ꯑꯃꯨꯛ ꯍꯟꯅꯥ ꯎꯠꯄꯤꯌꯨ",
	},
	// Rating the app in its store, in the Android app only: a row in the settings, and now
	// and then, after something's been made, a card asking
	rating: {
		title: "ꯑꯦꯞ ꯑꯁꯤꯗꯥ ꯔꯦꯇꯤꯡ ꯄꯤꯕꯤꯌꯨ",
		rate: "ꯔꯦꯇꯤꯡ ꯄꯤꯕꯤꯌꯨ",
		ask: "ꯗꯤꯋꯥꯂꯤ ꯀꯨꯝꯍꯩ ꯅꯨꯡꯉꯥꯏꯔꯤꯕꯔꯥ? ꯔꯦꯇꯤꯡ ꯄꯤꯕꯤꯌꯨ, ꯑꯇꯣꯞꯄꯁꯤꯡꯅꯁꯨ ꯃꯁꯤ ꯐꯪꯅꯕꯥ",
		later: "ꯍꯧꯖꯤꯛ ꯅꯠꯇꯦ",
		never: "ꯑꯃꯨꯛ ꯍꯟꯅꯥ ꯍꯪꯒꯅꯨ",
	},
	// Shown at the start, the first time, to pick the house to decorate
	housePicker: {
		heading: "ꯅꯍꯥꯛꯀꯤ ꯌꯨꯝ ꯈꯟꯕꯤꯌꯨ",
		hint: "ꯗꯤꯋꯥꯂꯤꯒꯤꯗꯃꯛ ꯃꯗꯨ ꯁꯦꯃꯖꯤꯟꯕꯤꯌꯨ꯫ ꯅꯍꯥꯛꯀꯤ ꯌꯨꯝꯂꯣꯟꯅꯕꯁꯤꯡꯅꯥ ꯃꯈꯣꯌꯒꯤ ꯌꯨꯝ ꯍꯥꯟꯅꯅꯥ ꯁꯦꯃꯖꯤꯟꯂꯦ, ꯑꯃꯁꯨꯡ ꯃꯈꯣꯌꯒꯤ ꯏꯃꯨꯡ ꯃꯅꯨꯡꯁꯤꯡ ꯃꯄꯥꯟꯗꯥ ꯀꯨꯝꯍꯩ ꯄꯥꯡꯊꯣꯛꯂꯤ꯫",
	},
	modeMenu: {
		heading: "ꯅꯍꯥꯛ ꯀꯔꯝꯅ ꯄꯥꯡꯊꯣꯛꯀꯅꯤ?",
		freePlay: "ꯅꯤꯡꯇꯝꯕ ꯁꯥꯟꯅꯕ",
		freePlayAbout: "ꯅꯍꯥꯛꯀꯤ ꯌꯨꯝ ꯅꯍꯥꯛꯀꯤ ꯊꯧꯅꯥꯗ ꯁꯦꯃꯖꯤꯟꯕꯤꯌꯨ",
		greeting: "ꯅꯨꯡꯁꯤꯕꯥ ꯄꯥꯎ",
		greetingAbout: "ꯊꯥꯅꯕꯥ ꯚꯤꯗꯤꯑꯣ ꯄꯥꯎ ꯔꯦꯀꯣꯔꯗ ꯇꯧꯕꯤꯌꯨ",
	},
	// Recording a video greeting, picked from the menu, to send someone
	greeting: {
		heading: "ꯗꯤꯋꯥꯂꯤꯒꯤ ꯅꯨꯡꯁꯤꯕꯥ ꯄꯥꯎ ꯊꯥꯕꯤꯌꯨ",
		from: "ꯅꯍꯥꯛꯀꯤ ꯃꯤꯡ",
		to: "ꯀꯅꯥꯒꯤꯗꯃꯛ",
		hint: "{min} ꯗꯒꯤ {max} ꯆꯦꯀꯦꯟ ꯐꯥꯑꯣꯕꯥ ꯔꯦꯀꯣꯔꯗ ꯇꯧꯕꯤꯌꯨ",
		record: "ꯔꯦꯀꯣꯔꯗ",
		stop: "ꯂꯦꯞꯄꯤꯌꯨ",
		again: "ꯑꯃꯨꯛ ꯍꯟꯅꯥ ꯔꯦꯀꯣꯔꯗ ꯇꯧꯕꯤꯌꯨ",
		send: "ꯊꯥꯕꯤꯌꯨ",
		back: "ꯍꯟꯊꯔꯛꯄꯥ",
		noCamera: "ꯀꯦꯃꯦꯔꯥ ꯍꯥꯡꯗꯣꯛꯄꯥ ꯉꯃꯗꯦ꯫ ꯄꯥꯎ ꯔꯦꯀꯣꯔꯗ ꯇꯧꯅꯕꯥ ꯀꯦꯃꯦꯔꯥ ꯑꯃꯁꯨꯡ ꯃꯥꯏꯀ꯭ꯔꯣꯐꯣꯟ ꯌꯥꯕꯤꯌꯨ꯫",
		wish: "ꯍꯦꯄꯤ ꯗꯤꯋꯥꯂꯤ, {to}!",
		signed: "ꯅꯨꯡꯁꯤꯕꯒꯥ ꯂꯣꯌꯅꯅꯥ, {from}",
		shareText: "ꯍꯦꯄꯤ ꯗꯤꯋꯥꯂꯤ, {to}! {from}ꯗꯒꯤ ꯗꯤꯋꯥꯂꯤꯒꯤ ꯅꯨꯡꯁꯤꯕꯥ ꯄꯥꯎ, {url} ꯗꯥ ꯁꯥꯕꯥ",
	},
	// The settings panel, opened with the gear button in the top right corner
	settings: {
		open: "ꯁꯦꯇꯤꯡꯁ",
		close: "ꯊꯤꯡꯕꯤꯌꯨ",
		music: "ꯏꯁꯩ",
		musicVolume: "ꯏꯁꯩꯒꯤ ꯈꯣꯟꯖꯦꯜ",
		effects: "ꯈꯣꯟꯖꯦꯜ ꯏꯐꯦꯛꯇ",
		nextTrack: "ꯃꯊꯪꯒꯤ ꯏꯁꯩ",
		language: "ꯂꯣꯜ",
		// Also on the photosensitivity warning shown at the start
		reduceFlashing: "ꯃꯤꯟꯖꯤꯟ-ꯃꯤꯟꯖꯤꯟ ꯇꯧꯕ ꯍꯟꯊꯍꯅꯕꯤꯌꯨ",
		// The house picked at the start; tapping it starts the game again, to pick another
		house: "ꯅꯍꯥꯛꯀꯤ ꯌꯨꯝ",
	},
	tooltip: {
		hintButton: "ꯃꯊꯪꯗꯥ ꯀꯔꯤ ꯇꯧꯒꯗꯒꯦ",
		next: {
			addWickAndOil: "ꯃꯊꯪꯗꯥ: \"ꯊꯥꯎꯃꯩꯁꯤꯡ\" ꯕꯥꯔꯗꯒꯤ ꯕꯇꯤ ꯑꯃꯁꯨꯡ ꯊꯥꯎ ꯃꯁꯤꯒꯤ ꯃꯊꯛꯇꯥ ꯆꯤꯡꯕꯤꯌꯨ, ꯀꯅꯥꯃꯛ ꯑꯍꯥꯅꯕ ꯑꯣꯏꯔꯕꯁꯨ ꯌꯥꯏ",
			addWick: "ꯃꯊꯪꯗꯥ: \"ꯊꯥꯎꯃꯩꯁꯤꯡ\" ꯕꯥꯔꯗꯒꯤ ꯕꯇꯤ ꯃꯁꯤꯒꯤ ꯃꯊꯛꯇꯥ ꯆꯤꯡꯕꯤꯌꯨ",
			addOil: "ꯃꯊꯪꯗꯥ: \"ꯊꯥꯎꯃꯩꯁꯤꯡ\" ꯕꯥꯔꯗꯒꯤ ꯊꯥꯎ ꯃꯁꯤꯒꯤ ꯃꯊꯛꯇꯥ ꯆꯤꯡꯕꯤꯌꯨ",
			lightDiya: "ꯃꯊꯪꯗꯥ: \"ꯊꯥꯎꯃꯩꯁꯤꯡ\" ꯕꯥꯔꯗꯒꯤ ꯃꯦꯆ ꯆꯩ ꯃꯁꯤꯒꯤ ꯃꯊꯛꯇꯥ ꯆꯤꯡꯕꯤꯌꯨ, ꯑꯃꯁꯨꯡ ꯃꯩ ꯊꯥꯅꯕꯥ ꯃꯐꯝ ꯑꯗꯨꯗꯥ ꯐꯥꯗꯨꯅꯥ ꯊꯝꯕꯤꯌꯨ, ꯅꯠꯇ꯭ꯔꯒꯥ ꯃꯦꯆ ꯆꯩꯗꯥ ꯇꯦꯞ ꯇꯧꯕꯤꯌꯨ, ꯃꯗꯨꯒꯤ ꯃꯇꯨꯡꯗꯥ ꯃꯁꯤꯗꯥ",
			lightFirework: "ꯃꯊꯪꯗꯥ: \"ꯄꯇꯥꯀꯥꯁꯤꯡ\" ꯕꯥꯔꯗꯒꯤ ꯃꯦꯆ ꯆꯩ ꯃꯁꯤꯒꯤ ꯃꯊꯛꯇꯥ ꯆꯤꯡꯕꯤꯌꯨ, ꯑꯃꯁꯨꯡ ꯃꯩ ꯊꯥꯅꯕꯥ ꯃꯐꯝ ꯑꯗꯨꯗꯥ ꯐꯥꯗꯨꯅꯥ ꯊꯝꯕꯤꯌꯨ, ꯅꯠꯇ꯭ꯔꯒꯥ ꯃꯦꯆ ꯆꯩꯗꯥ ꯇꯦꯞ ꯇꯧꯕꯤꯌꯨ, ꯃꯗꯨꯒꯤ ꯃꯇꯨꯡꯗꯥ ꯃꯁꯤꯗꯥ",
			addPaper: "ꯃꯊꯪꯗꯥ: ꯀꯣꯏꯁꯤꯟꯅꯕꯥ \"ꯑꯇꯤꯌꯥ ꯊꯥꯎꯃꯩ ꯁꯦꯝꯕꯤꯌꯨ\" ꯕꯥꯔꯗꯒꯤ ꯆꯦ ꯃꯁꯤꯒꯤ ꯃꯊꯛꯇꯥ ꯆꯤꯡꯕꯤꯌꯨ, ꯅꯠꯇ꯭ꯔꯒꯥ ꯃꯁꯤꯗꯥ ꯇꯦꯞ ꯇꯧꯕꯤꯌꯨ, ꯃꯗꯨꯒꯤ ꯃꯇꯨꯡꯗꯥ ꯆꯦꯗꯥ",
			addTails: "ꯃꯊꯪꯗꯥ: \"ꯑꯇꯤꯌꯥ ꯊꯥꯎꯃꯩ ꯁꯦꯝꯕꯤꯌꯨ\" ꯕꯥꯔꯗꯒꯤ ꯂꯣꯡꯕ ꯃꯔꯤ ꯃꯁꯤꯒꯤ ꯃꯊꯛꯇꯥ ꯆꯤꯡꯕꯤꯌꯨ, ꯅꯠꯇ꯭ꯔꯒꯥ ꯃꯁꯤꯗꯥ ꯇꯦꯞ ꯇꯧꯕꯤꯌꯨ, ꯃꯗꯨꯒꯤ ꯃꯇꯨꯡꯗꯥ ꯂꯣꯡꯕ ꯃꯔꯤꯗꯥ",
			addBulb: "ꯃꯊꯪꯗꯥ: ꯃꯩ ꯊꯥꯅꯕꯥ \"ꯑꯇꯤꯌꯥ ꯊꯥꯎꯃꯩ ꯁꯦꯝꯕꯤꯌꯨ\" ꯕꯥꯔꯗꯒꯤ ꯕꯜꯕ ꯃꯁꯤꯒꯤ ꯃꯊꯛꯇꯥ ꯆꯤꯡꯕꯤꯌꯨ, ꯅꯠꯇ꯭ꯔꯒꯥ ꯃꯁꯤꯗꯥ ꯇꯦꯞ ꯇꯧꯕꯤꯌꯨ, ꯃꯗꯨꯒꯤ ꯃꯇꯨꯡꯗꯥ ꯕꯜꯕꯗꯥ",
		},
		diya: {
			name: "ꯊꯥꯎꯃꯩ",
			stack: "ꯊꯥꯎ ꯊꯥꯕ ꯃꯩꯔꯥ꯫ ꯑꯃꯥ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
			needsWickAndOil: "ꯕꯇꯤ ꯑꯃꯁꯨꯡ ꯊꯥꯎ ꯃꯊꯧ ꯇꯥꯏ",
			needsWick: "ꯕꯇꯤ ꯃꯊꯧ ꯇꯥꯏ",
			needsOil: "ꯊꯥꯎ ꯃꯊꯧ ꯇꯥꯏ",
			ready: "ꯃꯦꯆꯅꯥ ꯃꯩ ꯊꯥꯅꯕꯥ ꯁꯦꯝ ꯁꯥꯔꯦ",
			lit: "ꯃꯩ ꯆꯥꯛꯂꯦ",
			turn: "ꯀꯣꯏꯍꯟꯅꯕꯥ ꯇꯦꯞ ꯇꯧꯕꯤꯌꯨ",
		},
		wick: {
			name: "ꯕꯇꯤ",
			hint: "ꯊꯥꯎꯃꯩꯒꯤ ꯃꯊꯛꯇꯥ ꯆꯤꯡꯗꯨꯅꯥ ꯍꯥꯞꯄꯤꯌꯨ",
		},
		oil: {
			name: "ꯊꯥꯎ",
			hint: "ꯊꯥꯎꯃꯩꯒꯤ ꯃꯊꯛꯇꯥ ꯆꯤꯡꯗꯨꯅꯥ ꯊꯥꯜꯍꯟꯕꯤꯌꯨ",
		},
		matchstick: {
			name: "ꯃꯦꯆ ꯆꯩ",
			diyaHint: "ꯕꯇꯤ ꯑꯃꯁꯨꯡ ꯊꯥꯎ ꯂꯩꯕ ꯊꯥꯎꯃꯩꯒꯤ ꯃꯊꯛꯇꯥ ꯆꯤꯡꯕꯤꯌꯨ, ꯑꯃꯁꯨꯡ ꯃꯩ ꯊꯥꯅꯕꯥ ꯃꯐꯝ ꯑꯗꯨꯗꯥ ꯐꯥꯗꯨꯅꯥ ꯊꯝꯕꯤꯌꯨ, ꯅꯠꯇ꯭ꯔꯒꯥ ꯃꯁꯤꯗꯥ ꯇꯦꯞ ꯇꯧꯕꯤꯌꯨ, ꯃꯗꯨꯒꯤ ꯃꯇꯨꯡꯗꯥ ꯊꯥꯎꯃꯩꯗꯥ",
			fireworkHint: "ꯄꯇꯥꯀꯥ ꯑꯃꯒꯤ ꯃꯊꯛꯇꯥ ꯆꯤꯡꯕꯤꯌꯨ, ꯑꯃꯁꯨꯡ ꯃꯩ ꯊꯥꯅꯕꯥ ꯃꯐꯝ ꯑꯗꯨꯗꯥ ꯐꯥꯗꯨꯅꯥ ꯊꯝꯕꯤꯌꯨ, ꯅꯠꯇ꯭ꯔꯒꯥ ꯃꯁꯤꯗꯥ ꯇꯦꯞ ꯇꯧꯕꯤꯌꯨ, ꯃꯗꯨꯒꯤ ꯃꯇꯨꯡꯗꯥ ꯄꯇꯥꯀꯥꯗꯥ",
		},
		anar: {
			name: "ꯑꯅꯥꯔ",
			stack: "ꯐꯣꯋꯥꯔꯥ ꯃꯑꯣꯡꯒꯤ ꯄꯇꯥꯀꯥ꯫ ꯑꯃꯥ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
		},
		laddi: {
			name: "ꯂꯗꯤ",
			stack: "ꯄꯇꯥꯀꯥꯒꯤ ꯂꯗꯤ꯫ ꯑꯃꯥ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
		},
		chakri: {
			name: "ꯆꯀꯔꯤ",
			stack: "ꯂꯩꯃꯥꯏꯗꯥ ꯀꯣꯏꯕ ꯆꯀꯔꯤ꯫ ꯑꯃꯥ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
		},
		sutli: {
			name: "ꯁꯨꯇꯂꯤ ꯕꯣꯝ",
			stack: "ꯁꯨꯇꯂꯤꯅꯥ ꯀꯟꯅꯥ ꯀꯣꯏꯊꯣꯛꯂꯕ ꯄꯇꯥꯀꯥ꯫ ꯑꯃꯥ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
		},
		rocket: {
			name: "ꯔꯣꯀꯦꯠ",
			stack: "ꯆꯩꯗꯥ ꯊꯝꯕ ꯔꯣꯀꯦꯠ, ꯑꯍꯥꯡꯕ ꯕꯣꯇꯜ ꯑꯃꯗꯥ ꯂꯦꯞꯂꯤ꯫ ꯑꯃꯥ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
		},
		skyshot: {
			name: "ꯁ꯭ꯀꯥꯏ ꯁꯣꯠ",
			stack: "ꯑꯇꯤꯌꯥꯗꯥ ꯑꯋꯥꯡꯅꯥ ꯒꯣꯂꯥ ꯀꯥꯞꯊꯣꯛꯄ ꯄꯥꯏꯞ, ꯃꯐꯝ ꯑꯗꯨꯗꯥ ꯃꯁꯤ ꯀꯦꯛꯁꯤꯜꯂꯤ꯫ ꯑꯃꯥ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ",
		},
		kandil: {
			name: "ꯑꯇꯤꯌꯥ ꯊꯥꯎꯃꯩ",
			needsPaper: "ꯆꯦ ꯃꯊꯧ ꯇꯥꯏ",
			needsTails: "ꯂꯣꯡꯕ ꯃꯔꯤ ꯃꯊꯧ ꯇꯥꯏ",
			ready: "ꯕꯜꯕꯒꯤꯗꯃꯛ ꯁꯦꯝ ꯁꯥꯔꯦ",
			lit: "ꯃꯩ ꯆꯥꯛꯂꯦ",
			move: "ꯃꯪꯒꯣꯜꯗꯥ ꯅꯠꯔꯒꯥ ꯌꯨꯃꯗꯥ ꯍꯣꯡꯅꯕꯥ ꯆꯤꯡꯕꯤꯌꯨ, ꯅꯠꯔꯒꯥ ꯐ꯭ꯔꯦꯝ ꯍꯟꯗꯣꯛꯅꯕꯥ \"ꯑꯇꯤꯌꯥ ꯊꯥꯎꯃꯩ ꯁꯦꯝꯕꯤꯌꯨ\" ꯕꯥꯔꯗꯥ ꯆꯤꯡꯕꯤꯌꯨ",
			frame: {
				name: "ꯑꯇꯤꯌꯥ ꯊꯥꯎꯃꯩꯒꯤ ꯐ꯭ꯔꯦꯝ",
				stack: "ꯑꯇꯤꯌꯥ ꯊꯥꯎꯃꯩꯒꯤꯗꯃꯛ ꯋꯥꯒꯤ ꯐ꯭ꯔꯦꯝ꯫ ꯁꯦꯝꯅꯕꯥ ꯑꯃꯥ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯊꯝꯕꯤꯌꯨ, ꯅꯠꯔꯒꯥ ꯌꯥꯡꯅꯕꯥ ꯌꯨꯃꯗꯥ",
			},
			paper: {
				red: "ꯑꯉꯥꯡꯕ ꯆꯦ",
				orange: "ꯑꯣꯔꯦꯟꯖ ꯆꯦ",
				blue: "ꯕ꯭ꯂꯨ ꯆꯦ",
				mixed: "ꯃꯆꯨ ꯀꯌꯥꯒꯤ ꯆꯦ",
				hint: "ꯀꯣꯏꯁꯤꯟꯅꯕꯥ ꯑꯇꯤꯌꯥ ꯊꯥꯎꯃꯩꯒꯤ ꯐ꯭ꯔꯦꯃꯗꯥ ꯆꯤꯡꯕꯤꯌꯨ",
			},
			tails: {
				green: "ꯑꯁꯪꯕ ꯂꯣꯡꯕ ꯃꯔꯤ",
				red: "ꯑꯉꯥꯡꯕ ꯂꯣꯡꯕ ꯃꯔꯤ",
				gold: "ꯁꯅꯥ ꯃꯆꯨꯒꯤ ꯂꯣꯡꯕ ꯃꯔꯤ",
				mixed: "ꯃꯆꯨ ꯀꯌꯥꯒꯤ ꯂꯣꯡꯕ ꯃꯔꯤ",
				hint: "ꯆꯦ ꯀꯣꯏꯁꯤꯟꯂꯕ ꯑꯇꯤꯌꯥ ꯊꯥꯎꯃꯩꯗꯥ ꯆꯤꯡꯕꯤꯌꯨ, ꯃꯈꯥꯗꯥ ꯂꯣꯡꯂꯛꯀꯅꯤ",
			},
			bulb: {
				name: "ꯕꯜꯕ",
				hint: "ꯃꯩ ꯊꯥꯅꯕꯥ ꯆꯦ ꯑꯃꯁꯨꯡ ꯂꯣꯡꯕ ꯃꯔꯤ ꯂꯩꯕ ꯑꯇꯤꯌꯥ ꯊꯥꯎꯃꯩꯗꯥ ꯆꯤꯡꯕꯤꯌꯨ",
			},
		},
		noneLeft: "ꯑꯃꯠꯇꯥ ꯂꯦꯃꯗ꯭ꯔꯦ",
		move: "ꯍꯣꯡꯅꯕꯥ ꯆꯤꯡꯕꯤꯌꯨ, ꯅꯠꯔꯒꯥ ꯍꯟꯗꯣꯛꯅꯕꯥ ꯕꯥꯔꯗꯥ ꯆꯤꯡꯕꯤꯌꯨ",
		unlit: "ꯃꯦꯆ ꯆꯩꯅꯥ ꯃꯩ ꯊꯥꯕꯤꯌꯨ",
		spent: "ꯃꯩ ꯃꯨꯠꯂꯦ꯫ ꯂꯧꯊꯣꯛꯅꯕꯥ ꯃꯪꯒꯣꯜꯗꯥ ꯂꯩꯕꯥ ꯑꯃꯣꯠ ꯊꯥꯗꯣꯛꯐꯝꯗꯥ ꯆꯤꯡꯕꯤꯌꯨ",
		// The waste bin on the porch, for burnt-out fireworks
		bin: {
			name: "ꯑꯃꯣꯠ ꯊꯥꯗꯣꯛꯐꯝ",
			hint: "ꯃꯩ ꯃꯨꯠꯂꯕꯥ ꯄꯇꯥꯀꯥꯁꯤꯡ ꯂꯧꯊꯣꯛꯅꯕꯥ ꯃꯐꯝ ꯑꯁꯤꯗꯥ ꯆꯤꯡꯕꯤꯌꯨ",
		},
		lights: {
			name: "ꯃꯉꯥꯜ ꯃꯔꯤ",
			red: "ꯑꯉꯥꯡꯕ ꯃꯉꯥꯜ ꯃꯔꯤ",
			orange: "ꯑꯣꯔꯦꯟꯖ ꯃꯉꯥꯜ ꯃꯔꯤ",
			yellow: "ꯍꯪꯒꯝꯄꯥꯜ ꯃꯉꯥꯜ ꯃꯔꯤ",
			green: "ꯑꯁꯪꯕ ꯃꯉꯥꯜ ꯃꯔꯤ",
			blue: "ꯕ꯭ꯂꯨ ꯃꯉꯥꯜ ꯃꯔꯤ",
			white: "ꯑꯉꯧꯕ ꯃꯉꯥꯜ ꯃꯔꯤ",
			mixed: "ꯃꯆꯨ ꯀꯌꯥꯒꯤ ꯃꯉꯥꯜ ꯃꯔꯤ",
			hint: "ꯈꯟꯗꯨꯅꯥ, ꯌꯨꯃꯒꯤ ꯃꯐꯝ ꯑꯃꯗꯒꯤ ꯑꯇꯣꯞꯄ ꯃꯐꯝ ꯑꯃꯗꯥ ꯆꯤꯡꯗꯨꯅꯥ ꯃꯔꯤ ꯑꯗꯨ ꯌꯥꯡꯕꯤꯌꯨ",
			move: "ꯍꯣꯡꯅꯕꯥ ꯆꯤꯡꯕꯤꯌꯨ, ꯅꯠꯔꯒꯥ ꯂꯧꯊꯣꯛꯅꯕꯥ \"ꯌꯨꯝ ꯁꯦꯃꯖꯤꯟꯕꯤꯌꯨ\" ꯕꯥꯔꯗꯥ ꯆꯤꯡꯕꯤꯌꯨ",
		},
		rangoli: {
			// The first slot of the Draw Rangoli bar, which shows the design picked
			design: "ꯅꯍꯥꯛꯀꯤ ꯃꯁꯥꯒꯤ ꯗꯤꯖꯥꯏꯟ ꯁꯦꯝꯅꯕꯥ ꯇꯦꯞ ꯇꯧꯕꯤꯌꯨ, ꯃꯗꯨꯒꯤ ꯃꯇꯨꯡꯗꯥ ꯃꯗꯨ ꯊꯝꯅꯕꯥ ꯃꯪꯒꯣꯜꯒꯤ ꯂꯩꯃꯥꯏꯗꯥ ꯇꯦꯞ ꯇꯧꯕꯤꯌꯨ",
			clear: "ꯁꯦꯡꯗꯣꯛꯄꯤꯌꯨ",
			clearHint: "ꯂꯩꯃꯥꯏꯗꯒꯤ ꯔꯪꯒꯣꯂꯤ ꯄꯨꯝꯅꯃꯛ ꯃꯨꯠꯊꯠꯂꯤ",
		},
	},
} satisfies Translation

export default mni
