/**
 * Data: language families and their languages, cultures and their centres, scripts, and teaching notes.
 * Classic script: shares globals with the other atlas-*.js files; load order is set in index.html.
 */
// ═══════════════════════════════════════════════════════════════
//  COMPREHENSIVE DATA
// ═══════════════════════════════════════════════════════════════

const LANGUAGE_FAMILIES = {
  'Indo-European': {
    color: '#3b82f6', icon: 'fa-earth-europe',
    speakers: '3.2B', branches: ['Germanic', 'Romance', 'Slavic', 'Indo-Iranian', 'Celtic', 'Hellenic', 'Baltic', 'Albanian', 'Armenian'],
    scripts: ['Latin', 'Cyrillic', 'Devanagari', 'Arabic', 'Greek', 'Armenian', 'Georgian'],
    origin: 'Pontic-Caspian Steppe', originYear: -4500,
    references: [
      'Anthony, D. W. (2007). The Horse, the Wheel, and Language. Princeton University Press.',
      'Bouckaert, R., et al. (2012). Mapping the Origins and Expansion of the Indo-European Language Family. Science 337(6097): 957–960.'
    ],
    links: [
      { label: 'Glottolog: Indo-European', url: 'https://glottolog.org/resource/languoid/id/indo1319' }
    ],
    linguistics: {
      typology: 'Mostly fusional; strong analytic drift in English, French, Persian, Hindi; areal convergence in South Asia and the Balkans.',
      wordOrder: 'SVO widely; SOV in Indo-Iranian; V2 in Germanic matrix clauses; flexible order where case marking is rich.',
      morphology: 'Rich inflection in older stages; three-gender system in several branches; participial and converb constructions are common areal features.',
      phonology: 'Branch-specific systems: e.g. aspiration and retroflex contrasts in Indo-Aryan; front rounded vowels in some Germanic/Romance; ejective/stop series at Caucasian and Anatolian contact zones.',
      semanticsLexicon: 'PIE root etymologies underlie core vocabulary; massive borrowing layers (Latin in Romance, Arabic/Persian in South Asian languages, calques in modern standard varieties).',
      capsule: 'The best-attested family for comparative Indo-European reconstruction; centum vs satem palatalization is one famous isogloss among many. Dialect continua and pluricentric standards complicate “one lect = one typology” maps.',
      keywords: ['PIE', 'Indo-European', 'centum', 'satem', 'inflection', 'ablaut', 'participle', 'subjunctive'],
      proto: 'Proto-Indo-European (reconstructed; comparative method)',
      comparative: 'Anatolian and Tocharian anchor early splits; Balto-Slavic, Indo-Iranian, and Italic subgrouping remain active—compare multiple phylogenies and loan stratigraphy, not maps alone.',
      glottocode: 'indo1319',
      researchTools: [
        { label: 'Grambank · worldwide typological features', url: 'https://grambank.clld.org' },
        { label: 'PHOIBLE · phoneme inventories', url: 'https://phoible.org' },
        { label: 'WALS Online · feature atlas', url: 'https://wals.info' }
      ]
    },
    regions: [
      { name: 'English', lat: 51.5, lng: -0.12, speakers: '1.5B', countries: 67, branch: 'Germanic', script: 'Latin', iso: 'eng', glottocode: 'stan1293' },
      { name: 'Spanish', lat: 40.4, lng: -3.7, speakers: '559M', countries: 20, branch: 'Romance', script: 'Latin', iso: 'spa', glottocode: 'cast1243' },
      { name: 'Hindi-Urdu', lat: 28.6, lng: 77.2, speakers: '602M', countries: 4, branch: 'Indo-Aryan', script: 'Devanagari/Nastaliq', iso: 'hin', glottocode: 'hind1269' },
      { name: 'Portuguese', lat: 38.7, lng: -9.14, speakers: '258M', countries: 10, branch: 'Romance', script: 'Latin', iso: 'por', glottocode: 'port1283' },
      { name: 'Bengali', lat: 23.7, lng: 90.4, speakers: '272M', countries: 2, branch: 'Indo-Aryan', script: 'Bengali', iso: 'ben', glottocode: 'beng1280' },
      { name: 'Russian', lat: 55.75, lng: 37.6, speakers: '258M', countries: 19, branch: 'Slavic', script: 'Cyrillic', iso: 'rus', glottocode: 'russ1263' },
      { name: 'French', lat: 48.86, lng: 2.35, speakers: '310M', countries: 29, branch: 'Romance', script: 'Latin', iso: 'fra', glottocode: 'stan1290' },
      { name: 'German', lat: 52.52, lng: 13.4, speakers: '132M', countries: 6, branch: 'Germanic', script: 'Latin', iso: 'deu', glottocode: 'stan1295' },
      { name: 'Persian', lat: 35.69, lng: 51.39, speakers: '110M', countries: 3, branch: 'Iranian', script: 'Arabic', iso: 'pes', glottocode: 'west2369' },
      { name: 'Punjabi', lat: 31.52, lng: 74.35, speakers: '113M', countries: 2, branch: 'Indo-Aryan', script: 'Gurmukhi/Shahmukhi', glottocode: 'panj1257' },
      { name: 'Italian', lat: 41.9, lng: 12.5, speakers: '85M', countries: 4, branch: 'Romance', script: 'Latin', glottocode: 'ital1282' },
      { name: 'Polish', lat: 52.23, lng: 21.01, speakers: '45M', countries: 2, branch: 'Slavic', script: 'Latin', glottocode: 'poli1260' },
      { name: 'Ukrainian', lat: 50.45, lng: 30.52, speakers: '40M', countries: 2, branch: 'Slavic', script: 'Cyrillic', glottocode: 'ukra1253' },
      { name: 'Greek', lat: 37.98, lng: 23.73, speakers: '13.5M', countries: 2, branch: 'Hellenic', script: 'Greek', glottocode: 'gree1276' },
      { name: 'Dutch', lat: 52.37, lng: 4.9, speakers: '25M', countries: 6, branch: 'Germanic', script: 'Latin', iso: 'nld', glottocode: 'neth1238' },
      { name: 'Swedish', lat: 59.33, lng: 18.07, speakers: '13M', countries: 2, branch: 'Germanic', script: 'Latin', iso: 'swe', glottocode: 'swed1254' },
      { name: 'Romanian', lat: 44.43, lng: 26.1, speakers: '24M', countries: 4, branch: 'Romance', script: 'Latin', iso: 'ron', glottocode: 'roma1327' },
      { name: 'Czech', lat: 50.08, lng: 14.44, speakers: '13M', countries: 2, branch: 'Slavic', script: 'Latin', iso: 'ces', glottocode: 'czec1260' },
      { name: 'Serbian', lat: 44.82, lng: 20.46, speakers: '12M', countries: 4, branch: 'Slavic', script: 'Cyrillic/Latin', iso: 'srp', glottocode: 'serb1264' },
      { name: 'Nepali', lat: 27.72, lng: 85.32, speakers: '17M', countries: 2, branch: 'Indo-Aryan', script: 'Devanagari', iso: 'nep', glottocode: 'nepa1254' },
      { name: 'Sinhala', lat: 6.93, lng: 79.85, speakers: '17M', countries: 2, branch: 'Indo-Aryan', script: 'Sinhala', iso: 'sin', glottocode: 'sinh1246' },
      { name: 'Marathi', lat: 19.08, lng: 72.88, speakers: '83M', countries: 1, branch: 'Indo-Aryan', script: 'Devanagari', iso: 'mar', glottocode: 'mara1378' },
      { name: 'Gujarati', lat: 23.02, lng: 72.57, speakers: '56M', countries: 3, branch: 'Indo-Aryan', script: 'Gujarati', iso: 'guj', glottocode: 'guja1252' },
      { name: 'Pashto', lat: 34.56, lng: 69.2, speakers: '40M', countries: 2, branch: 'Iranian', script: 'Arabic', iso: 'pus', glottocode: 'pash1269' },
      { name: 'Norwegian', lat: 59.91, lng: 10.75, speakers: '5.3M', countries: 1, branch: 'Germanic', script: 'Latin', iso: 'nor', glottocode: 'norw1259' },
      { name: 'Bulgarian', lat: 42.7, lng: 23.32, speakers: '7M', countries: 1, branch: 'Slavic', script: 'Cyrillic', iso: 'bul', glottocode: 'bulg1262' },
      { name: 'Albanian', lat: 41.33, lng: 19.82, speakers: '7.5M', countries: 4, branch: 'Albanian', script: 'Latin', iso: 'sqi', glottocode: 'alba1267' },
      { name: 'Armenian', lat: 40.18, lng: 44.51, speakers: '6.7M', countries: 2, branch: 'Armenian', script: 'Armenian', iso: 'hye', glottocode: 'nucl1236' },
      { name: 'Irish', lat: 53.35, lng: -6.26, speakers: '1.7M L1+L2', countries: 2, branch: 'Celtic', script: 'Latin', iso: 'gle', glottocode: 'iris1253' },
      { name: 'Welsh', lat: 51.48, lng: -3.18, speakers: '0.88M', countries: 1, branch: 'Celtic', script: 'Latin', iso: 'cym', glottocode: 'wels1247' },
      { name: 'Icelandic', lat: 64.15, lng: -21.95, speakers: '0.35M', countries: 1, branch: 'Germanic', script: 'Latin', iso: 'isl', glottocode: 'icel1247' },
      { name: 'Latvian', lat: 56.95, lng: 24.1, speakers: '1.5M', countries: 1, branch: 'Baltic', script: 'Latin', iso: 'lav', glottocode: 'latv1250' },
    ]
  },
  'Sino-Tibetan': {
    color: '#ef4444', icon: 'fa-yin-yang',
    speakers: '1.3B',     branches: ['Sinitic', 'Tibeto-Burman', 'Karenic', 'Baic', 'Hmong-Mien'],
    scripts: ['Chinese Characters', 'Tibetan', 'Burmese'],
    origin: 'Yellow River Basin', originYear: -7200,
    references: [
      'Sagart, L., et al. (2019). Dated language phylogenies shed light on ancestry of Sino-Tibetan. PNAS 116(21): 10317–10322.',
      'Thurgood, G., & LaPolla, R. J. (Eds.). (2003). The Sino-Tibetan Languages. Routledge.'
    ],
    links: [
      { label: 'Glottolog: Sino-Tibetan', url: 'https://glottolog.org/resource/languoid/id/sino1245' }
    ],
    linguistics: {
      typology: 'Isolating/analytic in modern Sinitic standards; more synthetic profiles in many Tibeto-Burman languages; tonal or register systems widespread.',
      wordOrder: 'SVO in Mandarin; SOV in Lhasa Tibetan, Burmese, and many Tibeto-Burman verb-final varieties; topic-comment structure is salient in Sinitic.',
      morphology: 'Syllable-tone organization in Sinitic; aspect/modality particles; some Tibeto-Burman languages show agreement, directionals, or evidential-like categories.',
      phonology: 'Large tone inventories in many Sinitic and some Tibeto-Burman lects; sesquisyllabic profiles in parts of Tibeto-Burman; retroflex/affricate contrasts vary sharply by lect.',
      semanticsLexicon: 'Classifier (measure word) systems in Sinitic and adjacent languages; calquing from Literary Chinese and modern standard languages shapes technical lexicon.',
      capsule: 'High internal diversity: Sinitic is character-based with morpheme-syllable alignment; Tibeto-Burman includes everything from tonal Karenic to polysynthetic-looking verb complexes in some northern languages.',
      keywords: ['tone', 'Sinitic', 'Tibeto-Burman', 'isolating', 'classifier', 'aspect particle', 'topic'],
      proto: 'Proto-Sino-Tibetan (hypothesis under active debate; time depth contested)',
      comparative: 'Sinitic–Tibeto-Burman unity vs contact-induced similarity is contested; phylogenies from lexicon vs morphosyntax can disagree—verify against specialist handbooks.',
      glottocode: 'sino1245',
      researchTools: [
        { label: 'Grambank · feature search', url: 'https://grambank.clld.org' },
        { label: 'Concepticon · cross-linguistic concepts', url: 'https://concepticon.clld.org' },
        { label: 'WALS · Sino-Tibetan sample', url: 'https://wals.info' }
      ]
    },
    regions: [
      { name: 'Mandarin Chinese', lat: 39.9, lng: 116.4, speakers: '920M', countries: 5, branch: 'Sinitic', script: 'Chinese Characters', iso: 'cmn', glottocode: 'beij1234' },
      { name: 'Cantonese', lat: 23.13, lng: 113.26, speakers: '85M', countries: 3, branch: 'Sinitic', script: 'Chinese Characters', glottocode: 'yueh1236' },
      { name: 'Burmese', lat: 16.87, lng: 96.2, speakers: '43M', countries: 1, branch: 'Tibeto-Burman', script: 'Burmese', glottocode: 'nucl1310' },
      { name: 'Tibetan', lat: 29.65, lng: 91.1, speakers: '6M', countries: 3, branch: 'Tibeto-Burman', script: 'Tibetan', glottocode: 'cent2009' },
      { name: 'Wu Chinese', lat: 31.23, lng: 121.47, speakers: '82M', countries: 1, branch: 'Sinitic', script: 'Chinese Characters', glottocode: 'wuch1236' },
      { name: 'Min Chinese', lat: 24.48, lng: 118.08, speakers: '75M', countries: 3, branch: 'Sinitic', script: 'Chinese Characters', glottocode: 'minn1241' },
      { name: 'Hakka Chinese', lat: 24.15, lng: 115.75, speakers: '47M', countries: 5, branch: 'Sinitic', script: 'Chinese Characters', glottocode: 'hakk1236' },
      { name: 'Hmong Daw', lat: 22.0, lng: 100.8, speakers: '3.7M', countries: 4, branch: 'Hmong-Mien', script: 'Latin', iso: 'mww', glottocode: 'hmon1333' },
      { name: 'Karen (Sgaw)', lat: 16.87, lng: 97.6, speakers: '4M', countries: 2, branch: 'Karenic', script: 'Burmese/Latin', glottocode: 'sgaw1245' },
      { name: 'Ladakhi', lat: 34.15, lng: 77.58, speakers: '0.1M', countries: 2, branch: 'Tibeto-Burman', script: 'Tibetan', glottocode: 'lada1242' },
      { name: 'Gan Chinese', lat: 28.68, lng: 115.88, speakers: '22M', countries: 1, branch: 'Sinitic', script: 'Chinese Characters', iso: 'gan', glottocode: 'ganc1239' },
      { name: 'Xiang Chinese', lat: 28.23, lng: 112.98, speakers: '38M', countries: 1, branch: 'Sinitic', script: 'Chinese Characters', iso: 'hsn', glottocode: 'xian1251' },
      { name: 'Meitei (Manipuri)', lat: 24.8, lng: 93.95, speakers: '1.8M', countries: 2, branch: 'Tibeto-Burman', script: 'Meitei Mayek/Latin', iso: 'mni', glottocode: 'meit1246' },
      { name: 'Bodo', lat: 26.52, lng: 90.56, speakers: '1.5M', countries: 2, branch: 'Tibeto-Burman', script: 'Devanagari/Latin', iso: 'brx', glottocode: 'bodo1269' },
    ]
  },
  'Afroasiatic': {
    color: '#f59e0b', icon: 'fa-sun',
    speakers: '500M', branches: ['Semitic', 'Berber', 'Cushitic', 'Chadic', 'Omotic', 'Egyptian'],
    scripts: ['Arabic', 'Ge\'ez', 'Hebrew', 'Tifinagh', 'Latin'],
    origin: 'Horn of Africa / Levant', originYear: -12000,
    references: [
      'Hayward, R. J. (Ed.). (2000). Afroasiatic Linguistics. In Heine & Nurse, African Languages.',
      'Satzinger, H., & Shisha-Halevy, A. (Eds.). (2019). Egyptian-Coptic Linguistics. De Gruyter.'
    ],
    links: [
      { label: 'Glottolog: Afroasiatic', url: 'https://glottolog.org/resource/languoid/id/afro1255' }
    ],
    linguistics: {
      typology: 'Root-and-pattern templatic morphology in Semitic; concatenative profiles dominate in many Chadic, Cushitic, and Berber varieties.',
      wordOrder: 'Classical Arabic VSO; modern Arabic, Hebrew, Amharic often SVO with residual verb-first orders; Cushitic shows diverse orders with case and focus marking.',
      morphology: 'Triconsonantal (biconsonantal) ablaut in Semitic; gender/number/person exponence varies by branch; pluractional and singulative patterns in several Chadic languages.',
      phonology: 'Emphatic/coronal contrasts in Semitic; ejective and glottalic series in Cushitic/Omotic; pharyngeal and glottal segments are areally salient.',
      semanticsLexicon: 'Root derivation is iconic in Semitic; extensive contact lexicon from Arabic into Berber, Cushitic, and Ethiopic Semitic layers.',
      capsule: 'Semitic is the classic Semiticist laboratory; Chadic, Cushitic, and Omotic typologies diverge sharply—treat “Afroasiatic” as a hypothesis space, not one grammar.',
      keywords: ['Semitic', 'root-and-pattern', 'Afroasiatic', 'triliteral', 'emphatic', 'pluractional'],
      proto: 'Proto-Afroasiatic (reconstructed; internal structure debated)',
      comparative: 'Semitic epigraphy anchors West Semitic; Omotic membership and Cushitic internal trees remain disputed—compare lexical and morphological evidence separately.',
      glottocode: 'afro1255',
      researchTools: [
        { label: 'PHOIBLE · Semitic & Cushitic inventories', url: 'https://phoible.org' },
        { label: 'Grambank · Chadic & Cushitic coverage', url: 'https://grambank.clld.org' },
        { label: 'Concepticon · comparative concept lists', url: 'https://concepticon.clld.org' }
      ]
    },
    regions: [
      { name: 'Arabic', lat: 24.71, lng: 46.67, speakers: '362M', countries: 25, branch: 'Semitic', script: 'Arabic', iso: 'arb', glottocode: 'arab1395' },
      { name: 'Amharic', lat: 9.02, lng: 38.75, speakers: '57M', countries: 1, branch: 'Semitic', script: 'Ge\'ez', glottocode: 'amha1245' },
      { name: 'Hausa', lat: 12.0, lng: 8.52, speakers: '77M', countries: 4, branch: 'Chadic', script: 'Latin/Arabic', glottocode: 'haus1257' },
      { name: 'Hebrew', lat: 31.77, lng: 35.23, speakers: '9M', countries: 1, branch: 'Semitic', script: 'Hebrew', glottocode: 'hebr1245' },
      { name: 'Somali', lat: 2.05, lng: 45.34, speakers: '22M', countries: 3, branch: 'Cushitic', script: 'Latin', glottocode: 'soma1255' },
      { name: 'Tigrinya', lat: 15.34, lng: 38.93, speakers: '9M', countries: 2, branch: 'Semitic', script: 'Ge\'ez', glottocode: 'tigr1277' },
      { name: 'Tamazight', lat: 33.5, lng: 1.5, speakers: '14M', countries: 5, branch: 'Berber', script: 'Tifinagh/Latin', glottocode: 'tama1365' },
      { name: 'Maltese', lat: 35.9, lng: 14.51, speakers: '0.5M', countries: 1, branch: 'Semitic', script: 'Latin', iso: 'mlt', glottocode: 'malt1254' },
      { name: 'Oromo', lat: 9.03, lng: 38.75, speakers: '38M', countries: 4, branch: 'Cushitic', script: 'Latin', iso: 'orm', glottocode: 'nort3041' },
      { name: 'Coptic', lat: 26.82, lng: 30.8, speakers: 'liturgical; L2 learners', countries: 1, branch: 'Egyptian', script: 'Coptic', glottocode: 'copt1239' },
      { name: 'Assyrian Neo-Aramaic', lat: 36.65, lng: 43.0, speakers: '~0.2M', countries: 4, branch: 'Semitic', script: 'Syriac/Latin', iso: 'aii', glottocode: 'assy1241' },
      { name: 'Afar', lat: 11.75, lng: 42.45, speakers: '1.8M', countries: 3, branch: 'Cushitic', script: 'Latin', iso: 'aar', glottocode: 'afar1241' },
      { name: 'Kabyle', lat: 36.48, lng: 4.22, speakers: '5M', countries: 2, branch: 'Berber', script: 'Latin/Tifinagh', glottocode: 'kaby1243' },
    ]
  },
  'Niger-Congo': {
    color: '#10b981', icon: 'fa-tree',
    speakers: '700M', branches: ['Bantu', 'Atlantic', 'Mande', 'Kwa', 'Voltaic', 'Benue-Congo'],
    scripts: ['Latin', 'N\'Ko', 'Vai', 'Adlam'],
    origin: 'West Africa', originYear: -10000,
    links: [
      { label: 'Glottolog: Niger-Congo', url: 'https://glottolog.org/resource/languoid/id/niger1251' }
    ],
    linguistics: {
      typology: 'Mostly agglutinative in Bantu; analytic tendencies in some Kwa and Atlantic languages; tone is pervasive in many branches.',
      wordOrder: 'SAuxOV and SVO patterns in Bantu depend on tense/aspect placement; SVO common in Kwa; Mande often SOV with postpositions.',
      morphology: 'Noun class (gender) systems in Bantu; serial verb constructions in Kwa; reduplication and pluractionality are common areal features.',
      phonology: 'ATR harmony in some West African branches; complex tone systems in Benue-Congo; nasal harmony and prenasalized stops in Bantu.',
      semanticsLexicon: 'Body-part and environment vocabularies show areal diffusion; Arabic, French, and English loan strata vary sharply by colonial history.',
      capsule: 'One of the world’s largest families by lect count; Bantu expansion is a textbook population-linguistics case, but contact and drift blur neat trees at the edges.',
      keywords: ['Bantu', 'noun class', 'agglutinative', 'Benue-Congo', 'serial verb', 'ATR harmony', 'tone'],
      proto: 'Proto-Niger-Congo (reconstruction uneven across branches)',
      comparative: 'Atlantic–Volta–Congo vs Mande placement and internal Bantu subgrouping are active; areality along the Niger and Congo basins complicates family-wide claims.',
      glottocode: 'niger1251',
      researchTools: [
        { label: 'Grambank · Bantu & Benue-Congo', url: 'https://grambank.clld.org' },
        { label: 'APiCS · contact languages (related areal work)', url: 'https://apics.clld.org' }
      ]
    },
    regions: [
      { name: 'Swahili', lat: -6.79, lng: 39.28, speakers: '100M', countries: 10, branch: 'Bantu', script: 'Latin', iso: 'swh', glottocode: 'swah1253' },
      { name: 'Yoruba', lat: 7.38, lng: 3.95, speakers: '50M', countries: 3, branch: 'Benue-Congo', script: 'Latin', glottocode: 'yoru1245' },
      { name: 'Igbo', lat: 6.44, lng: 3.39, speakers: '45M', countries: 2, branch: 'Benue-Congo', script: 'Latin', glottocode: 'nucl1417' },
      { name: 'Zulu', lat: -29.86, lng: 31.02, speakers: '27M', countries: 2, branch: 'Bantu', script: 'Latin', glottocode: 'zulu1248' },
      { name: 'Shona', lat: -17.83, lng: 31.05, speakers: '15M', countries: 2, branch: 'Bantu', script: 'Latin', glottocode: 'shon1251' },
      { name: 'Fula', lat: 13.45, lng: -16.58, speakers: '40M', countries: 18, branch: 'Atlantic', script: 'Latin/Adlam', glottocode: 'fula1264' },
      { name: 'Lingala', lat: -4.32, lng: 15.31, speakers: '25M', countries: 3, branch: 'Bantu', script: 'Latin', glottocode: 'ling1260' },
      { name: 'Akan (Twi/Fante)', lat: 5.56, lng: -0.2, speakers: '11M', countries: 1, branch: 'Kwa', script: 'Latin', glottocode: 'akan1248' },
      { name: 'Wolof', lat: 14.69, lng: -17.45, speakers: '12M', countries: 4, branch: 'Atlantic', script: 'Latin', iso: 'wol', glottocode: 'nucl1347' },
      { name: 'Xhosa', lat: -33.92, lng: 25.57, speakers: '10M', countries: 1, branch: 'Bantu', script: 'Latin', iso: 'xho', glottocode: 'xhos1239' },
      { name: 'Kongo', lat: -5.03, lng: 12.1, speakers: '5M', countries: 2, branch: 'Bantu', script: 'Latin', glottocode: 'kong1299' },
      { name: 'Bambara', lat: 12.65, lng: -8.0, speakers: '14M', countries: 3, branch: 'Mande', script: 'Latin/N\'Ko', iso: 'bam', glottocode: 'bamb1269' },
      { name: 'Kikuyu', lat: -0.42, lng: 36.95, speakers: '8M', countries: 1, branch: 'Bantu', script: 'Latin', iso: 'kik', glottocode: 'kiku1240' },
      { name: 'Luba-Katanga (Kiluba)', lat: -6.5, lng: 22.4, speakers: '6.3M', countries: 1, branch: 'Bantu', script: 'Latin', iso: 'lub', glottocode: 'luba1250' },
      { name: 'Ganda (Luganda)', lat: 0.35, lng: 32.58, speakers: '5M', countries: 1, branch: 'Bantu', script: 'Latin', iso: 'lug', glottocode: 'gand1256' },
      { name: 'Sesotho', lat: -29.32, lng: 27.48, speakers: '5.6M', countries: 2, branch: 'Bantu', script: 'Latin', iso: 'sot', glottocode: 'soth1238' },
      { name: 'Chichewa (Nyanja)', lat: -13.5, lng: 33.6, speakers: '12M', countries: 3, branch: 'Bantu', script: 'Latin', iso: 'nya', glottocode: 'nyan1308' },
    ]
  },
  'Austronesian': {
    color: '#06b6d4', icon: 'fa-water',
    speakers: '386M', branches: ['Malayo-Polynesian', 'Formosan', 'Oceanic'],
    scripts: ['Latin', 'Baybayin', 'Javanese', 'Balinese'],
    origin: 'Taiwan', originYear: -3500,
    linguistics: {
      typology: 'Agglutinative in many Western Malayo-Polynesian languages; isolating profiles in others; Oceanic shows intricate verb morphology in some areas.',
      wordOrder: 'Philippine-type predicate-initial patterns (VOS/VSO) in many languages; SVO widespread in western Indonesia and parts of Oceanic under contact.',
      morphology: 'CVC-heavy syllable canons; productive reduplication and echo formations; voice/focus systems in Philippine-type languages.',
      phonology: 'Nasal harmony or prenasalization in many branches; gemination in some Oceanic languages; smaller consonant inventories in Polynesian.',
      semanticsLexicon: 'Oceanic lexical innovations and Polynesian shared vocabulary are comparative staples; Malay/Indonesian serves as a regional lingua franca with heavy Sanskrit/Arabic/Dutch layers.',
      capsule: 'From Taiwan to Madagascar to Rapa Nui: a single deep phylogeny with dramatic typological spread; Oceanic subgrouping is relatively well studied compared to western Indonesia.',
      keywords: ['Austronesian', 'Malayo-Polynesian', 'Oceanic', 'Formosan', 'reduplication', 'Philippine-type', 'voice'],
      proto: 'Proto-Austronesian (Formosa homeland model dominant; details debated)',
      comparative: 'Malayo-Polynesian subgrouping is relatively robust; Polynesian internal phylogeny is a classic case study; Formosan diversity anchors PAn phonology.',
      glottocode: 'aust1307',
      researchTools: [
        { label: 'Austronesian Basic Vocabulary Database', url: 'https://abvd.shh.mpg.de' },
        { label: 'Grambank · Oceanic & MP', url: 'https://grambank.clld.org' }
      ]
    },
    regions: [
      { name: 'Malay/Indonesian', lat: -6.2, lng: 106.85, speakers: '290M', countries: 5, branch: 'Malayo-Polynesian', script: 'Latin', iso: 'ind', glottocode: 'indo1316' },
      { name: 'Filipino/Tagalog', lat: 14.6, lng: 120.98, speakers: '82M', countries: 1, branch: 'Malayo-Polynesian', script: 'Latin', glottocode: 'taga1280' },
      { name: 'Javanese', lat: -7.25, lng: 112.75, speakers: '82M', countries: 1, branch: 'Malayo-Polynesian', script: 'Latin/Javanese', glottocode: 'java1254' },
      { name: 'Malagasy', lat: -18.88, lng: 47.51, speakers: '25M', countries: 1, branch: 'Malayo-Polynesian', script: 'Latin', glottocode: 'mala1535' },
      { name: 'Maori', lat: -41.29, lng: 174.78, speakers: '0.05M', countries: 1, branch: 'Oceanic', script: 'Latin', glottocode: 'maor1246' },
      { name: 'Hawaiian', lat: 21.31, lng: -157.86, speakers: '0.024M', countries: 1, branch: 'Oceanic', script: 'Latin', glottocode: 'hawa1245' },
      { name: 'Cebuano', lat: 10.32, lng: 123.89, speakers: '21M', countries: 1, branch: 'Malayo-Polynesian', script: 'Latin', iso: 'ceb', glottocode: 'cebu1242' },
      { name: 'Sundanese', lat: -6.92, lng: 107.61, speakers: '42M', countries: 1, branch: 'Malayo-Polynesian', script: 'Latin', iso: 'sun', glottocode: 'sund1252' },
      { name: 'Samoan', lat: -13.84, lng: -171.76, speakers: '0.5M', countries: 2, branch: 'Oceanic', script: 'Latin', iso: 'smo', glottocode: 'samo1305' },
      { name: 'Fijian', lat: -18.14, lng: 178.44, speakers: '0.35M', countries: 1, branch: 'Oceanic', script: 'Latin', iso: 'fij', glottocode: 'fiji1243' },
      { name: 'Chamorro', lat: 13.44, lng: 144.79, speakers: '0.05M', countries: 1, branch: 'Malayo-Polynesian', script: 'Latin', iso: 'cha', glottocode: 'cham1312' },
      { name: 'Tetum', lat: -8.55, lng: 125.58, speakers: '0.8M', countries: 2, branch: 'Malayo-Polynesian', script: 'Latin', iso: 'tet', glottocode: 'tetu1245' },
      { name: 'Tongan', lat: -21.18, lng: -175.2, speakers: '0.19M', countries: 1, branch: 'Oceanic', script: 'Latin', iso: 'ton', glottocode: 'tong1325' },
      { name: 'Atayal (Taiwan)', lat: 24.52, lng: 121.38, speakers: '0.084M', countries: 1, branch: 'Formosan', script: 'Latin', glottocode: 'atay1247' },
      { name: 'Madurese', lat: -7.15, lng: 115.5, speakers: '7M', countries: 1, branch: 'Malayo-Polynesian', script: 'Latin', iso: 'mad', glottocode: 'madu1248' },
      { name: 'Ilocano', lat: 17.6, lng: 121.73, speakers: '8M', countries: 2, branch: 'Malayo-Polynesian', script: 'Latin', iso: 'ilo', glottocode: 'ilok1237' },
    ]
  },
  'Dravidian': {
    color: '#f97316', icon: 'fa-om',
    speakers: '250M', branches: ['South Dravidian', 'South-Central', 'Central', 'Northern'],
    scripts: ['Tamil', 'Telugu', 'Kannada', 'Malayalam'],
    origin: 'Indian Subcontinent', originYear: -4000,
    linguistics: {
      typology: 'Agglutinative with fusional elements in the literary standards; Dravidian morphology is famously suffixing and transparent compared to many Indo-Aryan neighbors.',
      wordOrder: 'Strict SOV; dative subjects in experiencer constructions; head-final NP and CP.',
      morphology: 'Retroflex consonants; oblique stem alternations; case stacking and clitic clusters; productive reduplication.',
      phonology: 'Contrastive retroflexion; length contrasts in vowels; consonant clusters are more limited than in many Indo-Aryan languages.',
      semanticsLexicon: 'Native Dravidian etyma for kinship and landscape; heavy Sanskrit lexical strata in literary registers; English loans in modern technical usage.',
      capsule: 'Four major literary languages anchor comparative work; Brahui in Pakistan is the famous “outlier” lect whose subgrouping is still debated.',
      keywords: ['Dravidian', 'SOV', 'retroflex', 'agglutinative', 'Tamil', 'dative subject', 'oblique stem'],
      proto: 'Proto-Dravidian (reconstructed; Brahui split debated)',
      comparative: 'South Dravidian vs South-Central splits are relatively clear; Northern Brahui placement remains an open comparative problem.',
      glottocode: 'drav1251',
      researchTools: [
        { label: 'Dravidian languages (Glottolog)', url: 'https://glottolog.org/resource/languoid/id/drav1251' },
        { label: 'Grambank · Dravidian lects', url: 'https://grambank.clld.org' }
      ]
    },
    regions: [
      { name: 'Telugu', lat: 17.39, lng: 78.49, speakers: '83M', countries: 1, branch: 'South-Central', script: 'Telugu', iso: 'tel', glottocode: 'telu1262' },
      { name: 'Tamil', lat: 13.08, lng: 80.27, speakers: '78M', countries: 3, branch: 'South Dravidian', script: 'Tamil', glottocode: 'tami1289' },
      { name: 'Kannada', lat: 12.97, lng: 77.59, speakers: '44M', countries: 1, branch: 'South Dravidian', script: 'Kannada', glottocode: 'kann1259' },
      { name: 'Malayalam', lat: 8.5, lng: 76.97, speakers: '37M', countries: 1, branch: 'South Dravidian', script: 'Malayalam', glottocode: 'mala1463' },
      { name: 'Brahui', lat: 28.55, lng: 65.42, speakers: '2.5M', countries: 2, branch: 'Northern', script: 'Arabic', glottocode: 'brah1256' },
      { name: 'Tulu', lat: 12.87, lng: 75.37, speakers: '1.8M', countries: 1, branch: 'South Dravidian', script: 'Kannada/Tigalari', iso: 'tcy', glottocode: 'tulu1258' },
      { name: 'Gondi', lat: 19.95, lng: 80.8, speakers: '2.8M', countries: 2, branch: 'South-Central', script: 'Devanagari', iso: 'gon', glottocode: 'gond1265' },
    ]
  },
  'Turkic': {
    color: '#8b5cf6', icon: 'fa-horse',
    speakers: '200M', branches: ['Oghuz', 'Kipchak', 'Karluk', 'Siberian', 'Oghur'],
    scripts: ['Latin', 'Arabic', 'Cyrillic', 'Old Turkic'],
    origin: 'Central/East Asia', originYear: -2500,
    linguistics: {
      typology: 'Agglutinative; vowel harmony in many (not all) varieties; evidential-like categories in some Siberian languages.',
      wordOrder: 'SOV; postpositions; head-final; possessor-possessum order is rigid in many languages.',
      morphology: 'Vowel harmony (front/back, sometimes rounding); extensive case and TAM suffix chains; no grammatical gender; occasional plural anomalies in nouns.',
      phonology: 'Harmony domains interact with loan phonology (Persian/Arabic/Russian strata); uvular and velar contrasts are common.',
      semanticsLexicon: 'Body-part and pastoral vocabulary is reconstructible; Persian and Arabic administrative vocabulary is layered in western languages.',
      capsule: 'Altaic as a genetic unit is rejected by most specialists; Turkic internal taxonomy (Oghuz, Kipchak, Karluk, Siberian) is the practical frame for comparison.',
      keywords: ['Turkic', 'vowel harmony', 'agglutinative', 'SOV', 'Old Turkic', 'Kipchak'],
      proto: 'Proto-Turkic (reconstructed; Oghuz vs Karluk vs Siberian splits well studied)',
      comparative: 'Old Turkic inscriptions anchor the family; internal classification uses shared innovations plus stratified loans from Iranian, Mongolic, and Slavic.',
      glottocode: 'turk1311',
      researchTools: [
        { label: 'Turkic languages (Glottolog)', url: 'https://glottolog.org/resource/languoid/id/turk1311' },
        { label: 'PHOIBLE · Turkic inventories', url: 'https://phoible.org' }
      ]
    },
    regions: [
      { name: 'Turkish', lat: 41.01, lng: 28.98, speakers: '83M', countries: 2, branch: 'Oghuz', script: 'Latin', iso: 'tur', glottocode: 'nucl1301' },
      { name: 'Azerbaijani', lat: 40.41, lng: 49.87, speakers: '23M', countries: 2, branch: 'Oghuz', script: 'Latin/Arabic', glottocode: 'azer1255' },
      { name: 'Uzbek', lat: 41.3, lng: 69.28, speakers: '34M', countries: 2, branch: 'Karluk', script: 'Latin', glottocode: 'uzbe1247' },
      { name: 'Kazakh', lat: 51.17, lng: 71.43, speakers: '13M', countries: 2, branch: 'Kipchak', script: 'Cyrillic/Latin', glottocode: 'kaza1248' },
      { name: 'Turkmen', lat: 37.96, lng: 58.38, speakers: '7M', countries: 2, branch: 'Oghuz', script: 'Latin', glottocode: 'turk1304' },
      { name: 'Uyghur', lat: 43.83, lng: 87.58, speakers: '12M', countries: 2, branch: 'Karluk', script: 'Arabic', glottocode: 'uigh1240' },
      { name: 'Kyrgyz', lat: 42.87, lng: 74.59, speakers: '4.3M', countries: 2, branch: 'Kipchak', script: 'Cyrillic', iso: 'kir', glottocode: 'kirg1245' },
      { name: 'Tatar', lat: 55.79, lng: 49.12, speakers: '5.3M', countries: 2, branch: 'Kipchak', script: 'Cyrillic', iso: 'tat', glottocode: 'tata1255' },
      { name: 'Sakha (Yakut)', lat: 62.03, lng: 129.73, speakers: '0.45M', countries: 1, branch: 'Siberian', script: 'Cyrillic', iso: 'sah', glottocode: 'yaku1245' },
      { name: 'Chuvash', lat: 55.5, lng: 47.1, speakers: '1M', countries: 1, branch: 'Oghur', script: 'Cyrillic', iso: 'chv', glottocode: 'chuv1255' },
    ]
  },
  'Japonic': {
    color: '#ec4899', icon: 'fa-torii-gate',
    speakers: '128M', branches: ['Japanese', 'Ryukyuan'],
    scripts: ['Kanji', 'Hiragana', 'Katakana'],
    origin: 'Japanese Archipelago', originYear: -2000,
    linguistics: {
      typology: 'Agglutinative; pitch-accent systems in Japanese (not lexical tone in the Sinospheric sense); polysynthetic-like verb morphology in some Ryukyuan varieties.',
      wordOrder: 'SOV; topic–comment structure; scrambling is constrained; head-final in NP and CP.',
      morphology: 'Honorific and humbling registers; agglutinating verb morphology; nominal particles for case, focus, and evidential-like stance in some dialects.',
      phonology: 'Mora-timing; restricted segment inventory in modern standard Japanese; Ryukyuan lects preserve archaisms and complex accent systems.',
      semanticsLexicon: 'Heavy Sinitic stratum in learned vocabulary (Sino-Japanese readings); native stratum for core vocabulary; English loans in modern technical registers.',
      capsule: 'Mainland Japanese vs Ryukyuan is the major internal split; wider genetic links (Altaic, Austronesian) lack consensus—treat as open, not settled.',
      keywords: ['Japonic', 'Japanese', 'SOV', 'topic', 'pitch accent', 'honorific', 'Ryukyuan'],
      proto: 'Proto-Japonic (Ryukyuan diversity informs depth)',
      comparative: 'Ryukyuan dialectology reveals retention and innovation; external comparison remains speculative without stable cognate sets across families.',
      glottocode: 'japo1237',
      researchTools: [
        { label: 'Japonic (Glottolog)', url: 'https://glottolog.org/resource/languoid/id/japo1237' },
        { label: 'WALS · Japanese', url: 'https://wals.info' }
      ]
    },
    regions: [
      { name: 'Japanese', lat: 35.68, lng: 139.69, speakers: '128M', countries: 1, branch: 'Japanese', script: 'Kanji/Kana', iso: 'jpn', glottocode: 'nucl1643' },
      { name: 'Okinawan (Ryukyuan)', lat: 26.21, lng: 127.68, speakers: '0.9M', countries: 1, branch: 'Ryukyuan', script: 'Kana', glottocode: 'cent2058' },
      { name: 'Miyako', lat: 24.73, lng: 125.32, speakers: '~0.01M', countries: 1, branch: 'Ryukyuan', script: 'Kana/Latin', glottocode: 'miya1259' },
    ]
  },
  'Koreanic': {
    color: '#a855f7', icon: 'fa-circle-half-stroke',
    speakers: '80M', branches: ['Korean', 'Jeju'],
    scripts: ['Hangul'],
    origin: 'Korean Peninsula', originYear: -2000,
    linguistics: {
      typology: 'Agglutinative; topic-prominent; elaborate honorific and speech-level morphology in the modern standard.',
      wordOrder: 'SOV; head-final; scrambling is limited; verb-final with auxiliary stacking in complex predicates.',
      morphology: 'Nominative–accusative alignment; case and topic marked by particles; numeral classifiers; productive derivational morphology.',
      phonology: 'Three-way laryngeal contrast in stops; vowel harmony is absent; palatalization and affrication in palatal contexts; Jeju retains archaisms absent in Seoul norms.',
      semanticsLexicon: 'Native vocabulary for kinship and landscape; massive Sino-Korean stratum in learned registers; English loanwords in science and pop culture.',
      capsule: 'A small family often discussed alongside Japonic in areal work; “Altaic Korean” is not the current consensus—internal history is Jeju vs mainland dialectology.',
      keywords: ['Korean', 'Hangul', 'honorific', 'SOV', 'Koreanic', 'speech level', 'topic particle'],
      proto: 'Proto-Korean (sparse direct attestation; Middle Korean pivotal)',
      comparative: 'Jeju and mainland Korean clarify internal subgrouping; external relations remain unsettled—compare loan stratigraphy before macro-family claims.',
      glottocode: 'kore1284',
      researchTools: [
        { label: 'Koreanic (Glottolog)', url: 'https://glottolog.org/resource/languoid/id/kore1284' },
        { label: 'Grambank · Korean', url: 'https://grambank.clld.org' }
      ]
    },
    regions: [
      { name: 'Korean', lat: 37.57, lng: 126.98, speakers: '80M', countries: 2, branch: 'Korean', script: 'Hangul', iso: 'kor', glottocode: 'nucl1770' },
      { name: 'Jeju', lat: 33.5, lng: 126.53, speakers: '~0.01M', countries: 1, branch: 'Korean', script: 'Hangul', glottocode: 'jeju1237' },
    ]
  },
  'Tai-Kadai': {
    color: '#14b8a6', icon: 'fa-spa',
    speakers: '95M', branches: ['Tai', 'Kadai', 'Hlai', 'Kra'],
    scripts: ['Thai', 'Lao', 'Latin'],
    origin: 'Southern China', originYear: -3000,
    links: [
      { label: 'Glottolog: Tai-Kadai', url: 'https://glottolog.org/resource/languoid/id/taik1256' }
    ],
    linguistics: {
      typology: 'Mostly isolating/analytic in modern Tai standards; tonal; compounding is the main word-formation device.',
      wordOrder: 'SVO; numeral classifiers; serial verb and resultative constructions are pervasive.',
      morphology: 'Register tones and tone sandhi; aspect/modality via particles; limited inflection; compounding and reduplication are productive.',
      phonology: 'Multi-register tone systems in Tai; sesquisyllabic profiles in some Kam–Sui lects; cluster simplification in many standard languages.',
      semanticsLexicon: 'Core Tai etyma for body parts and rice agriculture; Indic, Khmer, and Chinese loan strata vary by region and register.',
      capsule: 'Kra–Dai internal subgrouping (Tai, Kam–Sui, Hlai, Kra) is the working frame; Austro-Tai links remain a hypothesis, not settled phylogeny.',
      keywords: ['Tai', 'Kadai', 'tone', 'classifier', 'SVO', 'serial verb', 'sandhi'],
      proto: 'Proto-Tai (well studied); deeper Kra–Dai reconstruction uneven',
      comparative: 'Tone splits and tone correspondences anchor Tai comparative work; deeper links to Austronesian require careful lexical comparison.',
      glottocode: 'taik1256',
      researchTools: [
        { label: 'Grambank · Tai-Kadai', url: 'https://grambank.clld.org' },
        { label: 'PHOIBLE · tonal inventories', url: 'https://phoible.org' }
      ]
    },
    regions: [
      { name: 'Thai', lat: 13.76, lng: 100.5, speakers: '61M', countries: 1, branch: 'Tai', script: 'Thai', glottocode: 'thai1261' },
      { name: 'Lao', lat: 17.97, lng: 102.63, speakers: '30M', countries: 1, branch: 'Tai', script: 'Lao', glottocode: 'lao1252' },
      { name: 'Zhuang', lat: 23.1, lng: 108.32, speakers: '16M', countries: 1, branch: 'Tai', script: 'Latin', glottocode: 'zhaa1235' },
      { name: 'Shan', lat: 21.28, lng: 99.6, speakers: '3.3M', countries: 2, branch: 'Tai', script: 'Myanmar', glottocode: 'shan1277' },
      { name: 'Northern Thai (Lanna)', lat: 18.79, lng: 99.0, speakers: '6M', countries: 1, branch: 'Tai', script: 'Thai/Tai Tham', glottocode: 'nort2740' },
      { name: 'Kam (Southern Dong)', lat: 26.5, lng: 109.2, speakers: '1.5M', countries: 2, branch: 'Kam–Sui', script: 'Latin', iso: 'kmc', glottocode: 'sout2741' },
      { name: 'Sui', lat: 25.9, lng: 107.9, speakers: '0.3M', countries: 1, branch: 'Kam–Sui', script: 'Latin', iso: 'swi', glottocode: 'suii1244' },
    ]
  },
  'Austroasiatic': {
    color: '#d946ef', icon: 'fa-pagoda',
    speakers: '117M', branches: ['Mon-Khmer', 'Munda'],
    scripts: ['Khmer', 'Vietnamese/Latin'],
    origin: 'Southeast Asia', originYear: -4000,
    links: [
      { label: 'Glottolog: Austroasiatic', url: 'https://glottolog.org/resource/languoid/id/aust1305' }
    ],
    linguistics: {
      typology: 'Mostly isolating; sesquisyllabic word profiles in many Mon-Khmer languages; Munda shows more synthetic verb morphology.',
      wordOrder: 'SVO in Vietnamese and many Mon-Khmer languages; Munda languages often show different argument-alignment strategies with complex verb morphology.',
      morphology: 'Register and breathy phonation in Khmer; numeral classifiers; rich derivational affixation in Khmer; inflectional complexity in some Munda languages.',
      phonology: 'Large vowel inventories; register/breathy distinctions; complex onset clusters in Khmer; tonogenesis in Vietnamese is a textbook contact-and-internal-change case.',
      semanticsLexicon: 'Core Austroasiatic vocabulary for forest and riverine ecology; Chinese and Indic loans stratified in Vietnamese and Khmer literary registers.',
      capsule: 'Munda vs Mon-Khmer is a deep split; Vietnamese combines inherited Austroasiatic roots with typological convergence toward Sinitic in the tonality and compounding profile.',
      keywords: ['Mon-Khmer', 'Munda', 'sesquisyllabic', 'Austroasiatic', 'classifier', 'register', 'tonogenesis'],
      proto: 'Proto-Austroasiatic (reconstructed at high level; Munda branch crucial)',
      comparative: 'Vietnamese tonogenesis and Khmer register are classic case studies; always separate inheritance from Tai/Sinitic contact layers.',
      glottocode: 'aust1305',
      researchTools: [
        { label: 'SEAlang · Mon-Khmer resources', url: 'https://www.sealang.net' },
        { label: 'Grambank · Austroasiatic', url: 'https://grambank.clld.org' }
      ]
    },
    regions: [
      { name: 'Vietnamese', lat: 21.03, lng: 105.85, speakers: '85M', countries: 1, branch: 'Mon-Khmer', script: 'Latin', glottocode: 'viet1252' },
      { name: 'Khmer', lat: 11.56, lng: 104.92, speakers: '16M', countries: 1, branch: 'Mon-Khmer', script: 'Khmer', glottocode: 'cent1982' },
      { name: 'Mon', lat: 16.49, lng: 97.63, speakers: '0.8M', countries: 2, branch: 'Mon-Khmer', script: 'Myanmar', glottocode: 'monn1252' },
      { name: 'Santali', lat: 23.7, lng: 87.0, speakers: '7.6M', countries: 2, branch: 'Munda', script: 'Ol Chiki/Latin', iso: 'sat', glottocode: 'sant1410' },
      { name: 'Khmu', lat: 20.25, lng: 101.75, speakers: '0.56M', countries: 3, branch: 'Mon-Khmer', script: 'Latin', iso: 'kjg', glottocode: 'khmu1256' },
      { name: 'Muong', lat: 20.55, lng: 105.35, speakers: '1.1M', countries: 1, branch: 'Mon-Khmer', script: 'Latin', iso: 'mtq', glottocode: 'muon1246' },
      { name: 'Khasi', lat: 25.35, lng: 91.58, speakers: '1M', countries: 2, branch: 'Mon-Khmer', script: 'Latin', iso: 'kha', glottocode: 'khas1268' },
    ]
  },
  'Uralic': {
    color: '#6366f1', icon: 'fa-snowflake',
    speakers: '25M',     branches: ['Finnic', 'Ugric', 'Samoyedic', 'Sami'],
    scripts: ['Latin', 'Cyrillic'],
    origin: 'Ural Mountains', originYear: -7000,
    linguistics: {
      typology: 'Agglutinative; vowel harmony in Finnic and Hungarian (absent in Sami and Samoyedic); stress and quantity contrasts are branch-specific.',
      wordOrder: 'Finnish SVO with free word order for information structure; Hungarian often described as discursively topic-first with verb-final subordinate clauses.',
      morphology: 'Large case paradigms in Finnish and Hungarian; possessive suffixes on nouns; no grammatical gender; verbal negation particles in Finnic.',
      phonology: 'Vowel harmony (backness, sometimes rounding); gemination and consonant gradation in Finnic; Hungarian has a richer segment inventory than Finnish.',
      semanticsLexicon: 'Uralic core vocabulary for forest and water; stratified borrowings from Baltic, Germanic, Slavic, and Turkic depending on branch.',
      capsule: 'Finno-Ugric vs Samoyedic is the major split; Hungarian is the famous “outlier” in central Europe with extensive areal convergence toward surrounding languages.',
      keywords: ['Uralic', 'Finnic', 'vowel harmony', 'agglutinative', 'Samoyedic', 'consonant gradation'],
      proto: 'Proto-Uralic (reconstructed; Samoyedic branch critical for deep comparisons)',
      comparative: 'Loanword chronology from Indo-European and Turkic is central to homeland debates; internal trees of Finnic and Sami are active research areas.',
      glottocode: 'ural1272',
      researchTools: [
        { label: 'Uralic (Glottolog)', url: 'https://glottolog.org/resource/languoid/id/ural1272' },
        { label: 'PHOIBLE · Finnic', url: 'https://phoible.org' }
      ]
    },
    regions: [
      { name: 'Hungarian', lat: 47.5, lng: 19.04, speakers: '13M', countries: 2, branch: 'Ugric', script: 'Latin', iso: 'hun', glottocode: 'hung1274' },
      { name: 'Finnish', lat: 60.17, lng: 24.94, speakers: '5.8M', countries: 1, branch: 'Finnic', script: 'Latin', iso: 'fin', glottocode: 'finn1318' },
      { name: 'Estonian', lat: 59.44, lng: 24.75, speakers: '1.1M', countries: 1, branch: 'Finnic', script: 'Latin', iso: 'est', glottocode: 'esto1258' },
      { name: 'Northern Sami', lat: 69.9, lng: 25.5, speakers: '0.03M', countries: 2, branch: 'Sami', script: 'Latin', iso: 'sme', glottocode: 'nort2671' },
      { name: 'Erzya Mordvin', lat: 54.18, lng: 45.18, speakers: '0.3M', countries: 1, branch: 'Mordvinic', script: 'Cyrillic', iso: 'myv', glottocode: 'erzy1239' },
      { name: 'Komi', lat: 61.67, lng: 50.81, speakers: '0.22M', countries: 1, branch: 'Permic', script: 'Cyrillic', iso: 'kpv', glottocode: 'komi1268' },
      { name: 'Udmurt', lat: 56.0, lng: 53.0, speakers: '0.32M', countries: 1, branch: 'Permic', script: 'Cyrillic', iso: 'udm', glottocode: 'udmu1245' },
    ]
  },
  'Uto-Aztecan': {
    color: '#ea580c', icon: 'fa-sun',
    speakers: '2M+', branches: ['Northern Uto-Aztecan', 'Southern Uto-Aztecan (Sonoran, Nahuan, Piman, etc.)'],
    scripts: ['Latin', 'Colonial Nahuatl orthographies', 'Modern standardized orthographies'],
    origin: 'Arid American Southwest & Mesoamerica', originYear: -3000,
    references: [
      'Campbell, L. (1997). American Indian Languages. Oxford University Press.',
      'Mithun, M. (1999). The Languages of Native North America. Cambridge University Press. (Nahuan & Uto-Aztecan in comparative context.)',
      'Canger, U. (1988). Nahuatl dialectology: a sketch. (Overview of internal diversity / colonial documentation.)'
    ],
    links: [
      { label: 'Glottolog: Uto-Aztecan', url: 'https://glottolog.org/resource/languoid/id/utoa1244' }
    ],
    linguistics: {
      typology: 'Diverse: Classical Nahuatl is polysynthetic with incorporation; Piman varieties often agglutinative; Sonoran languages show varied alignment systems.',
      wordOrder: 'Nahuan languages often VSO or flexible; some Northern languages verb-final in subordination; information structure interacts with verbal morphology.',
      morphology: 'Striking verbal morphology in Nahuan: applicatives, two faces of possession, and noun incorporation in many varieties.',
      phonology: 'Nahua dialects: typically small consonant and vowel inventories; ejective series in some Northern branches; Uto-Aztecan *t / *k splits are classic comparative work.',
      semanticsLexicon: 'Famous etymology sets link Nahuatl maize, bean, and squash vocabulary; loan stratigraphy with Spanish and English is thick in many communities.',
      capsule: 'One of the best-documented large families in the Americas; Nahuatl varieties connect colonial scholarship to present-day standardization in Mexico.',
      keywords: ['Uto-Aztecan', 'Nahuan', 'Nahuatl', "O'odham", 'polysynthesis', 'incorporation', 'U.S. Southwest', 'Mesoamerica'],
      proto: 'Proto-Uto-Aztecan (reconstructed; northern vs. southern subgroups under active debate).',
      comparative: 'Cognate sets in basic vocabulary, pronouns, and pronominal affixes anchor internal classification; areal contact with Oto-Manguean, Totonacan, and Spanish requires careful layering.',
      glottocode: 'utoa1244',
      researchTools: [
        { label: 'AILLA · Uto-Aztecan (archival)', url: 'https://ailla.utexas.org' }
      ]
    },
    regions: [
      { name: 'Nahuatl (Central Mexico)', lat: 19.35, lng: -99.15, speakers: '1.7M+', countries: 1, branch: 'Nahuan (Aztecan)', script: 'Latin', iso: 'nhg', glottocode: 'cent2132' },
      { name: 'Hopi', lat: 35.8, lng: -110.5, speakers: '6.8K', countries: 1, branch: 'Northern (Hopi)', script: 'Latin', glottocode: 'hopi1249' },
      { name: "O'odham (Pima–Papago)", lat: 32.15, lng: -111.9, speakers: '15K+', countries: 2, branch: 'Piman', script: 'Latin', iso: 'ood', glottocode: 'toho1244' },
      { name: 'Huichol (Wixárika)', lat: 22.15, lng: -104.0, speakers: '45K+', countries: 1, branch: 'Cora–Huichol', script: 'Latin', glottocode: 'huic1243' }
    ]
  },
  'Quechuan': {
    color: '#ca8a04', icon: 'fa-mountain',
    speakers: '7–10M', branches: ['Quechua I', 'Quechua II (multiple regional standards)'],
    scripts: ['Latin (colonial to modern standardizations)', 'Quechua Braille (where adopted)'],
    origin: 'Central Andes', originYear: -500,
    references: [
      'Adelaar, W. F. H., & Muysken, P. (2004). The Languages of the Andes. Cambridge University Press.',
      'Heggarty, P. (2008). Geography is fundamental to the explanation of Andean language diversity, not an epiphenomenon. (Quechua spread & diversification.)'
    ],
    links: [
      { label: 'Glottolog: Quechuan', url: 'https://glottolog.org/resource/languoid/id/quec1387' }
    ],
    linguistics: {
      typology: 'Predominantly agglutinative; frequent suffixing; evidentiality in many Central/Southern varieties; extensive nominal derivation.',
      wordOrder: 'SOV in most varieties; object–verb–adverb orders common; focus fronting interacts with enclitics in several dialects.',
      morphology: 'Verbal suffix chains mark subject/object, evidential, aspect, and direction; nominal case suffixes and possessive inflection on nouns and pronouns.',
      phonology: 'Typical three-vowel (a, i, u) or five-vowel systems; glottal stops and ejectives in some branches; ejective/aspirated contrasts in Southern Quechua are famous.',
      semanticsLexicon: 'Rich relational vocabulary (kinship, herding, landscape); many Spanish contact layers; regional lexicons reflect colonial and post-colonial life.',
      capsule: 'The largest native South American line by speaker count; internal diversity and Spanish contact make “one map = one typology” misleading.',
      keywords: ['Quechua', 'Runasimi', 'Andes', 'agglutinative', 'evidentiality', 'ejective'],
      proto: 'Proto-Quechua (reconstructed; Quechua I vs II split and spread tied to Wari/Inka context are debated).',
      comparative: 'Dialect geography remains central; areal work alongside Aymaran and Spanish is essential in description.',
      glottocode: 'quec1387',
      researchTools: [
        { label: 'Proel · Quechua (overview)', url: 'https://www.proel.org/index.php?pagina=mundo/quechua/quechua' }
      ]
    },
    regions: [
      { name: 'Cusco Quechua (Southern II-C)', lat: -13.52, lng: -71.98, speakers: '1M+ (regional L1/L2)', countries: 1, branch: 'Quechua II', script: 'Latin', glottocode: 'cusc1236' },
      { name: 'Kichwa (Ecuadorian)', lat: -0.22, lng: -78.5, speakers: '0.4M+', countries: 1, branch: 'Quechua II', script: 'Latin', glottocode: 'imba1240' },
      { name: 'South Bolivian Quechua', lat: -17.4, lng: -66.2, speakers: '1.6M+', countries: 1, branch: 'Quechua II', script: 'Latin', glottocode: 'sout2991' },
      { name: 'Ancash Quechua (I)', lat: -9.5, lng: -77.5, speakers: '0.2M+', countries: 1, branch: 'Quechua I', script: 'Latin', glottocode: 'anca1242' }
    ]
  },
  'Mayan': {
    color: '#0d9488', icon: 'fa-diamond',
    speakers: '6M+', branches: ['Yucatecan', 'Cholan–Tseltalan', 'Greater K\'ichean', 'Q\'anjob\'alan, etc.'],
    scripts: ['Latin', 'historical glyphic writing (Classic Maya)'],
    origin: 'Mesoamerican highlands & lowlands', originYear: -2000,
    references: [
      'England, N. (2017). Mayas linguísticos, Mayas en resistencia, Mayas invisibles. (Mayan community linguistics context.)',
      'Law, D. (2014). Mayas, Mayans, and the Maya: Time and the Maya in southern Belize. (Ethnolinguistic sketch.)',
      'Bricker, V. (1992). Noun and verb morphology in the Maya script. (Glyphic and linguistic interface.)'
    ],
    links: [
      { label: 'Glottolog: Mayan', url: 'https://glottolog.org/resource/languoid/id/maya1287' }
    ],
    linguistics: {
      typology: 'Morphologically head-marking; ergative–absolutive alignment in most languages; classifiers, positionals, and aspect-rich verb morphology.',
      wordOrder: 'VOS or verb-initial patterns are common; pronominal clitics and topic/focus fronting; word order is often grammatically “free” with verb morphology carrying arguments.',
      morphology: 'Polysynthetic verbal complexes with set A/B markers (ergative split patterns); possessor suffixes; numeral classifiers in several branches.',
      phonology: 'Glottalized stops, ejectives, and complex onsets; tone in some K\'ichean and Yucatecan lects; vowel length contrasts in several languages.',
      semanticsLexicon: 'Rich positional and landscape vocabulary; compounding; Spanish loans stratified in colonial and modern registers.',
      capsule: 'Glyphic literacy, mission orthographies, and modern bilingual school programs situate Mayan languages in history as well as typology.',
      keywords: ['Mayan', 'ergative', 'K\'iche', 'Yucatec', 'Guatemala', 'Chiapas', 'Belize'],
      proto: 'Proto-Mayan (reconstructed; lowland vs highland subgroups and historical depth are active areas).',
      comparative: 'Hieroglyphic decipherment continues to feed comparative morphology; areal work with Nahuatl and other Mesoamerican stocks matters.',
      glottocode: 'maya1287',
      researchTools: [
        { label: 'FAMSI · resources (archival, varied)', url: 'https://www.mesoweb.com' }
      ]
    },
    regions: [
      { name: "K'iche' (Guatemala highlands)", lat: 14.9, lng: -91.1, speakers: '1.0M+', countries: 1, branch: 'K\'ichean', script: 'Latin', iso: 'quc', glottocode: 'kich1262' },
      { name: 'Yucatec Maya', lat: 20.55, lng: -88.7, speakers: '0.8M+', countries: 1, branch: 'Yucatecan', script: 'Latin', glottocode: 'yuca1254' },
      { name: 'Mam', lat: 15.35, lng: -91.75, speakers: '0.5M+', countries: 2, branch: 'Mamean', script: 'Latin', iso: 'mam', glottocode: 'mamm1241' },
      { name: 'Tzotzil (Chiapas)', lat: 16.6, lng: -92.4, speakers: '0.35M+', countries: 1, branch: 'Tsotsil–Tzeltalan', script: 'Latin', iso: 'tzh', glottocode: 'tzot1259' }
    ]
  },
  'Na-Dene': {
    color: '#4f46e5', icon: 'fa-feather',
    speakers: '0.2M+', branches: ['Athabaskan (incl. Apachean)', 'Eyak', 'Tlingit'],
    scripts: ['Latin', 'dedicated practical orthographies', 'Dene syllabics (in several communities)'],
    origin: 'Subarctic W North America, Interior Alaska, PNW/Plateau, SW (Apachean)', originYear: -4000,
    references: [
      'Goddard, I. (1996). The classification of the native languages of North America. In I. Goddard (Ed.), Handbook of North American Indians, vol. 17: Languages. Smithsonian Institution.',
      'Hargus, S., & Rice, K. (2005). Athabaskan: An overview. (Verb template morphology, comparative work.)'
    ],
    links: [
      { label: 'Glottolog: Na-Dene', url: 'https://glottolog.org/resource/languoid/id/atha1255' }
    ],
    linguistics: {
      typology: 'Verb is templatic in Athabaskan: a famous “position class” system for prefixes; polysynthetic; Athabaskan–Eyak and Tlingit differ but share Dene *verb-focus profile.',
      wordOrder: 'SOV in many Dene languages; Tlingit predicate structure differs; pronominal inflection is heavy on the verb.',
      morphology: 'Multiple prefix positions for object, subject, classifiers, and aspect; “classificatory” verb stems in some languages; noun compounding and possessed-head marking.',
      phonology: 'Ejectives and glottalization common; tonal contrasts in some Apachean and Northern Athabaskan lects; complex consonant clusters in stem forms.',
      semanticsLexicon: 'Landscape and subsistence vocabulary (rivers, caribou, salmon) anchors community lexicons; contact with English and Spanish layers ongoing.',
      capsule: 'Navajo is the most-cited U.S. community in maintenance/revitalization; template morphology makes Athabaskan a classroom classic.',
      keywords: ['Athabaskan', 'Navajo', 'Dene', 'template morphology', 'polysynthetic', 'Alaska', 'N.W. North America'],
      proto: 'Proto-Athabaskan–Eyak; Na-Dene internal structure (incl. Yeniseian links) remains a research front.',
      comparative: 'Comparative Athabaskan focuses on template positions and stem sets; Tlingit–Athabaskan alignment is a higher-order question with active typological study.',
      glottocode: 'atha1255',
      researchTools: [
        { label: 'YDLI · Dene (resource hub)', url: 'https://www.uaf.edu/anla/collections/ydli/' }
      ]
    },
    regions: [
      { name: 'Diné Bizaad (Navajo)', lat: 36.0, lng: -110.0, speakers: '0.17M+', countries: 1, branch: 'Apachean (Southern Ath.)', script: 'Latin', iso: 'nav', glottocode: 'nava1247' },
      { name: 'Tlingit (Alaska & BC coast)', lat: 57.5, lng: -135.3, speakers: '8K+ L1; revitalization', countries: 2, branch: 'Tlingit', script: 'Latin', iso: 'tli', glottocode: 'tlin1245' },
      { name: 'Western Apache', lat: 33.2, lng: -110.4, speakers: '14K+', countries: 1, branch: 'Apachean', script: 'Latin', glottocode: 'west2642' },
      { name: 'Slavey (Dene Tha\')', lat: 60.0, lng: -123.0, speakers: '2K+', countries: 1, branch: 'Northern Athabaskan', script: 'Latin (also syllabics in some use)', glottocode: 'slav1253' }
    ]
  },
  'Algic': {
    color: '#15803d', icon: 'fa-leaf',
    speakers: '0.35M+', branches: ['Algonquian (Cree, Ojibwe, etc.)', 'Wiyot', 'Yurok (disputed / isolate-within)'],
    scripts: ['Latin', 'Cree syllabics (several Algonquian communities)', 'Practical local orthographies'],
    origin: 'Eastern woodlands, Subarctic, Plains, & Pacific Rim pockets', originYear: -3000,
    references: [
      'Goddard, I. (1990). Algonquian. In SCALP series / Handbook of North American Indians context.',
      'Pentland, A. (1978). The historical background of the Cree and Ojibwa languages. (Algonquian subgroups.)'
    ],
    links: [
      { label: 'Glottolog: Algonquian (Algic)', url: 'https://glottolog.org/resource/languoid/id/algo1256' }
    ],
    linguistics: {
      typology: 'Algonquian languages are polysynthetic with long verbal words; transitivity and direct–inverse (Algonquian) alignment in Central languages are textbook examples.',
      wordOrder: 'Variable; flexible order for discourse; SVO/TSO patterns reported with heavy reliance on inflectional morphology.',
      morphology: 'Obviation, direct/inverse, and classificatory verb stems; possessed nouns; extensive derivational morphology on verbs and nouns.',
      phonology: 'Palatalization and sibilant series vary by dialect; stress systems differ across Cree–Montagnais–Naskapi; vowel length contrasts common.',
      semanticsLexicon: 'Boreal forest, river, and kin vocabulary; loan layers from English and French in many communities; regional ethnobotany lexicons are rich.',
      capsule: 'Cree and Ojibwe are among the most widely mapped Indigenous first languages in North America by speaker concentration.',
      keywords: ['Algonquian', 'Cree', 'Ojibwe', 'obviation', 'direct–inverse', 'Plains', 'Subarctic'],
      proto: 'Proto-Algonquian (reconstructed; Blackfoot and Cheyenne are critical branch outliers).',
      comparative: 'Algonquian dialect chains + colonial documentation feed comparative work; areal contact with Iroquoian, Siouan, and Inuit in different border zones.',
      glottocode: 'algo1256',
      researchTools: [
        { label: 'Ojibwe.net / resources (varied)', url: 'https://ojibwe.lib.umn.edu' }
      ]
    },
    regions: [
      { name: 'Plains Cree', lat: 54.0, lng: -110.0, speakers: '96K+ (incl. dialects)', countries: 1, branch: 'Algonquian (Cree–Mont.)', script: 'Latin / syllabics', iso: 'crk', glottocode: 'plai1238' },
      { name: 'Ojibwe (Saulteaux / Minnesota–Ontario nexus)', lat: 47.0, lng: -92.0, speakers: '50K+', countries: 2, branch: 'Algonquian (Ojibwa cluster)', script: 'Latin / syllabics', glottocode: 'chip1241' },
      { name: 'Blackfoot (Nitsitapi)', lat: 49.0, lng: -112.5, speakers: '4.5K+ L1; revitalization', countries: 2, branch: 'Algonquian (Blackfoot)', script: 'Latin', iso: 'bla', glottocode: 'siks1238' },
      { name: 'Miꞌkmaq', lat: 45.1, lng: -64.3, speakers: '8.5K+', countries: 2, branch: 'Algonquian (Eastern)', script: 'Latin', iso: 'mic', glottocode: 'mikm1235' }
    ]
  },
  'Tupi-Guarani': {
    color: '#65a30d', icon: 'fa-seedling',
    speakers: '6M+', branches: ['Tupi–Guarani (multiple subgroups: Guaranian, Tupi, etc.)'],
    scripts: ['Latin', 'Guarani (Paraguay) co-official orthography', 'Jesuit-era tradition → modern standardization'],
    origin: 'Amazon–Atlantic watersheds, Paraguay & Paraná basins', originYear: -2000,
    references: [
      'Jensen, A. (1999). Tupí-Guarani. In The Amazonian Languages, Dixon & Aikhenvald, Cambridge.',
      'Dietrich, W. (1990). Residual marking in Tupi–Guarani and Carib: formal similarities (areal/typological paper). (Contact context for Guaranian lects.)'
    ],
    links: [
      { label: 'Glottolog: Tupi–Guarani', url: 'https://glottolog.org/resource/languoid/id/tupi1270' }
    ],
    linguistics: {
      typology: 'Mostly agglutinative; active/stative (split intransitive) profile in well-described Guaranian lects; negation and nominal tense in some systems.',
      wordOrder: 'SVO in many Guaranian varieties; some Tupi-Guarani outlier languages show OVS; object agreement patterns vary by subgroup.',
      morphology: 'Verbal person marking, tense/aspect, and reflexive/clitic clusters; compounding; relational nouns in some lects.',
      phonology: 'Guaranian languages often have oral vs nasal vowel contrast; glottal stop in some; stress systems vary; Portuguese contact influences syllable structure in urban registers.',
      semanticsLexicon: 'Forest, river, and manioc vocabulary; extensive Portuguese lexicon in bilingual settings; calques in state institutions where Guaraní is co-official.',
      capsule: 'Paraguay’s bilingual Guaraní/Spanish public life makes this one of the most salient lowland language stories in the Americas.',
      keywords: ['Guaraní', 'Tupi', 'Paraguay', 'Mbyá', 'Rio de la Plata', 'active–stative', 'bilingual state'],
      proto: 'Proto-Tupi–Guarani (reconstructed; internal branches include Guaranian vs Maweti–Guaraní debate).',
      comparative: 'Areal work with Arawakan, Je, and contact Spanish/Portuguese is constant in description; tone is absent in most Guaranian lects (contrast Arawakan in some areas).',
      glottocode: 'tupi1270',
      researchTools: [
        { label: 'GEL (Tupi–Guarani bibliography hub)', url: 'https://www.ufpel.edu.br' }
      ]
    },
    regions: [
      { name: 'Paraguayan Guaraní (avañe\')', lat: -25.3, lng: -57.6, speakers: '6.5M+ (incl. L2)', countries: 1, branch: 'Guaranian', script: 'Latin', glottocode: 'para1313' },
      { name: 'Kaiwá (Brazil–Paraguay border)', lat: -24.0, lng: -54.3, speakers: '18K+', countries: 2, branch: 'Guaranian', script: 'Latin', glottocode: 'kawa1292' },
      { name: 'Mbyá Guaraní', lat: -26.0, lng: -53.5, speakers: '8K+', countries: 2, branch: 'Guaranian', script: 'Latin', glottocode: 'mbya1239' },
      { name: 'Tenetehára (Guanhã)', lat: -4.0, lng: -45.3, speakers: '15K+', countries: 1, branch: 'Tupi–Guarani (Tenetehára)', script: 'Latin', glottocode: 'tene1238' }
    ]
  },
  'Language isolates': {
    color: '#c084fc', icon: 'fa-puzzle-piece',
    speakers: '~1.2M', branches: ['Basque', 'Ainu', 'Burushaski', 'Other isolates'],
    scripts: ['Latin', 'Various'],
    // Not a family: each isolate has no proven relatives. Grouped only so they share a color.
    isolates: true,
    origin: 'Non-Indo-European refugia / independent histories', originYear: -5000,
    references: [
      'Campbell, L. (2013). Historical Linguistics: An Introduction. MIT Press (isolates & classification).',
      'Trask, R. L. (1997). The History of Basque. Routledge.'
    ],
    links: [
      { label: 'Glottolog: Basque', url: 'https://glottolog.org/resource/languoid/id/basq1248' },
      { label: 'Glottolog: Hokkaido Ainu', url: 'https://glottolog.org/resource/languoid/id/ainu1240' },
      { label: 'Glottolog: Burushaski', url: 'https://glottolog.org/resource/languoid/id/buru1292' }
    ],
    linguistics: {
      typology: 'No single profile: Basque is ergative–absolutive and agglutinative; Ainu is polysynthetic with incorporation; Burushaski shows complex nominal morphology—each isolate must be read on its own.',
      wordOrder: 'Basque: SOV with flexible order for focus; Ainu: predicate-final with incorporation; Burushaski: SOV with rich case stacking.',
      morphology: 'Basque: polysynthetic verbs and rich case; Ainu: polysynthesis and verbal affixation; Burushaski: four noun classes and elaborate agreement patterns.',
      phonology: 'Basque: five vowels, no voiced stops in older varieties; Ainu: simple inventory with pitch accent; Burushaski: retroflex and uvular contrasts.',
      semanticsLexicon: 'Basque maintains a non-Romance core lexicon alongside massive borrowings; Ainu vocabulary reflects northern subsistence; Burushaski shows no proven external cognates.',
      capsule: 'This layer groups unrelated lects without accepted families—use lect-level Glottolog IDs. Basque is the textbook European isolate; Ainu and Burushaski illustrate how “isolate” is a statement about comparison, not simplicity.',
      keywords: ['isolate', 'Basque', 'euskara', 'ergative', 'Ainu', 'Burushaski', 'polysynthesis', 'noun class'],
      proto: 'No proto-language across isolates—each lineage has its own prehistory (e.g. Proto-Basque hypotheses are internal to Basque).',
      comparative: 'Absence of accepted cognates outside each line; areal pressure from Japanese/Russian (Ainu), Indo-Aryan (Burushaski), and Romance (Basque) must be layered separately.',
      researchTools: [
        { label: 'Basque (Glottolog)', url: 'https://glottolog.org/resource/languoid/id/basq1248' },
        { label: 'Hokkaido Ainu (Glottolog)', url: 'https://glottolog.org/resource/languoid/id/ainu1240' },
        { label: 'Burushaski (Glottolog)', url: 'https://glottolog.org/resource/languoid/id/buru1292' },
        { label: 'WALS · typological samples', url: 'https://wals.info' }
      ]
    },
    regions: [
      { name: 'Basque', lat: 43.15, lng: -2.53, speakers: '~750K', countries: 2, branch: 'Isolate', script: 'Latin', iso: 'eus', glottocode: 'basq1248',
        references: ['Hualde, J. I., Olarrea, A., & de Urbina, J. O. (2003). The Basque Dialects. In Hualde et al., The Grammar of Basque.'] },
      { name: 'Ainu (Hokkaido)', lat: 43.06, lng: 141.35, speakers: 'few L1; revitalization', countries: 1, branch: 'Isolate', script: 'Latin/Katakana', iso: 'ain', glottocode: 'ainu1240' },
      { name: 'Burushaski', lat: 36.22, lng: 74.65, speakers: '~0.1M', countries: 2, branch: 'Isolate', script: 'Arabic/Latin', glottocode: 'buru1292' }
    ]
  },
};

const CULTURES = {
  'Christianity': {
    color: '#3b82f6', icon: 'fa-cross',
    followers: '2.4B', percent: '31.1%',
    founder: 'Jesus of Nazareth', founded: '~30 CE', foundedYear: 30,
    references: [
      'Pew Research Center (2015). Global population estimates by religious and cultural self-identification (methodological note).',
      'Brown, R. E. (1993). An Introduction to the New Testament. Yale University Press.'
    ],
    holyBooks: ['Bible (Old & New Testament)'],
    denominations: ['Catholic', 'Protestant', 'Eastern Orthodox', 'Oriental Orthodox', 'Anglican', 'Pentecostal', 'Evangelical'],
    holyLang: ['Hebrew', 'Greek', 'Latin', 'Aramaic'],
    centers: [
      { name: 'Vatican City (Catholic)', lat: 41.9, lng: 12.45, followers: '1.3B', denom: 'Catholic', percent: '50%' },
      { name: 'Constantinople/Istanbul (Orthodox)', lat: 41.01, lng: 28.98, followers: '220M', denom: 'Eastern Orthodox', percent: '12%' },
      { name: 'Jerusalem', lat: 31.77, lng: 35.23, followers: '-', denom: 'Origin Site', percent: '-' },
      { name: 'Canterbury (Anglican)', lat: 51.28, lng: 1.08, followers: '85M', denom: 'Anglican', percent: '3.5%' },
      { name: 'Wittenberg (Protestant origin)', lat: 51.87, lng: 12.64, followers: '900M', denom: 'Protestant', percent: '37%' },
      { name: 'Addis Ababa (Oriental Orthodox)', lat: 9.02, lng: 38.75, followers: '62M', denom: 'Oriental Orthodox', percent: '2.5%' },
      { name: 'Lagos (Pentecostal hub)', lat: 6.52, lng: 3.38, followers: '100M+', denom: 'Pentecostal', percent: 'growing' },
      { name: 'São Paulo (largest Catholic city)', lat: -23.55, lng: -46.63, followers: '150M', denom: 'Catholic', percent: '-' },
      { name: 'Kyiv (Orthodox)', lat: 50.45, lng: 30.52, followers: '30M', denom: 'Eastern Orthodox', percent: '-' },
      { name: 'Salt Lake City (LDS)', lat: 40.76, lng: -111.89, followers: '17M', denom: 'LDS', percent: '0.7%' },
    ]
  },
  'Islam': {
    color: '#10b981', icon: 'fa-moon',
    followers: '1.9B', percent: '24.9%',
    founder: 'Prophet Muhammad', founded: '610 CE', foundedYear: 610,
    references: [
      'Donner, F. M. (2010). Muhammad and the Believers. Harvard University Press.',
      'Encyclopaedia of Islam, 2nd ed. Brill (reference).'
    ],
    holyBooks: ['Quran', 'Hadith'],
    denominations: ['Sunni', 'Shia', 'Ibadi', 'Sufi (tradition)', 'Ahmadiyya'],
    holyLang: ['Arabic', 'Persian', 'Turkish'],
    centers: [
      { name: 'Mecca (holiest city)', lat: 21.42, lng: 39.83, followers: '1.9B', denom: 'All', percent: '100%' },
      { name: 'Medina', lat: 24.47, lng: 39.61, followers: '-', denom: 'Origin Site', percent: '-' },
      { name: 'Jakarta (largest Muslim city)', lat: -6.2, lng: 106.85, followers: '230M', denom: 'Sunni', percent: '-' },
      { name: 'Cairo (Al-Azhar)', lat: 30.04, lng: 31.24, followers: '90M', denom: 'Sunni', percent: '-' },
      { name: 'Karbala (Shia holy city)', lat: 32.62, lng: 44.02, followers: '340M', denom: 'Shia', percent: '18%' },
      { name: 'Qom (Shia seminary)', lat: 34.64, lng: 50.88, followers: '-', denom: 'Shia', percent: '-' },
      { name: 'Istanbul (Ottoman capital)', lat: 41.01, lng: 28.98, followers: '85M', denom: 'Sunni', percent: '-' },
      { name: 'Islamabad', lat: 33.69, lng: 73.04, followers: '220M', denom: 'Sunni', percent: '-' },
      { name: 'Dhaka', lat: 23.81, lng: 90.41, followers: '155M', denom: 'Sunni', percent: '-' },
    ]
  },
  'Hinduism': {
    color: '#f97316', icon: 'fa-om',
    followers: '1.2B', percent: '15.2%',
    founder: 'No single founder', founded: '~2000 BCE', foundedYear: -2000,
    references: [
      'Flood, G. (1996). An Introduction to Hinduism. Cambridge University Press.',
      'Doniger, W. (2010). The Hindus: An Alternative History. Penguin Press.'
    ],
    holyBooks: ['Vedas', 'Upanishads', 'Bhagavad Gita', 'Mahabharata', 'Ramayana'],
    denominations: ['Vaishnavism', 'Shaivism', 'Shaktism', 'Smartism'],
    holyLang: ['Sanskrit', 'Tamil', 'Hindi'],
    centers: [
      { name: 'Varanasi (holiest city)', lat: 25.32, lng: 83.01, followers: '-', denom: 'All', percent: '-' },
      { name: 'Haridwar', lat: 29.95, lng: 78.16, followers: '-', denom: 'All', percent: '-' },
      { name: 'Tirupati (Vaishnavite)', lat: 13.63, lng: 79.42, followers: '-', denom: 'Vaishnavism', percent: '-' },
      { name: 'Kathmandu', lat: 27.7, lng: 85.32, followers: '30M', denom: 'All', percent: '-' },
      { name: 'Bali (Hindu island)', lat: -8.34, lng: 115.09, followers: '4M', denom: 'Balinese Hindu', percent: '-' },
      { name: 'Puri (Jagannath Temple)', lat: 19.81, lng: 85.83, followers: '-', denom: 'Vaishnavism', percent: '-' },
      { name: 'Madurai (Meenakshi Temple)', lat: 9.92, lng: 78.12, followers: '-', denom: 'Shaivism', percent: '-' },
      { name: 'Rishikesh', lat: 30.09, lng: 78.27, followers: '-', denom: 'All', percent: '-' },
      { name: 'Singapore (Little India)', lat: 1.3, lng: 103.85, followers: '0.3M', denom: 'All', percent: '-' },
    ]
  },
  'Buddhism': {
    color: '#f59e0b', icon: 'fa-dharmachakra',
    followers: '506M', percent: '6.6%',
    founder: 'Siddhartha Gautama', founded: '~500 BCE', foundedYear: -500,
    holyBooks: ['Tripitaka/Pali Canon', 'Mahayana Sutras', 'Tibetan Canon'],
    denominations: ['Theravada', 'Mahayana', 'Vajrayana/Tibetan', 'Zen', 'Pure Land'],
    holyLang: ['Pali', 'Sanskrit', 'Tibetan', 'Chinese', 'Japanese'],
    centers: [
      { name: 'Bodh Gaya (enlightenment)', lat: 24.7, lng: 84.99, followers: '-', denom: 'All', percent: '-' },
      { name: 'Lumbini (birthplace)', lat: 27.47, lng: 83.28, followers: '-', denom: 'All', percent: '-' },
      { name: 'Bangkok (Theravada hub)', lat: 13.76, lng: 100.5, followers: '64M', denom: 'Theravada', percent: '-' },
      { name: 'Lhasa (Tibetan Buddhism)', lat: 29.65, lng: 91.1, followers: '-', denom: 'Vajrayana', percent: '-' },
      { name: 'Nara (Japanese Buddhism)', lat: 34.69, lng: 135.8, followers: '-', denom: 'Mahayana', percent: '-' },
      { name: 'Kandy (Temple of Tooth)', lat: 7.3, lng: 80.64, followers: '15M', denom: 'Theravada', percent: '-' },
      { name: 'Yangon (Shwedagon)', lat: 16.87, lng: 96.2, followers: '38M', denom: 'Theravada', percent: '-' },
      { name: 'Seoul (Jogyesa & temples)', lat: 37.57, lng: 126.98, followers: '20M', denom: 'Mahayana', percent: '-' },
      { name: 'Chengdu (Wenshu)', lat: 30.66, lng: 104.06, followers: '-', denom: 'Mahayana', percent: '-' },
      { name: 'Taipei (Longshan)', lat: 25.04, lng: 121.5, followers: '-', denom: 'Mahayana', percent: '-' },
    ]
  },
  'Sikhism': {
    color: '#8b5cf6', icon: 'fa-khanda',
    followers: '30M', percent: '0.4%',
    founder: 'Guru Nanak', founded: '1469 CE', foundedYear: 1469,
    holyBooks: ['Guru Granth Sahib'],
    denominations: ['Khalsa', 'Sahajdhari', 'Namdhari', 'Nirankari'],
    holyLang: ['Punjabi', 'Gurmukhi'],
    centers: [
      { name: 'Amritsar (Golden Temple)', lat: 31.62, lng: 74.88, followers: '30M', denom: 'All', percent: '100%' },
      { name: 'Anandpur Sahib', lat: 31.24, lng: 76.5, followers: '-', denom: 'All', percent: '-' },
      { name: 'Nankana Sahib (birthplace)', lat: 31.45, lng: 73.7, followers: '-', denom: 'All', percent: '-' },
    ]
  },
  'Judaism': {
    color: '#06b6d4', icon: 'fa-star-of-david',
    followers: '15M', percent: '0.2%',
    founder: 'Abraham / Moses', founded: '~2000 BCE', foundedYear: -2000,
    holyBooks: ['Torah', 'Talmud', 'Tanakh'],
    denominations: ['Orthodox', 'Conservative', 'Reform', 'Reconstructionist', 'Hasidic'],
    holyLang: ['Hebrew', 'Aramaic', 'Yiddish', 'Ladino'],
    centers: [
      { name: 'Jerusalem (Western Wall)', lat: 31.77, lng: 35.23, followers: '7M', denom: 'All', percent: '-' },
      { name: 'New York City', lat: 40.71, lng: -74.0, followers: '1.6M', denom: 'Mixed', percent: '-' },
      { name: 'Safed (Kabbalistic center)', lat: 32.97, lng: 35.5, followers: '-', denom: 'Mystical', percent: '-' },
      { name: 'London', lat: 51.51, lng: -0.13, followers: '0.25M', denom: 'Mixed', percent: '-' },
      { name: 'Paris', lat: 48.86, lng: 2.35, followers: '0.35M', denom: 'Mixed', percent: '-' },
    ]
  },
  'Shinto': {
    color: '#ec4899', icon: 'fa-torii-gate',
    followers: '4M', percent: '0.05%',
    founder: 'Indigenous tradition', founded: '~700 BCE', foundedYear: -700,
    holyBooks: ['Kojiki', 'Nihon Shoki'],
    denominations: ['Shrine Shinto', 'Sect Shinto', 'Folk Shinto'],
    holyLang: ['Japanese'],
    centers: [
      { name: 'Ise Grand Shrine', lat: 34.46, lng: 136.73, followers: '-', denom: 'Shrine Shinto', percent: '-' },
      { name: 'Fushimi Inari (Kyoto)', lat: 34.97, lng: 135.77, followers: '-', denom: 'Shrine Shinto', percent: '-' },
      { name: 'Nikko (Toshogu)', lat: 36.76, lng: 139.6, followers: '-', denom: 'Shrine Shinto', percent: '-' },
    ]
  },
  'Indigenous/Folk': {
    color: '#84cc16', icon: 'fa-feather',
    followers: '400M', percent: '5.2%',
    founder: 'Various traditions', founded: 'Prehistoric', foundedYear: -10000,
    holyBooks: ['Oral traditions'],
    denominations: ['African Traditional', 'Shamanism', 'Animism', 'Dreamtime', 'Native American', 'Chinese Folk'],
    holyLang: ['Various local languages'],
    centers: [
      { name: 'Uluru (Aboriginal law / Tjukurpa)', lat: -25.34, lng: 131.04, followers: '-', denom: 'Dreamtime', percent: '-' },
      { name: 'Cusco (Inca ceremonial / huaca landscape)', lat: -13.53, lng: -71.97, followers: '-', denom: 'Andean', percent: '-' },
      { name: 'Ile-Ife (Yoruba)', lat: 7.48, lng: 4.57, followers: '-', denom: 'Yoruba Traditional', percent: '-' },
      { name: 'Mount Kailash', lat: 31.07, lng: 81.31, followers: '-', denom: 'Multi-faith', percent: '-' },
      { name: 'Chichen Itza', lat: 20.68, lng: -88.57, followers: '-', denom: 'Maya Traditional', percent: '-' },
    ]
  },
  'Non-religious': {
    color: '#64748b', icon: 'fa-atom',
    followers: '1.2B', percent: '15.6%',
    founder: '-', founded: '-', foundedYear: -500,
    holyBooks: ['-'],
    denominations: ['Atheist', 'Agnostic', 'Secular Humanist', 'Spiritual but not religious'],
    holyLang: ['-'],
    centers: [
      { name: 'Beijing', lat: 39.9, lng: 116.4, followers: '700M+', denom: 'State atheism/secular', percent: '-' },
      { name: 'Stockholm', lat: 59.33, lng: 18.07, followers: '-', denom: 'Secular society', percent: '85%' },
      { name: 'Prague', lat: 50.08, lng: 14.44, followers: '-', denom: 'Secular society', percent: '72%' },
      { name: 'Tokyo', lat: 35.68, lng: 139.69, followers: '-', denom: 'Non-religious majority', percent: '62%' },
    ]
  }
};

/** Curated Wikipedia / Wikidata / Britannica / SEP — merged into detail panels (see mergeHistoryForLanguage). */
const HISTORY_ATLAS = {
  languages: {
    'Indo-European': [
      { label: 'Wikipedia · Indo-European languages', url: 'https://en.wikipedia.org/wiki/Indo-European_languages' },
      { label: 'Wikipedia · Proto-Indo-European', url: 'https://en.wikipedia.org/wiki/Proto-Indo-European_language' },
      { label: 'Wikidata · Indo-European (Q19826)', url: 'https://www.wikidata.org/wiki/Q19826' },
      { label: 'Britannica · Indo-European languages', url: 'https://www.britannica.com/topic/Indo-European-languages' },
      { label: 'Glottolog · language catalog', url: 'https://glottolog.org' }
    ],
    'Sino-Tibetan': [
      { label: 'Wikipedia · Sino-Tibetan languages', url: 'https://en.wikipedia.org/wiki/Sino-Tibetan_languages' },
      { label: 'Wikipedia · Sino-Tibetan etymology (overview)', url: 'https://en.wikipedia.org/wiki/Sino-Tibetan_languages#Classification' },
      { label: 'Wikidata · Sino-Tibetan (Q25289)', url: 'https://www.wikidata.org/wiki/Q25289' },
      { label: 'Britannica · Sino-Tibetan languages', url: 'https://www.britannica.com/topic/Sino-Tibetan-languages' },
      { label: 'SEAlang · Sino-Tibetan resources', url: 'https://www.sealang.net' }
    ],
    'Afroasiatic': [
      { label: 'Wikipedia · Afroasiatic languages', url: 'https://en.wikipedia.org/wiki/Afroasiatic_languages' },
      { label: 'Wikipedia · Proto-Afroasiatic (hypotheses)', url: 'https://en.wikipedia.org/wiki/Proto-Afroasiatic' },
      { label: 'Wikidata · Afroasiatic (Q25228)', url: 'https://www.wikidata.org/wiki/Q25228' },
      { label: 'Britannica · Afroasiatic languages', url: 'https://www.britannica.com/topic/Afroasiatic-languages' }
    ],
    'Niger-Congo': [
      { label: 'Wikipedia · Niger–Congo languages', url: 'https://en.wikipedia.org/wiki/Niger%E2%80%93Congo_languages' },
      { label: 'Wikipedia · Bantu expansion', url: 'https://en.wikipedia.org/wiki/Bantu_expansion' },
      { label: 'Wikidata · Niger–Congo (Q34009)', url: 'https://www.wikidata.org/wiki/Q34009' },
      { label: 'Britannica · Niger-Congo languages', url: 'https://www.britannica.com/topic/Niger-Congo-languages' },
      { label: 'World Atlas of Language Structures (WALS) · browse', url: 'https://wals.info' }
    ],
    'Austronesian': [
      { label: 'Wikipedia · Austronesian languages', url: 'https://en.wikipedia.org/wiki/Austronesian_languages' },
      { label: 'Wikipedia · Austronesian expansion', url: 'https://en.wikipedia.org/wiki/Austronesian_peoples#Migration_and_colonization' },
      { label: 'Wikidata · Austronesian (Q25227)', url: 'https://www.wikidata.org/wiki/Q25227' },
      { label: 'Britannica · Austronesian languages', url: 'https://www.britannica.com/topic/Austronesian-languages' }
    ],
    'Dravidian': [
      { label: 'Wikipedia · Dravidian languages', url: 'https://en.wikipedia.org/wiki/Dravidian_languages' },
      { label: 'Wikipedia · Proto-Dravidian (reconstruction)', url: 'https://en.wikipedia.org/wiki/Proto-Dravidian' },
      { label: 'Wikidata · Dravidian (Q33335)', url: 'https://www.wikidata.org/wiki/Q33335' },
      { label: 'Britannica · Dravidian languages', url: 'https://www.britannica.com/topic/Dravidian-languages' }
    ],
    'Turkic': [
      { label: 'Wikipedia · Turkic languages', url: 'https://en.wikipedia.org/wiki/Turkic_languages' },
      { label: 'Wikipedia · Orkhon inscriptions (Old Turkic)', url: 'https://en.wikipedia.org/wiki/Orkhon_inscriptions' },
      { label: 'Wikidata · Turkic languages (Q34074)', url: 'https://www.wikidata.org/wiki/Q34074' },
      { label: 'Britannica · Turkic peoples', url: 'https://www.britannica.com/topic/Turkic-peoples' }
    ],
    'Japonic': [
      { label: 'Wikipedia · Japonic languages', url: 'https://en.wikipedia.org/wiki/Japonic_languages' },
      { label: 'Wikipedia · Old Japanese', url: 'https://en.wikipedia.org/wiki/Old_Japanese' },
      { label: 'Wikidata · Japonic (Q52906)', url: 'https://www.wikidata.org/wiki/Q52906' },
      { label: 'Britannica · Japanese language', url: 'https://www.britannica.com/topic/Japanese-language' },
      { label: 'NINJAL · National Institute for Japanese Language (Japan)', url: 'https://www.ninjal.ac.jp/english/' }
    ],
    'Koreanic': [
      { label: 'Wikipedia · Koreanic languages', url: 'https://en.wikipedia.org/wiki/Koreanic_languages' },
      { label: 'Wikidata · Koreanic (Q776627)', url: 'https://www.wikidata.org/wiki/Q776627' },
      { label: 'Britannica · Korean language', url: 'https://www.britannica.com/topic/Korean-language' }
    ],
    'Tai-Kadai': [
      { label: 'Wikipedia · Kra–Dai languages', url: 'https://en.wikipedia.org/wiki/Kra%E2%80%93Dai_languages' },
      { label: 'Wikidata · Kra–Dai (Q740502)', url: 'https://www.wikidata.org/wiki/Q740502' },
      { label: 'Britannica · Tai languages', url: 'https://www.britannica.com/topic/Tai-languages' }
    ],
    'Austroasiatic': [
      { label: 'Wikipedia · Austroasiatic languages', url: 'https://en.wikipedia.org/wiki/Austroasiatic_languages' },
      { label: 'Wikipedia · Vietnamese (linguistic history)', url: 'https://en.wikipedia.org/wiki/Vietnamese_language' },
      { label: 'Wikidata · Austroasiatic (Q79691)', url: 'https://www.wikidata.org/wiki/Q79691' },
      { label: 'SEAlang · Mon-Khmer', url: 'https://sealang.net' },
      { label: 'Britannica · Austroasiatic languages', url: 'https://www.britannica.com/topic/Austroasiatic-languages' }
    ],
    'Uralic': [
      { label: 'Wikipedia · Uralic languages', url: 'https://en.wikipedia.org/wiki/Uralic_languages' },
      { label: 'Wikidata · Uralic (Q33538)', url: 'https://www.wikidata.org/wiki/Q33538' },
      { label: 'Britannica · Uralic languages', url: 'https://www.britannica.com/topic/Uralic-languages' }
    ],
    'Language isolates': [
      { label: 'Wikipedia · Language isolate', url: 'https://en.wikipedia.org/wiki/Language_isolate' },
      { label: 'Wikidata · language isolate (Q229383)', url: 'https://www.wikidata.org/wiki/Q229383' },
      { label: 'Britannica · language isolate', url: 'https://www.britannica.com/topic/language-isolate' }
    ]
  },
  cultures: {
    'Christianity': [
      { label: 'Wikipedia · Christianity', url: 'https://en.wikipedia.org/wiki/Christianity' },
      { label: 'Wikidata · Christianity (Q5043)', url: 'https://www.wikidata.org/wiki/Q5043' },
      { label: 'Wikipedia · Christianity and culture', url: 'https://en.wikipedia.org/wiki/Christianity_and_culture' },
      { label: 'Britannica · Christianity', url: 'https://www.britannica.com/topic/Christianity' }
    ],
    'Islam': [
      { label: 'Wikipedia · Islam', url: 'https://en.wikipedia.org/wiki/Islam' },
      { label: 'Wikidata · Islam (Q432)', url: 'https://www.wikidata.org/wiki/Q432' },
      { label: 'Stanford Encyclopedia · Arabic–Islamic philosophy', url: 'https://plato.stanford.edu/entries/arabic-islamic-greek/' },
      { label: 'Britannica · Islam', url: 'https://www.britannica.com/topic/Islam' }
    ],
    'Hinduism': [
      { label: 'Wikipedia · Hinduism', url: 'https://en.wikipedia.org/wiki/Hinduism' },
      { label: 'Wikidata · Hinduism (Q9089)', url: 'https://www.wikidata.org/wiki/Q9089' },
      { label: 'Stanford Encyclopedia · Indian philosophy', url: 'https://plato.stanford.edu/entries/indian-philosophy/' },
      { label: 'Britannica · Hinduism', url: 'https://www.britannica.com/topic/Hinduism' }
    ],
    'Buddhism': [
      { label: 'Wikipedia · Buddhism', url: 'https://en.wikipedia.org/wiki/Buddhism' },
      { label: 'Wikidata · Buddhism (Q749)', url: 'https://www.wikidata.org/wiki/Q749' },
      { label: 'Stanford Encyclopedia · The Buddha', url: 'https://plato.stanford.edu/entries/buddha/' },
      { label: 'Britannica · Buddhism', url: 'https://www.britannica.com/topic/Buddhism' }
    ],
    'Sikhism': [
      { label: 'Wikipedia · Sikhism', url: 'https://en.wikipedia.org/wiki/Sikhism' },
      { label: 'Wikidata · Sikhism (Q9316)', url: 'https://www.wikidata.org/wiki/Q9316' },
      { label: 'Internet Archive · texts (search)', url: 'https://archive.org/search?query=Sikhism' },
      { label: 'Britannica · Sikhism', url: 'https://www.britannica.com/topic/Sikhism' }
    ],
    'Judaism': [
      { label: 'Wikipedia · Judaism', url: 'https://en.wikipedia.org/wiki/Judaism' },
      { label: 'Wikidata · Judaism (Q9268)', url: 'https://www.wikidata.org/wiki/Q9268' },
      { label: 'Stanford Encyclopedia · Maimonides', url: 'https://plato.stanford.edu/entries/maimonides/' },
      { label: 'Britannica · Judaism', url: 'https://www.britannica.com/topic/Judaism' }
    ],
    'Shinto': [
      { label: 'Wikipedia · Shinto', url: 'https://en.wikipedia.org/wiki/Shinto' },
      { label: 'Encyclopedia of Shinto (Kokugakuin, overview)', url: 'https://eos.kokugakuin.ac.jp/' },
      { label: 'Wikidata · Shinto (Q8122)', url: 'https://www.wikidata.org/wiki/Q8122' },
      { label: 'Britannica · Shinto', url: 'https://www.britannica.com/topic/Shinto' }
    ],
    'Indigenous/Folk': [
      { label: 'Wikipedia · indigenous peoples', url: 'https://en.wikipedia.org/wiki/Indigenous_peoples' },
      { label: 'UN Permanent Forum on Indigenous Issues', url: 'https://www.un.org/development/desa/indigenouspeoples/' },
      { label: 'Wikidata · indigenous peoples (Q103026)', url: 'https://www.wikidata.org/wiki/Q103026' },
      { label: 'Britannica · indigenous people', url: 'https://www.britannica.com/topic/indigenous-people' }
    ],
    'Non-religious': [
      { label: 'Wikipedia · secularism', url: 'https://en.wikipedia.org/wiki/Secularism' },
      { label: 'Wikidata · secularism (Q180076)', url: 'https://www.wikidata.org/wiki/Q180076' },
      { label: 'Britannica · secularism', url: 'https://www.britannica.com/topic/secularism' }
    ]
  }
};

const WRITING_SYSTEMS = [
  { name: 'Latin', color: '#3b82f6', sample: 'Aa Bb', regions: 'Americas, Europe, Oceania, parts of Africa & Asia', users: '4.9B', wikipedia: 'https://en.wikipedia.org/wiki/Latin_script' },
  { name: 'Chinese Characters', color: '#ef4444', sample: '汉字 漢字', regions: 'China, Japan, Korea & Vietnam (historical)', users: '1.5B', wikipedia: 'https://en.wikipedia.org/wiki/Chinese_characters' },
  { name: 'Arabic', color: '#10b981', sample: 'العربية', regions: 'Middle East, N. Africa, Central & South Asia', users: '700M', wikipedia: 'https://en.wikipedia.org/wiki/Arabic_script' },
  { name: 'Devanagari', color: '#f97316', sample: 'देवनागरी', regions: 'India, Nepal', users: '600M', wikipedia: 'https://en.wikipedia.org/wiki/Devanagari' },
  { name: 'Cyrillic', color: '#8b5cf6', sample: 'Кириллица', regions: 'Eastern Europe, Russia, Central Asia', users: '250M', wikipedia: 'https://en.wikipedia.org/wiki/Cyrillic_script' },
  { name: 'Hangul', color: '#a855f7', sample: '한글', regions: 'Korea', users: '80M', wikipedia: 'https://en.wikipedia.org/wiki/Hangul' },
  { name: 'Bengali', color: '#d946ef', sample: 'বাংলা', regions: 'Bangladesh, Eastern India', users: '265M', wikipedia: 'https://en.wikipedia.org/wiki/Bengali%E2%80%93Assamese_script' },
  { name: 'Thai', color: '#14b8a6', sample: 'ไทย', regions: 'Thailand', users: '61M', wikipedia: 'https://en.wikipedia.org/wiki/Thai_script' },
  { name: 'Tamil', color: '#f43f5e', sample: 'தமிழ்', regions: 'S. India, Sri Lanka, Singapore', users: '78M', wikipedia: 'https://en.wikipedia.org/wiki/Tamil_script' },
  { name: 'Ge\'ez', color: '#eab308', sample: 'ግዕዝ', regions: 'Ethiopia, Eritrea (liturgical & modern)', users: '66M', wikipedia: 'https://en.wikipedia.org/wiki/Ge%27ez_script' },
  { name: 'Hebrew', color: '#06b6d4', sample: 'עברית', regions: 'Israel, diaspora', users: '9M', wikipedia: 'https://en.wikipedia.org/wiki/Hebrew_alphabet' },
  { name: 'Greek', color: '#6366f1', sample: 'Ελληνικά', regions: 'Greece, Cyprus', users: '13M', wikipedia: 'https://en.wikipedia.org/wiki/Greek_alphabet' },
  { name: 'Georgian', color: '#78716c', sample: 'ქართული', regions: 'Georgia', users: '4M', wikipedia: 'https://en.wikipedia.org/wiki/Georgian_scripts' },
  { name: 'Armenian', color: '#b45309', sample: 'հայերեն', regions: 'Armenia, diaspora', users: '6M', wikipedia: 'https://en.wikipedia.org/wiki/Armenian_alphabet' },
  { name: 'Tibetan', color: '#7c3aed', sample: 'བོད་', regions: 'Tibet, Bhutan, parts of Nepal & India', users: '8M', wikipedia: 'https://en.wikipedia.org/wiki/Tibetan_alphabet' },
  { name: 'Burmese', color: '#22c55e', sample: 'မြန်မာ', regions: 'Myanmar (Burmese script)', users: '43M+', wikipedia: 'https://en.wikipedia.org/wiki/Burmese_alphabet' },
  { name: 'Tifinagh', color: '#facc15', sample: 'ⵜⴰⴼⵉⵏⴰⵖ', regions: 'Tamazight / Amazigh (N. Africa)', users: 'regional', wikipedia: 'https://en.wikipedia.org/wiki/Tifinagh' },
  { name: 'N\'Ko', color: '#84cc16', sample: 'ߒߞߏ', regions: 'West Africa (Mande)', users: 'community', wikipedia: 'https://en.wikipedia.org/wiki/N%27Ko_script' },
  { name: 'Vai', color: '#2dd4bf', sample: 'ꔤ', regions: 'Liberia, Sierra Leone', users: 'community', wikipedia: 'https://en.wikipedia.org/wiki/Vai_syllabary' },
  { name: 'Adlam', color: '#38bdf8', sample: '𞤀𞤁𞤤𞤢𞤥', regions: 'Fulani / Fula (West Africa)', users: 'growing', wikipedia: 'https://en.wikipedia.org/wiki/Adlam_script' },
  { name: 'Baybayin', color: '#f472b6', sample: 'ᜊᜌᜓ', regions: 'Philippines (revival & teaching)', users: 'heritage', wikipedia: 'https://en.wikipedia.org/wiki/Baybayin' },
  { name: 'Javanese', color: '#a78bfa', sample: 'ꦲꦏꦱꦫ', regions: 'Java (Indonesia)', users: 'heritage', wikipedia: 'https://en.wikipedia.org/wiki/Javanese_script' },
  { name: 'Balinese', color: '#fb7185', sample: 'ᬅᬓᬲᬭ', regions: 'Bali (Indonesia)', users: 'heritage', wikipedia: 'https://en.wikipedia.org/wiki/Balinese_script' },
  { name: 'Telugu', color: '#fb923c', sample: 'తెలుగు', regions: 'Andhra Pradesh, Telangana (India)', users: '83M', wikipedia: 'https://en.wikipedia.org/wiki/Telugu_script' },
  { name: 'Kannada', color: '#f97316', sample: 'ಕನ್ನಡ', regions: 'Karnataka (India)', users: '44M', wikipedia: 'https://en.wikipedia.org/wiki/Kannada_script' },
  { name: 'Malayalam', color: '#f43f5e', sample: 'മലയാളം', regions: 'Kerala (India)', users: '37M', wikipedia: 'https://en.wikipedia.org/wiki/Malayalam_script' },
  { name: 'Old Turkic', color: '#a855f7', sample: '𐰜𐰇𐰚', regions: 'Orkhon inscriptions, Turkic history', users: 'epigraphic', wikipedia: 'https://en.wikipedia.org/wiki/Old_Turkic_script' },
  { name: 'Kanji', color: '#f43f5e', sample: '漢字', regions: 'Logographs in Japanese (with kana)', users: '—', wikipedia: 'https://en.wikipedia.org/wiki/Kanji' },
  { name: 'Hiragana', color: '#f472b6', sample: 'ひらがな', regions: 'Japanese syllabary', users: '—', wikipedia: 'https://en.wikipedia.org/wiki/Hiragana' },
  { name: 'Katakana', color: '#ec4899', sample: 'カタカナ', regions: 'Japanese (loanwords, emphasis)', users: '—', wikipedia: 'https://en.wikipedia.org/wiki/Katakana' },
  { name: 'Khmer', color: '#a855f7', sample: 'ខ្មែរ', regions: 'Cambodia', users: '16M', wikipedia: 'https://en.wikipedia.org/wiki/Khmer_script' },
  { name: 'Vietnamese (Latin)', color: '#10b981', sample: 'Quốc ngữ', regions: 'Vietnam (Chữ Quốc ngữ + diacritics)', users: '85M', wikipedia: 'https://en.wikipedia.org/wiki/Vietnamese_alphabet' },
  { name: 'Various', color: '#94a3b8', sample: '—', regions: 'Varies by lect (no single script)', users: '—', wikipedia: null }
];

const WRITING_SYSTEM_INDEX = (function () {
  const o = {};
  WRITING_SYSTEMS.forEach(function (ws) {
    o[ws.name.toLowerCase()] = ws;
  });
  return o;
})();

function getWritingSystemMeta(raw) {
  if (raw == null || raw === '') return null;
  const s0 = String(raw).trim();
  const tryOne = function (k) {
    const k2 = (k || '').toLowerCase().trim();
    return WRITING_SYSTEM_INDEX[k2] || null;
  };
  let m = tryOne(s0);
  if (m) return m;
  const parts = s0.split(/[\/,;]/);
  for (let i = 0; i < parts.length; i++) {
    m = tryOne(parts[i]);
    if (m) return m;
  }
  const low = s0.toLowerCase();
  if (low.includes('vietnamese')) return tryOne('Vietnamese (Latin)');
  if (low === 'myanmar' || (low.includes('burmese') && !low.includes('latin'))) return tryOne('Burmese');
  return null;
}

// Language–Culture correlation data (heuristic “bridges” for teaching—not census inference)
const CORRELATIONS = [
  { lang: 'Romance Languages', culture: 'Catholicism', strength: 0.92, note: 'Colonial and literary Latinity linked languages and church institutions' },
  { lang: 'Germanic Languages', culture: 'Protestantism', strength: 0.78, note: 'Reformation print culture and state churches in North/Central Europe' },
  { lang: 'Slavic Languages', culture: 'Eastern Orthodoxy', strength: 0.81, note: 'Cyrillic and liturgical Slavonic in mission and state contexts' },
  { lang: 'Arabic', culture: 'Islam', strength: 0.95, note: 'Quranic register and koiné across diverse dialect continua' },
  { lang: 'Hebrew', culture: 'Judaism', strength: 0.97, note: 'Revived national language with classical and liturgical layers' },
  { lang: 'Sanskrit/Hindi', culture: 'Hinduism', strength: 0.85, note: 'Sanskrit as prestige register; modern Hindi in ritual and public life' },
  { lang: 'Pali/Sanskrit', culture: 'Buddhism', strength: 0.7, note: 'Canonical languages vs vernacular Buddhist networks' },
  { lang: 'Punjabi (Gurmukhi)', culture: 'Sikhism', strength: 0.93, note: 'Gurmukhi script and scripture tradition' },
  { lang: 'Japanese', culture: 'Shinto', strength: 0.88, note: 'Kami rites, festivals, and place names woven into the cultural sphere' },
  { lang: 'Ge\'ez/Amharic', culture: 'Ethiopian Christianity', strength: 0.9, note: 'Ge\'ez in liturgy and high literary registers' },
  { lang: 'Tibetan', culture: 'Vajrayana Buddhism', strength: 0.91, note: 'Monastic and epic literary lineages' },
  { lang: 'Korean', culture: 'Buddhism', strength: 0.72, note: 'Mahayana institutions alongside later Christian and secular media' },
  { lang: 'Malay', culture: 'Islam', strength: 0.88, note: 'Austronesian koine with Arabic–Persian loan registers in public culture' },
  { lang: 'Latin', culture: 'Roman Catholicism', strength: 0.85, note: 'Liturgical and legal Latin in church and Western scholarship' },
  { lang: 'Persian (Farsi)', culture: 'Islam', strength: 0.87, note: 'Persianate urban culture across Iran, Central & South Asia' },
  { lang: 'Swahili', culture: 'Islam', strength: 0.76, note: 'Coastal Bantu with Arabic stratum; Indian Ocean trade networks' },
  { lang: 'Mandarin', culture: 'Buddhism', strength: 0.68, note: 'Sinitic high culture, translation canons, and syncretic folk practice' },
  { lang: 'English', culture: 'Christianity', strength: 0.72, note: 'Anglophone public sphere, hymnody, and mission archives worldwide' },
  { lang: 'Berber (Tamazight)', culture: 'Islam', strength: 0.82, note: 'Amazigh identity movements alongside North African Arabophone culture' },
  { lang: 'Irish (Gaeilge)', culture: 'Catholicism', strength: 0.74, note: 'Language revival in tension with anglophone public institutions' },
  { lang: 'Indonesian', culture: 'Islam', strength: 0.9, note: 'Malay-based national language; Islamic public registers and transnational media' },
  { lang: 'Vietnamese', culture: 'Buddhism', strength: 0.79, note: 'Mahayana institutions, folk festivals, and Sino-Viet literary heritage' },
  { lang: 'Marathi', culture: 'Hinduism', strength: 0.86, note: 'Marathi as court and Bhakti literary language in the Deccan' },
  { lang: 'Urdu', culture: 'Islam', strength: 0.88, note: 'Perso-Arabic register across South Asia; shared with Hindi in diglossic contexts' },
  { lang: 'Romanian', culture: 'Christianity', strength: 0.8, note: 'Eastern church tradition and national lexicon in the Balkan Sprachbund' },
  { lang: 'Greek (Hellenic)', culture: 'Christianity', strength: 0.84, note: 'Byzantine and modern Greek in Eastern Orthodox and diaspora contexts' },
  { lang: 'Church Slavonic / Slavic', culture: 'Christianity', strength: 0.83, note: 'Liturgical Slavonic across Orthodox and Slavic cultural history' },
  { lang: 'Church (Ge\'ez) registers', culture: 'Christianity', strength: 0.86, note: 'Ethiopic Semitic liturgies in Oriental Orthodox and manuscript cultures' },
  { lang: 'Hellenistic Greek (Koine)', culture: 'Christianity', strength: 0.88, note: 'N.T. and patristic Greek as ecumenical scholarly bridge' },
  { lang: 'Coptic', culture: 'Christianity', strength: 0.89, note: 'Indigenous Egyptian Christian lineages; Bible translation history' },
  { lang: 'Syriac / Aramaic', culture: 'Christianity', strength: 0.8, note: 'Syriac Christianity and Eastern churches across West Asia' },
  { lang: 'Eastern Armenian', culture: 'Christianity', strength: 0.82, note: 'Armenian Apostolic and literary tradition (Mesropian script)' },
  { lang: 'Nahuatl (Classical & modern)', culture: 'Indigenous/Folk', strength: 0.58, note: 'Mesoamerican languages in colonial and revitalization discourses' },
  { lang: 'Uto-Aztecan (Nahuatl, Piman, Northern)', culture: 'Indigenous/Folk', strength: 0.59, note: 'Southwest and Mesoamerican lects in colonial orthographies and modern education' },
  { lang: 'Mayan (K\'iche\', Yucatec, Mam, Tzotzil)', culture: 'Indigenous/Folk', strength: 0.61, note: 'Highland and lowland Mayan in state bilingual programs and community life' },
  { lang: 'Quechuan (Andean dialect continua)', culture: 'Indigenous/Folk', strength: 0.62, note: 'Andean languages alongside Catholic and folk ritual landscapes (Runasimi lects)' },
  { lang: 'Na-Dene (Navajo, Tlingit, Dene)', culture: 'Indigenous/Folk', strength: 0.57, note: 'Subarctic to Southwest template morphology in revitalization and media' },
  { lang: 'Algic (Cree, Ojibwe, Blackfoot)', culture: 'Indigenous/Folk', strength: 0.56, note: 'Algonquian polysynthesis in Plains and Subarctic community institutions' },
  { lang: 'Tupi-Guarani (Paraguayan, Mbyá, Kaiwá)', culture: 'Indigenous/Folk', strength: 0.6, note: 'Lowland lects alongside national languages; Paraguay co-official context' },
  { lang: 'Guaraní (Paraguay)', culture: 'Christianity', strength: 0.65, note: 'Official bilingual state with vernacular Jesuit and popular registers' },
  { lang: 'Creek / Mvskoke', culture: 'Indigenous/Folk', strength: 0.55, note: 'Muskogean languages in Southeast Indigenous renewal' },
  { lang: 'Navajo (Diné bizaad)', culture: 'Indigenous/Folk', strength: 0.56, note: 'Athabaskan in Southwest landscapes and boarding-school recovery stories' },
  { lang: 'Hawaiian (ʻŌlelo Hawaiʻi)', culture: 'Indigenous/Folk', strength: 0.6, note: 'Polynesian revitalization; colonial contact with Christianity' },
  { lang: 'Samoan', culture: 'Christianity', strength: 0.7, note: 'Pacific vernaculars and village ecclesial life (Mission histories)' },
  { lang: 'Fijian (Bauan)', culture: 'Christianity', strength: 0.68, note: 'Methodist and Catholic Pacific networks; colonial-era standardization' },
  { lang: 'Tagalog / Filipino', culture: 'Christianity', strength: 0.81, note: 'National language in Philippine Catholic majority context' },
  { lang: 'Bikol & Visayan', culture: 'Christianity', strength: 0.78, note: 'Philippine lowland Catholic culture and regional lect continua' },
  { lang: 'Yoruba (Èdè Yorùbá)', culture: 'Indigenous/Folk', strength: 0.72, note: 'Ifá / orisha lineages in dialogue with Abrahamic public spheres' },
  { lang: 'Igbo (Ásụ̀sụ̀ Ìgbò)', culture: 'Christianity', strength: 0.74, note: 'Mission schools and Nigerian English–Igbo diglossic public life' },
  { lang: 'Akan (Twi & Fante)', culture: 'Christianity', strength: 0.73, note: 'Gold Coast print culture, hymnody, and transatlantic history' },
  { lang: 'Kiswahili', culture: 'Islam', strength: 0.79, note: 'East African Bantu with Arabic-Islamic stratum; Christian missions too' },
  { lang: 'Haussa / Hausa', culture: 'Islam', strength: 0.8, note: 'West African chancery language with Ajami and Latin traditions' },
  { lang: 'Bengali (Bangla)', culture: 'Islam', strength: 0.82, note: 'Shared Perso-Arabic and Sanskritic strata across Bangladesh & W. Bengal' },
  { lang: 'Bengali (Bangla)', culture: 'Hinduism', strength: 0.8, note: 'Bhakti poesy, colonial print publics, and shared Bangla with Muslim neighbors' },
  { lang: 'Kannada (standard)', culture: 'Hinduism', strength: 0.84, note: 'Bhakti and Vijayanagara literary lineages' },
  { lang: 'Odia (Oriya)', culture: 'Hinduism', strength: 0.83, note: 'Jagannath tradition and East Indian manuscript cultures' },
  { lang: 'Gujarati', culture: 'Hinduism', strength: 0.8, note: 'Jain, Hindu, and transoceanic trading diaspora registers' },
  { lang: 'Mongolian (Cyrillic & traditional)', culture: 'Buddhism', strength: 0.77, note: 'Tibetan Vajrayana in Mongolia; Cyrillic in modern state media' },
  { lang: 'Buryat / Kalmyk (Oirat circle)', culture: 'Buddhism', strength: 0.78, note: 'Inner Asian Buddhist and Turkic contact zones' },
  { lang: 'Finnish & Saami (North)', culture: 'Christianity', strength: 0.7, note: 'Lutheran state church history vs Indigenous Saami language rights' },
  { lang: 'Estonian & Latvian', culture: 'Christianity', strength: 0.72, note: 'Baltic literary nations and Reformation/Orthodox borderlands' }
];
