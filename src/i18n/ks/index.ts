import type {Translation} from "../i18n-types"

// Kashmiri, in the Perso-Arabic Kashmiri alphabet
const ks = {
	title: "جشن",
	diwaliTitle: "دیوالی ہُند جشن",
	loading: "لوڈ سپدان…",
	festivals: {
		heading: "توٚہی کیاہ چھِو مناوان؟",
		diwali: "دیوالی",
		diwaliAbout: "ژونٛگ زالِو، پٹاخہٕ چلٲوِو تہٕ رنٛگولی بناوِو",
		christmas: "کرسمس",
		christmasAbout: "کُل تھٲوِو، گیندٕ ہٲرِو تہٕ لائٹ لٲگِو",
	},
	christmas: {
		decorations: "کرسمس کُل",
		tree: "کرسمس کُل",
		treeHint: "یہِ کھٲنچِتھ تھٲوِو برانڈس پیٹھ",
		star: "تارٕکھ",
		starHint: "یہِ کھٲنچِتھ تھٲوِو کُنہِ کُلس پٮ۪ٹھ",
		bauble: "سجاوٹی گیند",
		baubleHint: "یہِ کھٲنچِتھ ہٲرِو کُنہِ کُلس پیٹھ",
		treeLights: "کُلچ لائٹ",
		treeLightsHint: "یِم کھٲنچِتھ لٲگِو کُنہِ کُلس پیٹھ گاش کرنہٕ خٲطرٕ",
		gift: "تحفہٕ",
		giftHint: "یہِ کھٲنچِتھ تھٲوِو برانڈس پیٹھ",
		// The outdoor decorations, for the house and the porch in front of it
		outdoor: "نیبرِم سجاوٹ",
		wreath: "پوشہٕ مال",
		wreathHint: "یہِ کھٲنچِتھ لٲگِو پننِس دروازس یا گرٕچ دیوارِ پیٹھ",
		bells: "گَنٹہٕ",
		bellsHint: "یِم کھٲنچِتھ لٲگِو پننِس دروازس یا گرٕچ دیوارِ پیٹھ",
		santa: "سانتا کلاز",
		santaHint: "تِمن کھٲنچِتھ تھٲوِو گرٕ برونٛہہ کَنہِ، پننِس برانڈس پیٹھ",
		reindeer: "رین ڈیر",
		reindeerHint: "یہِ کھٲنچِتھ تھٲوِو گرٕ برونٛہہ کَنہِ، پننِس برانڈس پیٹھ",
		sleigh: "شیٖنہٕ گٲڑ",
		sleighHint: "یہِ کھٲنچِتھ تھٲوِو گرٕ برونٛہہ کَنہِ، پننِس برانڈس پیٹھ",
		// A snowman, built a step at a time, a part from the bar at each
		snowman: "شیٖنہٕ مۄہنیوٗ بناوِو",
		// A snowman put on the porch, as its tooltip names it
		snowmanName: "شیٖنہٕ مۄہنیوٗ",
		// Shown above the bar, with what to do at that step
		step: "{steps} منٛزٕ قدم {step}",
		// Said by a part that can't be taken yet, naming the part to put on first
		notYet: "وۄنی نہٕ: گۄڈٕ {part}",
		// Shown above the bar once a snowman's finished
		finished: "توٚہنٛد شیٖنہٕ مۄہنیوٗ گو تیار! أکھ بیٚیہ بناونہٕ خٲطرٕ کھٲنچِتھ تھٲوِو أکھ بیٚیہ بوٚڈ شیٖنہٕ گولہٕ برانڈس پیٹھ",
		parts: {
			base: "بوٚڈ شیٖنہٕ گولہٕ",
			baseHint: "شیٖنہٕ مۄہنیوٗ شروٗع کرنہٕ خٲطرٕ یہِ کھٲنچِتھ تھٲوِو برانڈس پیٹھ",
			middle: "شیٖنہٕ گولہٕ",
			middleHint: "یہِ کھٲنچِتھ تھٲوِو بٔڈِس شیٖنہٕ گولس پٮ۪ٹھ",
			head: "لوکٕٹ شیٖنہٕ گولہٕ",
			headHint: "یہِ کھٲنچِتھ تھٲوِو شیٖنہٕ مۄہنِس پیٹھ، کلہٕ بناونہٕ خٲطرٕ",
			eyes: "کۄئلچ اَچھ تہٕ أسُن",
			eyesHint: "یِم کھٲنچِتھ لٲگِو شیٖنہٕ مۄہنِس کلس پیٹھ",
			nose: "گازرِچ نَس",
			noseHint: "یہِ کھٲنچِتھ لٲگِو شیٖنہٕ مۄہنِس بۄتھِس پیٹھ",
			buttons: "کۄئلچ بٹن",
			buttonsHint: "یِم کھٲنچِتھ لٲگِو شیٖنہٕ مۄہنِس برونٛہہ کَنہِ",
			arms: "لوٗرِ ہٕندۍ اَتھ",
			armsHint: "یِم کھٲنچِتھ لٲگِو شیٖنہٕ مۄہنِس دۄشوٕنی طرفن",
			scarf: "گلوبند",
			scarfHint: "یہِ کھٲنچِتھ لٲگِو شیٖنہٕ مۄہنِس گَردنِ پیٹھ",
			hat: "ٹوپۍ",
			hatHint: "یہِ کھٲنچِتھ تھٲوِو شیٖنہٕ مۄہنِس کلس پیٹھ",
		},
		// A Christmas crib, the nativity in its stable, put together a step at a time, a
		// figure from the bar at each
		crib: "کرسمس جھانکی بناوِو",
		// A crib put on the porch, as its tooltip names it
		cribName: "کرسمس جھانکی",
		// Shown above the bar at the first step, and at every one after it
		cribStart: "جھانکی شروٗع کرنہٕ خٲطرٕ یہِ کھٲنچِتھ تھٲوِو برانڈس پیٹھ",
		cribPlace: "یہِ کھٲنچِتھ تھٲوِو جھانکی منٛز",
		// Shown above the bar once a crib's finished
		cribFinished: "توٚہنٛز جھانکی گیہِ تیار! أکھ بیٚیہ بناونہٕ خٲطرٕ کھٲنچِتھ تھٲوِو أکھ بیٚیہ گان برانڈس پیٹھ",
		// The crib's parts, in the order they're put in
		cribParts: {
			stable: "گان",
			manger: "چرنی",
			baby: "شُر عیسیٰ",
			mary: "مریم",
			joseph: "یوسف",
			animals: "داند تہٕ خر",
			shepherd: "پوہُل تہٕ کٔٹ",
			kings: "ترٛےٚ بادشاہ",
			angel: "فرشتہٕ",
			star: "بیت لحمُک تارُکھ",
		},
		housePickerHint: "یہِ سجٲوِو کرسمس خٲطرٕ۔ توٚہی ہٕندۍ ہمسایہٕ چھِ پنٕنۍ کُل تہٕ لائٹ گۄڈٕے لٲگِتھ، تہٕ شیٖن چھُ پیوان۔",
	},
	tools: {
		diyas: "ژونٛگ",
		fireworks: "پٹاخہٕ",
		kandil: "قندیل بنٲوِو",
		decorate: "گرٕ سجٲوِو",
		rangoli: "رنگولی بنٲوِو",
	},
	houses: {
		deepaNiwas: "دیپا نِواس",
		lakshmiSadan: "لَکشمی سَدَن",
		thulasiMana: "تُلسی مَنا",
		saiKrupa: "سائی کرِپا",
		ganeshKunj: "گنیش کُنج",
		anandVilla: "آنَند وِلا",
	},
	zoom: {
		in: "زوم اِن",
		out: "زوم آؤٹ",
	},
	hud: {
		hide: "پٹی کھٹٲوِو",
		show: "پٹی ہٲوِو",
	},
	screenshot: {
		take: "شیئر کرنہٕ خٲطرٕ فوٹو ہیٚیِو",
		shareText: "میون دیوالی ہُند جشن، {url} پیٹھ",
	},
	splashWarning: {
		heading: "خبردار",
		message: "یتھ ایپہِ منٛز چھِ چمکن وٲلۍ تہٕ ٹِمٹِمان گاش، یِمو سٟتۍ فوٹو سینسیٹِو مِرگی وٲلین لُکن ہیٚکن دورٕ پیٚتھ۔ اگر توٚہہِ مِرگی چھےٚ یا توٚہہِ چھِ برونٛہہ دورٕ پیٚمٕتۍ، تیٚلہِ کٔرِو یہ استعمال کران احتیاط، تہٕ طبیعت خراب باسنہٕ پیٹھ کٔرِو یہ فوراً بنٛد۔",
	},
	soundSplash: {
		heading: "سٹیریو آواز ورتاوِو",
		message: "بہتر تجربس خٲطرٕ ورتاوِو ہیڈفون یا سٹیریو ساؤنڈ سسٹم۔ پرٛتھ آواز چھےٚ تَتہِ پیٚٹھٕ بوزنہٕ یِوان یتہِ پیٚٹھٕ سۄ یِوان چھےٚ، توٚہہِ کِس کھوٚوُر یا دٔچھِن طرفہٕ۔",
	},
	portraitWarning: {
		heading: "پورٹریٹ موڈ چھُ نہٕ دستیاب",
		message: "یہ ایپ ہیٚکہِ نہٕ پورٹریٹ موڈس منٛز ہاوِتھ۔ برونٛہہ پَکنہٕ خٲطرٕ مہربانی کٔرِتھ پَنُن ڈیوائس پھیرِتھ کٔرِو لینڈاسکیپ موڈس منٛز۔",
	},
	footer: {
		credit: "{author} سٕنٛدِ طرفہٕ {love} سٟتۍ بنومُت",
		love: "لۄل",
		privacy: "رازداری",
	},
	audio: {
		mute: "موسیقی بنٛد کٔرِو",
		unmute: "موسیقی چالو کٔرِو",
		volume: "آواز",
	},
	// A guided first run, a step at a time, shown on the first visit and from the settings
	tour: {
		diya: "پٹی پیٹھٕ اَکھ ژونٛگ لٔمِتھ تھٲوِو برانڈس پیٹھ",
		lightDiya: "وۄنۍ وَٹ تہٕ تیل اَتھ پیٹھ لٔمِو، پتہٕ ماچسہِ سٟتۍ زٲلِو",
		pickFireworks: "کھوورِ طرفہٕ پٹاخہٕ ژٲرِو",
		firework: "اَکھ انار لٔمِتھ تھٲوِو برانڈس پیٹھ، پتہٕ ماچسہِ سٟتۍ زٲلِو",
		more: "یِمَو سٟتۍ آکاش قندیل بنٲوِو، جھالر لَگٲوِو تہٕ رنگولی بنٲوِو۔ دیوالی مبارک!",
		skip: "ترٲوِو",
		done: "مُکمل",
		// In the settings, to go through it again
		title: "رہنُمٲیی",
		replay: "دوبارٕ ہٲوِو",
	},
	// Rating the app in its store, in the Android app only: a row in the settings, and now
	// and then, after something's been made, a card asking
	rating: {
		title: "ایپس دِیِو ریٹِنگ",
		rate: "ریٹِنگ دِیِو",
		ask: "دیوالی ہُند جشن چھُ پسنٛد یِوان؟ ریٹِنگ دِیِو، تاکہ باقی تہِ ہیکن یہِ ژھٲنڈِتھ",
		later: "وۄنۍ نہٕ",
		never: "دوبارٕ مہٕ پرٛژھِو",
	},
	// Shown at the start, the first time, to pick the house to decorate
	housePicker: {
		heading: "پنُن گرٕ ژارِو",
		hint: "یہِ سجٲوِو دیوالی خٲطرٕ۔ توٚہی ہٕندۍ ہمسایہٕ چھِ پنٕنۍ گرٕ گۄڈٕے سجٲوِتھ، تہٕ تِہندۍ کٔنبہٕ چھِ نیبرٕ جشن مناوان۔",
	},
	modeMenu: {
		heading: "توٚہۍ کِتھ پٲٹھۍ مَناوِو؟",
		freePlay: "آزاد گِندُن",
		freePlayAbout: "پنُن گرٕ پننِس رفتارس پٮ۪ٹھ سجٲوِو",
		greeting: "مبارکباد",
		greetingAbout: "سوزنہٕ خٲطرٕ ویڈیو مبارکباد ریکارڈ کٔرِو",
	},
	// Recording a video greeting, picked from the menu, to send someone
	greeting: {
		heading: "دیوالی ہٕنز مبارکباد سوزِو",
		from: "توٚہنٛد ناو",
		to: "کٔمِس خٲطرٕ",
		hint: "{min} پؠٹھٕ {max} سیکنڈ ریکارڈ کٔرِو",
		record: "ریکارڈ کٔرِو",
		stop: "رُکٲوِو",
		again: "دوبارٕ ریکارڈ کٔرِو",
		send: "سوزِو",
		back: "واپس",
		noCamera: "کیمرا ہیوٚک نہٕ کھولِتھ۔ مبارکباد ریکارڈ کرنہٕ خٲطرٕ دِیِو کیمرا تہٕ مائیکروفونس اجازت۔",
		wish: "دیوالی مبارک، {to}!",
		signed: "واریاہ مایہِ سان، {from}",
		shareText: "دیوالی مبارک، {to}! {from} سٕنٛز طرفہٕ دیوالی ہٕنز مبارکباد، {url} پیٹھ بناونہٕ آمٕژ",
	},
	// The settings panel, opened with the gear button in the top right corner
	settings: {
		open: "سیٹِنگز",
		close: "بنٛد کٔرِو",
		music: "موسیقی",
		musicVolume: "موسیقی ہٕنز آواز",
		effects: "صوتی اثرات",
		nextTrack: "یِنہٕ وول گیوٚن",
		language: "زبان",
		// Also on the photosensitivity warning shown at the start
		reduceFlashing: "چمک کٔم کٔرِو",
		// The house picked at the start; tapping it starts the game again, to pick another
		house: "تُہُند گرٕ",
	},
	tooltip: {
		hintButton: "پتہٕ کیا کرُن",
		next: {
			addWickAndOil: "پتہٕ: \"ژونٛگ\" پٹی پیٹھٕ وَٹ تہٕ تیل اَتھ پیٹھ لٔمِو، کُنہِ تہِ ترتیبس منٛز",
			addWick: "پتہٕ: \"ژونٛگ\" پٹی پیٹھٕ وَٹ اَتھ پیٹھ لٔمِو",
			addOil: "پتہٕ: \"ژونٛگ\" پٹی پیٹھٕ تیل اَتھ پیٹھ لٔمِو",
			lightDiya: "پتہٕ: زالنہٕ خٲطرٕ \"ژونٛگ\" پٹی پیٹھٕ ماچس اَتھ پیٹھ لٔمِتھ تتیٚے رٲٹِتھ تھٲوِو، یا ماچسس پیٹھ ٹیپ کٔرِو، پتہٕ اَتھ پیٹھ",
			lightFirework: "پتہٕ: زالنہٕ خٲطرٕ \"پٹاخہٕ\" پٹی پیٹھٕ ماچس اَتھ پیٹھ لٔمِتھ تتیٚے رٲٹِتھ تھٲوِو، یا ماچسس پیٹھ ٹیپ کٔرِو، پتہٕ اَتھ پیٹھ",
			addPaper: "پتہٕ: ویٚلنہٕ خٲطرٕ \"قندیل بنٲوِو\" پٹی پیٹھٕ کاغز اَتھ پیٹھ لٔمِو، یا اَتھ پیٹھ ٹیپ کٔرِو، پتہٕ کاغزس پیٹھ",
			addTails: "پتہٕ: \"قندیل بنٲوِو\" پٹی پیٹھٕ لٹکن اَتھ پیٹھ لٔمِو، یا اَتھ پیٹھ ٹیپ کٔرِو، پتہٕ لٹکنن پیٹھ",
			addBulb: "پتہٕ: زالنہٕ خٲطرٕ \"قندیل بنٲوِو\" پٹی پیٹھٕ بلب اَتھ پیٹھ لٔمِو، یا اَتھ پیٹھ ٹیپ کٔرِو، پتہٕ بلبس پیٹھ",
		},
		diya: {
			name: "ژونٛگ",
			stack: "تیلُک ژونٛگ۔ اَکھ لٔمِتھ تھٲوِو برانڈس پیٹھ",
			needsWickAndOil: "وَٹ تہٕ تیل چھُ ضروٗری",
			needsWick: "وَٹ چھےٚ ضروٗری",
			needsOil: "تیل چھُ ضروٗری",
			ready: "ماچسہِ سٟتۍ زالنہٕ خٲطرٕ تیار",
			lit: "زَلان",
			turn: "پھیرنہٕ خٲطرٕ ٹیپ کٔرِو",
		},
		wick: {
			name: "وَٹ",
			hint: "ژونٛگس پیٹھ لٔمِتھ اَتھ منٛز تھٲوِو",
		},
		oil: {
			name: "تیل",
			hint: "ژونٛگس پیٹھ لٔمِتھ سُہ بٔرِو",
		},
		matchstick: {
			name: "ماچس",
			diyaHint: "زالنہٕ خٲطرٕ وَٹ تہٕ تیل وٲلِس ژونٛگس پیٹھ لٔمِتھ تتیٚے رٲٹِتھ تھٲوِو، یا اَتھ پیٹھ ٹیپ کٔرِو، پتہٕ ژونٛگس پیٹھ",
			fireworkHint: "زالنہٕ خٲطرٕ کُنہِ پٹاخس پیٹھ لٔمِتھ تتیٚے رٲٹِتھ تھٲوِو، یا اَتھ پیٹھ ٹیپ کٔرِو، پتہٕ پٹاخس پیٹھ",
		},
		anar: {
			name: "انار",
			stack: "فوارٕ ہیو پٹاخہٕ۔ اَکھ لٔمِتھ تھٲوِو برانڈس پیٹھ",
		},
		laddi: {
			name: "لڑی",
			stack: "پٹاخن ہنز لڑی۔ اَکھ لٔمِتھ تھٲوِو برانڈس پیٹھ",
		},
		chakri: {
			name: "چکری",
			stack: "زمینہِ پیٹھ پھیرن وٲجِنۍ چکری۔ اَکھ لٔمِتھ تھٲوِو برانڈس پیٹھ",
		},
		sutli: {
			name: "سُتلی بم",
			stack: "سُتلی سٟتۍ زور پٲٹھۍ وٕلِتھ پٹاخہٕ۔ اَکھ لٔمِتھ تھٲوِو برانڈس پیٹھ",
		},
		rocket: {
			name: "راکٹ",
			stack: "ڈنٛڈٕ وول راکٹ، خٲلی بوتلہِ منٛز تھاونہٕ آمُت۔ اَکھ لٔمِتھ تھٲوِو برانڈس پیٹھ",
		},
		skyshot: {
			name: "سکائی شاٹ",
			stack: "آسمانس منٛز تھوٚد گولہٕ چلاوَن وٲجِنۍ نٔلۍ، یتہِ سُہ پھٕٹان چھُ۔ اَکھ لٔمِتھ تھٲوِو برانڈس پیٹھ",
		},
		kandil: {
			name: "آکاش قندیل",
			needsPaper: "کاغز گژھہِ",
			needsTails: "لٹکن گژھن",
			ready: "بلبہٕ خٲطرٕ تیار",
			lit: "زٔلِتھ",
			move: "برانڈس یا گرس پیٹھ نِنہٕ خٲطرٕ لٔمِو، یا ڈانٛچہ واپس تھاونہٕ خٲطرٕ \"قندیل بنٲوِو\" پٹی پیٹھ لٔمِو",
			frame: {
				name: "قندیلُک ڈانٛچہ",
				stack: "آکاش قندیلہٕ خٲطرٕ بانٛسُک ڈانٛچہ۔ بناونہٕ خٲطرٕ اَکھ لٔمِتھ تھٲوِو برانڈس پیٹھ، یا لٹکاونہٕ خٲطرٕ گرس پیٹھ",
			},
			paper: {
				red: "وۄزُل کاغز",
				orange: "نارنجی کاغز",
				blue: "نیُل کاغز",
				mixed: "رنگہٕ برنٛگ کاغز",
				hint: "ویٚلنہٕ خٲطرٕ قندیلہٕ کِس ڈانٛچس پیٹھ لٔمِو",
			},
			tails: {
				green: "سبز لٹکن",
				red: "وۄزِج لٹکن",
				gold: "سونہٕ رنگہٕ لٹکن",
				mixed: "رنگہٕ برنٛگ لٹکن",
				hint: "کاغز ویٚلمِتِس قندیلس پیٹھ لٔمِو، یِمہٕ لٹکن تمِس تَل",
			},
			bulb: {
				name: "بلب",
				hint: "زالنہٕ خٲطرٕ کاغز تہٕ لٹکن والِس قندیلس پیٹھ لٔمِو",
			},
		},
		noneLeft: "کانٛہہ چھُ نہٕ بچیومُت",
		move: "جاے بدلاونہٕ خٲطرٕ لٔمِو، یا واپس تھاونہٕ خٲطرٕ پٹی پیٹھ لٔمِو",
		unlit: "ماچسہِ سٟتۍ زٲلِو",
		spent: "گُل گوو۔ ہٹاونہٕ خٲطرٕ برانڈس پیٹھ کوڑٕ دانس منز لٔمِو",
		// The waste bin on the porch, for burnt-out fireworks
		bin: {
			name: "کوڑٕ دان",
			hint: "گُل گٔمتۍ پٹاخہٕ ہٹاونہٕ خٲطرٕ یتھ کُن لٔمِو",
		},
		lights: {
			name: "جھالر",
			red: "وۄزِج جھالر",
			orange: "نارنجی جھالر",
			yellow: "لیٚدٕر جھالر",
			green: "سبز جھالر",
			blue: "نیٖج جھالر",
			white: "سفید جھالر",
			mixed: "رنگہٕ برنٛگ جھالر",
			hint: "ژٲرِو، پتہٕ گرس پیٹھ اَکِہ جایہِ پیٹھٕ بێیِس جایہِ تام لٔمِتھ جھالر لَگٲوِو",
			move: "جاے بدلاونہٕ خٲطرٕ لٔمِو، یا وٲلنہٕ خٲطرٕ \"گرٕ سجٲوِو\" پٹی پیٹھ لٔمِو",
		},
		rangoli: {
			// The first slot of the Draw Rangoli bar, which shows the design picked
			design: "پنُن ڈیزائن بناونہٕ خٲطرٕ ٹیپ کٔرِو، پتہٕ تھاونہٕ خٲطرٕ برانڈٕکِس فرشس پیٹھ ٹیپ کٔرِو",
			clear: "صاف کٔرِو",
			clearHint: "فرشس پیٹھٕ سٲری رنگولی چھُ مِٹاوان",
		},
	},
} satisfies Translation

export default ks
