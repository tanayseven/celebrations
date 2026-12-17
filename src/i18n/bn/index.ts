import type {Translation} from "../i18n-types"

// Bengali, in Bengali script
const bn = {
	title: "উৎসব",
	diwaliTitle: "দীপাবলি উৎসব",
	loading: "লোড হচ্ছে…",
	festivals: {
		heading: "আপনি কী উদযাপন করছেন?",
		diwali: "দীপাবলি",
		diwaliAbout: "প্রদীপ জ্বালান, বাজি পোড়ান আর রঙ্গোলি আঁকুন",
		christmas: "বড়দিন",
		christmasAbout: "গাছ সাজান, বল ঝোলান আর আলো লাগান",
	},
	christmas: {
		decorations: "ক্রিসমাস ট্রি",
		tree: "ক্রিসমাস ট্রি",
		treeHint: "এটি টেনে বারান্দায় আনুন",
		star: "তারা",
		starHint: "ওপরে বসাতে এটি টেনে একটা গাছে আনুন",
		bauble: "সাজানোর বল",
		baubleHint: "ঝোলাতে এটি টেনে একটা গাছে আনুন",
		treeLights: "গাছের আলো",
		treeLightsHint: "গাছ আলোয় সাজাতে এগুলি টেনে একটা গাছে আনুন",
		gift: "উপহার",
		giftHint: "এটি টেনে বারান্দায় আনুন",
		// The outdoor decorations, for the house and the porch in front of it
		outdoor: "বাইরের সাজসজ্জা",
		wreath: "ক্রিসমাস মালা",
		wreathHint: "এটি টেনে আপনার দরজায় বা বাড়ির কোনো দেয়ালে আনুন",
		bells: "ঘণ্টা",
		bellsHint: "এগুলি টেনে আপনার দরজায় বা বাড়ির কোনো দেয়ালে আনুন",
		santa: "সান্তা ক্লজ",
		santaHint: "তাঁকে টেনে বাড়ির সামনে, আপনার বারান্দায় আনুন",
		reindeer: "বলগা হরিণ",
		reindeerHint: "এটি টেনে বাড়ির সামনে, আপনার বারান্দায় আনুন",
		sleigh: "স্লেজ গাড়ি",
		sleighHint: "এটি টেনে বাড়ির সামনে, আপনার বারান্দায় আনুন",
		// A snowman, built a step at a time, a part from the bar at each
		snowman: "স্নোম্যান বানান",
		// A snowman put on the porch, as its tooltip names it
		snowmanName: "স্নোম্যান",
		// Shown above the bar, with what to do at that step
		step: "ধাপ {step} / {steps}",
		// Said by a part that can't be taken yet, naming the part to put on first
		notYet: "এখনও নয়: আগে {part}",
		// Shown above the bar once a snowman's finished
		finished: "আপনার স্নোম্যান তৈরি! আরেকটা বানাতে আরেকটা বড় বরফের বল টেনে বারান্দায় আনুন",
		parts: {
			base: "বড় বরফের বল",
			baseHint: "স্নোম্যান শুরু করতে এটি টেনে আপনার বারান্দায় আনুন",
			middle: "বরফের বল",
			middleHint: "এটি টেনে বড় বরফের বলের ওপরে বসান",
			head: "ছোট বরফের বল",
			headHint: "মাথার জন্য এটি টেনে স্নোম্যানের ওপর আনুন",
			eyes: "কয়লার চোখ আর হাসি",
			eyesHint: "এগুলি টেনে স্নোম্যানের মাথায় আনুন",
			nose: "গাজরের নাক",
			noseHint: "এটি টেনে স্নোম্যানের মুখে আনুন",
			buttons: "কয়লার বোতাম",
			buttonsHint: "এগুলি টেনে স্নোম্যানের সামনে আনুন",
			arms: "কাঠির হাত",
			armsHint: "এগুলি টেনে স্নোম্যানের দুই পাশে আনুন",
			scarf: "মাফলার",
			scarfHint: "এটি টেনে স্নোম্যানের গলায় আনুন",
			hat: "টুপি",
			hatHint: "এটি টেনে স্নোম্যানের মাথায় আনুন",
		},
		// A Christmas crib, the nativity in its stable, put together a step at a time, a
		// figure from the bar at each
		crib: "ক্রিব বানান",
		// A crib put on the porch, as its tooltip names it
		cribName: "বড়দিনের ক্রিব",
		// Shown above the bar at the first step, and at every one after it
		cribStart: "ক্রিব শুরু করতে এটি টেনে আপনার বারান্দায় আনুন",
		cribPlace: "এটি টেনে ক্রিবের ভেতরে বসান",
		// Shown above the bar once a crib's finished
		cribFinished: "আপনার ক্রিব তৈরি! আরেকটা বানাতে আরেকটা গোয়ালঘর টেনে বারান্দায় আনুন",
		// The crib's parts, in the order they're put in
		cribParts: {
			stable: "গোয়ালঘর",
			manger: "যাবপাত্র",
			baby: "শিশু যিশু",
			mary: "মা মরিয়ম",
			joseph: "যোসেফ",
			animals: "ষাঁড় আর গাধা",
			shepherd: "রাখাল আর মেষশাবক",
			kings: "তিন জ্ঞানী রাজা",
			angel: "স্বর্গদূত",
			star: "বেথলেহেমের তারা",
		},
		housePickerHint: "বড়দিনের জন্য এটি সাজান। আপনার প্রতিবেশীরা তাঁদের গাছ আর আলো আগেই লাগিয়ে ফেলেছেন, আর বরফ পড়ছে।",
	},
	tools: {
		diyas: "প্রদীপ",
		fireworks: "বাজি",
		kandil: "আকাশপ্রদীপ বানান",
		decorate: "বাড়ি সাজান",
		rangoli: "আলপনা আঁকুন",
	},
	houses: {
		deepaNiwas: "দীপা নিবাস",
		lakshmiSadan: "লক্ষ্মী সদন",
		thulasiMana: "তুলসী মনা",
		saiKrupa: "সাই কৃপা",
		ganeshKunj: "গণেশ কুঞ্জ",
		anandVilla: "আনন্দ ভিলা",
	},
	zoom: {
		in: "জুম ইন",
		out: "জুম আউট",
	},
	hud: {
		hide: "বারটি লুকান",
		show: "বারটি দেখান",
	},
	screenshot: {
		take: "শেয়ার করতে ছবি তুলুন",
		shareText: "আমার দীপাবলি উৎসব, {url}-এ",
	},
	splashWarning: {
		heading: "সতর্কতা",
		message: "এই অ্যাপে ঝলমলে ও মিটমিটে আলো আছে, যা ফটোসেনসিটিভ এপিলেপসি (মৃগী) থাকা মানুষের খিঁচুনি ঘটাতে পারে। আপনার মৃগী থাকলে বা আগে কখনো খিঁচুনি হয়ে থাকলে, এটি ব্যবহারের সময় সাবধান থাকুন, আর অসুস্থ বোধ করলে সঙ্গে সঙ্গে বন্ধ করুন।",
	},
	soundSplash: {
		heading: "স্টেরিও সাউন্ড ব্যবহার করুন",
		message: "আরও ভালো অভিজ্ঞতার জন্য হেডফোন বা স্টেরিও সাউন্ড সিস্টেম ব্যবহার করুন। প্রতিটি শব্দ যেখান থেকে আসে সেখান থেকেই, আপনার বাঁ বা ডান দিক থেকে শোনা যায়।",
	},
	portraitWarning: {
		heading: "পোর্ট্রেট মোড চলে না",
		message: "এই অ্যাপ পোর্ট্রেট মোডে দেখানো যায় না। চালিয়ে যেতে দয়া করে আপনার ডিভাইসটি ঘুরিয়ে ল্যান্ডস্কেপ মোডে আনুন।",
	},
	footer: {
		credit: "{love} দিয়ে বানিয়েছেন {author}",
		love: "ভালোবাসা",
		privacy: "গোপনীয়তা",
	},
	audio: {
		mute: "গান বন্ধ করুন",
		unmute: "গান চালু করুন",
		volume: "আওয়াজ",
	},
	// A guided first run, a step at a time, shown on the first visit and from the settings
	tour: {
		diya: "বার থেকে একটা প্রদীপ টেনে বারান্দায় রাখুন",
		lightDiya: "এবার সলতে আর তেল এর ওপর টেনে আনুন, তারপর দেশলাই কাঠি দিয়ে এটা জ্বালান",
		pickFireworks: "বাঁ দিক থেকে বাজি বেছে নিন",
		firework: "একটা তুবড়ি টেনে বারান্দায় রাখুন, তারপর দেশলাই কাঠি দিয়ে সেটা জ্বালান",
		more: "এগুলো দিয়ে আকাশপ্রদীপ বানান, টুনি বাল্ব ঝোলান আর আলপনা আঁকুন। শুভ দীপাবলি!",
		skip: "এড়িয়ে যান",
		done: "হয়ে গেছে",
		// In the settings, to go through it again
		title: "নির্দেশিকা",
		replay: "আবার দেখান",
	},
	// Rating the app in its store, in the Android app only: a row in the settings, and now
	// and then, after something's been made, a card asking
	rating: {
		title: "অ্যাপটিকে রেটিং দিন",
		rate: "রেটিং দিন",
		ask: "দীপাবলি উৎসব ভালো লাগছে? রেটিং দিন, যাতে অন্যরাও এটা খুঁজে পান",
		later: "এখন নয়",
		never: "আর জিজ্ঞেস করবেন না",
	},
	// Shown at the start, the first time, to pick the house to decorate
	housePicker: {
		heading: "আপনার বাড়ি বেছে নিন",
		hint: "দীপাবলির জন্য এটি সাজান। আপনার প্রতিবেশীরা তাঁদের বাড়ি আগেই সাজিয়ে ফেলেছেন, আর তাঁদের পরিবার বাইরে উৎসবে মেতেছে।",
	},
	modeMenu: {
		heading: "আপনি কীভাবে উদযাপন করবেন?",
		freePlay: "মুক্ত খেলা",
		freePlayAbout: "নিজের গতিতে আপনার বাড়ি সাজান",
		greeting: "শুভেচ্ছা",
		greetingAbout: "পাঠানোর জন্য ভিডিও শুভেচ্ছা রেকর্ড করুন",
	},
	// Recording a video greeting, picked from the menu, to send someone
	greeting: {
		heading: "দীপাবলির শুভেচ্ছা পাঠান",
		from: "আপনার নাম",
		to: "কার জন্য",
		hint: "{min} থেকে {max} সেকেন্ড রেকর্ড করুন",
		record: "রেকর্ড করুন",
		stop: "থামান",
		again: "আবার রেকর্ড করুন",
		send: "পাঠান",
		back: "ফিরে যান",
		noCamera: "ক্যামেরা খোলা গেল না। শুভেচ্ছা রেকর্ড করতে ক্যামেরা ও মাইক্রোফোনের অনুমতি দিন।",
		wish: "শুভ দীপাবলি, {to}!",
		signed: "অনেক ভালোবাসা সহ, {from}",
		shareText: "শুভ দীপাবলি, {to}! {from}-এর পক্ষ থেকে দীপাবলির শুভেচ্ছা, {url}-এ তৈরি",
	},
	// The settings panel, opened with the gear button in the top right corner
	settings: {
		open: "সেটিংস",
		close: "বন্ধ করুন",
		music: "গান",
		musicVolume: "গানের আওয়াজ",
		effects: "সাউন্ড এফেক্ট",
		nextTrack: "পরের গান",
		language: "ভাষা",
		// Also on the photosensitivity warning shown at the start
		reduceFlashing: "ঝলকানি কমান",
		// The house picked at the start; tapping it starts the game again, to pick another
		house: "আপনার বাড়ি",
	},
	tooltip: {
		hintButton: "এরপর কী করবেন",
		next: {
			addWickAndOil: "এরপর: \"প্রদীপ\" বার থেকে সলতে আর তেল এর ওপর টেনে আনুন, যেকোনো ক্রমে",
			addWick: "এরপর: \"প্রদীপ\" বার থেকে সলতে এর ওপর টেনে আনুন",
			addOil: "এরপর: \"প্রদীপ\" বার থেকে তেল এর ওপর টেনে আনুন",
			lightDiya: "এরপর: জ্বালাতে \"প্রদীপ\" বার থেকে দেশলাই কাঠি এর ওপর টেনে এনে সেখানেই ধরে রাখুন, বা দেশলাই কাঠিতে ট্যাপ করুন, তারপর এতে",
			lightFirework: "এরপর: জ্বালাতে \"বাজি\" বার থেকে দেশলাই কাঠি এর ওপর টেনে এনে সেখানেই ধরে রাখুন, বা দেশলাই কাঠিতে ট্যাপ করুন, তারপর এতে",
			addPaper: "এরপর: মোড়াতে \"আকাশপ্রদীপ বানান\" বার থেকে কাগজ এর ওপর টেনে আনুন, বা এতে ট্যাপ করুন, তারপর কাগজে",
			addTails: "এরপর: \"আকাশপ্রদীপ বানান\" বার থেকে ঝালর এর ওপর টেনে আনুন, বা এতে ট্যাপ করুন, তারপর ঝালরে",
			addBulb: "এরপর: জ্বালাতে \"আকাশপ্রদীপ বানান\" বার থেকে বাল্ব এর ওপর টেনে আনুন, বা এতে ট্যাপ করুন, তারপর বাল্বে",
		},
		diya: {
			name: "প্রদীপ",
			stack: "তেলের প্রদীপ। একটা টেনে বারান্দায় রাখুন",
			needsWickAndOil: "সলতে আর তেল লাগবে",
			needsWick: "সলতে লাগবে",
			needsOil: "তেল লাগবে",
			ready: "দেশলাই দিয়ে জ্বালানোর জন্য তৈরি",
			lit: "জ্বলছে",
			turn: "ঘোরাতে ট্যাপ করুন",
		},
		wick: {
			name: "সলতে",
			hint: "প্রদীপের ওপর টেনে এনে পরিয়ে দিন",
		},
		oil: {
			name: "তেল",
			hint: "প্রদীপের ওপর টেনে এনে তেল ভরুন",
		},
		matchstick: {
			name: "দেশলাই কাঠি",
			diyaHint: "জ্বালাতে সলতে আর তেল দেওয়া প্রদীপের ওপর টেনে এনে সেখানেই ধরে রাখুন, বা এতে ট্যাপ করুন, তারপর প্রদীপে",
			fireworkHint: "জ্বালাতে কোনো বাজির ওপর টেনে এনে সেখানেই ধরে রাখুন, বা এতে ট্যাপ করুন, তারপর বাজিতে",
		},
		anar: {
			name: "তুবড়ি",
			stack: "ফোয়ারার মতো বাজি। একটা টেনে বারান্দায় রাখুন",
		},
		laddi: {
			name: "চকলেট বোমের মালা",
			stack: "পটকার লম্বা মালা। একটা টেনে বারান্দায় রাখুন",
		},
		chakri: {
			name: "চরকি",
			stack: "মাটিতে ঘোরা চরকি। একটা টেনে বারান্দায় রাখুন",
		},
		sutli: {
			name: "সুতলি বোম",
			stack: "সুতলিতে শক্ত করে জড়ানো বোম। একটা টেনে বারান্দায় রাখুন",
		},
		rocket: {
			name: "হাউই",
			stack: "কাঠিতে বাঁধা হাউই, খালি বোতলে দাঁড় করানো। একটা টেনে বারান্দায় রাখুন",
		},
		skyshot: {
			name: "স্কাই শট",
			stack: "একটা নল, যা আকাশের অনেক উঁচুতে গোলা ছোড়ে, সেখানে সেটা ফাটে। একটা টেনে বারান্দায় রাখুন",
		},
		kandil: {
			name: "আকাশপ্রদীপ",
			needsPaper: "কাগজ লাগবে",
			needsTails: "ঝালর লাগবে",
			ready: "বাল্বের জন্য তৈরি",
			lit: "জ্বলছে",
			move: "বারান্দা বা বাড়িতে নিতে টানুন, বা কাঠামো ফেরত রাখতে \"আকাশপ্রদীপ বানান\" বারের ওপর টেনে আনুন",
			frame: {
				name: "আকাশপ্রদীপের কাঠামো",
				stack: "আকাশপ্রদীপের জন্য বাঁশের কাঠামো। বানাতে একটা টেনে বারান্দায় রাখুন, বা ঝোলাতে বাড়ির ওপর",
			},
			paper: {
				red: "লাল কাগজ",
				orange: "কমলা কাগজ",
				blue: "নীল কাগজ",
				mixed: "রংবেরঙের কাগজ",
				hint: "মোড়াতে আকাশপ্রদীপের কাঠামোর ওপর টেনে আনুন",
			},
			tails: {
				green: "সবুজ ঝালর",
				red: "লাল ঝালর",
				gold: "সোনালি ঝালর",
				mixed: "রংবেরঙের ঝালর",
				hint: "কাগজে মোড়া আকাশপ্রদীপের ওপর টেনে আনুন, যাতে নিচে ঝোলে",
			},
			bulb: {
				name: "বাল্ব",
				hint: "জ্বালাতে কাগজ আর ঝালর লাগানো আকাশপ্রদীপের ওপর টেনে আনুন",
			},
		},
		noneLeft: "আর একটাও নেই",
		move: "সরাতে টানুন, বা ফেরত রাখতে বারের ওপর টেনে আনুন",
		unlit: "দেশলাই দিয়ে জ্বালান",
		spent: "পুড়ে শেষ। সরাতে বারান্দার ময়লার ঝুড়িতে টেনে আনুন",
		// The waste bin on the porch, for burnt-out fireworks
		bin: {
			name: "ময়লার ঝুড়ি",
			hint: "পুড়ে শেষ হওয়া বাজি সরাতে এখানে টেনে আনুন",
		},
		lights: {
			name: "টুনি বাল্ব",
			red: "লাল টুনি বাল্ব",
			orange: "কমলা টুনি বাল্ব",
			yellow: "হলুদ টুনি বাল্ব",
			green: "সবুজ টুনি বাল্ব",
			blue: "নীল টুনি বাল্ব",
			white: "সাদা টুনি বাল্ব",
			mixed: "রংবেরঙের টুনি বাল্ব",
			hint: "বেছে নিন, তারপর বাড়ির এক জায়গা থেকে আরেক জায়গায় টেনে মালা ঝোলান",
			move: "সরাতে টানুন, বা নামাতে \"বাড়ি সাজান\" বারের ওপর টেনে আনুন",
		},
		rangoli: {
			// The first slot of the Draw Rangoli bar, which shows the design picked
			design: "নিজের নকশা বানাতে ট্যাপ করুন, তারপর সেটা রাখতে বারান্দার মেঝেতে ট্যাপ করুন",
			clear: "মুছে ফেলুন",
			clearHint: "মেঝে থেকে পুরো আলপনা মুছে দেয়",
		},
	},
} satisfies Translation

export default bn
