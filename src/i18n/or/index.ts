import type {Translation} from "../i18n-types"

// Odia, in Odia script
const or = {
	title: "ଉତ୍ସବ",
	diwaliTitle: "ଦୀପାବଳି ଉତ୍ସବ",
	loading: "ଲୋଡ୍ ହେଉଛି…",
	festivals: {
		heading: "ଆପଣ କ'ଣ ପାଳନ କରୁଛନ୍ତି?",
		diwali: "ଦୀପାବଳି",
		diwaliAbout: "ଦୀପ ଜାଳନ୍ତୁ, ବାଣ ଫୁଟାନ୍ତୁ ଏବଂ ରଙ୍ଗୋଲି ଆଙ୍କନ୍ତୁ",
		christmas: "ଖ୍ରୀଷ୍ଟମାସ",
		christmasAbout: "ଗଛ ରଖନ୍ତୁ, ବଲ୍ ଝୁଲାନ୍ତୁ ଏବଂ ଆଲୋକ ଲଗାନ୍ତୁ",
	},
	christmas: {
		decorations: "ଖ୍ରୀଷ୍ଟମାସ ଗଛ",
		tree: "ଖ୍ରୀଷ୍ଟମାସ ଗଛ",
		treeHint: "ଏହାକୁ ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
		star: "ତାରା",
		starHint: "ଏହାକୁ ଟାଣି ଗୋଟିଏ ଗଛର ଉପରେ ଲଗାନ୍ତୁ",
		bauble: "ସଜ୍ଜା ବଲ୍",
		baubleHint: "ଏହାକୁ ଟାଣି ଗୋଟିଏ ଗଛରେ ଝୁଲାନ୍ତୁ",
		treeLights: "ଗଛ ଆଲୋକ",
		treeLightsHint: "ଏଗୁଡ଼ିକୁ ଟାଣି ଗୋଟିଏ ଗଛରେ ଲଗାଇ ତାକୁ ଆଲୋକିତ କରନ୍ତୁ",
		gift: "ଉପହାର",
		giftHint: "ଏହାକୁ ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
		// The outdoor decorations, for the house and the porch in front of it
		outdoor: "ବାହାର ସଜ୍ଜା",
		wreath: "ମାଳ",
		wreathHint: "ଏହାକୁ ଟାଣି ଆପଣଙ୍କ ଦ୍ୱାର କିମ୍ବା ଘରର କାନ୍ଥରେ ଲଗାନ୍ତୁ",
		bells: "ଘଣ୍ଟି",
		bellsHint: "ଏଗୁଡ଼ିକୁ ଟାଣି ଆପଣଙ୍କ ଦ୍ୱାର କିମ୍ବା ଘରର କାନ୍ଥରେ ଲଗାନ୍ତୁ",
		santa: "ସାଣ୍ଟା କ୍ଲଜ୍",
		santaHint: "ତାଙ୍କୁ ଟାଣି ଘର ଆଗରେ, ଆପଣଙ୍କ ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
		reindeer: "ରେନଡିଅର୍",
		reindeerHint: "ଏହାକୁ ଟାଣି ଘର ଆଗରେ, ଆପଣଙ୍କ ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
		sleigh: "ବରଫ ଗାଡ଼ି",
		sleighHint: "ଏହାକୁ ଟାଣି ଘର ଆଗରେ, ଆପଣଙ୍କ ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
		// A snowman, built a step at a time, a part from the bar at each
		snowman: "ବରଫ ମଣିଷ ତିଆରି କରନ୍ତୁ",
		// A snowman put on the porch, as its tooltip names it
		snowmanName: "ବରଫ ମଣିଷ",
		// Shown above the bar, with what to do at that step
		step: "{steps} ମଧ୍ୟରୁ ପର୍ଯ୍ୟାୟ {step}",
		// Said by a part that can't be taken yet, naming the part to put on first
		notYet: "ଏବେ ନୁହେଁ: ପ୍ରଥମେ {part}",
		// Shown above the bar once a snowman's finished
		finished: "ଆପଣଙ୍କ ବରଫ ମଣିଷ ତିଆରି ହୋଇଗଲା! ଆଉ ଗୋଟିଏ ତିଆରି କରିବାକୁ ଆଉ ଏକ ବଡ଼ ବରଫ ବଲ୍ ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
		parts: {
			base: "ବଡ଼ ବରଫ ବଲ୍",
			baseHint: "ବରଫ ମଣିଷ ଆରମ୍ଭ କରିବାକୁ ଏହାକୁ ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
			middle: "ବରଫ ବଲ୍",
			middleHint: "ଏହାକୁ ଟାଣି ବଡ଼ ବରଫ ବଲ୍ ଉପରେ ରଖନ୍ତୁ",
			head: "ଛୋଟ ବରଫ ବଲ୍",
			headHint: "ମୁଣ୍ଡ ପାଇଁ ଏହାକୁ ଟାଣି ବରଫ ମଣିଷ ଉପରେ ରଖନ୍ତୁ",
			eyes: "କୋଇଲା ଆଖି ଓ ହସ",
			eyesHint: "ଏଗୁଡ଼ିକୁ ଟାଣି ବରଫ ମଣିଷର ମୁଣ୍ଡରେ ଲଗାନ୍ତୁ",
			nose: "ଗାଜର ନାକ",
			noseHint: "ଏହାକୁ ଟାଣି ବରଫ ମଣିଷର ମୁହଁରେ ଲଗାନ୍ତୁ",
			buttons: "କୋଇଲା ବଟନ୍",
			buttonsHint: "ଏଗୁଡ଼ିକୁ ଟାଣି ବରଫ ମଣିଷର ଆଗପଟେ ଲଗାନ୍ତୁ",
			arms: "କାଠି ହାତ",
			armsHint: "ଏଗୁଡ଼ିକୁ ଟାଣି ବରଫ ମଣିଷର ଦୁଇ ପାଖରେ ଲଗାନ୍ତୁ",
			scarf: "ସ୍କାର୍ଫ",
			scarfHint: "ଏହାକୁ ଟାଣି ବରଫ ମଣିଷର ବେକରେ ଗୁଡ଼ାନ୍ତୁ",
			hat: "ଟୋପି",
			hatHint: "ଏହାକୁ ଟାଣି ବରଫ ମଣିଷର ମୁଣ୍ଡରେ ରଖନ୍ତୁ",
		},
		// A Christmas crib, the nativity in its stable, put together a step at a time, a
		// figure from the bar at each
		crib: "ଖ୍ରୀଷ୍ଟମାସ କ୍ରିବ୍ ତିଆରି କରନ୍ତୁ",
		// A crib put on the porch, as its tooltip names it
		cribName: "ଖ୍ରୀଷ୍ଟମାସ କ୍ରିବ୍",
		// Shown above the bar at the first step, and at every one after it
		cribStart: "କ୍ରିବ୍ ଆରମ୍ଭ କରିବାକୁ ଏହାକୁ ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
		cribPlace: "ଏହାକୁ ଟାଣି କ୍ରିବ୍ ଭିତରେ ରଖନ୍ତୁ",
		// Shown above the bar once a crib's finished
		cribFinished: "ଆପଣଙ୍କ କ୍ରିବ୍ ତିଆରି ହୋଇଗଲା! ଆଉ ଗୋଟିଏ ତିଆରି କରିବାକୁ ଆଉ ଏକ ଗୁହାଳ ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
		// The crib's parts, in the order they're put in
		cribParts: {
			stable: "ଗୁହାଳ",
			manger: "ଦାନା କୁଣ୍ଡ",
			baby: "ଶିଶୁ ଯୀଶୁ",
			mary: "ମରିୟମ",
			joseph: "ଯୋଷେଫ",
			animals: "ବଳଦ ଓ ଗଧ",
			shepherd: "ମେଷପାଳକ ଓ ମେଣ୍ଢାଛୁଆ",
			kings: "ତିନି ଜ୍ଞାନୀ ରାଜା",
			angel: "ସ୍ୱର୍ଗଦୂତ",
			star: "ବେଥଲେହମର ତାରା",
		},
		housePickerHint: "ଖ୍ରୀଷ୍ଟମାସ ପାଇଁ ଏହାକୁ ସଜାନ୍ତୁ। ଆପଣଙ୍କ ପଡ଼ୋଶୀମାନେ ସେମାନଙ୍କ ଗଛ ଓ ଆଲୋକ ଆଗରୁ ଲଗାଇ ସାରିଛନ୍ତି, ଏବଂ ବରଫ ପଡ଼ୁଛି।",
	},
	tools: {
		diyas: "ଦୀପ",
		fireworks: "ବାଣ",
		kandil: "ଆକାଶଦୀପ ତିଆରି କରନ୍ତୁ",
		decorate: "ଘର ସଜାନ୍ତୁ",
		rangoli: "ଝୋଟି ପକାନ୍ତୁ",
	},
	houses: {
		deepaNiwas: "ଦୀପା ନିବାସ",
		lakshmiSadan: "ଲକ୍ଷ୍ମୀ ସଦନ",
		thulasiMana: "ତୁଳସୀ ମନା",
		saiKrupa: "ସାଇ କୃପା",
		ganeshKunj: "ଗଣେଶ କୁଞ୍ଜ",
		anandVilla: "ଆନନ୍ଦ ଭିଲା",
	},
	zoom: {
		in: "ଜୁମ୍ ଇନ୍",
		out: "ଜୁମ୍ ଆଉଟ୍",
	},
	hud: {
		hide: "ବାର୍ ଲୁଚାନ୍ତୁ",
		show: "ବାର୍ ଦେଖାନ୍ତୁ",
	},
	screenshot: {
		take: "ସେୟାର୍ କରିବାକୁ ଫଟୋ ଉଠାନ୍ତୁ",
		shareText: "ମୋ ଦୀପାବଳି ଉତ୍ସବ, {url} ରେ",
	},
	splashWarning: {
		heading: "ଚେତାବନୀ",
		message: "ଏହି ଆପ୍‌ରେ ଝଲସୁଥିବା ଓ ଟିମିଟିମି ଆଲୁଅ ଅଛି, ଯାହା ଫଟୋସେନ୍ସିଟିଭ୍ ମୃଗୀ ରୋଗ ଥିବା ଲୋକଙ୍କୁ ମୃଗୀ ଆକ୍ରମଣ (ସିଜର୍) କରାଇପାରେ। ଆପଣଙ୍କର ମୃଗୀ ରୋଗ ଥିଲେ କିମ୍ବା ପୂର୍ବରୁ କେବେ ଏପରି ଆକ୍ରମଣ ହୋଇଥିଲେ, ଏହା ବ୍ୟବହାର କରିବା ବେଳେ ସାବଧାନ ରୁହନ୍ତୁ, ଏବଂ ଅସୁସ୍ଥ ଲାଗିଲେ ତୁରନ୍ତ ବନ୍ଦ କରନ୍ତୁ।",
	},
	soundSplash: {
		heading: "ଷ୍ଟେରିଓ ସାଉଣ୍ଡ ବ୍ୟବହାର କରନ୍ତୁ",
		message: "ଭଲ ଅନୁଭବ ପାଇଁ ହେଡଫୋନ୍ କିମ୍ବା ଷ୍ଟେରିଓ ସାଉଣ୍ଡ ସିଷ୍ଟମ୍ ବ୍ୟବହାର କରନ୍ତୁ। ପ୍ରତ୍ୟେକ ଶବ୍ଦ ଯେଉଁଠାରୁ ଆସେ ସେଇଠାରୁ, ଆପଣଙ୍କ ବାମ କିମ୍ବା ଡାହାଣରୁ ଶୁଣାଯାଏ।",
	},
	portraitWarning: {
		heading: "ପୋର୍ଟ୍ରେଟ୍ ମୋଡ୍ ଚାଲେ ନାହିଁ",
		message: "ଏହି ଆପ୍ ପୋର୍ଟ୍ରେଟ୍ ମୋଡ୍‌ରେ ଦେଖାଯାଇପାରିବ ନାହିଁ। ଆଗକୁ ବଢ଼ିବା ପାଇଁ ଦୟାକରି ଆପଣଙ୍କ ଡିଭାଇସ୍ ବୁଲାଇ ଲ୍ୟାଣ୍ଡସ୍କେପ୍ ମୋଡ୍‌କୁ ଆଣନ୍ତୁ।",
	},
	footer: {
		credit: "{author} ଙ୍କ ଦ୍ୱାରା {love} ସହ ତିଆରି",
		love: "ଭଲପାଇବା",
		privacy: "ଗୋପନୀୟତା",
	},
	audio: {
		mute: "ସଙ୍ଗୀତ ବନ୍ଦ କରନ୍ତୁ",
		unmute: "ସଙ୍ଗୀତ ଚାଲୁ କରନ୍ତୁ",
		volume: "ଶବ୍ଦ",
	},
	// A guided first run, a step at a time, shown on the first visit and from the settings
	tour: {
		diya: "ବାର୍‌ରୁ ଗୋଟିଏ ଦୀପ ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
		lightDiya: "ଏବେ ସଳିତା ଓ ତେଲ ଏହା ଉପରକୁ ଟାଣନ୍ତୁ, ତା'ପରେ ଦିଆସିଲି କାଠିରେ ଏହାକୁ ଜାଳନ୍ତୁ",
		pickFireworks: "ବାମ ପଟରୁ ବାଣ ବାଛନ୍ତୁ",
		firework: "ଗୋଟିଏ ଅନାର ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ, ତା'ପରେ ଦିଆସିଲି କାଠିରେ ତାକୁ ଜାଳନ୍ତୁ",
		more: "ଏଗୁଡ଼ିକରେ ଆକାଶଦୀପ ତିଆରି କରନ୍ତୁ, ଆଲୁଅ ମାଳ ଝୁଲାନ୍ତୁ ଓ ଝୋଟି ପକାନ୍ତୁ। ଦୀପାବଳିର ଶୁଭେଚ୍ଛା!",
		skip: "ଛାଡ଼ନ୍ତୁ",
		done: "ହୋଇଗଲା",
		// In the settings, to go through it again
		title: "ମାର୍ଗଦର୍ଶନ",
		replay: "ପୁଣି ଦେଖାନ୍ତୁ",
	},
	// Rating the app in its store, in the Android app only: a row in the settings, and now
	// and then, after something's been made, a card asking
	rating: {
		title: "ଆପ୍‌କୁ ରେଟିଂ ଦିଅନ୍ତୁ",
		rate: "ରେଟିଂ ଦିଅନ୍ତୁ",
		ask: "ଦୀପାବଳି ଉତ୍ସବ ଭଲ ଲାଗୁଛି କି? ରେଟିଂ ଦିଅନ୍ତୁ, ଯାହାଫଳରେ ଅନ୍ୟମାନେ ମଧ୍ୟ ଏହାକୁ ଖୋଜି ପାଇବେ",
		later: "ଏବେ ନୁହେଁ",
		never: "ଆଉ ପଚାରନ୍ତୁ ନାହିଁ",
	},
	// Shown at the start, the first time, to pick the house to decorate
	housePicker: {
		heading: "ଆପଣଙ୍କ ଘର ବାଛନ୍ତୁ",
		hint: "ଦୀପାବଳି ପାଇଁ ଏହାକୁ ସଜାନ୍ତୁ। ଆପଣଙ୍କ ପଡ଼ୋଶୀମାନେ ସେମାନଙ୍କ ଘର ଆଗରୁ ସଜାଇ ସାରିଛନ୍ତି, ଏବଂ ସେମାନଙ୍କ ପରିବାର ବାହାରେ ଉତ୍ସବ ପାଳନ କରୁଛନ୍ତି।",
	},
	modeMenu: {
		heading: "ଆପଣ କିପରି ପାଳିବେ?",
		freePlay: "ମୁକ୍ତ ଖେଳ",
		freePlayAbout: "ନିଜ ଗତିରେ ଆପଣଙ୍କ ଘର ସଜାନ୍ତୁ",
		greeting: "ଶୁଭେଚ୍ଛା",
		greetingAbout: "ପଠାଇବା ପାଇଁ ଭିଡିଓ ଶୁଭେଚ୍ଛା ରେକର୍ଡ କରନ୍ତୁ",
	},
	// Recording a video greeting, picked from the menu, to send someone
	greeting: {
		heading: "ଦୀପାବଳି ଶୁଭେଚ୍ଛା ପଠାନ୍ତୁ",
		from: "ଆପଣଙ୍କ ନାମ",
		to: "କାହା ପାଇଁ",
		hint: "{min} ରୁ {max} ସେକେଣ୍ଡ ରେକର୍ଡ କରନ୍ତୁ",
		record: "ରେକର୍ଡ କରନ୍ତୁ",
		stop: "ବନ୍ଦ କରନ୍ତୁ",
		again: "ପୁଣି ରେକର୍ଡ କରନ୍ତୁ",
		send: "ପଠାନ୍ତୁ",
		back: "ପଛକୁ",
		noCamera: "କ୍ୟାମେରା ଖୋଲିହେଲା ନାହିଁ। ଶୁଭେଚ୍ଛା ରେକର୍ଡ କରିବାକୁ କ୍ୟାମେରା ଓ ମାଇକ୍ରୋଫୋନର ଅନୁମତି ଦିଅନ୍ତୁ।",
		wish: "ଦୀପାବଳିର ଶୁଭେଚ୍ଛା, {to}!",
		signed: "ଅନେକ ସ୍ନେହ ସହ, {from}",
		shareText: "ଦୀପାବଳିର ଶୁଭେଚ୍ଛା, {to}! {from}ଙ୍କ ତରଫରୁ ଦୀପାବଳି ଶୁଭେଚ୍ଛା, {url} ରେ ତିଆରି",
	},
	// The settings panel, opened with the gear button in the top right corner
	settings: {
		open: "ସେଟିଂସ୍",
		close: "ବନ୍ଦ କରନ୍ତୁ",
		music: "ସଙ୍ଗୀତ",
		musicVolume: "ସଙ୍ଗୀତର ଶବ୍ଦ",
		effects: "ସାଉଣ୍ଡ ଇଫେକ୍ଟ",
		nextTrack: "ପରବର୍ତ୍ତୀ ଗୀତ",
		language: "ଭାଷା",
		// Also on the photosensitivity warning shown at the start
		reduceFlashing: "ଝଲସ କମାନ୍ତୁ",
		// The house picked at the start; tapping it starts the game again, to pick another
		house: "ଆପଣଙ୍କ ଘର",
	},
	tooltip: {
		hintButton: "ଏହା ପରେ କ'ଣ କରିବେ",
		next: {
			addWickAndOil: "ଏହା ପରେ: \"ଦୀପ\" ବାର୍‌ରୁ ସଳିତା ଓ ତେଲ ଏହା ଉପରକୁ ଟାଣନ୍ତୁ, ଯେକୌଣସି କ୍ରମରେ",
			addWick: "ଏହା ପରେ: \"ଦୀପ\" ବାର୍‌ରୁ ସଳିତା ଏହା ଉପରକୁ ଟାଣନ୍ତୁ",
			addOil: "ଏହା ପରେ: \"ଦୀପ\" ବାର୍‌ରୁ ତେଲ ଏହା ଉପରକୁ ଟାଣନ୍ତୁ",
			lightDiya: "ଏହା ପରେ: ଜାଳିବାକୁ \"ଦୀପ\" ବାର୍‌ରୁ ଦିଆସିଲି କାଠି ଏହା ଉପରକୁ ଟାଣି ସେଠାରେ ଧରି ରଖନ୍ତୁ, କିମ୍ବା ଦିଆସିଲି କାଠିରେ ଟ୍ୟାପ୍ କରନ୍ତୁ, ତା'ପରେ ଏଥିରେ",
			lightFirework: "ଏହା ପରେ: ଜାଳିବାକୁ \"ବାଣ\" ବାର୍‌ରୁ ଦିଆସିଲି କାଠି ଏହା ଉପରକୁ ଟାଣି ସେଠାରେ ଧରି ରଖନ୍ତୁ, କିମ୍ବା ଦିଆସିଲି କାଠିରେ ଟ୍ୟାପ୍ କରନ୍ତୁ, ତା'ପରେ ଏଥିରେ",
			addPaper: "ଏହା ପରେ: ଗୁଡ଼ାଇବାକୁ \"ଆକାଶଦୀପ ତିଆରି କରନ୍ତୁ\" ବାର୍‌ରୁ କାଗଜ ଏହା ଉପରକୁ ଟାଣନ୍ତୁ, କିମ୍ବା ଏଥିରେ ଟ୍ୟାପ୍ କରନ୍ତୁ, ତା'ପରେ କାଗଜରେ",
			addTails: "ଏହା ପରେ: \"ଆକାଶଦୀପ ତିଆରି କରନ୍ତୁ\" ବାର୍‌ରୁ ଝାଲର ଏହା ଉପରକୁ ଟାଣନ୍ତୁ, କିମ୍ବା ଏଥିରେ ଟ୍ୟାପ୍ କରନ୍ତୁ, ତା'ପରେ ଝାଲରରେ",
			addBulb: "ଏହା ପରେ: ଜାଳିବାକୁ \"ଆକାଶଦୀପ ତିଆରି କରନ୍ତୁ\" ବାର୍‌ରୁ ବଲ୍ବ ଏହା ଉପରକୁ ଟାଣନ୍ତୁ, କିମ୍ବା ଏଥିରେ ଟ୍ୟାପ୍ କରନ୍ତୁ, ତା'ପରେ ବଲ୍ବରେ",
		},
		diya: {
			name: "ଦୀପ",
			stack: "ତେଲ ଦୀପ। ଗୋଟିଏ ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
			needsWickAndOil: "ସଳିତା ଓ ତେଲ ଦରକାର",
			needsWick: "ସଳିତା ଦରକାର",
			needsOil: "ତେଲ ଦରକାର",
			ready: "ଦିଆସିଲିରେ ଜାଳିବାକୁ ପ୍ରସ୍ତୁତ",
			lit: "ଜଳୁଛି",
			turn: "ବୁଲାଇବାକୁ ଟ୍ୟାପ୍ କରନ୍ତୁ",
		},
		wick: {
			name: "ସଳିତା",
			hint: "ଦୀପ ଉପରକୁ ଟାଣି ତା' ଭିତରେ ଲଗାନ୍ତୁ",
		},
		oil: {
			name: "ତେଲ",
			hint: "ଦୀପ ଉପରକୁ ଟାଣି ତେଲ ଭରନ୍ତୁ",
		},
		matchstick: {
			name: "ଦିଆସିଲି କାଠି",
			diyaHint: "ଜାଳିବାକୁ ସଳିତା ଓ ତେଲ ଥିବା ଦୀପ ଉପରକୁ ଟାଣି ସେଠାରେ ଧରି ରଖନ୍ତୁ, କିମ୍ବା ଏଥିରେ ଟ୍ୟାପ୍ କରନ୍ତୁ, ତା'ପରେ ଦୀପରେ",
			fireworkHint: "ଜାଳିବାକୁ କୌଣସି ବାଣ ଉପରକୁ ଟାଣି ସେଠାରେ ଧରି ରଖନ୍ତୁ, କିମ୍ବା ଏଥିରେ ଟ୍ୟାପ୍ କରନ୍ତୁ, ତା'ପରେ ବାଣରେ",
		},
		anar: {
			name: "ଅନାର",
			stack: "ଫୁଆରା ଭଳି ବାଣ। ଗୋଟିଏ ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
		},
		laddi: {
			name: "ଲଡ଼ି ବାଣ",
			stack: "ଫୁଟକା ବାଣର ମାଳ। ଗୋଟିଏ ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
		},
		chakri: {
			name: "ଚକରି",
			stack: "ଭୂଇଁରେ ଘୂରୁଥିବା ଚକରି। ଗୋଟିଏ ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
		},
		sutli: {
			name: "ସୁତୁଲି ବୋମା",
			stack: "ସୁତୁଲିରେ ଟାଣ କରି ଗୁଡ଼ାଯାଇଥିବା ବୋମା। ଗୋଟିଏ ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
		},
		rocket: {
			name: "ରକେଟ୍",
			stack: "ବାଡ଼ିରେ ବନ୍ଧା ରକେଟ୍, ଖାଲି ବୋତଲରେ ଠିଆ। ଗୋଟିଏ ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
		},
		skyshot: {
			name: "ସ୍କାଏ ସଟ୍",
			stack: "ଆକାଶରେ ଉଚ୍ଚକୁ ଗୋଳା ଛାଡୁଥିବା ନଳୀ, ଯେଉଁଠି ତାହା ଫୁଟେ। ଗୋଟିଏ ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ",
		},
		kandil: {
			name: "ଆକାଶଦୀପ",
			needsPaper: "କାଗଜ ଦରକାର",
			needsTails: "ଝାଲର ଦରକାର",
			ready: "ବଲ୍ବ ପାଇଁ ପ୍ରସ୍ତୁତ",
			lit: "ଜଳୁଛି",
			move: "ପିଣ୍ଡା କିମ୍ବା ଘରକୁ ନେବାକୁ ଟାଣନ୍ତୁ, କିମ୍ବା ଢାଞ୍ଚା ଫେରାଇ ରଖିବାକୁ \"ଆକାଶଦୀପ ତିଆରି କରନ୍ତୁ\" ବାର୍ ଉପରକୁ ଟାଣନ୍ତୁ",
			frame: {
				name: "ଆକାଶଦୀପର ଢାଞ୍ଚା",
				stack: "ଆକାଶଦୀପ ପାଇଁ ବାଉଁଶର ଢାଞ୍ଚା। ତିଆରି କରିବାକୁ ଗୋଟିଏ ଟାଣି ପିଣ୍ଡାରେ ରଖନ୍ତୁ, କିମ୍ବା ଝୁଲାଇବାକୁ ଘରେ",
			},
			paper: {
				red: "ନାଲି କାଗଜ",
				orange: "କମଳା କାଗଜ",
				blue: "ନୀଳ କାଗଜ",
				mixed: "ରଙ୍ଗବେରଙ୍ଗ କାଗଜ",
				hint: "ଗୁଡ଼ାଇବାକୁ ଆକାଶଦୀପର ଢାଞ୍ଚା ଉପରକୁ ଟାଣନ୍ତୁ",
			},
			tails: {
				green: "ସବୁଜ ଝାଲର",
				red: "ନାଲି ଝାଲର",
				gold: "ସୁନେଲି ଝାଲର",
				mixed: "ରଙ୍ଗବେରଙ୍ଗ ଝାଲର",
				hint: "କାଗଜ ଗୁଡ଼ା ଆକାଶଦୀପ ଉପରକୁ ଟାଣନ୍ତୁ, ଯେପରି ତଳେ ଝୁଲିବ",
			},
			bulb: {
				name: "ବଲ୍ବ",
				hint: "ଜାଳିବାକୁ କାଗଜ ଓ ଝାଲର ଥିବା ଆକାଶଦୀପ ଉପରକୁ ଟାଣନ୍ତୁ",
			},
		},
		noneLeft: "ଆଉ ଗୋଟିଏ ବି ନାହିଁ",
		move: "ଘୁଞ୍ଚାଇବାକୁ ଟାଣନ୍ତୁ, କିମ୍ବା ଫେରାଇ ରଖିବାକୁ ବାର୍ ଉପରକୁ ଟାଣନ୍ତୁ",
		unlit: "ଦିଆସିଲିରେ ଜାଳନ୍ତୁ",
		spent: "ଜଳି ସରିଗଲା। ହଟାଇବାକୁ ପିଣ୍ଡାର ଅଳିଆ ଡବାକୁ ଟାଣନ୍ତୁ",
		// The waste bin on the porch, for burnt-out fireworks
		bin: {
			name: "ଅଳିଆ ଡବା",
			hint: "ଜଳି ସରିଥିବା ବାଣ ହଟାଇବାକୁ ଏଠାକୁ ଟାଣନ୍ତୁ",
		},
		lights: {
			name: "ଆଲୁଅ ମାଳ",
			red: "ନାଲି ଆଲୁଅ ମାଳ",
			orange: "କମଳା ଆଲୁଅ ମାଳ",
			yellow: "ହଳଦିଆ ଆଲୁଅ ମାଳ",
			green: "ସବୁଜ ଆଲୁଅ ମାଳ",
			blue: "ନୀଳ ଆଲୁଅ ମାଳ",
			white: "ଧଳା ଆଲୁଅ ମାଳ",
			mixed: "ରଙ୍ଗବେରଙ୍ଗ ଆଲୁଅ ମାଳ",
			hint: "ବାଛନ୍ତୁ, ତା'ପରେ ଘରର ଗୋଟିଏ ଜାଗାରୁ ଆଉ ଗୋଟିଏ ଜାଗାକୁ ଟାଣି ମାଳ ଝୁଲାନ୍ତୁ",
			move: "ଘୁଞ୍ଚାଇବାକୁ ଟାଣନ୍ତୁ, କିମ୍ବା କାଢ଼ିବାକୁ \"ଘର ସଜାନ୍ତୁ\" ବାର୍ ଉପରକୁ ଟାଣନ୍ତୁ",
		},
		rangoli: {
			// The first slot of the Draw Rangoli bar, which shows the design picked
			design: "ନିଜର ଡିଜାଇନ୍ ବନାଇବାକୁ ଟ୍ୟାପ୍ କରନ୍ତୁ, ତା'ପରେ ତାକୁ ରଖିବାକୁ ପିଣ୍ଡା ଚଟାଣରେ ଟ୍ୟାପ୍ କରନ୍ତୁ",
			clear: "ଲିଭାନ୍ତୁ",
			clearHint: "ଚଟାଣରୁ ପୂରା ଝୋଟି ଲିଭାଇଦିଏ",
		},
	},
} satisfies Translation

export default or
