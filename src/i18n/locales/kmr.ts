import type { PartialMessages } from './tr';

/** Kurmancî navrû. Wergera hîn ne temam e; mifteyên kêm bi îngilîzî tên nîşandan. Pêdivî bi venêrîna axêverekî zikmakî heye. */
const kmr: PartialMessages = {
  common: { loading: 'Tê barkirin…', continue: 'Bidomîne', back: 'Paş', delete: 'Jê bibe', more: 'Hûrgilî', less: 'Veşêre', skip: 'Here naverokê', mainNav: 'Navîgasyona sereke', chooseCourse: 'Pêşî kursekê hilbijêre.' },
  areas: { home: 'Destpêk', lessons: 'Ders', alphabet: 'Alfabe û bilêvkirin', grammar: 'Rêziman', words: 'Peyv', listening: 'Guhdarî', speaking: 'Axaftin', reading: 'Xwendin', writing: 'Nivîsandin', translation: 'Werger', library: 'Pirtûkxane', review: 'Dubarekirin', exams: 'Azmûn', progress: 'Pêşketina min', settings: 'Mîheng', partial: 'pêş dikeve' },
  onboarding: {
    tagline: 'Bi zimanê ku tu dizanî, zimanekî nû ji destpêkê ve û bi rêk û pêk hîn bibe. Bê înternet jî dixebite.',
    uiLanguage: 'Zimanê navrûyê', name: 'Navê te', namePlaceholder: 'Nasnavek jî dibe', defaultName: 'Xwendekar',
    nativeLanguage: 'Tu kîjan zimanî dizanî? (şîrove dê bi vî zimanî bin)', nativeHint: 'Zimanê dayikê an zimanê ku tu herî baş dizanî.',
    targetLanguage: 'Tu dixwazî bi {{lang}} kîjan zimanî hîn bibî?',
    plannedNote: 'Hemû alî dikarin bên hilbijartin. Di kursên "Naverok tê amadekirin" de hîn ders tune ne, lê tabloya alfabeyê dixebite.',
  },
  home: { hello: 'Silav, {{name}}!', learning: 'Tu bi {{source}} {{target}} hîn dibî.', continue: 'Ji cihê ku te hiştî bidomîne', start: 'Dersa yekem dest pê bike', lessonsDone: 'dersên temamkirî', dueCards: 'kartên dubarekirinê', dailyGoal: 'armanca îro', streak: 'roj li pey hev', areas: 'Qadên hînbûnê' },
  courses: { alphabetCoverage: 'Alfabe: {{taught}}/{{total}} tîp tên hînkirin', alphabetMissing: 'Tîpên ku hîn di dersan de tune ne',
    title: 'Hemû kurs', all: 'Kurs', planned: 'Naverok tê amadekirin', lessonsReady_other: '{{count}} dersên amade', enrolled: 'tomarkirî',
    enroll: 'Tomarî vê kursê bibe', makeActive: 'Bike kursa çalak', pairTitle: '{{target}} bi {{source}}',
    noContentYet: 'Ji bo vî alî hîn ders nehatine amadekirin. Dema pakêta naverokê bê zêdekirin, ders dê li vir xuya bibin.',
    levelStatus: { available: 'amade', partial: 'beşek amade', planned: 'naverok tune' },
    lessonState: { completed: 'temam bû', available: 'dikarî dest pê bikî', locked: 'pêşî dersa berê biqedîne', planned: 'tê amadekirin' },
  },
  lesson: {
    exit: 'Derkeve', progress: 'Gav {{current}} / {{total}}', start: 'Dersê dest pê bike', finish: 'Dersê biqedîne', retry: 'Dîsa',
    outcomes: 'Di dawiya vê dersê de', level: 'Ast', duration: 'Dem', difficulty: 'Dijwarî', contentStatus: 'Rewşa naverokê', minutes_other: '{{count}} deqe',
    unverified: 'Ev ders hîn ji aliyê axêverekî zikmakî an pisporekî ziman ve nehatiye pejirandin',
  },
  exercise: {
    check: 'Kontrol bike', correct: 'Rast e!', incorrect: 'Ne rast e', correctAnswer: 'Bersiva rast', yourAnswer: 'Bersiva te', why: 'Çima?',
    options: 'Vebijark', true: 'Rast', false: 'Şaş', listen: 'Guhdarî bike', typeHere: 'Li vir binivîse…', tapTiles: 'Bi rêzê li perçeyan bitikîne',
    skip: 'Derbas bike', skipped: 'Hate derbaskirin; di pûanê de nayê hesibandin.',
    needsAudio: 'Ev derbasbûn deng dixwaze, lê di cîhaza te de ji bo {{lang}} dengekî offline yê piştrastkirî tune. Em qet dengê zimanekî din bi kar naynin.',
    marksHint: 'Pir nêzîk! Hay ji nîşanan hebe: ê/e, î/i, û/u, ü/u, ı/i dengên cuda ne û dikarin wateyê biguherînin.',
  },
  results: { passed: 'Te ders derbas kir!', notPassed: 'Ders hate tomarkirin — em hinekî din pratîk bikin', bySkill: 'Li gorî jêhatîbûnan', backToMap: 'Nexşeya hînbûnê', goReview: 'Kartên dubarekirinê', retry: 'Dersê dîsa bike' },
  audio: {
    synthetic: 'dengê çêkirî', unavailable: 'Deng tune', slow: 'Hêdî',
    noneForLanguage: 'Ji bo {{lang}} di cîhaza te de dengê piştrastkirî tune. Ders bi nivîsê didome; derbasbûnên dengî tên derbaskirin.',
    syntheticForLanguage: 'Dengên {{lang}} niha çêkirî ne (eSpeak); dibe ku bilêvkirin ne tam be.',
  },
  review: { show: 'Bersivê nîşan bide', grades: { again: 'Dîsa', hard: 'Zor', good: 'Baş', easy: 'Hêsan' } },
  alphabet: {
    title: 'Alfabeya {{lang}}', name: 'Nav', kind: 'Cure',
    kinds: { vowel: 'dengdêr', consonant: 'dengdar', semivowel: 'nîvdengdêr', sign: 'nîşan' },
    positions: { isolated: 'tenê', initial: 'destpêk', medial: 'navîn', final: 'dawî' },
    relation: { same: 'wek zimanê te', similar: 'nêzîk', different: 'cuda tê xwendin', new: 'dengê nû' },
  },
  skills: { letter_recognition: 'Naskirina tîpan', pronunciation: 'Bilêvkirin', vocabulary: 'Peyvzanî', grammar: 'Rêziman', reading: 'Têgihîştina xwendinê', listening: 'Têgihîştina guhdariyê', writing: 'Nivîsandin', speaking: 'Axaftin', translation: 'Werger', retention: 'Bîranîna demdirêj' },
  settings: { profile: 'Profîl', uiLanguage: 'Zimanê navrûyê', theme: 'Tema', fontSize: 'Mezinahiya nivîsê', none: 'Tune' },
};

export default kmr;
