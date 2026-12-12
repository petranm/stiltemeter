import {
  AppLanguage,
  CustomPlacement,
  EnvironmentId,
  EnvironmentTheme,
} from '../types/aquarium';

export const LANGUAGE_OPTIONS: { code: AppLanguage; label: string; nativeLabel: string }[] = [
  { code: 'nl', label: 'Nederlands', nativeLabel: 'Nederlands' },
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'de', label: 'Deutsch', nativeLabel: 'Deutsch' },
  { code: 'fr', label: 'Français', nativeLabel: 'Français' },
  { code: 'es', label: 'Español', nativeLabel: 'Español' },
  { code: 'uk', label: 'Українська', nativeLabel: 'Українська' },
  { code: 'it', label: 'Italiano', nativeLabel: 'Italiano' },
];

export interface TranslationBundle {
  appName: string;
  pageTitle: string;
  tabs: {
    omgeving: string;
    eigenVis: string;
    kleurplaten: string;
    uitleg: string;
  };
  fullscreen: string;
  exitFullscreen: string;
  quietCorner: string;
  exitQuietCorner: string;
  environments: Record<
    EnvironmentId,
    {
      label: string;
      shortLabel: string;
      singular: string;
      plural: string;
      hint: string;
      noiseAlert: string;
      celebrationTitle: string;
      celebrationBody: string;
    }
  >;
  themes: Record<EnvironmentTheme, string>;
  deck: {
    workTime: string;
    readyToStart: string;
    quietlyWorking: string;
    paused: string;
    pausedTooLoud: string;
    timesUp: string;
    min: string;
    startQuietWork: string;
    resume: string;
    pause: string;
    resetTooltip: string;
    micActive: string;
    micDenied: string;
    micConnecting: string;
    micOff: string;
    micStop: string;
    micStart: string;
    ambientOn: string;
    ambientOff: string;
    ambientTooltipNoMic: string;
    ambientTooltipOff: string;
    ambientTooltipOn: string;
    on: string;
    off: string;
    quiet: string;
    noisy: string;
    tooLoud: string;
    fromPct: string;
    silenceThreshold: string;
    test: string;
    calmModeLabel: string;
    calmModeShort: string;
    turnOnMicToMeasure: string;
    startMeterToCount: string;
    pausedShort: string;
    newItemIn: string;
    everySec: string;
    screen: string;
    corner: string;
    addItemPrefix: string;
    customDrawing: string;
    settings: string;
    closeSettings: string;
    modeTitle: string;
    modeGrowLabel: string;
    modeGrowDesc: string;
    modeCalmLabel: string;
    modeCalmDesc: string;
    languageTitle: string;
    elvesTitle: string;
    elvesShow: string;
    elvesCount: string;
    ruleSecondsLabel: string;
    startCountLabel: string;
    themeLabel: string;
    pauseOnNoise: string;
    sharkWarning: string;
    showNames: string;
    soundEffects: string;
    ambientVolume: string;
    desktopOfflineTitle: string;
    desktopOfflineDesc: string;
    installDesktopBtn: string;
    installedLabel: string;
    installHowBtn: string;
    offlineSaveBtn: string;
    offlineSaving: string;
    offlineSavedLabel: string;
    offlineFilesLabel: string;
    onlineLabel: string;
    offlineLabel: string;
    installHelpChromium: string;
    installHelpSafariMac: string;
    installHelpIOS: string;
    installHelpOther: string;
  };
  celebration: {
    workedMinutes: string;
    earnedWord: string;
    keepWatching: string;
    newPeriod: string;
    extraTime: string;
  };
  studio: {
    title: string;
    subtitle: string;
    step1Env: string;
    step2Placement: string;
    step3Template: string;
    freeDrawName: string;
    freeDrawSub: string;
    pencil: string;
    brush: string;
    fill: string;
    eraser: string;
    clear: string;
    uploadPhoto: string;
    uploadHint: string;
    nameLabel: string;
    namePlaceholder: string;
    sizeLabel: string;
    speedLabel: string;
    facingLabel: string;
    facingLeft: string;
    facingRight: string;
    poseLabel: string;
    poseRest: string;
    poseMove: string;
    poseAutoTip: string;
    saveBtn: string;
    updateBtn: string;
    galleryTitle: string;
    emptyGallery: string;
    editBtn: string;
    deleteBtn: string;
    backBtn: string;
    sizes: Record<'klein' | 'normaal' | 'groot', string>;
    speeds: Record<'rustig' | 'normaal' | 'vlot', string>;
    placements: Record<CustomPlacement, string>;
  };
  coloring: {
    title: string;
    printAllPrefix: string;
    printOne: string;
    colorDigitally: string;
    nameField: string;
    printTip: string;
    descriptions: Record<EnvironmentId, string>;
    printPrompts: Record<EnvironmentId, string>;
  };
  guide: {
    title: string;
    intro: string;
    s1Title: string;
    s1Body: string;
    s2Title: string;
    s2Body: string;
    s3Title: string;
    s3Body: string;
    s4Title: string;
    s4Body: string;
    backBtn: string;
    drawBtn: string;
  };
}

const NL: TranslationBundle = {
  appName: 'Stil werken',
  pageTitle: 'Stil werken — Digibord Tool',
  tabs: {
    omgeving: 'Omgeving',
    eigenVis: 'Eigen tekening',
    kleurplaten: 'Kleurplaten',
    uitleg: 'Uitleg',
  },
  fullscreen: 'Volledig scherm',
  exitFullscreen: 'Verlaat volledig scherm',
  quietCorner: 'Rustig hoekje',
  exitQuietCorner: 'Terug naar overzicht',
  environments: {
    aquarium: {
      label: 'Aquarium',
      shortLabel: 'Aquarium',
      singular: 'zeedier',
      plural: 'zeedieren',
      hint: 'Tik ergens om vissen te voeren · Als het vol is wisselen ze rustig door',
      noiseAlert: 'Het is te luid — even stil worden zodat de vissen rustig blijven',
      celebrationTitle: 'Prachtig stil gewerkt!',
      celebrationBody: 'Het aquarium zit vol rustige zeedieren.',
    },
    pakjeshuis: {
      label: 'Kerstman Pakjeshuis',
      shortLabel: 'Pakjeshuis',
      singular: 'versiering',
      plural: 'versieringen',
      hint: 'Als het stil is komen er kerstballen, lampjes, cadeautjes, een kerststalletje en een piek bij',
      noiseAlert: 'Sst... het is te luid — de kerstman wacht even met versieren',
      celebrationTitle: 'Het Pakjeshuis straalt!',
      celebrationBody: 'De kerstboom is helemaal versierd dankzij jullie rustige werk.',
    },
    'betoverd-bos': {
      label: 'Betoverd Bos',
      shortLabel: 'Betoverd Bos',
      singular: 'bosdier',
      plural: 'bosdieren',
      hint: 'Tik in het bos om nootjes te strooien · Dieren wandelen in en uit',
      noiseAlert: 'Het is te luid — de bosdieren verstoppen zich even',
      celebrationTitle: 'Sprookjesachtig stil gewerkt!',
      celebrationBody: 'Het hele Betoverde Bos is tot leven gekomen.',
    },
    kattencafe: {
      label: 'Kattencafé',
      shortLabel: 'Kattencafé',
      singular: 'kat',
      plural: 'katten',
      hint: 'Tik in het café om een bol wol te rollen · Katten lopen rustig in en uit',
      noiseAlert: 'Het is te luid — de katten houden even hun oortjes dicht',
      celebrationTitle: 'Heerlijk rustig gewerkt!',
      celebrationBody: 'Alle katten spinnen tevreden in het Kattencafé.',
    },
  },
  themes: {
    tropisch: 'Tropisch rif',
    diepzee: 'Diepzee',
    zonsondergang: 'Zonsondergang',
    haardvuur: 'Haardvuur',
    winternacht: 'Winternacht',
    kaarslicht: 'Kaarslicht',
    ochtendzon: 'Ochtendzon',
    herfstgoud: 'Herfstgoud',
    maanlicht: 'Maanlicht',
    ochtendlicht: 'Ochtendlicht',
    regenmiddag: 'Regenmiddag',
    avondgloed: 'Avondgloed',
  },
  deck: {
    workTime: 'Werktijd',
    readyToStart: 'Klaar om te starten',
    quietlyWorking: 'Stil aan het werk',
    paused: 'Gepauzeerd',
    pausedTooLoud: 'Gepauzeerd (te luid)',
    timesUp: 'Tijd is om!',
    min: 'min',
    startQuietWork: 'Start stil werken',
    resume: 'Hervatten',
    pause: 'Pauzeren',
    resetTooltip: 'Alles terugzetten',
    micActive: 'Microfoon actief',
    micDenied: 'Microfoon geblokkeerd',
    micConnecting: 'Verbinden...',
    micOff: 'Microfoon starten',
    micStop: 'Stoppen',
    micStart: 'Starten',
    ambientOn: 'Omgevingsgeluid aan',
    ambientOff: 'Geluid staat uit',
    ambientTooltipNoMic: 'Zet de microfoon aan om te meten; schakel optioneel rustig omgevingsgeluid in',
    ambientTooltipOff: 'Rustig achtergrondgeluid staat uit — klik om aan te zetten',
    ambientTooltipOn: 'Rustig achtergrondgeluid speelt — klik om te dempen',
    on: 'Aan',
    off: 'Uit',
    quiet: 'Stil',
    noisy: 'Rumoerig',
    tooLoud: 'Te luid',
    fromPct: 'vanaf',
    silenceThreshold: 'Stilte-drempel:',
    test: 'Test:',
    calmModeLabel: 'Sfeermodus (geen nieuwe items)',
    calmModeShort: 'Sfeermodus',
    turnOnMicToMeasure: 'Zet microfoon aan om te meten',
    startMeterToCount: 'Start timer & meter om te tellen',
    pausedShort: 'Gepauzeerd',
    newItemIn: 'Nieuw item over',
    everySec: 'Elke',
    screen: 'Scherm',
    corner: 'Hoekje',
    addItemPrefix: '+',
    customDrawing: 'Eigen tekening',
    settings: 'Instellingen',
    closeSettings: 'Instellingen sluiten',
    modeTitle: 'Werkmodus',
    modeGrowLabel: 'Groeien (items erbij)',
    modeGrowDesc: 'Als het stil is komen er items bij. Is het vol, dan wisselen dieren rustig door.',
    modeCalmLabel: 'Sfeermodus (alleen rondlopen)',
    modeCalmDesc: 'Geen nieuwe items — figuren lopen en zwemmen rustig door het beeld.',
    languageTitle: 'Taal / Language',
    elvesTitle: 'Kerstelfen (Pakjeshuis)',
    elvesShow: 'Elfen doen mee',
    elvesCount: 'Aantal elfen',
    ruleSecondsLabel: 'Nieuw item na elke',
    startCountLabel: 'Startaantal',
    themeLabel: 'Sfeer & thema',
    pauseOnNoise: 'Timer pauzeren bij te veel geluid',
    sharkWarning: 'Waarschuwingsfiguur tonen bij te veel geluid',
    showNames: 'Namen onder eigen tekeningen tonen',
    soundEffects: 'Subtiele beloningstoon aanzetten',
    ambientVolume: 'Volume achtergrondgeluid',
    desktopOfflineTitle: 'Op bureaublad & zonder internet gebruiken',
    desktopOfflineDesc:
      'Zet Stil werken met het speelse icoon op je bureaublad en sla alle platen en werelden op voor offline gebruik.',
    installDesktopBtn: 'Op bureaublad zetten',
    installedLabel: 'Staat op je apparaat',
    installHowBtn: 'Hoe zet ik dit op mijn bureaublad?',
    offlineSaveBtn: 'Downloaden / Offline opslaan',
    offlineSaving: 'Offline opslaan...',
    offlineSavedLabel: 'Klaar zonder internet',
    offlineFilesLabel: 'bestanden opgeslagen',
    onlineLabel: 'Online',
    offlineLabel: 'Offline modus actief',
    installHelpChromium:
      'Klik in Chrome of Edge rechtsboven in de adresbalk op het installatie-icoontje (computerscherm met pijltje) en kies "Installeren". Daarna start je Stil werken vanaf je bureaublad!',
    installHelpSafariMac:
      'Kies op Mac in Safari: Archief → Zet in Dock. Dan krijgt Stil werken zijn eigen icoon op je bureaublad/Dock.',
    installHelpIOS:
      'Tik op het Deel-icoontje (vierkantje met pijl omhoog) en kies "Zet op beginscherm".',
    installHelpOther:
      'Open dit venster in Chrome of Edge en kies in het browsermenu voor "App installeren" of "Snelkoppeling maken".',
  },
  celebration: {
    workedMinutes: 'Jullie hebben {min} minuten stil gewerkt',
    earnedWord: 'verdiend',
    keepWatching: 'Verder kijken',
    newPeriod: 'Nieuwe werktijd',
    extraTime: '+5 min erbij',
  },
  studio: {
    title: 'Eigen tekening & kleurplaatstudio',
    subtitle:
      'Kies een omgeving, kleur digitaal een sjabloon in of upload een papieren kleurplaat. Bewegende dieren houden automatisch dezelfde kleuren in beide houdingen!',
    step1Env: '1. Kies omgeving',
    step2Placement: '2. Waar komt het?',
    step3Template: '3. Kies sjabloon of vrij tekenen',
    freeDrawName: 'Vrij tekenen',
    freeDrawSub: 'Teken je eigen figuur',
    pencil: 'Potlood',
    brush: 'Kwast',
    fill: 'Vullen',
    eraser: 'Gum',
    clear: 'Wissen',
    uploadPhoto: 'Foto uploaden',
    uploadHint: 'Wit papier wordt transparant gemaakt',
    nameLabel: 'Naam van leerling of figuur',
    namePlaceholder: 'Bijv. Sara, Milo of Blauwe Vis',
    sizeLabel: 'Grootte',
    speedLabel: 'Snelheid',
    facingLabel: 'Kijkrichting',
    facingLeft: 'Naar links',
    facingRight: 'Naar rechts',
    poseLabel: 'Beweeg-voorbeeld',
    poseRest: 'Rustpose',
    poseMove: 'Bewegend',
    poseAutoTip: 'Beide houdingen krijgen automatisch exact dezelfde inkleuring.',
    saveBtn: 'Toevoegen aan omgeving',
    updateBtn: 'Wijzigingen opslaan',
    galleryTitle: 'Opgeslagen tekeningen',
    emptyGallery: 'Nog geen eigen tekeningen voor deze omgeving.',
    editBtn: 'Bewerken',
    deleteBtn: 'Verwijderen',
    backBtn: 'Terug naar omgeving',
    sizes: { klein: 'Klein', normaal: 'Normaal', groot: 'Groot' },
    speeds: { rustig: 'Rustig', normaal: 'Normaal', vlot: 'Vlot' },
    placements: {
      swim: 'Zwemt door het water',
      air: 'Zweeft / fladdert in de lucht',
      floor: 'Loopt op de vloer / het pad',
      perch: 'Zit op een gezellige plek',
      tree: 'Hangt in de kerstboom',
    },
  },
  coloring: {
    title: 'Kleurplaten voor de klas',
    printAllPrefix: 'Print alle platen:',
    printOne: 'Printen',
    colorDigitally: 'Digitaal kleuren',
    nameField: 'Naam: ________________________',
    printTip:
      'Tip voor de leerkracht: maak een duidelijke foto recht van boven bij goed licht en upload onder ‘Eigen tekening’.',
    descriptions: {
      aquarium:
        'Print onderstaande zeedieren uit voor je leerlingen. Na het inkleuren upload je een foto onder ‘Eigen tekening’ zodat het zeedier echt meezwemt.',
      pakjeshuis:
        'Print kerstballen, sterren, klokjes, cadeautjes of een sneeuwpop uit. Upload een foto om ze in de kerstboom te hangen of op de vloer te zetten.',
      'betoverd-bos':
        'Print bosdieren, vlinders of een sprookjes-paddenstoel uit. Na het uploaden huppelen of fladderen de tekeningen van de klas door het bos.',
      kattencafe:
        'Print katten, slapende kittens, wolbollen of kattencupcakes uit. Upload een foto om ze gezellig in het kattencafé te plaatsen.',
    },
    printPrompts: {
      aquarium: 'Kleur het zeedier mooi in met felle kleuren. Zo zwemt jouw tekening straks op het digibord!',
      pakjeshuis: 'Kleur jouw kerstversiering mooi in. Straks hangt of staat jouw tekening in het pakjeshuis van de kerstman!',
      'betoverd-bos': 'Kleur jouw bosdier of paddenstoel mooi in. Straks komt jouw tekening tot leven in het Betoverde Bos!',
      kattencafe: 'Kleur jouw kat of lekkernij mooi in. Straks krijgt jouw tekening een gezellig plekje in het Kattencafé!',
    },
  },
  guide: {
    title: 'Zo gebruik je Stil werken in de klas',
    intro:
      'Kies uit het Aquarium, het Kerstman Pakjeshuis, het Betoverde Bos of het Kattencafé. Hoe stiller de klas werkt, hoe rustiger en gezelliger de wereld op het digibord blijft.',
    s1Title: '01. Geluidsmeter afstellen',
    s1Body:
      'Klik onder het scherm op Microfoon starten en geef de browser toestemming. Met de schuifregelaar Stilte-drempel stel je in hoe streng de meter is.',
    s2Title: '02. Groeien of Sfeermodus',
    s2Body:
      'Kies bij Instellingen voor Groeien (er komen steeds items bij, en als het vol is wisselen figuren rustig door) of voor Sfeermodus (figuren lopen en zwemmen rustig rond zonder extra items).',
    s3Title: '03. Kleurplaten & bewegende eigen tekeningen',
    s3Body:
      'Print onder Kleurplaten een tekening uit of kleur direct digitaal onder Eigen tekening. Bewegende katten, dieren en zeedieren veranderen tijdens het bewegen van houding met precies dezelfde kleuren.',
    s4Title: '04. Digibord & Offline op je computer',
    s4Body:
      'Gebruik Volledig scherm (toets F) en Spatiebalk om te pauzeren. Onder Instellingen zet je Stil werken met één klik op je bureaublad en sla je alles op voor gebruik zonder internet.',
    backBtn: 'Terug naar de omgeving',
    drawBtn: 'Eigen tekening maken',
  },
};

const EN: TranslationBundle = {
  appName: 'Quiet Work',
  pageTitle: 'Quiet Work — Classroom Board Tool',
  tabs: {
    omgeving: 'Scene',
    eigenVis: 'Custom Drawing',
    kleurplaten: 'Coloring Pages',
    uitleg: 'Guide',
  },
  fullscreen: 'Fullscreen',
  exitFullscreen: 'Exit fullscreen',
  quietCorner: 'Quiet Corner',
  exitQuietCorner: 'Back to overview',
  environments: {
    aquarium: {
      label: 'Aquarium',
      shortLabel: 'Aquarium',
      singular: 'sea creature',
      plural: 'sea creatures',
      hint: 'Tap anywhere to feed the fish · When full, creatures gently cycle in and out',
      noiseAlert: 'Too loud — let’s quiet down so the fish stay calm',
      celebrationTitle: 'Wonderful quiet work!',
      celebrationBody: 'The aquarium is thriving with calm sea creatures.',
    },
    pakjeshuis: {
      label: "Santa's Workshop",
      shortLabel: 'Workshop',
      singular: 'decoration',
      plural: 'decorations',
      hint: 'While quiet, ornaments, lights, gifts, a nativity scene, and the star appear',
      noiseAlert: 'Shh... too loud — Santa pauses decorating until it’s quiet',
      celebrationTitle: 'The Workshop shines!',
      celebrationBody: 'The Christmas tree is fully decorated thanks to your quiet focus.',
    },
    'betoverd-bos': {
      label: 'Enchanted Forest',
      shortLabel: 'Forest',
      singular: 'woodland animal',
      plural: 'woodland animals',
      hint: 'Tap in the forest to scatter acorns · Woodland animals stroll in and out',
      noiseAlert: 'Too loud — the forest animals are hiding for a moment',
      celebrationTitle: 'Magical quiet work!',
      celebrationBody: 'The whole Enchanted Forest came peacefully to life.',
    },
    kattencafe: {
      label: 'Cat Café',
      shortLabel: 'Cat Café',
      singular: 'cat',
      plural: 'cats',
      hint: 'Tap in the café to toss a yarn ball · Cats calmly wander in and out',
      noiseAlert: 'Too loud — the cats are covering their ears for a moment',
      celebrationTitle: 'Purr-fect quiet focus!',
      celebrationBody: 'Every cat in the café is purring happily.',
    },
  },
  themes: {
    tropisch: 'Tropical Reef',
    diepzee: 'Deep Sea',
    zonsondergang: 'Sunset',
    haardvuur: 'Fireplace',
    winternacht: 'Winter Night',
    kaarslicht: 'Candlelight',
    ochtendzon: 'Morning Sun',
    herfstgoud: 'Autumn Gold',
    maanlicht: 'Moonlight',
    ochtendlicht: 'Morning Light',
    regenmiddag: 'Rainy Afternoon',
    avondgloed: 'Evening Glow',
  },
  deck: {
    workTime: 'Work time',
    readyToStart: 'Ready to start',
    quietlyWorking: 'Working quietly',
    paused: 'Paused',
    pausedTooLoud: 'Paused (too loud)',
    timesUp: "Time's up!",
    min: 'min',
    startQuietWork: 'Start quiet work',
    resume: 'Resume',
    pause: 'Pause',
    resetTooltip: 'Reset everything',
    micActive: 'Microphone active',
    micDenied: 'Microphone blocked',
    micConnecting: 'Connecting...',
    micOff: 'Start microphone',
    micStop: 'Stop',
    micStart: 'Start',
    ambientOn: 'Ambient sound on',
    ambientOff: 'Sound is off',
    ambientTooltipNoMic: 'Turn on the microphone to measure; optionally enable calm ambient audio',
    ambientTooltipOff: 'Calm ambient audio is off — click to turn on',
    ambientTooltipOn: 'Calm ambient audio is playing — click to mute',
    on: 'On',
    off: 'Off',
    quiet: 'Quiet',
    noisy: 'Noisy',
    tooLoud: 'Too loud',
    fromPct: 'from',
    silenceThreshold: 'Quiet threshold:',
    test: 'Test:',
    calmModeLabel: 'Ambient mode (no items added)',
    calmModeShort: 'Ambient mode',
    turnOnMicToMeasure: 'Turn on microphone to measure',
    startMeterToCount: 'Start timer & meter to count',
    pausedShort: 'Paused',
    newItemIn: 'New item in',
    everySec: 'Every',
    screen: 'Screen',
    corner: 'Corner',
    addItemPrefix: '+',
    customDrawing: 'Custom drawing',
    settings: 'Settings',
    closeSettings: 'Close settings',
    modeTitle: 'Work mode',
    modeGrowLabel: 'Growing (add rewards)',
    modeGrowDesc: 'Quiet work adds new items. When full, animals gracefully cycle.',
    modeCalmLabel: 'Ambient mode (calm scene only)',
    modeCalmDesc: 'No items added — characters calmly walk and swim around.',
    languageTitle: 'Language / Taal',
    elvesTitle: "Christmas Elves (Workshop)",
    elvesShow: 'Include elves',
    elvesCount: 'Number of elves',
    ruleSecondsLabel: 'New item every',
    startCountLabel: 'Starting count',
    themeLabel: 'Mood & lighting',
    pauseOnNoise: 'Pause timer when too loud',
    sharkWarning: 'Show warning character when too loud',
    showNames: 'Show student names under custom drawings',
    soundEffects: 'Play gentle reward chimes',
    ambientVolume: 'Ambient audio volume',
    desktopOfflineTitle: 'Desktop shortcut & offline mode',
    desktopOfflineDesc:
      'Add Quiet Work to your desktop with its playful icon and save all scenes for offline use without internet.',
    installDesktopBtn: 'Add to desktop',
    installedLabel: 'Installed on device',
    installHowBtn: 'How to add to desktop?',
    offlineSaveBtn: 'Download / Save offline',
    offlineSaving: 'Saving offline...',
    offlineSavedLabel: 'Ready without internet',
    offlineFilesLabel: 'files cached',
    onlineLabel: 'Online',
    offlineLabel: 'Offline ready',
    installHelpChromium:
      'In Chrome or Edge, click the Install icon (monitor with arrow) in the top-right address bar and select "Install". Quiet Work will open from your desktop!',
    installHelpSafariMac:
      'In Safari on Mac, click File → Add to Dock to get the Quiet Work icon on your Dock/desktop.',
    installHelpIOS:
      'Tap the Share icon and choose "Add to Home Screen".',
    installHelpOther:
      'Open in Chrome or Edge and choose "Install app" or "Create shortcut" from the browser menu.',
  },
  celebration: {
    workedMinutes: 'You worked quietly for {min} minutes',
    earnedWord: 'earned',
    keepWatching: 'Keep watching',
    newPeriod: 'New session',
    extraTime: '+5 min',
  },
  studio: {
    title: 'Custom Drawing & Coloring Studio',
    subtitle:
      'Pick a scene, color a template digitally, or upload a paper drawing. Moving animals automatically keep your exact colors in both poses!',
    step1Env: '1. Choose scene',
    step2Placement: '2. Where does it go?',
    step3Template: '3. Choose template or free draw',
    freeDrawName: 'Free draw',
    freeDrawSub: 'Draw your own character',
    pencil: 'Pencil',
    brush: 'Brush',
    fill: 'Fill',
    eraser: 'Eraser',
    clear: 'Clear',
    uploadPhoto: 'Upload photo',
    uploadHint: 'White paper becomes transparent automatically',
    nameLabel: 'Student or character name',
    namePlaceholder: 'e.g. Emma, Leo, or Blue Fish',
    sizeLabel: 'Size',
    speedLabel: 'Speed',
    facingLabel: 'Facing',
    facingLeft: 'Facing left',
    facingRight: 'Facing right',
    poseLabel: 'Movement preview',
    poseRest: 'Resting',
    poseMove: 'Moving',
    poseAutoTip: 'Both poses automatically keep the exact same painted colors.',
    saveBtn: 'Add to scene',
    updateBtn: 'Save changes',
    galleryTitle: 'Saved drawings',
    emptyGallery: 'No custom drawings for this scene yet.',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    backBtn: 'Back to scene',
    sizes: { klein: 'Small', normaal: 'Normal', groot: 'Large' },
    speeds: { rustig: 'Calm', normaal: 'Normal', vlot: 'Lively' },
    placements: {
      swim: 'Swims in the water',
      air: 'Floats / flutters in the air',
      floor: 'Walks on the floor / path',
      perch: 'Rests in a cozy spot',
      tree: 'Hangs on the Christmas tree',
    },
  },
  coloring: {
    title: 'Classroom Coloring Pages',
    printAllPrefix: 'Print all:',
    printOne: 'Print',
    colorDigitally: 'Color digitally',
    nameField: 'Name: ________________________',
    printTip:
      'Teacher tip: take a clear overhead photo in good lighting and upload it under Custom Drawing.',
    descriptions: {
      aquarium:
        'Print these sea creatures for students. Once colored, upload a photo under Custom Drawing so it swims on the board.',
      pakjeshuis:
        'Print ornaments, stars, bells, presents, or a snowman. Upload a photo to hang them on the tree or place them on the floor.',
      'betoverd-bos':
        'Print woodland animals, butterflies, or a fairy mushroom. Upload photos so student drawings hop and flutter through the forest.',
      kattencafe:
        'Print cats, sleepy kittens, yarn balls, or cat cupcakes. Upload a photo to give them a cozy spot in the Cat Café.',
    },
    printPrompts: {
      aquarium: 'Color your sea creature brightly so it can swim on the classroom board!',
      pakjeshuis: "Color your holiday decoration neatly — soon it will shine in Santa's Workshop!",
      'betoverd-bos': 'Color your forest friend or mushroom — soon it will come alive in the Enchanted Forest!',
      kattencafe: 'Color your cat or treat neatly — soon it will relax in the Cat Café!',
    },
  },
  guide: {
    title: 'How to use Quiet Work in class',
    intro:
      "Choose from Aquarium, Santa's Workshop, Enchanted Forest, or Cat Café. The quieter the class works, the livelier and cozier the scene becomes.",
    s1Title: '01. Calibrate the noise meter',
    s1Body:
      'Click Start microphone below the scene and grant permission. Use the Quiet threshold slider to adjust sensitivity.',
    s2Title: '02. Growing or Ambient mode',
    s2Body:
      'Choose Growing in Settings (rewards appear over time and cycle smoothly when full) or Ambient mode (characters calmly stroll and swim without adding items).',
    s3Title: '03. Coloring sheets & animated custom drawings',
    s3Body:
      'Print coloring pages or color digitally under Custom Drawing. Moving cats, woodland animals, and fish automatically switch poses while keeping the exact same colors.',
    s4Title: '04. Classroom board & Offline desktop use',
    s4Body:
      'Use Fullscreen (key F) and Spacebar to pause. In Settings you can add Quiet Work to your desktop and save all assets for offline use without internet.',
    backBtn: 'Back to scene',
    drawBtn: 'Create custom drawing',
  },
};

const DE: TranslationBundle = {
  appName: 'Leise arbeiten',
  pageTitle: 'Leise arbeiten — Klassenzimmer-Tool',
  tabs: {
    omgeving: 'Welt',
    eigenVis: 'Eigene Zeichnung',
    kleurplaten: 'Ausmalbilder',
    uitleg: 'Anleitung',
  },
  fullscreen: 'Vollbild',
  exitFullscreen: 'Vollbild beenden',
  quietCorner: 'Ruheecke',
  exitQuietCorner: 'Zurück zur Übersicht',
  environments: {
    aquarium: {
      label: 'Aquarium',
      shortLabel: 'Aquarium',
      singular: 'Meerestier',
      plural: 'Meerestiere',
      hint: 'Tippe ins Wasser zum Füttern · Wenn es voll ist, wechseln die Tiere ruhig durch',
      noiseAlert: 'Zu laut — bitte leise werden, damit die Fische ruhig bleiben',
      celebrationTitle: 'Wunderbar leise gearbeitet!',
      celebrationBody: 'Das Aquarium ist voller ruhiger Meerestiere.',
    },
    pakjeshuis: {
      label: 'Weihnachtswerkstatt',
      shortLabel: 'Werkstatt',
      singular: 'Dekoration',
      plural: 'Dekorationen',
      hint: 'Wenn es leise ist, erscheinen Christbaumkugeln, Lichter, Geschenke, Krippe und Stern',
      noiseAlert: 'Pst... zu laut — der Weihnachtsmann wartet kurz mit dem Schmücken',
      celebrationTitle: 'Die Werkstatt strahlt!',
      celebrationBody: 'Der Weihnachtsbaum ist dank eurer ruhigen Arbeit festlich geschmückt.',
    },
    'betoverd-bos': {
      label: 'Zauberwald',
      shortLabel: 'Zauberwald',
      singular: 'Waldtier',
      plural: 'Waldtiere',
      hint: 'Tippe in den Wald, um Nüsse zu streuen · Tiere wandern ein und aus',
      noiseAlert: 'Zu laut — die Waldtiere verstecken sich kurz',
      celebrationTitle: 'Märchenhaft leise gearbeitet!',
      celebrationBody: 'Der ganze Zauberwald ist friedlich zum Leben erwacht.',
    },
    kattencafe: {
      label: 'Katzencafé',
      shortLabel: 'Katzencafé',
      singular: 'Katze',
      plural: 'Katzen',
      hint: 'Tippe ins Café für ein Wollknäuel · Katzen schlendern ruhig ein und aus',
      noiseAlert: 'Zu laut — die Katzen halten sich kurz die Ohren zu',
      celebrationTitle: 'Schnurrend leise gearbeitet!',
      celebrationBody: 'Alle Katzen schnurren zufrieden im Katzencafé.',
    },
  },
  themes: {
    tropisch: 'Tropenriff',
    diepzee: 'Tiefsee',
    zonsondergang: 'Sonnenuntergang',
    haardvuur: 'Kaminfeuer',
    winternacht: 'Winternacht',
    kaarslicht: 'Kerzenlicht',
    ochtendzon: 'Morgensonne',
    herfstgoud: 'Herbstgold',
    maanlicht: 'Mondlicht',
    ochtendlicht: 'Morgenlicht',
    regenmiddag: 'Regennachmittag',
    avondgloed: 'Abendrot',
  },
  deck: {
    workTime: 'Arbeitszeit',
    readyToStart: 'Bereit zum Start',
    quietlyWorking: 'Leise am Arbeiten',
    paused: 'Pausiert',
    pausedTooLoud: 'Pausiert (zu laut)',
    timesUp: 'Zeit ist um!',
    min: 'Min',
    startQuietWork: 'Leise arbeiten starten',
    resume: 'Fortsetzen',
    pause: 'Pause',
    resetTooltip: 'Alles zurücksetzen',
    micActive: 'Mikrofon aktiv',
    micDenied: 'Mikrofon blockiert',
    micConnecting: 'Verbinden...',
    micOff: 'Mikrofon starten',
    micStop: 'Stoppen',
    micStart: 'Starten',
    ambientOn: 'Hintergrundton an',
    ambientOff: 'Ton ist aus',
    ambientTooltipNoMic: 'Mikrofon einschalten zum Messen; optional ruhigen Ton aktivieren',
    ambientTooltipOff: 'Ruhiger Hintergrundton aus — zum Einschalten klicken',
    ambientTooltipOn: 'Ruhiger Hintergrundton spielt — zum Stummschalten klicken',
    on: 'An',
    off: 'Aus',
    quiet: 'Leise',
    noisy: 'Unruhig',
    tooLoud: 'Zu laut',
    fromPct: 'ab',
    silenceThreshold: 'Ruheschwelle:',
    test: 'Test:',
    calmModeLabel: 'Stimmungsmodus (keine neuen Elemente)',
    calmModeShort: 'Stimmungsmodus',
    turnOnMicToMeasure: 'Mikrofon zum Messen einschalten',
    startMeterToCount: 'Timer & Meter zum Zählen starten',
    pausedShort: 'Pausiert',
    newItemIn: 'Nächstes Element in',
    everySec: 'Alle',
    screen: 'Bildschirm',
    corner: 'Ecke',
    addItemPrefix: '+',
    customDrawing: 'Eigene Zeichnung',
    settings: 'Einstellungen',
    closeSettings: 'Einstellungen schließen',
    modeTitle: 'Arbeitsmodus',
    modeGrowLabel: 'Wachsen (Elemente dazu)',
    modeGrowDesc: 'Bei Ruhe kommen Elemente hinzu. Wenn voll, wechseln Tiere sanft durch.',
    modeCalmLabel: 'Stimmungsmodus (nur ruhige Bewegung)',
    modeCalmDesc: 'Keine neuen Elemente — Figuren laufen und schwimmen ruhig umher.',
    languageTitle: 'Sprache / Language',
    elvesTitle: 'Weihnachtselfen (Werkstatt)',
    elvesShow: 'Elfen mitmachen lassen',
    elvesCount: 'Anzahl Elfen',
    ruleSecondsLabel: 'Neues Element alle',
    startCountLabel: 'Startanzahl',
    themeLabel: 'Stimmung & Thema',
    pauseOnNoise: 'Timer bei Lärm pausieren',
    sharkWarning: 'Warnfigur bei zu viel Lärm anzeigen',
    showNames: 'Namen unter eigenen Zeichnungen anzeigen',
    soundEffects: 'Sanften Belohnungston abspielen',
    ambientVolume: 'Lautstärke Hintergrundton',
    desktopOfflineTitle: 'Desktop-Symbol & Offline-Nutzung',
    desktopOfflineDesc:
      'Lege Leise arbeiten mit eigenem Symbol auf den Desktop und speichere alles für die Offline-Nutzung.',
    installDesktopBtn: 'Auf den Desktop legen',
    installedLabel: 'Auf dem Gerät installiert',
    installHowBtn: 'Wie auf den Desktop legen?',
    offlineSaveBtn: 'Herunterladen / Offline speichern',
    offlineSaving: 'Wird offline gespeichert...',
    offlineSavedLabel: 'Ohne Internet bereit',
    offlineFilesLabel: 'Dateien gespeichert',
    onlineLabel: 'Online',
    offlineLabel: 'Offline bereit',
    installHelpChromium:
      'Klicke in Chrome oder Edge rechts in der Adressleiste auf das Installieren-Symbol und wähle „Installieren“.',
    installHelpSafariMac:
      'Wähle in Safari auf dem Mac: Ablage → Zum Dock hinzufügen.',
    installHelpIOS:
      'Tippe auf Teilen und wähle „Zum Home-Bildschirm“.',
    installHelpOther:
      'Öffne die Seite in Chrome oder Edge und wähle im Menü „App installieren“.',
  },
  celebration: {
    workedMinutes: 'Ihr habt {min} Minuten leise gearbeitet',
    earnedWord: 'gesammelt',
    keepWatching: 'Weiter ansehen',
    newPeriod: 'Neue Arbeitszeit',
    extraTime: '+5 Min',
  },
  studio: {
    title: 'Zeichen- & Ausmalstudio',
    subtitle:
      'Wähle eine Welt, male digital aus oder lade ein Foto hoch. Laufende Tiere behalten in beiden Posen exakt deine Farben!',
    step1Env: '1. Welt wählen',
    step2Placement: '2. Wo soll es erscheinen?',
    step3Template: '3. Vorlage wählen oder frei zeichnen',
    freeDrawName: 'Frei zeichnen',
    freeDrawSub: 'Eigene Figur malen',
    pencil: 'Stift',
    brush: 'Pinsel',
    fill: 'Füllen',
    eraser: 'Radierer',
    clear: 'Löschen',
    uploadPhoto: 'Foto hochladen',
    uploadHint: 'Weißes Papier wird automatisch transparent',
    nameLabel: 'Name des Kindes oder der Figur',
    namePlaceholder: 'z. B. Mia, Leo oder Blauer Fisch',
    sizeLabel: 'Größe',
    speedLabel: 'Tempo',
    facingLabel: 'Blickrichtung',
    facingLeft: 'Nach links',
    facingRight: 'Nach rechts',
    poseLabel: 'Bewegungsvorschau',
    poseRest: 'Ruhepose',
    poseMove: 'Bewegend',
    poseAutoTip: 'Beide Posen übernehmen automatisch genau dieselbe Ausmalung.',
    saveBtn: 'Zur Welt hinzufügen',
    updateBtn: 'Änderungen speichern',
    galleryTitle: 'Gespeicherte Zeichnungen',
    emptyGallery: 'Noch keine eigenen Zeichnungen für diese Welt.',
    editBtn: 'Bearbeiten',
    deleteBtn: 'Löschen',
    backBtn: 'Zurück zur Welt',
    sizes: { klein: 'Klein', normaal: 'Normal', groot: 'Groß' },
    speeds: { rustig: 'Ruhig', normaal: 'Normal', vlot: 'Lebhaft' },
    placements: {
      swim: 'Schwimmt im Wasser',
      air: 'Schwebt / flattert in der Luft',
      floor: 'Läuft auf dem Boden / Weg',
      perch: 'Sitzt auf einem gemütlichen Platz',
      tree: 'Hängt am Weihnachtsbaum',
    },
  },
  coloring: {
    title: 'Ausmalbilder für die Klasse',
    printAllPrefix: 'Alle drucken:',
    printOne: 'Drucken',
    colorDigitally: 'Digital ausmalen',
    nameField: 'Name: ________________________',
    printTip:
      'Tipp: Fotografiere das Bild bei gutem Licht von oben und lade es unter „Eigene Zeichnung“ hoch.',
    descriptions: {
      aquarium: 'Drucke Meerestiere aus. Nach dem Ausmalen schwimmt jedes Foto im Aquarium mit.',
      pakjeshuis: 'Drucke Kugeln, Sterne, Glocken, Geschenke oder Schneemann aus.',
      'betoverd-bos': 'Drucke Waldtiere, Schmetterlinge oder Pilze aus.',
      kattencafe: 'Drucke Katzen, Kätzchen, Wollknäuel oder Cupcakes aus.',
    },
    printPrompts: {
      aquarium: 'Male dein Meerestier bunt aus — bald schwimmt es auf dem Whiteboard!',
      pakjeshuis: 'Male deine Weihnachtsdeko schön aus — bald glänzt sie in der Werkstatt!',
      'betoverd-bos': 'Male dein Waldtier aus — bald erwacht es im Zauberwald zum Leben!',
      kattencafe: 'Male deine Katze schön aus — bald findet sie im Katzencafé ihren Platz!',
    },
  },
  guide: {
    title: 'So nutzt du Leise arbeiten in der Klasse',
    intro:
      'Wähle zwischen Aquarium, Weihnachtswerkstatt, Zauberwald oder Katzencafé.',
    s1Title: '01. Geräuschmesser einstellen',
    s1Body: 'Klicke auf Mikrofon starten und stelle die Ruheschwelle mit dem Regler ein.',
    s2Title: '02. Wachsen oder Stimmungsmodus',
    s2Body:
      'Wähle in den Einstellungen zwischen Wachsen (mit Wechsel bei vollem Bild) und Stimmungsmodus.',
    s3Title: '03. Ausmalbilder & animierte Zeichnungen',
    s3Body:
      'Eigene Tiere wechseln beim Laufen oder Schwimmen automatisch die Pose mit denselben Farben.',
    s4Title: '04. Desktop & Offline-Modus',
    s4Body:
      'Speichere die App in den Einstellungen auf dem Desktop und lade alle Dateien für den Offline-Betrieb.',
    backBtn: 'Zurück zur Welt',
    drawBtn: 'Eigene Zeichnung erstellen',
  },
};

const FR: TranslationBundle = {
  appName: 'Travail silencieux',
  pageTitle: 'Travail silencieux — Outil de classe',
  tabs: {
    omgeving: 'Univers',
    eigenVis: 'Dessin perso',
    kleurplaten: 'Coloriages',
    uitleg: 'Guide',
  },
  fullscreen: 'Plein écran',
  exitFullscreen: 'Quitter le plein écran',
  quietCorner: 'Coin calme',
  exitQuietCorner: "Retour à l'aperçu",
  environments: {
    aquarium: {
      label: 'Aquarium',
      shortLabel: 'Aquarium',
      singular: 'créature',
      plural: 'créatures',
      hint: 'Touchez l’eau pour nourrir · Quand c’est plein, les animaux se relaient doucement',
      noiseAlert: 'Trop bruyant — retrouvons le calme pour rassurer les poissons',
      celebrationTitle: 'Magnifique travail silencieux !',
      celebrationBody: 'L’aquarium est rempli de créatures paisibles.',
    },
    pakjeshuis: {
      label: 'Atelier du Père Noël',
      shortLabel: 'Atelier',
      singular: 'décoration',
      plural: 'décorations',
      hint: 'Dans le calme apparaissent boules, guirlandes, cadeaux, crèche et étoile',
      noiseAlert: 'Chut... trop de bruit — le Père Noël attend le calme pour décorer',
      celebrationTitle: 'L’Atelier scintille !',
      celebrationBody: 'Le sapin est entièrement décoré grâce à votre calme.',
    },
    'betoverd-bos': {
      label: 'Forêt Enchantée',
      shortLabel: 'Forêt',
      singular: 'animal',
      plural: 'animaux',
      hint: 'Touchez la forêt pour jeter des glands · Les animaux entrent et sortent doucement',
      noiseAlert: 'Trop bruyant — les animaux de la forêt se cachent un instant',
      celebrationTitle: 'Calme féerique !',
      celebrationBody: 'Toute la Forêt Enchantée s’est animée paisiblement.',
    },
    kattencafe: {
      label: 'Café des Chats',
      shortLabel: 'Café Chats',
      singular: 'chat',
      plural: 'chats',
      hint: 'Touchez le café pour lancer une pelote · Les chats se promènent tranquillement',
      noiseAlert: 'Trop bruyant — les chats se bouchent les oreilles un instant',
      celebrationTitle: 'Un calme ronronnant !',
      celebrationBody: 'Tous les chats ronronnent joyeusement.',
    },
  },
  themes: {
    tropisch: 'Récif tropical',
    diepzee: 'Grands fonds',
    zonsondergang: 'Coucher de soleil',
    haardvuur: 'Feu de cheminée',
    winternacht: 'Nuit d’hiver',
    kaarslicht: 'À la bougie',
    ochtendzon: 'Soleil matinal',
    herfstgoud: 'Or d’automne',
    maanlicht: 'Clair de lune',
    ochtendlicht: 'Lumière du matin',
    regenmiddag: 'Après-midi pluvieux',
    avondgloed: 'Lueur du soir',
  },
  deck: {
    workTime: 'Temps de travail',
    readyToStart: 'Prêt à démarrer',
    quietlyWorking: 'Travail silencieux',
    paused: 'En pause',
    pausedTooLoud: 'En pause (trop bruyant)',
    timesUp: 'Temps écoulé !',
    min: 'min',
    startQuietWork: 'Démarrer le calme',
    resume: 'Reprendre',
    pause: 'Pause',
    resetTooltip: 'Tout réinitialiser',
    micActive: 'Micro actif',
    micDenied: 'Micro bloqué',
    micConnecting: 'Connexion...',
    micOff: 'Activer le micro',
    micStop: 'Arrêter',
    micStart: 'Démarrer',
    ambientOn: 'Son ambiant activé',
    ambientOff: 'Son désactivé',
    ambientTooltipNoMic: 'Activez le micro pour mesurer ; activez le son ambiant en option',
    ambientTooltipOff: 'Son ambiant coupé — cliquer pour activer',
    ambientTooltipOn: 'Son ambiant actif — cliquer pour couper',
    on: 'Oui',
    off: 'Non',
    quiet: 'Calme',
    noisy: 'Agité',
    tooLoud: 'Trop fort',
    fromPct: 'dès',
    silenceThreshold: 'Seuil de silence :',
    test: 'Test :',
    calmModeLabel: 'Mode ambiance (sans ajouts)',
    calmModeShort: 'Mode ambiance',
    turnOnMicToMeasure: 'Activez le micro pour mesurer',
    startMeterToCount: 'Démarrez le minuteur pour compter',
    pausedShort: 'En pause',
    newItemIn: 'Nouvel élément dans',
    everySec: 'Toutes les',
    screen: 'Écran',
    corner: 'Coin',
    addItemPrefix: '+',
    customDrawing: 'Dessin perso',
    settings: 'Paramètres',
    closeSettings: 'Fermer les paramètres',
    modeTitle: 'Mode de fonctionnement',
    modeGrowLabel: 'Progressif (ajoute des éléments)',
    modeGrowDesc: 'Le silence ajoute des éléments. Plein, les animaux se relaient doucement.',
    modeCalmLabel: 'Mode ambiance (promenade calme)',
    modeCalmDesc: 'Aucun ajout — les personnages se promènent et nagent calmement.',
    languageTitle: 'Langue / Language',
    elvesTitle: 'Lutins de Noël (Atelier)',
    elvesShow: 'Afficher les lutins',
    elvesCount: 'Nombre de lutins',
    ruleSecondsLabel: 'Nouvel élément toutes les',
    startCountLabel: 'Nombre initial',
    themeLabel: 'Ambiance & lumière',
    pauseOnNoise: 'Mettre le minuteur en pause si trop bruyant',
    sharkWarning: 'Afficher un personnage d’alerte si trop fort',
    showNames: 'Afficher les prénoms sous les dessins',
    soundEffects: 'Jouer une douce clochette',
    ambientVolume: 'Volume du son ambiant',
    desktopOfflineTitle: 'Raccourci bureau & hors ligne',
    desktopOfflineDesc:
      'Ajoutez Travail silencieux sur votre bureau et enregistrez tout pour fonctionner sans Internet.',
    installDesktopBtn: 'Mettre sur le bureau',
    installedLabel: 'Installé sur l’appareil',
    installHowBtn: 'Comment installer sur le bureau ?',
    offlineSaveBtn: 'Télécharger / Enregistrer hors ligne',
    offlineSaving: 'Enregistrement...',
    offlineSavedLabel: 'Prêt sans Internet',
    offlineFilesLabel: 'fichiers enregistrés',
    onlineLabel: 'En ligne',
    offlineLabel: 'Prêt hors ligne',
    installHelpChromium:
      'Dans Chrome ou Edge, cliquez sur l’icône d’installation dans la barre d’adresse en haut à droite et choisissez « Installer ».',
    installHelpSafariMac:
      'Dans Safari sur Mac : Fichier → Ajouter au Dock.',
    installHelpIOS:
      'Touchez Partager puis « Sur l’écran d’accueil ».',
    installHelpOther:
      'Ouvrez dans Chrome ou Edge puis choisissez « Installer l’application ».',
  },
  celebration: {
    workedMinutes: 'Vous avez travaillé dans le calme pendant {min} min',
    earnedWord: 'gagnés',
    keepWatching: 'Continuer',
    newPeriod: 'Nouvelle séance',
    extraTime: '+5 min',
  },
  studio: {
    title: 'Studio de dessin & coloriage',
    subtitle:
      'Choisissez un univers, coloriez sur écran ou importez un dessin papier. Les animaux gardent exactement vos couleurs en mouvement !',
    step1Env: '1. Choisir l’univers',
    step2Placement: '2. Où le placer ?',
    step3Template: '3. Modèle ou dessin libre',
    freeDrawName: 'Dessin libre',
    freeDrawSub: 'Dessiner votre figure',
    pencil: 'Crayon',
    brush: 'Pinceau',
    fill: 'Remplir',
    eraser: 'Gomme',
    clear: 'Effacer',
    uploadPhoto: 'Importer photo',
    uploadHint: 'Le fond blanc devient transparent',
    nameLabel: 'Prénom de l’élève ou nom',
    namePlaceholder: 'Ex. Léa, Tom ou Poisson bleu',
    sizeLabel: 'Taille',
    speedLabel: 'Vitesse',
    facingLabel: 'Direction',
    facingLeft: 'Vers la gauche',
    facingRight: 'Vers la droite',
    poseLabel: 'Aperçu animé',
    poseRest: 'Repos',
    poseMove: 'En mouvement',
    poseAutoTip: 'Les deux poses conservent exactement les mêmes couleurs.',
    saveBtn: 'Ajouter à l’univers',
    updateBtn: 'Enregistrer',
    galleryTitle: 'Dessins enregistrés',
    emptyGallery: 'Aucun dessin pour cet univers.',
    editBtn: 'Modifier',
    deleteBtn: 'Supprimer',
    backBtn: 'Retour à l’univers',
    sizes: { klein: 'Petit', normaal: 'Normal', groot: 'Grand' },
    speeds: { rustig: 'Calme', normaal: 'Normal', vlot: 'Vif' },
    placements: {
      swim: 'Nage dans l’eau',
      air: 'Flotte / vole dans les airs',
      floor: 'Marche sur le sol / chemin',
      perch: 'Se repose confortablement',
      tree: 'Accroché au sapin',
    },
  },
  coloring: {
    title: 'Coloriages pour la classe',
    printAllPrefix: 'Tout imprimer :',
    printOne: 'Imprimer',
    colorDigitally: 'Colorier à l’écran',
    nameField: 'Prénom : _____________________',
    printTip:
      'Astuce : prenez une photo nette à la lumière et importez-la sous « Dessin perso ».',
    descriptions: {
      aquarium: 'Imprimez ces animaux marins pour vos élèves et faites-les nager ensuite à l’écran.',
      pakjeshuis: 'Imprimez boules, étoiles, cloches, cadeaux ou bonhomme de neige.',
      'betoverd-bos': 'Imprimez animaux de la forêt, papillons ou champignons.',
      kattencafe: 'Imprimez chats, chatons endormis, pelotes ou cupcakes.',
    },
    printPrompts: {
      aquarium: 'Colorie ton animal marin pour qu’il nage bientôt au tableau !',
      pakjeshuis: 'Colorie ta décoration pour l’Atelier du Père Noël !',
      'betoverd-bos': 'Colorie ton ami de la forêt pour lui donner vie !',
      kattencafe: 'Colorie ton chat pour qu’il rejoigne le Café des Chats !',
    },
  },
  guide: {
    title: 'Utiliser Travail silencieux en classe',
    intro: 'Choisissez entre Aquarium, Atelier du Père Noël, Forêt Enchantée ou Café des Chats.',
    s1Title: '01. Régler le sonomètre',
    s1Body: 'Cliquez sur Activer le micro et ajustez le seuil de silence.',
    s2Title: '02. Mode Progressif ou Ambiance',
    s2Body: 'Dans Paramètres, choisissez d’ajouter des éléments ou de laisser les personnages se promener librement.',
    s3Title: '03. Coloriages & dessins animés',
    s3Body: 'Les dessins changent de pose en bougeant tout en conservant leurs vraies couleurs.',
    s4Title: '04. Bureau & mode hors ligne',
    s4Body: 'Installez l’icône sur le bureau et sauvegardez les fichiers hors ligne depuis les Paramètres.',
    backBtn: 'Retour à l’univers',
    drawBtn: 'Créer un dessin',
  },
};

const ES: TranslationBundle = {
  appName: 'Trabajo en silencio',
  pageTitle: 'Trabajo en silencio — Herramienta de aula',
  tabs: {
    omgeving: 'Escenario',
    eigenVis: 'Dibujo propio',
    kleurplaten: 'Láminas',
    uitleg: 'Guía',
  },
  fullscreen: 'Pantalla completa',
  exitFullscreen: 'Salir de pantalla completa',
  quietCorner: 'Rincón tranquilo',
  exitQuietCorner: 'Volver a la vista',
  environments: {
    aquarium: {
      label: 'Acuario',
      shortLabel: 'Acuario',
      singular: 'criatura marina',
      plural: 'criaturas marinas',
      hint: 'Toca el agua para dar comida · Al llenarse, los peces se turnan suavemente',
      noiseAlert: 'Demasiado ruido — guardemos silencio para que los peces estén tranquilos',
      celebrationTitle: '¡Excelente trabajo en silencio!',
      celebrationBody: 'El acuario está lleno de vida tranquila.',
    },
    pakjeshuis: {
      label: 'Taller de Papá Noel',
      shortLabel: 'Taller',
      singular: 'adorno',
      plural: 'adornos',
      hint: 'En silencio aparecen bolas, luces, regalos, el portal y la estrella',
      noiseAlert: 'Shh... demasiado ruido — Papá Noel espera a que haya silencio',
      celebrationTitle: '¡El Taller brilla!',
      celebrationBody: 'El árbol quedó completamente decorado gracias a vuestro silencio.',
    },
    'betoverd-bos': {
      label: 'Bosque Encantado',
      shortLabel: 'Bosque',
      singular: 'animal del bosque',
      plural: 'animales del bosque',
      hint: 'Toca el bosque para repartir bellotas · Los animales entran y salen con calma',
      noiseAlert: 'Demasiado ruido — los animales del bosque se esconden un momento',
      celebrationTitle: '¡Silencio mágico!',
      celebrationBody: 'Todo el Bosque Encantado ha cobrado vida.',
    },
    kattencafe: {
      label: 'Café de Gatos',
      shortLabel: 'Café Gatos',
      singular: 'gato',
      plural: 'gatos',
      hint: 'Toca el café para lanzar un ovillo · Los gatos pasean tranquilamente',
      noiseAlert: 'Demasiado ruido — los gatos se tapan las orejas un momento',
      celebrationTitle: '¡Silencio perfecto!',
      celebrationBody: 'Todos los gatos ronronean felices en el café.',
    },
  },
  themes: {
    tropisch: 'Arrecife tropical',
    diepzee: 'Mar profundo',
    zonsondergang: 'Atardecer',
    haardvuur: 'Chimenea',
    winternacht: 'Noche de invierno',
    kaarslicht: 'Luz de velas',
    ochtendzon: 'Sol de mañana',
    herfstgoud: 'Oro de otoño',
    maanlicht: 'Luz de luna',
    ochtendlicht: 'Luz matinal',
    regenmiddag: 'Tarde lluviosa',
    avondgloed: 'Brillo de tarde',
  },
  deck: {
    workTime: 'Tiempo de trabajo',
    readyToStart: 'Listo para empezar',
    quietlyWorking: 'Trabajando en silencio',
    paused: 'Pausado',
    pausedTooLoud: 'Pausado (demasiado ruido)',
    timesUp: '¡Tiempo cumplido!',
    min: 'min',
    startQuietWork: 'Iniciar silencio',
    resume: 'Reanudar',
    pause: 'Pausar',
    resetTooltip: 'Reiniciar todo',
    micActive: 'Micrófono activo',
    micDenied: 'Micrófono bloqueado',
    micConnecting: 'Conectando...',
    micOff: 'Iniciar micrófono',
    micStop: 'Detener',
    micStart: 'Iniciar',
    ambientOn: 'Sonido ambiental activo',
    ambientOff: 'Sonido apagado',
    ambientTooltipNoMic: 'Activa el micrófono para medir; opcionalmente activa sonido suave',
    ambientTooltipOff: 'Sonido ambiental apagado — clic para activar',
    ambientTooltipOn: 'Sonido ambiental sonando — clic para silenciar',
    on: 'Sí',
    off: 'No',
    quiet: 'Silencio',
    noisy: 'Movido',
    tooLoud: 'Muy alto',
    fromPct: 'desde',
    silenceThreshold: 'Umbral de silencio:',
    test: 'Prueba:',
    calmModeLabel: 'Modo ambiente (sin nuevos elementos)',
    calmModeShort: 'Modo ambiente',
    turnOnMicToMeasure: 'Activa el micrófono para medir',
    startMeterToCount: 'Inicia el reloj para contar',
    pausedShort: 'Pausado',
    newItemIn: 'Nuevo elemento en',
    everySec: 'Cada',
    screen: 'Pantalla',
    corner: 'Rincón',
    addItemPrefix: '+',
    customDrawing: 'Dibujo propio',
    settings: 'Ajustes',
    closeSettings: 'Cerrar ajustes',
    modeTitle: 'Modo de trabajo',
    modeGrowLabel: 'Crecer (añadir elementos)',
    modeGrowDesc: 'El silencio añade recompensas. Al llenarse, los animales rotan con calma.',
    modeCalmLabel: 'Modo ambiente (solo paseo tranquilo)',
    modeCalmDesc: 'No añade elementos — los personajes pasean y nadan suavemente.',
    languageTitle: 'Idioma / Language',
    elvesTitle: 'Duendes navideños (Taller)',
    elvesShow: 'Participan los duendes',
    elvesCount: 'Cantidad de duendes',
    ruleSecondsLabel: 'Nuevo elemento cada',
    startCountLabel: 'Cantidad inicial',
    themeLabel: 'Ambiente y luz',
    pauseOnNoise: 'Pausar reloj si hay mucho ruido',
    sharkWarning: 'Mostrar aviso visual si hay ruido',
    showNames: 'Mostrar nombres bajo dibujos propios',
    soundEffects: 'Reproducir tono suave de recompensa',
    ambientVolume: 'Volumen ambiental',
    desktopOfflineTitle: 'Escritorio y uso sin internet',
    desktopOfflineDesc:
      'Coloca Trabajo en silencio en tu escritorio con su icono y guarda todo para usarlo sin conexión.',
    installDesktopBtn: 'Poner en el escritorio',
    installedLabel: 'Instalado en el equipo',
    installHowBtn: '¿Cómo ponerlo en el escritorio?',
    offlineSaveBtn: 'Descargar / Guardar sin conexión',
    offlineSaving: 'Guardando sin conexión...',
    offlineSavedLabel: 'Listo sin internet',
    offlineFilesLabel: 'archivos guardados',
    onlineLabel: 'En línea',
    offlineLabel: 'Sin conexión listo',
    installHelpChromium:
      'En Chrome o Edge, haz clic en el icono de instalar en la barra de direcciones arriba a la derecha.',
    installHelpSafariMac:
      'En Safari para Mac: Archivo → Añadir al Dock.',
    installHelpIOS:
      'Toca Compartir y elige «Añadir a pantalla de inicio».',
    installHelpOther:
      'Ábrelo en Chrome o Edge y elige «Instalar aplicación» en el menú.',
  },
  celebration: {
    workedMinutes: 'Habéis trabajado en silencio {min} minutos',
    earnedWord: 'conseguidos',
    keepWatching: 'Seguir mirando',
    newPeriod: 'Nuevo tiempo',
    extraTime: '+5 min',
  },
  studio: {
    title: 'Estudio de dibujo y láminas',
    subtitle:
      'Elige escenario, colorea aquí o sube una foto. ¡Los animales que caminan o nadan mantienen tus colores exactos en ambas poses!',
    step1Env: '1. Elige escenario',
    step2Placement: '2. ¿Dónde aparece?',
    step3Template: '3. Plantilla o dibujo libre',
    freeDrawName: 'Dibujo libre',
    freeDrawSub: 'Crea tu personaje',
    pencil: 'Lápiz',
    brush: 'Pincel',
    fill: 'Rellenar',
    eraser: 'Borrador',
    clear: 'Limpiar',
    uploadPhoto: 'Subir foto',
    uploadHint: 'El fondo blanco se vuelve transparente',
    nameLabel: 'Nombre del alumno o figura',
    namePlaceholder: 'Ej. Lucía, Leo o Pez Azul',
    sizeLabel: 'Tamaño',
    speedLabel: 'Velocidad',
    facingLabel: 'Dirección',
    facingLeft: 'Hacia la izquierda',
    facingRight: 'Hacia la derecha',
    poseLabel: 'Vista previa',
    poseRest: 'En reposo',
    poseMove: 'En movimiento',
    poseAutoTip: 'Ambas poses conservan exactamente los mismos colores.',
    saveBtn: 'Añadir al escenario',
    updateBtn: 'Guardar cambios',
    galleryTitle: 'Dibujos guardados',
    emptyGallery: 'Aún no hay dibujos para este escenario.',
    editBtn: 'Editar',
    deleteBtn: 'Eliminar',
    backBtn: 'Volver al escenario',
    sizes: { klein: 'Pequeño', normaal: 'Normal', groot: 'Grande' },
    speeds: { rustig: 'Suave', normaal: 'Normal', vlot: 'Ágil' },
    placements: {
      swim: 'Nada en el agua',
      air: 'Flota / vuela en el aire',
      floor: 'Camina por el suelo / camino',
      perch: 'Descansa en un rincón acogedor',
      tree: 'Cuelga del árbol de Navidad',
    },
  },
  coloring: {
    title: 'Láminas para el aula',
    printAllPrefix: 'Imprimir todo:',
    printOne: 'Imprimir',
    colorDigitally: 'Colorear aquí',
    nameField: 'Nombre: ______________________',
    printTip:
      'Consejo: haz una foto cenital con buena luz y súbela en «Dibujo propio».',
    descriptions: {
      aquarium: 'Imprime animales marinos para colorear y súbelos para que naden en el aula.',
      pakjeshuis: 'Imprime bolas, estrellas, campanas, regalos o muñeco de nieve.',
      'betoverd-bos': 'Imprime animales del bosque, mariposas o setas mágicas.',
      kattencafe: 'Imprime gatos, gatitos dormidos, ovillos o pastelitos.',
    },
    printPrompts: {
      aquarium: '¡Colorea tu animal marino para verlo nadar en la pizarra!',
      pakjeshuis: '¡Colorea tu adorno navideño para el Taller de Papá Noel!',
      'betoverd-bos': '¡Colorea tu amigo del bosque para darle vida!',
      kattencafe: '¡Colorea tu gato para llevarlo al Café de Gatos!',
    },
  },
  guide: {
    title: 'Cómo usar Trabajo en silencio en clase',
    intro: 'Elige entre Acuario, Taller de Papá Noel, Bosque Encantado o Café de Gatos.',
    s1Title: '01. Ajustar el medidor',
    s1Body: 'Pulsa Iniciar micrófono y regula el umbral de silencio.',
    s2Title: '02. Modo Crecer o Ambiente',
    s2Body: 'Elige en Ajustes si quieres recompensas progresivas o solo ambiente tranquilo.',
    s3Title: '03. Láminas y dibujos animados',
    s3Body: 'Las figuras cambian de postura al moverse conservando los colores pintados.',
    s4Title: '04. Escritorio y uso sin internet',
    s4Body: 'Instala la app en tu escritorio y guarda todo sin conexión desde Ajustes.',
    backBtn: 'Volver al escenario',
    drawBtn: 'Crear dibujo propio',
  },
};

const UK: TranslationBundle = {
  appName: 'Тиха робота',
  pageTitle: 'Тиха робота — Класний помічник',
  tabs: {
    omgeving: 'Світ',
    eigenVis: 'Свій малюнок',
    kleurplaten: 'Розмальовки',
    uitleg: 'Підказка',
  },
  fullscreen: 'На весь екран',
  exitFullscreen: 'Вийти з повного екрана',
  quietCorner: 'Тихий куточок',
  exitQuietCorner: 'Назад до панелі',
  environments: {
    aquarium: {
      label: 'Акваріум',
      shortLabel: 'Акваріум',
      singular: 'морська істота',
      plural: 'морські істоти',
      hint: 'Торкніться води, щоб погодувати риб · Коли повно, рибки плавно змінюються',
      noiseAlert: 'Занадто гучно — побудьмо тихо, щоб рибки не злякалися',
      celebrationTitle: 'Чудова тиха робота!',
      celebrationBody: 'Акваріум наповнився спокійними морськими мешканцями.',
    },
    pakjeshuis: {
      label: 'Майстерня Санти',
      shortLabel: 'Майстерня',
      singular: 'прикраса',
      plural: 'прикраси',
      hint: 'Коли тихо, з’являються кульки, вогники, подарунки, вертеп і зірка',
      noiseAlert: 'Тс-с... гучно — Санта чекає на тишу, щоб прикрашати далі',
      celebrationTitle: 'Майстерня сяє!',
      celebrationBody: 'Ялинка повністю прикрашена завдяки вашій тихій роботі.',
    },
    'betoverd-bos': {
      label: 'Чарівний ліс',
      shortLabel: 'Ліс',
      singular: 'звірятко',
      plural: 'лісові звірята',
      hint: 'Торкніться лісу, щоб насипати горішків · Звірята спокійно приходять і йдуть',
      noiseAlert: 'Занадто гучно — лісові звірята на мить сховалися',
      celebrationTitle: 'Казково тиха робота!',
      celebrationBody: 'Увесь Чарівний ліс мирно ожив.',
    },
    kattencafe: {
      label: 'Котокафе',
      shortLabel: 'Котокафе',
      singular: 'котик',
      plural: 'котики',
      hint: 'Торкніться кафе, щоб кинути клубочок · Котики спокійно прогулюються',
      noiseAlert: 'Занадто гучно — котики на мить прикрили вушка',
      celebrationTitle: 'Муркотлива тиша!',
      celebrationBody: 'Усі котики задоволено муркочуть у кафе.',
    },
  },
  themes: {
    tropisch: 'Тропічний риф',
    diepzee: 'Глибоке море',
    zonsondergang: 'Захід сонця',
    haardvuur: 'Біля каміна',
    winternacht: 'Зимова ніч',
    kaarslicht: 'Світло свічок',
    ochtendzon: 'Ранкове сонце',
    herfstgoud: 'Осіннє золото',
    maanlicht: 'Місячне сяйво',
    ochtendlicht: 'Ранкове світло',
    regenmiddag: 'Дощовий день',
    avondgloed: 'Вечірнє сяйво',
  },
  deck: {
    workTime: 'Час роботи',
    readyToStart: 'Готово до старту',
    quietlyWorking: 'Працюємо тихо',
    paused: 'Пауза',
    pausedTooLoud: 'Пауза (загучно)',
    timesUp: 'Час вийшов!',
    min: 'хв',
    startQuietWork: 'Почати тиху роботу',
    resume: 'Продовжити',
    pause: 'Пауза',
    resetTooltip: 'Скинути все',
    micActive: 'Мікрофон активний',
    micDenied: 'Мікрофон заблоковано',
    micConnecting: 'З’єднання...',
    micOff: 'Увімкнути мікрофон',
    micStop: 'Зупинити',
    micStart: 'Старт',
    ambientOn: 'Фоновий звук увімк.',
    ambientOff: 'Звук вимкнено',
    ambientTooltipNoMic: 'Увімкніть мікрофон для вимірювання; за бажанням увімкніть фоновий звук',
    ambientTooltipOff: 'Спокійний фоновий звук вимкнено — натисніть, щоб увімкнути',
    ambientTooltipOn: 'Грає спокійний звук — натисніть, щоб вимкнути',
    on: 'Увімк.',
    off: 'Вимк.',
    quiet: 'Тихо',
    noisy: 'Шумно',
    tooLoud: 'Загучно',
    fromPct: 'від',
    silenceThreshold: 'Поріг тиші:',
    test: 'Тест:',
    calmModeLabel: 'Спокійний режим (без нових предметів)',
    calmModeShort: 'Спокійний режим',
    turnOnMicToMeasure: 'Увімкніть мікрофон для вимірювання',
    startMeterToCount: 'Запустіть таймер для відліку',
    pausedShort: 'Пауза',
    newItemIn: 'Новий елемент через',
    everySec: 'Кожні',
    screen: 'Екран',
    corner: 'Куточок',
    addItemPrefix: '+',
    customDrawing: 'Свій малюнок',
    settings: 'Налаштування',
    closeSettings: 'Закрити налаштування',
    modeTitle: 'Режим роботи',
    modeGrowLabel: 'Зростання (додавати предмети)',
    modeGrowDesc: 'У тиші з’являються нові елементи. Коли повно — мешканці плавно змінюються.',
    modeCalmLabel: 'Спокійний режим (лише прогулянка)',
    modeCalmDesc: 'Нові предмети не додаються — герої просто спокійно гуляють і плавають.',
    languageTitle: 'Мова / Language',
    elvesTitle: 'Різдвяні ельфи (Майстерня)',
    elvesShow: 'Ельфи беруть участь',
    elvesCount: 'Кількість ельфів',
    ruleSecondsLabel: 'Новий елемент кожні',
    startCountLabel: 'Початкова кількість',
    themeLabel: 'Настрій і тема',
    pauseOnNoise: 'Ставити таймер на паузу, коли загучно',
    sharkWarning: 'Показувати попередження при шумі',
    showNames: 'Показувати імена під малюнками',
    soundEffects: 'Тихий звук нагороди',
    ambientVolume: 'Гучність фонового звуку',
    desktopOfflineTitle: 'Робочий стіл і робота без інтернету',
    desktopOfflineDesc:
      'Додайте Тиху роботу з яскравою іконкою на робочий стіл і збережіть усі сцени для роботи офлайн.',
    installDesktopBtn: 'Додати на робочий стіл',
    installedLabel: 'Встановлено на пристрої',
    installHowBtn: 'Як додати на робочий стіл?',
    offlineSaveBtn: 'Завантажити / Зберегти офлайн',
    offlineSaving: 'Збереження офлайн...',
    offlineSavedLabel: 'Готово без інтернету',
    offlineFilesLabel: 'файлів збережено',
    onlineLabel: 'Онлайн',
    offlineLabel: 'Офлайн готово',
    installHelpChromium:
      'У Chrome або Edge натисніть іконку встановлення праворуч в адресному рядку та оберіть «Встановити».',
    installHelpSafariMac:
      'У Safari на Mac: Файл → Додати до Dock.',
    installHelpIOS:
      'Натисніть «Поділитися» та оберіть «На початковий екран».',
    installHelpOther:
      'Відкрийте у Chrome або Edge та виберіть «Встановити додаток» у меню браузера.',
  },
  celebration: {
    workedMinutes: 'Ви тихо працювали {min} хвилин',
    earnedWord: 'отримано',
    keepWatching: 'Продовжити перегляд',
    newPeriod: 'Новий час',
    extraTime: '+5 хв',
  },
  studio: {
    title: 'Студія малюнків і розмальовок',
    subtitle:
      'Оберіть світ, розфарбуйте шаблон тут або завантажте фото. Рухомі звірята й котики зберігають ваші точні кольори в обох позах!',
    step1Env: '1. Оберіть світ',
    step2Placement: '2. Де з’явиться?',
    step3Template: '3. Шаблон або вільне малювання',
    freeDrawName: 'Вільний малюнок',
    freeDrawSub: 'Намалюйте власного героя',
    pencil: 'Олівець',
    brush: 'Пензель',
    fill: 'Заливка',
    eraser: 'Гумка',
    clear: 'Очистити',
    uploadPhoto: 'Завантажити фото',
    uploadHint: 'Білий фон стає прозорим автоматично',
    nameLabel: 'Ім’я учня або героя',
    namePlaceholder: 'Напр. Софія, Марк або Синя рибка',
    sizeLabel: 'Розмір',
    speedLabel: 'Швидкість',
    facingLabel: 'Напрямок',
    facingLeft: 'Ліворуч',
    facingRight: 'Праворуч',
    poseLabel: 'Попередній перегляд руху',
    poseRest: 'Спокій',
    poseMove: 'У русі',
    poseAutoTip: 'Обидві пози автоматично зберігають точно ті самі кольори.',
    saveBtn: 'Додати до світу',
    updateBtn: 'Зберегти зміни',
    galleryTitle: 'Збережені малюнки',
    emptyGallery: 'Для цього світу ще немає малюнків.',
    editBtn: 'Редагувати',
    deleteBtn: 'Видалити',
    backBtn: 'Назад до світу',
    sizes: { klein: 'Малий', normaal: 'Звичайний', groot: 'Великий' },
    speeds: { rustig: 'Повільно', normaal: 'Звичайно', vlot: 'Жваво' },
    placements: {
      swim: 'Плаває у воді',
      air: 'Ширяє / літає в повітрі',
      floor: 'Ходить по підлозі / стежці',
      perch: 'Відпочиває у затишному місці',
      tree: 'Висить на ялинці',
    },
  },
  coloring: {
    title: 'Розмальовки для класу',
    printAllPrefix: 'Роздрукувати всі:',
    printOne: 'Друк',
    colorDigitally: 'Розфарбувати на екрані',
    nameField: 'Ім’я: ________________________',
    printTip:
      'Порада: сфотографуйте малюнок зверху при доброму освітленні та завантажте у «Свій малюнок».',
    descriptions: {
      aquarium: 'Роздрукуйте морських істот для учнів, а потім додайте їх у цифровий акваріум.',
      pakjeshuis: 'Роздрукуйте кульки, зірочки, дзвіночки, подарунки чи сніговика.',
      'betoverd-bos': 'Роздрукуйте лісових звірят, метеликів або чарівні гриби.',
      kattencafe: 'Роздрукуйте котиків, клубочки або тістечка.',
    },
    printPrompts: {
      aquarium: 'Розфарбуй морську істоту яскраво, щоб вона плавала на дошці!',
      pakjeshuis: 'Розфарбуй прикрасу для Майстерні Санти!',
      'betoverd-bos': 'Розфарбуй лісового друга, щоб він ожив у Чарівному лісі!',
      kattencafe: 'Розфарбуй котика для затишного Котокафе!',
    },
  },
  guide: {
    title: 'Як користуватися Тихою роботою в класі',
    intro: 'Обирайте між Акваріумом, Майстернею Санти, Чарівним лісом або Котокафе.',
    s1Title: '01. Налаштування шумоміра',
    s1Body: 'Натисніть «Увімкнути мікрофон» і задайте поріг тиші повзунком.',
    s2Title: '02. Зростання або Спокійний режим',
    s2Body: 'Оберіть у налаштуваннях додавання нових предметів чи спокійне середовище без змін.',
    s3Title: '03. Розмальовки й живі малюнки',
    s3Body: 'Малюнки змінюють позу під час руху, зберігаючи ваші кольори.',
    s4Title: '04. Робочий стіл і робота офлайн',
    s4Body: 'У налаштуваннях додайте іконку на робочий стіл і збережіть файли без інтернету.',
    backBtn: 'Назад до світу',
    drawBtn: 'Створити малюнок',
  },
};

const IT: TranslationBundle = {
  appName: 'Lavoro silenzioso',
  pageTitle: 'Lavoro silenzioso — Strumento per la classe',
  tabs: {
    omgeving: 'Ambiente',
    eigenVis: 'Disegno personale',
    kleurplaten: 'Disegni da colorare',
    uitleg: 'Guida',
  },
  fullscreen: 'Schermo intero',
  exitFullscreen: 'Esci da schermo intero',
  quietCorner: 'Angolo calmo',
  exitQuietCorner: 'Torna alla vista',
  environments: {
    aquarium: {
      label: 'Acquario',
      shortLabel: 'Acquario',
      singular: 'creatura marina',
      plural: 'creature marine',
      hint: 'Tocca l’acqua per dare cibo · Quando è pieno, i pesci si alternano con calma',
      noiseAlert: 'Troppo rumore — facciamo silenzio per far stare tranquilli i pesci',
      celebrationTitle: 'Ottimo lavoro silenzioso!',
      celebrationBody: 'L’acquario è pieno di creature serene.',
    },
    pakjeshuis: {
      label: 'Officina di Babbo Natale',
      shortLabel: 'Officina',
      singular: 'decorazione',
      plural: 'decorazioni',
      hint: 'Nel silenzio arrivano palline, luci, regali, presepe e stella',
      noiseAlert: 'Shh... troppo rumore — Babbo Natale aspetta il silenzio per decorare',
      celebrationTitle: 'L’Officina risplende!',
      celebrationBody: 'L’albero è tutto decorato grazie alla vostra calma.',
    },
    'betoverd-bos': {
      label: 'Bosco Incantato',
      shortLabel: 'Bosco',
      singular: 'animale del bosco',
      plural: 'animali del bosco',
      hint: 'Tocca il bosco per spargere ghiande · Gli animali entrano ed escono con calma',
      noiseAlert: 'Troppo rumore — gli animali del bosco si nascondono un attimo',
      celebrationTitle: 'Silenzio da favola!',
      celebrationBody: 'Tutto il Bosco Incantato si è animato serenamente.',
    },
    kattencafe: {
      label: 'Cat Café',
      shortLabel: 'Cat Café',
      singular: 'gatto',
      plural: 'gatti',
      hint: 'Tocca il café per lanciare un gomitolo · I gatti passeggiano con calma',
      noiseAlert: 'Troppo rumore — i gatti si coprono le orecchie un momento',
      celebrationTitle: 'Silenzio da fusa!',
      celebrationBody: 'Tutti i gatti fanno le fusa felici.',
    },
  },
  themes: {
    tropisch: 'Barriera tropicale',
    diepzee: 'Mare profondo',
    zonsondergang: 'Tramonto',
    haardvuur: 'Camino',
    winternacht: 'Notte d’inverno',
    kaarslicht: 'Lume di candela',
    ochtendzon: 'Sole del mattino',
    herfstgoud: 'Oro d’autunno',
    maanlicht: 'Chiaro di luna',
    ochtendlicht: 'Luce del mattino',
    regenmiddag: 'Pomeriggio di pioggia',
    avondgloed: 'Bagliore serale',
  },
  deck: {
    workTime: 'Tempo di lavoro',
    readyToStart: 'Pronto per iniziare',
    quietlyWorking: 'Al lavoro in silenzio',
    paused: 'In pausa',
    pausedTooLoud: 'In pausa (troppo rumore)',
    timesUp: 'Tempo scaduto!',
    min: 'min',
    startQuietWork: 'Avvia silenzio',
    resume: 'Riprendi',
    pause: 'Pausa',
    resetTooltip: 'Ripristina tutto',
    micActive: 'Microfono attivo',
    micDenied: 'Microfono bloccato',
    micConnecting: 'Connessione...',
    micOff: 'Avvia microfono',
    micStop: 'Ferma',
    micStart: 'Avvia',
    ambientOn: 'Audio ambiente attivo',
    ambientOff: 'Audio spento',
    ambientTooltipNoMic: 'Attiva il microfono per misurare; audio rilassante opzionale',
    ambientTooltipOff: 'Audio rilassante spento — clicca per attivare',
    ambientTooltipOn: 'Audio rilassante attivo — clicca per disattivare',
    on: 'Sì',
    off: 'No',
    quiet: 'Silenzio',
    noisy: 'Vivace',
    tooLoud: 'Troppo forte',
    fromPct: 'da',
    silenceThreshold: 'Soglia silenzio:',
    test: 'Test:',
    calmModeLabel: 'Modalità atmosfera (nessun nuovo elemento)',
    calmModeShort: 'Atmosfera',
    turnOnMicToMeasure: 'Attiva il microfono per misurare',
    startMeterToCount: 'Avvia il timer per contare',
    pausedShort: 'In pausa',
    newItemIn: 'Nuovo elemento tra',
    everySec: 'Ogni',
    screen: 'Schermo',
    corner: 'Angolo',
    addItemPrefix: '+',
    customDrawing: 'Disegno personale',
    settings: 'Impostazioni',
    closeSettings: 'Chiudi impostazioni',
    modeTitle: 'Modalità di lavoro',
    modeGrowLabel: 'Crescita (aggiungi premi)',
    modeGrowDesc: 'Il silenzio aggiunge elementi. Quando è pieno, gli animali si danno il cambio.',
    modeCalmLabel: 'Modalità atmosfera (solo passeggiata)',
    modeCalmDesc: 'Nessun nuovo elemento — i personaggi camminano e nuotano con calma.',
    languageTitle: 'Lingua / Language',
    elvesTitle: 'Elfi di Natale (Officina)',
    elvesShow: 'Includi gli elfi',
    elvesCount: 'Numero di elfi',
    ruleSecondsLabel: 'Nuovo elemento ogni',
    startCountLabel: 'Numero iniziale',
    themeLabel: 'Atmosfera e luce',
    pauseOnNoise: 'Metti in pausa il timer se c’è troppo rumore',
    sharkWarning: 'Mostra personaggio di avviso se troppo forte',
    showNames: 'Mostra i nomi sotto i disegni',
    soundEffects: 'Suono delicato di ricompensa',
    ambientVolume: 'Volume audio ambiente',
    desktopOfflineTitle: 'Icona sul desktop e uso offline',
    desktopOfflineDesc:
      'Metti Lavoro silenzioso sul desktop e salva tutto per usarlo anche senza connessione Internet.',
    installDesktopBtn: 'Metti sul desktop',
    installedLabel: 'Installato sul dispositivo',
    installHowBtn: 'Come metterlo sul desktop?',
    offlineSaveBtn: 'Scarica / Salva offline',
    offlineSaving: 'Salvataggio offline...',
    offlineSavedLabel: 'Pronto senza Internet',
    offlineFilesLabel: 'file salvati',
    onlineLabel: 'Online',
    offlineLabel: 'Pronto offline',
    installHelpChromium:
      'In Chrome o Edge clicca l’icona di installazione nella barra degli indirizzi in alto a destra.',
    installHelpSafariMac:
      'In Safari su Mac: File → Aggiungi al Dock.',
    installHelpIOS:
      'Tocca Condividi e scegli «Aggiungi alla schermata Home».',
    installHelpOther:
      'Apri in Chrome o Edge e scegli «Installa app» dal menu.',
  },
  celebration: {
    workedMinutes: 'Avete lavorato in silenzio per {min} minuti',
    earnedWord: 'ottenuti',
    keepWatching: 'Continua a guardare',
    newPeriod: 'Nuova sessione',
    extraTime: '+5 min',
  },
  studio: {
    title: 'Studio di disegno e colorazione',
    subtitle:
      'Scegli un ambiente, colora qui o carica una foto. Gli animali in movimento mantengono esattamente i tuoi colori in entrambe le pose!',
    step1Env: '1. Scegli ambiente',
    step2Placement: '2. Dove va?',
    step3Template: '3. Modello o disegno libero',
    freeDrawName: 'Disegno libero',
    freeDrawSub: 'Crea il tuo personaggio',
    pencil: 'Matita',
    brush: 'Pennello',
    fill: 'Riempi',
    eraser: 'Gomma',
    clear: 'Cancella',
    uploadPhoto: 'Carica foto',
    uploadHint: 'Lo sfondo bianco diventa trasparente',
    nameLabel: 'Nome studente o personaggio',
    namePlaceholder: 'Es. Giulia, Leo o Pesce Blu',
    sizeLabel: 'Dimensione',
    speedLabel: 'Velocità',
    facingLabel: 'Direzione',
    facingLeft: 'Verso sinistra',
    facingRight: 'Verso destra',
    poseLabel: 'Anteprima movimento',
    poseRest: 'A riposo',
    poseMove: 'In movimento',
    poseAutoTip: 'Entrambe le pose mantengono esattamente gli stessi colori.',
    saveBtn: 'Aggiungi all’ambiente',
    updateBtn: 'Salva modifiche',
    galleryTitle: 'Disegni salvati',
    emptyGallery: 'Nessun disegno salvato per questo ambiente.',
    editBtn: 'Modifica',
    deleteBtn: 'Elimina',
    backBtn: 'Torna all’ambiente',
    sizes: { klein: 'Piccolo', normaal: 'Normale', groot: 'Grande' },
    speeds: { rustig: 'Calmo', normaal: 'Normale', vlot: 'Vivace' },
    placements: {
      swim: 'Nuota nell’acqua',
      air: 'Fluttua / vola nell’aria',
      floor: 'Cammina sul pavimento / sentiero',
      perch: 'Riposa in un angolo accogliente',
      tree: 'Appeso all’albero di Natale',
    },
  },
  coloring: {
    title: 'Disegni da colorare per la classe',
    printAllPrefix: 'Stampa tutto:',
    printOne: 'Stampa',
    colorDigitally: 'Colora qui',
    nameField: 'Nome: ________________________',
    printTip:
      'Consiglio: scatta una foto dall’alto ben illuminata e caricala in «Disegno personale».',
    descriptions: {
      aquarium: 'Stampa queste creature marine per gli alunni e falle nuotare sulla lavagna.',
      pakjeshuis: 'Stampa palline, stelle, campanelle, regali o pupazzo di neve.',
      'betoverd-bos': 'Stampa animali del bosco, farfalle o funghi fatati.',
      kattencafe: 'Stampa gatti, gattini che dormono, gomitoli o dolcetti.',
    },
    printPrompts: {
      aquarium: 'Colora la tua creatura marina per farla nuotare sullo schermo!',
      pakjeshuis: 'Colora la decorazione per l’Officina di Babbo Natale!',
      'betoverd-bos': 'Colora il tuo amico del bosco per dargli vita!',
      kattencafe: 'Colora il tuo gatto per portarlo al Cat Café!',
    },
  },
  guide: {
    title: 'Come usare Lavoro silenzioso in classe',
    intro: 'Scegli tra Acquario, Officina di Babbo Natale, Bosco Incantato o Cat Café.',
    s1Title: '01. Regolare il fonometro',
    s1Body: 'Clicca su Avvia microfono e imposta la soglia di silenzio.',
    s2Title: '02. Modalità Crescita o Atmosfera',
    s2Body: 'Nelle impostazioni scegli se aggiungere premi o lasciare gli animali passeggiare.',
    s3Title: '03. Disegni da colorare e animati',
    s3Body: 'I personaggi cambiano posa mentre si muovono mantenendo i colori dipinti.',
    s4Title: '04. Desktop e uso offline',
    s4Body: 'Installa l’app sul desktop e salva i file offline dalle Impostazioni.',
    backBtn: 'Torna all’ambiente',
    drawBtn: 'Crea un disegno',
  },
};

export const TRANSLATIONS: Record<AppLanguage, TranslationBundle> = {
  nl: NL,
  en: EN,
  de: DE,
  fr: FR,
  es: ES,
  uk: UK,
  it: IT,
};

export function getT(lang: AppLanguage | undefined): TranslationBundle {
  return TRANSLATIONS[lang || 'nl'] || NL;
}
