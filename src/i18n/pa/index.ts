import type {Translation} from "../i18n-types"

// Punjabi, in Gurmukhi
const pa = {
	title: "ਜਸ਼ਨ",
	diwaliTitle: "ਦੀਵਾਲੀ ਦਾ ਜਸ਼ਨ",
	loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…",
	festivals: {
		heading: "ਤੁਸੀਂ ਕੀ ਮਨਾ ਰਹੇ ਹੋ?",
		diwali: "ਦੀਵਾਲੀ",
		diwaliAbout: "ਦੀਵੇ ਜਗਾਓ, ਪਟਾਕੇ ਚਲਾਓ ਅਤੇ ਰੰਗੋਲੀ ਬਣਾਓ",
		christmas: "ਕ੍ਰਿਸਮਸ",
		christmasAbout: "ਰੁੱਖ ਲਗਾਓ, ਸਜਾਵਟੀ ਗੇਂਦਾਂ ਟੰਗੋ ਅਤੇ ਲਾਈਟਾਂ ਲਗਾਓ",
	},
	christmas: {
		decorations: "ਕ੍ਰਿਸਮਸ ਟ੍ਰੀ",
		tree: "ਕ੍ਰਿਸਮਸ ਟ੍ਰੀ",
		treeHint: "ਇਸ ਨੂੰ ਬਰਾਂਡੇ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
		star: "ਤਾਰਾ",
		starHint: "ਉੱਪਰ ਲਗਾਉਣ ਲਈ ਇਸ ਨੂੰ ਕਿਸੇ ਰੁੱਖ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
		bauble: "ਸਜਾਵਟੀ ਗੇਂਦ",
		baubleHint: "ਟੰਗਣ ਲਈ ਇਸ ਨੂੰ ਕਿਸੇ ਰੁੱਖ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
		treeLights: "ਰੁੱਖ ਦੀਆਂ ਲਾਈਟਾਂ",
		treeLightsHint: "ਰੁੱਖ ਨੂੰ ਜਗਮਗਾਉਣ ਲਈ ਇਨ੍ਹਾਂ ਨੂੰ ਉਸ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
		gift: "ਤੋਹਫ਼ਾ",
		giftHint: "ਇਸ ਨੂੰ ਬਰਾਂਡੇ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
		// The outdoor decorations, for the house and the porch in front of it
		outdoor: "ਬਾਹਰੀ ਸਜਾਵਟ",
		wreath: "ਕ੍ਰਿਸਮਸ ਹਾਰ",
		wreathHint: "ਇਸ ਨੂੰ ਆਪਣੇ ਦਰਵਾਜ਼ੇ ਜਾਂ ਘਰ ਦੀ ਕਿਸੇ ਕੰਧ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
		bells: "ਘੰਟੀਆਂ",
		bellsHint: "ਇਨ੍ਹਾਂ ਨੂੰ ਆਪਣੇ ਦਰਵਾਜ਼ੇ ਜਾਂ ਘਰ ਦੀ ਕਿਸੇ ਕੰਧ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
		santa: "ਸਾਂਤਾ ਕਲਾਜ਼",
		santaHint: "ਉਸ ਨੂੰ ਘਰ ਦੇ ਸਾਹਮਣੇ, ਆਪਣੇ ਬਰਾਂਡੇ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
		reindeer: "ਰੇਨਡੀਅਰ",
		reindeerHint: "ਇਸ ਨੂੰ ਘਰ ਦੇ ਸਾਹਮਣੇ, ਆਪਣੇ ਬਰਾਂਡੇ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
		sleigh: "ਬਰਫ਼-ਗੱਡੀ",
		sleighHint: "ਇਸ ਨੂੰ ਘਰ ਦੇ ਸਾਹਮਣੇ, ਆਪਣੇ ਬਰਾਂਡੇ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
		// A snowman, built a step at a time, a part from the bar at each
		snowman: "ਬਰਫ਼ ਦਾ ਪੁਤਲਾ ਬਣਾਓ",
		// A snowman put on the porch, as its tooltip names it
		snowmanName: "ਬਰਫ਼ ਦਾ ਪੁਤਲਾ",
		// Shown above the bar, with what to do at that step
		step: "{steps} ਵਿੱਚੋਂ ਕਦਮ {step}",
		// Said by a part that can't be taken yet, naming the part to put on first
		notYet: "ਹਾਲੇ ਨਹੀਂ: ਪਹਿਲਾਂ {part}",
		// Shown above the bar once a snowman's finished
		finished: "ਤੁਹਾਡਾ ਬਰਫ਼ ਦਾ ਪੁਤਲਾ ਤਿਆਰ ਹੈ! ਇੱਕ ਹੋਰ ਬਣਾਉਣ ਲਈ ਇੱਕ ਹੋਰ ਵੱਡਾ ਬਰਫ਼ ਦਾ ਗੋਲਾ ਬਰਾਂਡੇ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
		parts: {
			base: "ਵੱਡਾ ਬਰਫ਼ ਦਾ ਗੋਲਾ",
			baseHint: "ਬਰਫ਼ ਦਾ ਪੁਤਲਾ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਇਸ ਨੂੰ ਆਪਣੇ ਬਰਾਂਡੇ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
			middle: "ਬਰਫ਼ ਦਾ ਗੋਲਾ",
			middleHint: "ਉੱਪਰ ਖੜ੍ਹਾ ਕਰਨ ਲਈ ਇਸ ਨੂੰ ਵੱਡੇ ਬਰਫ਼ ਦੇ ਗੋਲੇ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
			head: "ਛੋਟਾ ਬਰਫ਼ ਦਾ ਗੋਲਾ",
			headHint: "ਸਿਰ ਲਈ ਇਸ ਨੂੰ ਬਰਫ਼ ਦੇ ਪੁਤਲੇ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
			eyes: "ਕੋਲੇ ਦੀਆਂ ਅੱਖਾਂ ਅਤੇ ਮੁਸਕਾਨ",
			eyesHint: "ਇਨ੍ਹਾਂ ਨੂੰ ਬਰਫ਼ ਦੇ ਪੁਤਲੇ ਦੇ ਸਿਰ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
			nose: "ਗਾਜਰ ਦਾ ਨੱਕ",
			noseHint: "ਇਸ ਨੂੰ ਬਰਫ਼ ਦੇ ਪੁਤਲੇ ਦੇ ਚਿਹਰੇ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
			buttons: "ਕੋਲੇ ਦੇ ਬਟਨ",
			buttonsHint: "ਇਨ੍ਹਾਂ ਨੂੰ ਬਰਫ਼ ਦੇ ਪੁਤਲੇ ਦੇ ਅਗਲੇ ਪਾਸੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
			arms: "ਟਾਹਣੀਆਂ ਦੀਆਂ ਬਾਹਾਂ",
			armsHint: "ਇਨ੍ਹਾਂ ਨੂੰ ਬਰਫ਼ ਦੇ ਪੁਤਲੇ ਦੇ ਪਾਸਿਆਂ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
			scarf: "ਮਫ਼ਲਰ",
			scarfHint: "ਇਸ ਨੂੰ ਬਰਫ਼ ਦੇ ਪੁਤਲੇ ਦੀ ਗਰਦਨ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
			hat: "ਟੋਪੀ",
			hatHint: "ਇਸ ਨੂੰ ਬਰਫ਼ ਦੇ ਪੁਤਲੇ ਦੇ ਸਿਰ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
		},
		// A Christmas crib, the nativity in its stable, put together a step at a time, a
		// figure from the bar at each
		crib: "ਕ੍ਰਿਸਮਸ ਦੀ ਝਾਕੀ ਬਣਾਓ",
		// A crib put on the porch, as its tooltip names it
		cribName: "ਕ੍ਰਿਸਮਸ ਦੀ ਝਾਕੀ",
		// Shown above the bar at the first step, and at every one after it
		cribStart: "ਝਾਕੀ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਇਸ ਨੂੰ ਆਪਣੇ ਬਰਾਂਡੇ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
		cribPlace: "ਇਸ ਨੂੰ ਝਾਕੀ ਵਿੱਚ ਖਿੱਚ ਕੇ ਲਿਆਓ",
		// Shown above the bar once a crib's finished
		cribFinished: "ਤੁਹਾਡੀ ਝਾਕੀ ਤਿਆਰ ਹੈ! ਇੱਕ ਹੋਰ ਬਣਾਉਣ ਲਈ ਇੱਕ ਹੋਰ ਤਬੇਲਾ ਬਰਾਂਡੇ 'ਤੇ ਖਿੱਚ ਕੇ ਲਿਆਓ",
		// The crib's parts, in the order they're put in
		cribParts: {
			stable: "ਤਬੇਲਾ",
			manger: "ਖੁਰਲੀ",
			baby: "ਬਾਲ ਯਿਸੂ",
			mary: "ਮਰਿਯਮ",
			joseph: "ਯੂਸੁਫ਼",
			animals: "ਬਲਦ ਅਤੇ ਖੋਤਾ",
			shepherd: "ਆਜੜੀ ਅਤੇ ਲੇਲਾ",
			kings: "ਤਿੰਨ ਰਾਜੇ",
			angel: "ਫ਼ਰਿਸ਼ਤਾ",
			star: "ਬੈਤਲਹਮ ਦਾ ਤਾਰਾ",
		},
		housePickerHint: "ਇਸ ਨੂੰ ਕ੍ਰਿਸਮਸ ਲਈ ਸਜਾਓ। ਤੁਹਾਡੇ ਗੁਆਂਢੀ ਆਪਣੇ ਰੁੱਖ ਅਤੇ ਲਾਈਟਾਂ ਪਹਿਲਾਂ ਹੀ ਲਗਾ ਚੁੱਕੇ ਹਨ, ਅਤੇ ਬਰਫ਼ ਪੈ ਰਹੀ ਹੈ।",
	},
	tools: {
		diyas: "ਦੀਵੇ",
		fireworks: "ਪਟਾਕੇ",
		kandil: "ਕੰਦੀਲ ਬਣਾਓ",
		decorate: "ਘਰ ਸਜਾਓ",
		rangoli: "ਰੰਗੋਲੀ ਬਣਾਓ",
	},
	houses: {
		deepaNiwas: "ਦੀਪਾ ਨਿਵਾਸ",
		lakshmiSadan: "ਲਕਸ਼ਮੀ ਸਦਨ",
		thulasiMana: "ਤੁਲਸੀ ਮਨਾ",
		saiKrupa: "ਸਾਈ ਕ੍ਰਿਪਾ",
		ganeshKunj: "ਗਣੇਸ਼ ਕੁੰਜ",
		anandVilla: "ਆਨੰਦ ਵਿਲਾ",
	},
	zoom: {
		in: "ਜ਼ੂਮ ਇਨ",
		out: "ਜ਼ੂਮ ਆਊਟ",
	},
	hud: {
		hide: "ਪੱਟੀ ਲੁਕਾਓ",
		show: "ਪੱਟੀ ਦਿਖਾਓ",
	},
	screenshot: {
		take: "ਸਾਂਝੀ ਕਰਨ ਲਈ ਫ਼ੋਟੋ ਖਿੱਚੋ",
		shareText: "ਮੇਰਾ ਦੀਵਾਲੀ ਦਾ ਜਸ਼ਨ, {url} ਉੱਤੇ",
	},
	splashWarning: {
		heading: "ਚੇਤਾਵਨੀ",
		message: "ਇਸ ਐਪ ਵਿੱਚ ਚਮਕਦੀਆਂ ਅਤੇ ਟਿਮਟਿਮਾਉਂਦੀਆਂ ਰੋਸ਼ਨੀਆਂ ਹਨ, ਜਿਨ੍ਹਾਂ ਨਾਲ ਫ਼ੋਟੋਸੈਂਸਿਟਿਵ ਮਿਰਗੀ ਵਾਲੇ ਲੋਕਾਂ ਨੂੰ ਦੌਰੇ ਪੈ ਸਕਦੇ ਹਨ। ਜੇ ਤੁਹਾਨੂੰ ਮਿਰਗੀ ਹੈ ਜਾਂ ਪਹਿਲਾਂ ਕਦੇ ਦੌਰੇ ਪਏ ਹਨ, ਤਾਂ ਇਸ ਨੂੰ ਵਰਤਦੇ ਸਮੇਂ ਧਿਆਨ ਰੱਖੋ, ਅਤੇ ਤਬੀਅਤ ਠੀਕ ਨਾ ਲੱਗੇ ਤਾਂ ਤੁਰੰਤ ਬੰਦ ਕਰ ਦਿਓ।",
	},
	soundSplash: {
		heading: "ਸਟੀਰੀਓ ਸਾਊਂਡ ਵਰਤੋ",
		message: "ਵਧੀਆ ਤਜਰਬੇ ਲਈ ਹੈੱਡਫ਼ੋਨ ਜਾਂ ਸਟੀਰੀਓ ਸਾਊਂਡ ਸਿਸਟਮ ਵਰਤੋ। ਹਰ ਆਵਾਜ਼ ਉੱਥੋਂ ਹੀ ਸੁਣਾਈ ਦਿੰਦੀ ਹੈ ਜਿੱਥੋਂ ਉਹ ਆਉਂਦੀ ਹੈ, ਤੁਹਾਡੇ ਖੱਬੇ ਜਾਂ ਸੱਜੇ ਪਾਸਿਓਂ।",
	},
	portraitWarning: {
		heading: "ਪੋਰਟਰੇਟ ਮੋਡ ਨਹੀਂ ਚੱਲਦਾ",
		message: "ਇਹ ਐਪ ਪੋਰਟਰੇਟ ਮੋਡ ਵਿੱਚ ਨਹੀਂ ਦਿਖਾਈ ਜਾ ਸਕਦੀ। ਅੱਗੇ ਵਧਣ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਡਿਵਾਈਸ ਘੁਮਾ ਕੇ ਲੈਂਡਸਕੇਪ ਮੋਡ ਵਿੱਚ ਕਰੋ।",
	},
	footer: {
		credit: "{author} ਨੇ {love} ਨਾਲ ਬਣਾਇਆ",
		love: "ਪਿਆਰ",
		privacy: "ਪਰਦੇਦਾਰੀ",
	},
	audio: {
		mute: "ਸੰਗੀਤ ਬੰਦ ਕਰੋ",
		unmute: "ਸੰਗੀਤ ਚਾਲੂ ਕਰੋ",
		volume: "ਆਵਾਜ਼",
	},
	// A guided first run, a step at a time, shown on the first visit and from the settings
	tour: {
		diya: "ਪੱਟੀ ਤੋਂ ਇੱਕ ਦੀਵਾ ਖਿੱਚ ਕੇ ਬਰਾਂਡੇ ਵਿੱਚ ਰੱਖੋ",
		lightDiya: "ਹੁਣ ਬੱਤੀ ਅਤੇ ਤੇਲ ਇਸ ਉੱਤੇ ਖਿੱਚੋ, ਫਿਰ ਮਾਚਿਸ ਦੀ ਤੀਲੀ ਨਾਲ ਇਸਨੂੰ ਬਾਲੋ",
		pickFireworks: "ਖੱਬੇ ਪਾਸਿਓਂ ਪਟਾਕੇ ਚੁਣੋ",
		firework: "ਇੱਕ ਅਨਾਰ ਖਿੱਚ ਕੇ ਬਰਾਂਡੇ ਵਿੱਚ ਰੱਖੋ, ਫਿਰ ਮਾਚਿਸ ਦੀ ਤੀਲੀ ਨਾਲ ਇਸਨੂੰ ਚਲਾਓ",
		more: "ਇਨ੍ਹਾਂ ਨਾਲ ਆਕਾਸ਼ ਕੰਦੀਲ ਬਣਾਓ, ਲਾਈਟਾਂ ਦੀ ਲੜੀ ਟੰਗੋ ਅਤੇ ਰੰਗੋਲੀ ਬਣਾਓ। ਦੀਵਾਲੀ ਦੀਆਂ ਵਧਾਈਆਂ!",
		skip: "ਛੱਡੋ",
		done: "ਹੋ ਗਿਆ",
		// In the settings, to go through it again
		title: "ਮਾਰਗਦਰਸ਼ਨ",
		replay: "ਫਿਰ ਦਿਖਾਓ",
	},
	// Rating the app in its store, in the Android app only: a row in the settings, and now
	// and then, after something's been made, a card asking
	rating: {
		title: "ਐਪ ਨੂੰ ਰੇਟਿੰਗ ਦਿਓ",
		rate: "ਰੇਟਿੰਗ ਦਿਓ",
		ask: "ਦੀਵਾਲੀ ਦਾ ਜਸ਼ਨ ਪਸੰਦ ਆ ਰਿਹਾ ਹੈ? ਰੇਟਿੰਗ ਦਿਓ, ਤਾਂ ਜੋ ਹੋਰ ਲੋਕ ਵੀ ਇਸਨੂੰ ਲੱਭ ਸਕਣ",
		later: "ਹੁਣ ਨਹੀਂ",
		never: "ਮੁੜ ਨਾ ਪੁੱਛੋ",
	},
	// Shown at the start, the first time, to pick the house to decorate
	housePicker: {
		heading: "ਆਪਣਾ ਘਰ ਚੁਣੋ",
		hint: "ਇਸ ਨੂੰ ਦੀਵਾਲੀ ਲਈ ਸਜਾਓ। ਤੁਹਾਡੇ ਗੁਆਂਢੀ ਆਪਣੇ ਘਰ ਪਹਿਲਾਂ ਹੀ ਸਜਾ ਚੁੱਕੇ ਹਨ, ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਪਰਿਵਾਰ ਬਾਹਰ ਜਸ਼ਨ ਮਨਾ ਰਹੇ ਹਨ।",
	},
	modeMenu: {
		heading: "ਤੁਸੀਂ ਕਿਵੇਂ ਮਨਾਓਗੇ?",
		freePlay: "ਖੁੱਲ੍ਹੀ ਖੇਡ",
		freePlayAbout: "ਆਪਣੇ ਘਰ ਨੂੰ ਆਪਣੀ ਰਫ਼ਤਾਰ ਨਾਲ ਸਜਾਓ",
		greeting: "ਵਧਾਈ",
		greetingAbout: "ਭੇਜਣ ਲਈ ਵੀਡੀਓ ਵਧਾਈ ਰਿਕਾਰਡ ਕਰੋ",
	},
	// Recording a video greeting, picked from the menu, to send someone
	greeting: {
		heading: "ਦੀਵਾਲੀ ਦੀ ਵਧਾਈ ਭੇਜੋ",
		from: "ਤੁਹਾਡਾ ਨਾਮ",
		to: "ਕਿਸ ਲਈ",
		hint: "{min} ਤੋਂ {max} ਸਕਿੰਟ ਰਿਕਾਰਡ ਕਰੋ",
		record: "ਰਿਕਾਰਡ ਕਰੋ",
		stop: "ਰੋਕੋ",
		again: "ਫਿਰ ਰਿਕਾਰਡ ਕਰੋ",
		send: "ਭੇਜੋ",
		back: "ਵਾਪਸ",
		noCamera: "ਕੈਮਰਾ ਨਹੀਂ ਖੁੱਲ੍ਹ ਸਕਿਆ। ਵਧਾਈ ਰਿਕਾਰਡ ਕਰਨ ਲਈ ਕੈਮਰੇ ਅਤੇ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ।",
		wish: "ਦੀਵਾਲੀ ਦੀਆਂ ਵਧਾਈਆਂ, {to}!",
		signed: "ਬਹੁਤ ਪਿਆਰ ਨਾਲ, {from}",
		shareText: "ਦੀਵਾਲੀ ਦੀਆਂ ਵਧਾਈਆਂ, {to}! {from} ਵੱਲੋਂ ਦੀਵਾਲੀ ਦੀ ਵਧਾਈ, {url} ਉੱਤੇ ਬਣਾਈ",
	},
	// The settings panel, opened with the gear button in the top right corner
	settings: {
		open: "ਸੈਟਿੰਗਾਂ",
		close: "ਬੰਦ ਕਰੋ",
		music: "ਸੰਗੀਤ",
		musicVolume: "ਸੰਗੀਤ ਦੀ ਆਵਾਜ਼",
		effects: "ਸਾਊਂਡ ਇਫੈਕਟ",
		nextTrack: "ਅਗਲਾ ਗੀਤ",
		language: "ਭਾਸ਼ਾ",
		// Also on the photosensitivity warning shown at the start
		reduceFlashing: "ਚਮਕ ਘਟਾਓ",
		// The house picked at the start; tapping it starts the game again, to pick another
		house: "ਤੁਹਾਡਾ ਘਰ",
	},
	tooltip: {
		hintButton: "ਅੱਗੇ ਕੀ ਕਰਨਾ ਹੈ",
		next: {
			addWickAndOil: "ਅੱਗੇ: \"ਦੀਵੇ\" ਪੱਟੀ ਤੋਂ ਬੱਤੀ ਅਤੇ ਤੇਲ ਇਸ ਉੱਤੇ ਖਿੱਚੋ, ਕਿਸੇ ਵੀ ਕ੍ਰਮ ਵਿੱਚ",
			addWick: "ਅੱਗੇ: \"ਦੀਵੇ\" ਪੱਟੀ ਤੋਂ ਬੱਤੀ ਇਸ ਉੱਤੇ ਖਿੱਚੋ",
			addOil: "ਅੱਗੇ: \"ਦੀਵੇ\" ਪੱਟੀ ਤੋਂ ਤੇਲ ਇਸ ਉੱਤੇ ਖਿੱਚੋ",
			lightDiya: "ਅੱਗੇ: ਬਾਲਣ ਲਈ \"ਦੀਵੇ\" ਪੱਟੀ ਤੋਂ ਮਾਚਿਸ ਦੀ ਤੀਲੀ ਇਸ ਉੱਤੇ ਖਿੱਚ ਕੇ ਉੱਥੇ ਹੀ ਫੜੀ ਰੱਖੋ, ਜਾਂ ਮਾਚਿਸ ਦੀ ਤੀਲੀ ਉੱਤੇ ਟੈਪ ਕਰੋ, ਫਿਰ ਇਸ ਉੱਤੇ",
			lightFirework: "ਅੱਗੇ: ਚਲਾਉਣ ਲਈ \"ਪਟਾਕੇ\" ਪੱਟੀ ਤੋਂ ਮਾਚਿਸ ਦੀ ਤੀਲੀ ਇਸ ਉੱਤੇ ਖਿੱਚ ਕੇ ਉੱਥੇ ਹੀ ਫੜੀ ਰੱਖੋ, ਜਾਂ ਮਾਚਿਸ ਦੀ ਤੀਲੀ ਉੱਤੇ ਟੈਪ ਕਰੋ, ਫਿਰ ਇਸ ਉੱਤੇ",
			addPaper: "ਅੱਗੇ: ਲਪੇਟਣ ਲਈ \"ਕੰਦੀਲ ਬਣਾਓ\" ਪੱਟੀ ਤੋਂ ਕਾਗ਼ਜ਼ ਇਸ ਉੱਤੇ ਖਿੱਚੋ, ਜਾਂ ਇਸ ਉੱਤੇ ਟੈਪ ਕਰੋ, ਫਿਰ ਕਾਗ਼ਜ਼ ਉੱਤੇ",
			addTails: "ਅੱਗੇ: \"ਕੰਦੀਲ ਬਣਾਓ\" ਪੱਟੀ ਤੋਂ ਲਟਕਣਾਂ ਇਸ ਉੱਤੇ ਖਿੱਚੋ, ਜਾਂ ਇਸ ਉੱਤੇ ਟੈਪ ਕਰੋ, ਫਿਰ ਲਟਕਣਾਂ ਉੱਤੇ",
			addBulb: "ਅੱਗੇ: ਜਗਾਉਣ ਲਈ \"ਕੰਦੀਲ ਬਣਾਓ\" ਪੱਟੀ ਤੋਂ ਬੱਲਬ ਇਸ ਉੱਤੇ ਖਿੱਚੋ, ਜਾਂ ਇਸ ਉੱਤੇ ਟੈਪ ਕਰੋ, ਫਿਰ ਬੱਲਬ ਉੱਤੇ",
		},
		diya: {
			name: "ਦੀਵਾ",
			stack: "ਤੇਲ ਵਾਲਾ ਦੀਵਾ। ਇੱਕ ਖਿੱਚ ਕੇ ਬਰਾਂਡੇ ਵਿੱਚ ਰੱਖੋ",
			needsWickAndOil: "ਬੱਤੀ ਅਤੇ ਤੇਲ ਚਾਹੀਦਾ ਹੈ",
			needsWick: "ਬੱਤੀ ਚਾਹੀਦੀ ਹੈ",
			needsOil: "ਤੇਲ ਚਾਹੀਦਾ ਹੈ",
			ready: "ਤੀਲੀ ਨਾਲ ਬਾਲਣ ਲਈ ਤਿਆਰ",
			lit: "ਬਲ ਰਿਹਾ ਹੈ",
			turn: "ਘੁਮਾਉਣ ਲਈ ਟੈਪ ਕਰੋ",
		},
		wick: {
			name: "ਬੱਤੀ",
			hint: "ਦੀਵੇ ਉੱਤੇ ਖਿੱਚ ਕੇ ਉਸ ਵਿੱਚ ਪਾਓ",
		},
		oil: {
			name: "ਤੇਲ",
			hint: "ਦੀਵੇ ਉੱਤੇ ਖਿੱਚ ਕੇ ਉਸ ਨੂੰ ਭਰੋ",
		},
		matchstick: {
			name: "ਮਾਚਿਸ ਦੀ ਤੀਲੀ",
			diyaHint: "ਬਾਲਣ ਲਈ ਬੱਤੀ ਅਤੇ ਤੇਲ ਵਾਲੇ ਦੀਵੇ ਉੱਤੇ ਖਿੱਚ ਕੇ ਉੱਥੇ ਹੀ ਫੜੀ ਰੱਖੋ, ਜਾਂ ਇਸ ਉੱਤੇ ਟੈਪ ਕਰੋ, ਫਿਰ ਦੀਵੇ ਉੱਤੇ",
			fireworkHint: "ਚਲਾਉਣ ਲਈ ਕਿਸੇ ਪਟਾਕੇ ਉੱਤੇ ਖਿੱਚ ਕੇ ਉੱਥੇ ਹੀ ਫੜੀ ਰੱਖੋ, ਜਾਂ ਇਸ ਉੱਤੇ ਟੈਪ ਕਰੋ, ਫਿਰ ਪਟਾਕੇ ਉੱਤੇ",
		},
		anar: {
			name: "ਅਨਾਰ",
			stack: "ਫੁਹਾਰੇ ਵਰਗਾ ਪਟਾਕਾ। ਇੱਕ ਖਿੱਚ ਕੇ ਬਰਾਂਡੇ ਵਿੱਚ ਰੱਖੋ",
		},
		laddi: {
			name: "ਲੜੀ",
			stack: "ਪਟਾਕਿਆਂ ਦੀ ਲੜੀ। ਇੱਕ ਖਿੱਚ ਕੇ ਬਰਾਂਡੇ ਵਿੱਚ ਰੱਖੋ",
		},
		chakri: {
			name: "ਚੱਕਰੀ",
			stack: "ਜ਼ਮੀਨ ਉੱਤੇ ਘੁੰਮਣ ਵਾਲੀ ਚੱਕਰੀ। ਇੱਕ ਖਿੱਚ ਕੇ ਬਰਾਂਡੇ ਵਿੱਚ ਰੱਖੋ",
		},
		sutli: {
			name: "ਸੁਤਲੀ ਬੰਬ",
			stack: "ਸੁਤਲੀ ਵਿੱਚ ਕੱਸ ਕੇ ਲਪੇਟਿਆ ਪਟਾਕਾ। ਇੱਕ ਖਿੱਚ ਕੇ ਬਰਾਂਡੇ ਵਿੱਚ ਰੱਖੋ",
		},
		rocket: {
			name: "ਰਾਕੇਟ",
			stack: "ਡੰਡੀ ਵਾਲਾ ਰਾਕੇਟ, ਖ਼ਾਲੀ ਬੋਤਲ ਵਿੱਚ ਖੜ੍ਹਾ। ਇੱਕ ਖਿੱਚ ਕੇ ਬਰਾਂਡੇ ਵਿੱਚ ਰੱਖੋ",
		},
		skyshot: {
			name: "ਸਕਾਈ ਸ਼ਾਟ",
			stack: "ਅਸਮਾਨ ਵਿੱਚ ਉੱਚਾ ਗੋਲਾ ਦਾਗਣ ਵਾਲੀ ਨਲੀ, ਜਿੱਥੇ ਉਹ ਫਟਦਾ ਹੈ। ਇੱਕ ਖਿੱਚ ਕੇ ਬਰਾਂਡੇ ਵਿੱਚ ਰੱਖੋ",
		},
		kandil: {
			name: "ਆਕਾਸ਼ ਕੰਦੀਲ",
			needsPaper: "ਕਾਗ਼ਜ਼ ਚਾਹੀਦਾ ਹੈ",
			needsTails: "ਲਟਕਣਾਂ ਚਾਹੀਦੀਆਂ ਹਨ",
			ready: "ਬੱਲਬ ਲਈ ਤਿਆਰ",
			lit: "ਜਗ ਰਹੀ ਹੈ",
			move: "ਬਰਾਂਡੇ ਜਾਂ ਘਰ ਉੱਤੇ ਲਿਜਾਣ ਲਈ ਖਿੱਚੋ, ਜਾਂ ਢਾਂਚਾ ਵਾਪਸ ਰੱਖਣ ਲਈ \"ਕੰਦੀਲ ਬਣਾਓ\" ਪੱਟੀ ਉੱਤੇ ਖਿੱਚੋ",
			frame: {
				name: "ਕੰਦੀਲ ਦਾ ਢਾਂਚਾ",
				stack: "ਆਕਾਸ਼ ਕੰਦੀਲ ਲਈ ਬਾਂਸ ਦਾ ਢਾਂਚਾ। ਬਣਾਉਣ ਲਈ ਇੱਕ ਖਿੱਚ ਕੇ ਬਰਾਂਡੇ ਵਿੱਚ ਰੱਖੋ, ਜਾਂ ਟੰਗਣ ਲਈ ਘਰ ਉੱਤੇ",
			},
			paper: {
				red: "ਲਾਲ ਕਾਗ਼ਜ਼",
				orange: "ਸੰਤਰੀ ਕਾਗ਼ਜ਼",
				blue: "ਨੀਲਾ ਕਾਗ਼ਜ਼",
				mixed: "ਰੰਗ-ਬਿਰੰਗਾ ਕਾਗ਼ਜ਼",
				hint: "ਲਪੇਟਣ ਲਈ ਕੰਦੀਲ ਦੇ ਢਾਂਚੇ ਉੱਤੇ ਖਿੱਚੋ",
			},
			tails: {
				green: "ਹਰੀਆਂ ਲਟਕਣਾਂ",
				red: "ਲਾਲ ਲਟਕਣਾਂ",
				gold: "ਸੁਨਹਿਰੀ ਲਟਕਣਾਂ",
				mixed: "ਰੰਗ-ਬਿਰੰਗੀਆਂ ਲਟਕਣਾਂ",
				hint: "ਕਾਗ਼ਜ਼ ਲਪੇਟੀ ਕੰਦੀਲ ਉੱਤੇ ਖਿੱਚੋ, ਤਾਂ ਜੋ ਉਹ ਇਸਦੇ ਹੇਠਾਂ ਲਟਕਣ",
			},
			bulb: {
				name: "ਬੱਲਬ",
				hint: "ਜਗਾਉਣ ਲਈ ਕਾਗ਼ਜ਼ ਅਤੇ ਲਟਕਣਾਂ ਵਾਲੀ ਕੰਦੀਲ ਉੱਤੇ ਖਿੱਚੋ",
			},
		},
		noneLeft: "ਇੱਕ ਵੀ ਨਹੀਂ ਬਚਿਆ",
		move: "ਹਿਲਾਉਣ ਲਈ ਖਿੱਚੋ, ਜਾਂ ਵਾਪਸ ਰੱਖਣ ਲਈ ਪੱਟੀ ਉੱਤੇ ਖਿੱਚੋ",
		unlit: "ਤੀਲੀ ਨਾਲ ਬਾਲੋ",
		spent: "ਬੁਝ ਗਿਆ। ਹਟਾਉਣ ਲਈ ਬਰਾਂਡੇ ਦੇ ਕੂੜੇਦਾਨ ਵਿੱਚ ਖਿੱਚੋ",
		// The waste bin on the porch, for burnt-out fireworks
		bin: {
			name: "ਕੂੜੇਦਾਨ",
			hint: "ਬੁਝੇ ਹੋਏ ਪਟਾਕੇ ਹਟਾਉਣ ਲਈ ਇੱਥੇ ਖਿੱਚੋ",
		},
		lights: {
			name: "ਲਾਈਟਾਂ ਦੀ ਲੜੀ",
			red: "ਲਾਲ ਲਾਈਟਾਂ",
			orange: "ਸੰਤਰੀ ਲਾਈਟਾਂ",
			yellow: "ਪੀਲੀਆਂ ਲਾਈਟਾਂ",
			green: "ਹਰੀਆਂ ਲਾਈਟਾਂ",
			blue: "ਨੀਲੀਆਂ ਲਾਈਟਾਂ",
			white: "ਚਿੱਟੀਆਂ ਲਾਈਟਾਂ",
			mixed: "ਰੰਗ-ਬਿਰੰਗੀਆਂ ਲਾਈਟਾਂ",
			hint: "ਚੁਣੋ, ਫਿਰ ਘਰ ਉੱਤੇ ਇੱਕ ਥਾਂ ਤੋਂ ਦੂਜੀ ਥਾਂ ਤੱਕ ਖਿੱਚ ਕੇ ਲੜੀ ਟੰਗੋ",
			move: "ਹਿਲਾਉਣ ਲਈ ਖਿੱਚੋ, ਜਾਂ ਉਤਾਰਨ ਲਈ \"ਘਰ ਸਜਾਓ\" ਪੱਟੀ ਉੱਤੇ ਖਿੱਚੋ",
		},
		rangoli: {
			// The first slot of the Draw Rangoli bar, which shows the design picked
			design: "ਆਪਣਾ ਡਿਜ਼ਾਈਨ ਬਣਾਉਣ ਲਈ ਟੈਪ ਕਰੋ, ਫਿਰ ਇਸਨੂੰ ਰੱਖਣ ਲਈ ਬਰਾਂਡੇ ਦੇ ਫ਼ਰਸ਼ ਉੱਤੇ ਟੈਪ ਕਰੋ",
			clear: "ਸਾਫ਼ ਕਰੋ",
			clearHint: "ਫ਼ਰਸ਼ ਤੋਂ ਸਾਰੀ ਰੰਗੋਲੀ ਮਿਟਾ ਦਿੰਦਾ ਹੈ",
		},
	},
} satisfies Translation

export default pa
