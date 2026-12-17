import type {Translation} from "../i18n-types"

// Sindhi, in the Perso-Arabic Sindhi alphabet
const sd = {
	title: "جشن",
	diwaliTitle: "ڏياري جو جشن",
	loading: "لوڊ ٿي رهيو آهي…",
	festivals: {
		heading: "توهان ڇا ملهائي رهيا آهيو؟",
		diwali: "ڏياري",
		diwaliAbout: "ڏيئا ٻاريو، پٽاخا هلايو ۽ رنگولي ٺاهيو",
		christmas: "ڪرسمس",
		christmasAbout: "وڻ رکو، گولا ٽنگيو ۽ بتيون لڳايو",
	},
	christmas: {
		decorations: "ڪرسمس وڻ",
		tree: "ڪرسمس وڻ",
		treeHint: "هن کي ورانڊي تي ڇڪي آڻيو",
		star: "تارو",
		starHint: "مٿي لڳائڻ لاءِ هن کي ڪنهن وڻ تي ڇڪي آڻيو",
		bauble: "سينگار جو گولو",
		baubleHint: "ٽنگڻ لاءِ هن کي ڪنهن وڻ تي ڇڪي آڻيو",
		treeLights: "وڻ جون بتيون",
		treeLightsHint: "وڻ کي روشن ڪرڻ لاءِ انهن کي ان تي ڇڪي آڻيو",
		gift: "تحفو",
		giftHint: "هن کي ورانڊي تي ڇڪي آڻيو",
		// The outdoor decorations, for the house and the porch in front of it
		outdoor: "ٻاهرين سينگار",
		wreath: "ڪرسمس هار",
		wreathHint: "هن کي پنهنجي دروازي يا گهر جي ڪنهن ڀت تي ڇڪي آڻيو",
		bells: "گهنٽيون",
		bellsHint: "انهن کي پنهنجي دروازي يا گهر جي ڪنهن ڀت تي ڇڪي آڻيو",
		santa: "سانتا ڪلاز",
		santaHint: "هن کي گهر جي سامهون، پنهنجي ورانڊي تي ڇڪي آڻيو",
		reindeer: "رين ڊيئر",
		reindeerHint: "هن کي گهر جي سامهون، پنهنجي ورانڊي تي ڇڪي آڻيو",
		sleigh: "برفاني گاڏي",
		sleighHint: "هن کي گهر جي سامهون، پنهنجي ورانڊي تي ڇڪي آڻيو",
		// A snowman, built a step at a time, a part from the bar at each
		snowman: "برف جو ماڻهو ٺاهيو",
		// A snowman put on the porch, as its tooltip names it
		snowmanName: "برف جو ماڻهو",
		// Shown above the bar, with what to do at that step
		step: "{steps} مان قدم {step}",
		// Said by a part that can't be taken yet, naming the part to put on first
		notYet: "اڃا نه: پهريان {part}",
		// Shown above the bar once a snowman's finished
		finished: "توهان جو برف جو ماڻهو تيار آهي! هڪ ٻيو ٺاهڻ لاءِ ٻيو وڏو برف جو گولو ورانڊي تي ڇڪي آڻيو",
		parts: {
			base: "وڏو برف جو گولو",
			baseHint: "برف جو ماڻهو شروع ڪرڻ لاءِ هن کي پنهنجي ورانڊي تي ڇڪي آڻيو",
			middle: "برف جو گولو",
			middleHint: "مٿان بيهارڻ لاءِ هن کي وڏي برف جي گولي تي ڇڪي آڻيو",
			head: "ننڍو برف جو گولو",
			headHint: "سر لاءِ هن کي برف جي ماڻهوءَ تي ڇڪي آڻيو",
			eyes: "ڪوئلي جون اکيون ۽ مرڪ",
			eyesHint: "انهن کي برف جي ماڻهوءَ جي سر تي ڇڪي آڻيو",
			nose: "گاجر جو نڪ",
			noseHint: "هن کي برف جي ماڻهوءَ جي منهن تي ڇڪي آڻيو",
			buttons: "ڪوئلي جا بٽڻ",
			buttonsHint: "انهن کي برف جي ماڻهوءَ جي اڳئين پاسي تي ڇڪي آڻيو",
			arms: "ڪاٺيءَ جون ٻانهون",
			armsHint: "انهن کي برف جي ماڻهوءَ جي پاسن تي ڇڪي آڻيو",
			scarf: "مفلر",
			scarfHint: "هن کي برف جي ماڻهوءَ جي ڳچيءَ تي ڇڪي آڻيو",
			hat: "ٽوپي",
			hatHint: "هن کي برف جي ماڻهوءَ جي سر تي ڇڪي آڻيو",
		},
		// A Christmas crib, the nativity in its stable, put together a step at a time, a
		// figure from the bar at each
		crib: "ڪرسمس جو منظر ٺاهيو",
		// A crib put on the porch, as its tooltip names it
		cribName: "ڪرسمس جو منظر",
		// Shown above the bar at the first step, and at every one after it
		cribStart: "منظر شروع ڪرڻ لاءِ هن کي پنهنجي ورانڊي تي ڇڪي آڻيو",
		cribPlace: "هن کي منظر ۾ ڇڪي آڻيو",
		// Shown above the bar once a crib's finished
		cribFinished: "توهان جو منظر تيار آهي! هڪ ٻيو ٺاهڻ لاءِ ٻيو طبيلو ورانڊي تي ڇڪي آڻيو",
		// The crib's parts, in the order they're put in
		cribParts: {
			stable: "طبيلو",
			manger: "گاهه جي کرلي",
			baby: "ٻار عيسيٰ",
			mary: "مريم",
			joseph: "يوسف",
			animals: "ڏاند ۽ گڏهه",
			shepherd: "ڌنار ۽ ليلو",
			kings: "ٽي بادشاهه",
			angel: "فرشتو",
			star: "بيت لحم جو تارو",
		},
		housePickerHint: "ان کي ڪرسمس لاءِ سينگاريو. توهان جي پاڙيسرين پنهنجا وڻ ۽ بتيون اڳ ۾ ئي لڳائي ڇڏيا آهن، ۽ برف پئجي رهي آهي.",
	},
	tools: {
		diyas: "ڏيئا",
		fireworks: "ڦٽاڪا",
		kandil: "قنديل ٺاهيو",
		decorate: "گهر سينگاريو",
		rangoli: "رنگولي ٺاهيو",
	},
	houses: {
		deepaNiwas: "ديپا نواس",
		lakshmiSadan: "لڪشمي سدن",
		thulasiMana: "تلسي منا",
		saiKrupa: "سائي ڪرپا",
		ganeshKunj: "گڻيش ڪنج",
		anandVilla: "آنند ولا",
	},
	zoom: {
		in: "زوم اِن",
		out: "زوم آئوٽ",
	},
	hud: {
		hide: "پٽي لڪايو",
		show: "پٽي ڏيکاريو",
	},
	screenshot: {
		take: "شيئر ڪرڻ لاءِ فوٽو ڪڍو",
		shareText: "منهنجو ڏياري جو جشن، {url} تي",
	},
	splashWarning: {
		heading: "خبرداري",
		message: "هن ايپ ۾ چمڪندڙ ۽ ٽمٽمائيندڙ روشنيون آهن، جن سان فوٽو سينسيٽو مرگهي وارن ماڻهن کي دورا پئجي سگهن ٿا. جيڪڏهن توهان کي مرگهي آهي يا اڳ ۾ ڪڏهن دورا پيا آهن، ته ان کي استعمال ڪندي احتياط ڪريو، ۽ طبيعت خراب لڳي ته هڪدم بند ڪري ڇڏيو.",
	},
	soundSplash: {
		heading: "اسٽيريو آواز استعمال ڪريو",
		message: "بهتر تجربي لاءِ هيڊفون يا اسٽيريو سائونڊ سسٽم استعمال ڪريو. هر آواز اتان ئي ٻڌڻ ۾ ايندو آهي جتان اهو اچي ٿو، توهان جي کاٻي يا ساڄي پاسي کان.",
	},
	portraitWarning: {
		heading: "پورٽريٽ موڊ ۾ نٿو هلي",
		message: "هيءَ ايپ پورٽريٽ موڊ ۾ نٿي ڏيکاري سگهجي. اڳتي وڌڻ لاءِ مهرباني ڪري پنهنجو ڊوائيس ڦيرائي لينڊاسڪيپ موڊ ۾ ڪريو.",
	},
	footer: {
		credit: "{author} پاران {love} سان ٺاهيل",
		love: "پيار",
		privacy: "رازداري",
	},
	audio: {
		mute: "موسيقي بند ڪريو",
		unmute: "موسيقي هلايو",
		volume: "آواز",
	},
	// A guided first run, a step at a time, shown on the first visit and from the settings
	tour: {
		diya: "پٽيءَ تان هڪ ڏيئو ڇڪي ورانڊي تي رکو",
		lightDiya: "هاڻي وٽ ۽ تيل ان تي ڇڪيو، پوءِ ماچيس جي تيليءَ سان ان کي ٻاريو",
		pickFireworks: "کاٻي پاسي کان ڦٽاڪا چونڊيو",
		firework: "هڪ انار ڇڪي ورانڊي تي رکو، پوءِ ماچيس جي تيليءَ سان ان کي ٻاريو",
		more: "انهن سان آڪاش قنديل ٺاهيو، سجاوٽي بتيون ٽنگيو ۽ رنگولي ٺاهيو. ڏياري مبارڪ!",
		skip: "ڇڏيو",
		done: "ٿي ويو",
		// In the settings, to go through it again
		title: "رهنمائي",
		replay: "ٻيهر ڏيکاريو",
	},
	// Rating the app in its store, in the Android app only: a row in the settings, and now
	// and then, after something's been made, a card asking
	rating: {
		title: "ايپ کي ريٽنگ ڏيو",
		rate: "ريٽنگ ڏيو",
		ask: "ڏياري جو جشن پسند آيو؟ ريٽنگ ڏيو، ته جيئن ٻيا به ان کي ڳولي سگهن",
		later: "هاڻي نه",
		never: "ٻيهر نه پڇو",
	},
	// Shown at the start, the first time, to pick the house to decorate
	housePicker: {
		heading: "پنهنجو گهر چونڊيو",
		hint: "ان کي ڏياريءَ لاءِ سينگاريو. توهان جي پاڙيسرين پنهنجا گهر اڳ ۾ ئي سينگاري ڇڏيا آهن، ۽ سندن ڪٽنب ٻاهر جشن ملهائي رهيا آهن.",
	},
	modeMenu: {
		heading: "توهان ڪيئن ملهائيندا؟",
		freePlay: "آزاد راند",
		freePlayAbout: "پنهنجي گهر کي پنهنجي رفتار سان سينگاريو",
		greeting: "مبارڪباد",
		greetingAbout: "موڪلڻ لاءِ وڊيو مبارڪباد رڪارڊ ڪريو",
	},
	// Recording a video greeting, picked from the menu, to send someone
	greeting: {
		heading: "ڏياري جي مبارڪباد موڪليو",
		from: "توهان جو نالو",
		to: "ڪنهن لاءِ",
		hint: "{min} کان {max} سيڪنڊ رڪارڊ ڪريو",
		record: "رڪارڊ ڪريو",
		stop: "روڪيو",
		again: "ٻيهر رڪارڊ ڪريو",
		send: "موڪليو",
		back: "واپس",
		noCamera: "ڪئميرا کلي نه سگهيو. مبارڪباد رڪارڊ ڪرڻ لاءِ ڪئميرا ۽ مائڪروفون جي اجازت ڏيو.",
		wish: "ڏياري مبارڪ، {to}!",
		signed: "گهڻي پيار سان، {from}",
		shareText: "ڏياري مبارڪ، {to}! {from} پاران ڏياري جي مبارڪباد، {url} تي ٺاهيل",
	},
	// The settings panel, opened with the gear button in the top right corner
	settings: {
		open: "سيٽنگون",
		close: "بند ڪريو",
		music: "موسيقي",
		musicVolume: "موسيقيءَ جو آواز",
		effects: "آواز جا اثر",
		nextTrack: "ايندڙ گيت",
		language: "ٻولي",
		// Also on the photosensitivity warning shown at the start
		reduceFlashing: "چمڪ گهٽ ڪريو",
		// The house picked at the start; tapping it starts the game again, to pick another
		house: "توهان جو گهر",
	},
	tooltip: {
		hintButton: "اڳتي ڇا ڪجي",
		next: {
			addWickAndOil: "اڳتي: \"ڏيئا\" پٽيءَ تان وٽ ۽ تيل ان تي ڇڪيو، ڪنهن به ترتيب ۾",
			addWick: "اڳتي: \"ڏيئا\" پٽيءَ تان وٽ ان تي ڇڪيو",
			addOil: "اڳتي: \"ڏيئا\" پٽيءَ تان تيل ان تي ڇڪيو",
			lightDiya: "اڳتي: ٻارڻ لاءِ \"ڏيئا\" پٽيءَ تان ماچيس جي تيلي ان تي ڇڪي اتي ئي جهلي رکو، يا ماچيس جي تيليءَ تي ٽيپ ڪريو، پوءِ ان تي",
			lightFirework: "اڳتي: ٻارڻ لاءِ \"ڦٽاڪا\" پٽيءَ تان ماچيس جي تيلي ان تي ڇڪي اتي ئي جهلي رکو، يا ماچيس جي تيليءَ تي ٽيپ ڪريو، پوءِ ان تي",
			addPaper: "اڳتي: ويڙهڻ لاءِ \"قنديل ٺاهيو\" پٽيءَ تان ڪاغذ ان تي ڇڪيو، يا ان تي ٽيپ ڪريو، پوءِ ڪاغذ تي",
			addTails: "اڳتي: \"قنديل ٺاهيو\" پٽيءَ تان لٽڪڻيون ان تي ڇڪيو، يا ان تي ٽيپ ڪريو، پوءِ لٽڪڻين تي",
			addBulb: "اڳتي: ٻارڻ لاءِ \"قنديل ٺاهيو\" پٽيءَ تان بلب ان تي ڇڪيو، يا ان تي ٽيپ ڪريو، پوءِ بلب تي",
		},
		diya: {
			name: "ڏيئو",
			stack: "تيل جو ڏيئو. هڪ کي ڇڪي ورانڊي تي رکو",
			needsWickAndOil: "وٽ ۽ تيل گهرجي",
			needsWick: "وٽ گهرجي",
			needsOil: "تيل گهرجي",
			ready: "تيلي سان ٻارڻ لاءِ تيار",
			lit: "ٻري رهيو آهي",
			turn: "ڦيرائڻ لاءِ ٽيپ ڪريو",
		},
		wick: {
			name: "وٽ",
			hint: "ڏيئي تي ڇڪي ان ۾ وجهو",
		},
		oil: {
			name: "تيل",
			hint: "ڏيئي تي ڇڪي ان کي ڀريو",
		},
		matchstick: {
			name: "ماچيس جي تيلي",
			diyaHint: "ٻارڻ لاءِ وٽ ۽ تيل واري ڏيئي تي ڇڪي اتي ئي جهلي رکو، يا ان تي ٽيپ ڪريو، پوءِ ڏيئي تي",
			fireworkHint: "ٻارڻ لاءِ ڪنهن ڦٽاڪي تي ڇڪي اتي ئي جهلي رکو، يا ان تي ٽيپ ڪريو، پوءِ ڦٽاڪي تي",
		},
		anar: {
			name: "انار",
			stack: "فواري جهڙو ڦٽاڪو. هڪ کي ڇڪي ورانڊي تي رکو",
		},
		laddi: {
			name: "لڙي",
			stack: "ڦٽاڪن جي لڙي. هڪ کي ڇڪي ورانڊي تي رکو",
		},
		chakri: {
			name: "چڪري",
			stack: "زمين تي ڦرندڙ چڪري. هڪ کي ڇڪي ورانڊي تي رکو",
		},
		sutli: {
			name: "سُتلي بم",
			stack: "سُتلي ۾ ڪسي ويڙهيل ڦٽاڪو. هڪ کي ڇڪي ورانڊي تي رکو",
		},
		rocket: {
			name: "راڪيٽ",
			stack: "ڪاٺيءَ وارو راڪيٽ، خالي بوتل ۾ بيٺل. هڪ کي ڇڪي ورانڊي تي رکو",
		},
		skyshot: {
			name: "اسڪائي شاٽ",
			stack: "آسمان ۾ مٿي گولو اڇلائيندڙ نلي، جتي اهو ڦاٽي ٿو. هڪ کي ڇڪي ورانڊي تي رکو",
		},
		kandil: {
			name: "آڪاش قنديل",
			needsPaper: "ڪاغذ گهرجي",
			needsTails: "لٽڪڻيون گهرجن",
			ready: "بلب لاءِ تيار",
			lit: "ٻري رهيو آهي",
			move: "ورانڊي يا گهر تي کڻي وڃڻ لاءِ ڇڪيو، يا ڍانچو واپس رکڻ لاءِ \"قنديل ٺاهيو\" پٽي تي ڇڪيو",
			frame: {
				name: "قنديل جو ڍانچو",
				stack: "آڪاش قنديل لاءِ بانس جو ڍانچو. ٺاهڻ لاءِ هڪ کي ڇڪي ورانڊي تي رکو، يا ٽنگڻ لاءِ گهر تي",
			},
			paper: {
				red: "ڳاڙهو ڪاغذ",
				orange: "نارنگي ڪاغذ",
				blue: "نيرو ڪاغذ",
				mixed: "رنگ برنگي ڪاغذ",
				hint: "ويڙهڻ لاءِ قنديل جي ڍانچي تي ڇڪيو",
			},
			tails: {
				green: "سايون لٽڪڻيون",
				red: "ڳاڙهيون لٽڪڻيون",
				gold: "سونهريون لٽڪڻيون",
				mixed: "رنگ برنگي لٽڪڻيون",
				hint: "ڪاغذ ويڙهيل قنديل تي ڇڪيو، ته جيئن اهي ان جي هيٺان لٽڪن",
			},
			bulb: {
				name: "بلب",
				hint: "ٻارڻ لاءِ ڪاغذ ۽ لٽڪڻين واري قنديل تي ڇڪيو",
			},
		},
		noneLeft: "هڪ به نه بچيو",
		move: "هٽائڻ لاءِ ڇڪيو، يا واپس رکڻ لاءِ پٽي تي ڇڪيو",
		unlit: "تيلي سان ٻاريو",
		spent: "وسامي ويو. هٽائڻ لاءِ ورانڊي واري ڪچري دان ۾ ڇڪيو",
		// The waste bin on the porch, for burnt-out fireworks
		bin: {
			name: "ڪچري دان",
			hint: "وسامي ويل ڦٽاڪا هٽائڻ لاءِ هتي ڇڪيو",
		},
		lights: {
			name: "سجاوٽي بتيون",
			red: "ڳاڙهيون بتيون",
			orange: "نارنگي بتيون",
			yellow: "پيليون بتيون",
			green: "سايون بتيون",
			blue: "نيريون بتيون",
			white: "اڇيون بتيون",
			mixed: "رنگ برنگي بتيون",
			hint: "چونڊيو، پوءِ گهر تي هڪ هنڌ کان ٻئي هنڌ تائين ڇڪي لڙي ٽنگيو",
			move: "هٽائڻ لاءِ ڇڪيو، يا لاهڻ لاءِ \"گهر سينگاريو\" پٽي تي ڇڪيو",
		},
		rangoli: {
			// The first slot of the Draw Rangoli bar, which shows the design picked
			design: "پنهنجو ڊزائن ٺاهڻ لاءِ ٽيپ ڪريو، پوءِ ان کي رکڻ لاءِ ورانڊي جي فرش تي ٽيپ ڪريو",
			clear: "صاف ڪريو",
			clearHint: "فرش تان سڄي رنگولي ميٽي ڇڏي ٿو",
		},
	},
} satisfies Translation

export default sd
