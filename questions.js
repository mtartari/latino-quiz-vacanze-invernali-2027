// ------------------------------------------------------------
// DOMANDE DEL QUIZ  (da modificare a mano)
//
// Ogni giorno ha:
//   date:  "AAAA-MM-GG"
//   title: breve argomento mostrato nella pagina
//   questions: una lista di 5 domande
//
// Ogni domanda ha:
//   q:        il testo della domanda (breve)
//   options:  esattamente 4 risposte
//   correct:  quale risposta è giusta, contando da 0
//             (0 = prima, 1 = seconda, 2 = terza, 3 = quarta)
//   mnemonic: un breve trucco per ricordare, mostrato dopo la risposta
//
// FORMATTAZIONE (in domande, risposte e trucchi):
//   **grassetto**
//   [red]rosso[/red]  [blue]blu[/blue]  [green]verde[/green]
//   [orange]arancione[/orange]  [purple]viola[/purple]
//   \n  = vai a capo   (\n\n = riga vuota)
//   TABELLA: ogni riga che inizia con | diventa una riga di tabella
//   (celle separate da |), per esempio:
//   "| **rosa** | rosa |\n| **puella** | ragazza |"
//
// Attenzione a virgole e virgolette. Ogni elemento finisce con una virgola.
// ------------------------------------------------------------

const QUIZ_DAYS = [
  {
    date: "2027-01-01",
    title: "Il verbo SUM (essere)",
    questions: [
      {
        q: "Che cosa significa \"sumus\"?",
        options: ["io sono", "tu sei", "noi siamo", "essi sono"],
        correct: 2,
        mnemonic: "**-MUS** è la desinenza personale della 1ª persona plurale NOI.\n\n Le [blue]O[/blue]che [blue]S[/blue]occorrono le [blue]T[/blue]ortore con [blue]MUS[/blue]schio e [blue]TIS[/blue]ane [blue]NT[/blue]oniche."
      },
      {
        q: "Che cosa significa \"sunt\"?",
        options: ["essi sono", "egli è", "tu sei", "noi siamo"],
        correct: 0,
        mnemonic: "**-NT** è la desinenza personale della 3ª persona plurale ESSI.\n\n Le [blue]O[/blue]che [blue]S[/blue]occorrono le [blue]T[/blue]ortore con [blue]MUS[/blue]schio e [blue]TIS[/blue]ane [blue]NT[/blue]oniche."
      },
      {
        q: "Che cosa significa \"es\"?",
        options: ["egli è", "io sono", "tu sei", "voi siete"],
        correct: 2,
        mnemonic: "**-S** è la desinenza personale della 2ª persona singolare TU.\n\n Le [blue]O[/blue]che [blue]S[/blue]occorrono le [blue]T[/blue]ortore con [blue]MUS[/blue]schio e [blue]TIS[/blue]ane [blue]NT[/blue]oniche."
      },
      {
        q: "Quale parola significa \"voi siete\"?",
        options: ["est", "estis", "sumus", "sum"],
        correct: 1,
        mnemonic: "**-TIS** è la desinenza personale della 2ª persona plurale VOI.\n\n Le [blue]O[/blue]che [blue]S[/blue]occorrono le [blue]T[/blue]ortore con [blue]MUS[/blue]schio e [blue]TIS[/blue]ane [blue]NT[/blue]oniche."
      },
      {
        q: "Completa: Ego ___ puella. (Io sono una ragazza.)",
        options: ["es", "est", "sum", "sunt"],
        correct: 2,
        mnemonic: ""
      }
    ]
  },
  {
    date: "2027-01-02",
    title: "Prima declinazione (rosa, puella)",
    questions: [
      {
        q: "Qual è il nominativo plurale di \"rosa\"?",
        options: ["rosam", "rosae", "rosas", "rosarum"],
        correct: 1,
        mnemonic: "**-AE** è la desinenza del NO plurale per i sostantivi della 1ª declinazione (soggetto: di chi si parla?)\n\n L' [blue]AE[/blue]reo non ha [blue]ARUM[/blue]adilli ma [blue]IS[/blue]trici [blue]AS[/blue]siatici [blue]AE[/blue]rodinamici ed [blue]IS[/blue]truiti."
      },
      {
        q: "\"Rosam\" è in quale caso?",
        options: ["nominativo (soggetto)", "genitivo (c. specificazione)", "accusativo (c. oggetto)", "vocativo (c. vocazione)"],
        correct: 2,
        mnemonic: "**-AM** è la desinenza dell'AC singolare per i sostantivi della 1ª declinazione (c. oggetto: Chi? Che Cosa?)\n\n [blue]A[/blue]ngela [blue]AE[/blue]rea l'[blue]AE[/blue]reo mentre [blue]AM[/blue]ilcare [blue]A[/blue]ggiusta l'[blue]A[/blue]ratro."
      },
      {
        q: "Come si dice \"della ragazza\"?",
        options: ["puella", "puellam", "puellae", "puellas"],
        correct: 2,
        mnemonic: "**-AE** è la desinenza del GE singolare per i sostantivi della 1ª declinazione (c. specificazione: Di chi? Di che cosa?) \n\n [blue]A[/blue]ngela [blue]AE[/blue]rea l'[blue]AE[/blue]reo mentre [blue]AM[/blue]ilcare [blue]A[/blue]ggiusta l'[blue]A[/blue]ratro."
      },
      {
        q: "Che cosa significa \"puellarum\"?",
        options: ["delle ragazze", "le ragazze", "alle ragazze", "dei ragazzi"],
        correct: 0,
        mnemonic: "**-ARUM** è la desinenza del GE plurale per i sostantivi della 1ª declinazione (c. specificazione: Di chi? Di che cosa?)\n\n L' [blue]AE[/blue]reo non ha [blue]ARUM[/blue]adilli ma [blue]IS[/blue]trici [blue]AS[/blue]siatici [blue]AE[/blue]rodinamici ed [blue]IS[/blue]truiti."
      },
      {
        q: "La maggior parte dei nomi della 1ª declinazione è...",
        options: ["maschile", "femminile", "neutra", "tutte e tre"],
        correct: 1,
        mnemonic: "Appartengono alla 1ª declinazione i sostantivi con tema in **-A**: la maggior parte sono femminili (puella = ragazza), pochi sono maschili (nauta=marinaio); nessuno è neutro."
      }
    ]
  },
  {
    date: "2027-01-03",
    title: "Seconda declinazione (dominus, bellum)",
    questions: [
      {
        q: "Come si dice \"dello schiavo\"?",
        options: ["servus", "servi", "servo", "servum"],
        correct: 1,
        mnemonic: "**-I** è la desinenza del GE singolare per i sostantivi della 2ª declinazione con nominativo in **-US**.\n\n [blue]US[/blue]sciamo [blue]I[/blue]freddoliti dall'[blue]O[/blue]spedale mentre [blue]UM[/blue]berto [blue]E[/blue]ntra in [blue]O[/blue]spedale."
      },
      {
        q: "\"Dominum\" è in quale caso?",
        options: ["accusativo singolare", "nominativo singolare", "genitivo plurale", "vocativo singolare"],
        correct: 0,
        mnemonic: "Il lemma è **Dominus, -i, m.** e **-UM** è la desinenza dell'AC singolare per i sostantivi maschili e femminili della 2ª declinazione con tema in **-O**.\n\n [blue]US[/blue]sciamo [blue]I[/blue]freddoliti dall'[blue]O[/blue]spedale mentre [blue]UM[/blue]berto [blue]E[/blue]ntra in [blue]O[/blue]spedale."
      },
      {
        q: "Qual è il nominativo plurale di \"bellum\" (guerra)?",
        options: ["belli", "bellae", "bella", "bellos"],
        correct: 2,
        mnemonic: "**-A** è la desinenza del NO plurale per i sostantivi neutri della 2ª declinazione.\n\n [blue]A[/blue]ngela [blue]ORUM[/blue]ai [blue]IS[/blue]terica [blue]A[/blue]ffila gli [blue]A[/blue]ghi degli [blue]IS[/blue]trici."
      },
      {
        q: "La 2ª declinazione comprende ...",
        options: ["nomi maschili, femminili e neutri", "solo nomi maschili", "nomi maschili e pochi femminili", "solo nomi maschili con tema in **-O**"],
        correct: 0,
        mnemonic: "La 2ª declinazione comprende: a) sostantivi maschili e pochi femminili con tema in **-O** e NO singolare in **-US** e GE singolare in **-I**; b) pochi nomi maschili con NO singolare in **-ER** e un solo nome maschile con NO singolare in **-IR**; c) i nomi neutri con NO singolare in **-UM**."
      },
      {
        q: "Qual è il genitivo singolare di \"ager\" (campo coltivato)?",
        options: ["agri", "ageri", "agro", "agrum"],
        correct: 0,
        mnemonic: "La **E** cade prima di aggiungere la declinazione del GE singolare: ager -> agri."
      },
      {
        q: "Qual'è la traduzione corretta della frase \"Nauta puellam dono delectat\"? (\"Delectāre = rallegrare\", \"Donum= regalo, dono\")",
        options: ["Il marinaio rallegra la ragazza con dei doni", "Il marinaio rallegra la ragazza con un dono", "Il marinaio dona alla ragazza un dono", "Il marinaio dona alla ragazza delle delizie"],
        correct: 1,
        mnemonic: "**-O** è la desinenza dell'AB singolare per i sostantivi neutri della 2ª declinazione e **dono** è AB semplice per complemento di mezzo (inanimato).\n\n [blue]UM[/blue]berto [blue]I[/blue]llumina l'[blue]O[/blue]rsetto: [blue]UM[/blue]berto [blue]UM[/blue]berto [blue]O[/blue]cchio."
      },
    ]
  },
  {
    date: "2027-01-04",
    title: "Particolarità della prima declinazione",
    questions: [
      {
        q: "Come si dice \"A Roma e ad Atene\" (complemento di stato in luogo)?",
        options: ["In Romae et in Athenis", "In Roma et Athenis", "Romae et Athenis", "Romae et Athenae"],
        correct: 2,
        mnemonic: "Locativo: nei nomi propri di città e di piccola isola singolari si è mantenuta la desinenza **-i** dell’antico caso locativo indoeuropeo. Aggiunta al tema, questa ha dato origine ad **-ai** e quindi ad **-ae**: Rom**ae** “a Roma”.\n\n Nei nomi propri di città e di piccola isola plurali lo stato in luogo si esprime con l’ablativo semplice: Athen**is** “ad Atene”; Syracus**is** “a Siracusa”."
      },
      {
        q: "Quali di questi gruppi di parole contengono solo Pluralia Tantum della prima declinazione?",
        options: [
          "deliciae, divitiae, epǔlae, insidiae, puellae",
          "deliciae, divitiae, epǔlae, insidiae, minae",
          "deliciae, divitiae, epǔlae, insidiae, copiae",
          "deliciae, divitiae, epǔlae, copiae, vigiliae"
        ],
        correct: 1,
        mnemonic: "I Pluralia Tantum studiati sono in questa tabella:\n\n| **angustiae**, -ārum | luoghi stretti |\n| **deliciae**, -ārum | delizia |\n| **divitiae**, -ārum | ricchezza |\n| **epŭlae**, -ārum | banchetto |\n| **indutiae**, -ārum | tregua |\n| **insidiae**, -ārum | insidia, agguato |\n| **minae**, -ārum | minaccia |\n| **nuptiae**, -ārum | nozze, matrimonio |\n\n| **Athēnae**, -ārum | Atene |\n| **Cannae**, -ārum | Canne |\n| **Cumae**, -ārum | Cuma |\n| **Syracūsae**, -ārum | Siracusa |\n| **Thebae**, -ārum | Tebe |\n| **Thermopy̆lae**, -ārum | Termopili |"
      },
      {
        q: "Quale di queste affermazioni è corretta?",
        options: [
          "Nei nomi propri di città e di piccola isola plurali lo stato in luogo si esprime con l’ablativo semplice.",
          "I pluralia tantum hanno il verbo al plurale, che però va sempre tradotto al singolare in italiano.",
          "I Singularia Tantum (“soltanto singolari”) sono nomi per i quali sono attestate solo forme del singolare. Si tratta in prevalenza di nomi di cose, come casa “casupola” o hasta “lancia”.",
          "Copia significa abbondanza o gran numero, invece copiae significa sentinelle."
        ],
        correct: 0,
        mnemonic: "I Nomi con significato diverso al singolare e al plurale studiati sono questi:\n\n| **singolare** | **plurale** |\n| **copia**, -ae: abbondanza, gran numero | **copiae**, -ārum: truppe |\n| **fortūna**, -ae: sorte, fortuna | **fortūnae**, -ārum: patrimonio, beni |\n| **littĕra**, -ae: lettera dell’alfabeto | **littĕrae**, -ārum: lettera, missiva, letteratura |\n| **opĕra**, -ae: opera, lavoro | **opĕrae**, -ārum: lavori, operai, braccianti |\n| **vigilia**, -ae: turno di guardia | **vigiliae**, -ārum: sentinelle |"
      },
      {
        q: "Nell’espressione pater familias, familias è un’antica forma di:",
        options: [
          "accusativo plurale",
          "genitivo singolare",
          "nominativo singolare"
        ],
        correct: 1,
        mnemonic: "Genitivo singolare in **-as**: il nome familia, -ae “famiglia”, accanto all’uscita regolare **-ae**, mantiene la forma più antica [blue]familias[/blue] in alcune formule fisse in unione con pater “padre”, mater “madre”, filius “figlio”, filia “figlia”."
      },
      {
        q: "In latino, i pluralia tantum, quando sono soggetto, hanno il **verbo latino** concordato:",
        options: [
          "al plurale",
          "al singolare",
          "a volte al plurale, a volte al singolare"
        ],
        correct: 0,
        mnemonic: "I pluralia tantum hanno il verbo al plurale in latino, che però va tradotto al singolare se il soggetto in italiano è al singolare."
      }
    ]
  },
  {
    date: "2027-01-05",
    title: "Indicativo presente e imperfetto, infinito presente (attivo e passivo)",
    questions: [
      {
        q: "Completa la frase con le espressioni giuste: \"L’indicativo imperfetto si forma dal tema del ____ seguito dai suffissi ____ (1ª e 2ª coniugazione) e ____ (3ª e 4ª coniugazione) e dalle ____ personali\"",
        options: [
          "presente, -ba-, -ēba-, desinenze",
          "imperfetto, -ba-, -ēba-, desinenze",
          "presente, -ba-, -ēba-, coniugazioni",
          "presente, -ba-, -iēba-, desinenze"
        ],
        correct: 0,
        mnemonic: ""
      },
      {
        q: "Quali delle seguenti affermazioni è vera?",
        options: [
          "Senza consultare il dizionario non possiamo sapere se una forma verbale all’imperfetto attivo appartiene alla 3ª o alla 4ª coniugazione",
          "Senza consultare il dizionario non possiamo sapere se una forma verbale all’imperfetto attivo appartiene alla 2ª o alla 3ª coniugazione",
          "Nell’imperfetto la desinenza di 1a persona singolare attiva è -m, mentre nell’indicativo presente è -um.",
          "Le desinenze personali dell’indicativo presente ed imperfetto sono le stesse nella forma attiva ma non in quella passiva"
        ],
        correct: 1,
        mnemonic: ""
      },
      {
        q: "Quale suffisso ricorre sempre in tutte le quattro coniugazioni per formare l’imperfetto?",
        options: ["-ē-", "-bā-", "la vocale tematica"],
        correct: 1,
        mnemonic: ""
      },
      {
        q: "Completa la frase latina \"Pulchras coronas ______ praebebāmus\", usando la parola \"dea\" nel caso e numero opportuni: (praebĕo, -es, praebēre = offrire)",
        options: ["deā", "deas", "deae", "deorum"],
        correct: 2,
        mnemonic: ""
      },
      {
        q: "L’infinito presente in forma attiva \"Uccidere\" e in forma passiva \"Essere ucciso\" si traducono:",
        options: [
          "necāre e necāri",
          "neco e necor",
          "necāre e neci",
          "non è possibile fare il passivo di un infinito"
        ],
        correct: 0,
        mnemonic: "Il verbo \"neco, necas, -āre = uccidere\" è un verbo della 1ª coniugazione, quindi l’infinito presente passivo si forma togliendo \"**-re**\" ed aggiungendo \"**-ri**\""
      },
      {
        q: "Nella frase latina \"______ saepe, amīcae, longas epistŭlas\" scegli l’alternativa corretta:",
        options: ["Scribĭtis", "Scribimĭni", "Scribēbantur", "Scribēbar"],
        correct: 0,
        mnemonic: "Il verbo \"scribo, -is, scriběre = scrivere\" è della 3ª coniugazione. Scribĭtis significa \"voi scrivete\", Scribimĭni significa \"voi siete scritti\", Scribēbantur significa \"essi erano scritti\" e Scribēbar significa \"io ero scritto\". La frase corretta si traduce: \"O amiche, (voi) scrivete spesso lunghe lettere\""
      }
    ]
  },
  {
    date: "2027-01-06",
    title: "Complementi in ablativo",
    questions: [
      {
        q: "Come si esprime in latino il complemento di **mezzo** (con che cosa?) quando il mezzo è inanimato?",
        options: [
          "ablativo semplice",
          "cum + ablativo",
          "per + accusativo",
          "genitivo"
        ],
        correct: 0,
        mnemonic: ""
      },
      {
        q: "Come si dice \"con gli amici\" (compagnia)?",
        options: ["amicis", "cum amicis", "cum amicos", "in amicis"],
        correct: 1,
        mnemonic: ""
      },
      {
        q: "Come si dice \"nel giardino\" (stato in luogo)?",
        options: ["in hortum", "in horto", "in horti", "ad hortum"],
        correct: 1,
        mnemonic: "\"hortus, horti, m.\" appartiene alla 2ª declinazione con nominativo singolare in **-US**. Il complemento di stato in luogo si forma con **IN** + [green]Ablativo[/green]. \n\n [blue]US[/blue]sciamo [blue]I[/blue]freddoliti dall'[blue]O[/blue]spedale mentre [blue]UM[/blue]berto [blue]E[/blue]ntra in [blue]O[/blue]spedale."
      },
      {
        q: "Come si dice \"tramite le ancelle\" (mezzo animato)?",
        options: ["cum ancellas", "per ancellas", "cum ancellae"],
        correct: 1,
        mnemonic: "Il complemento di mezzo (animato) si fa con **PER** + [green]Accusativo[/green]."
      },
      {
        q: "Quali di queste frasi latine non ha un complemento di causa efficiente?",
        options: [
          "Puella ab agricola laudātur.",
          "Villa flammā vastātur.",
          "Oppidum bellō vastābātur.",
        ],
        correct: 2,
        mnemonic: "**Gladio** finisce in -O senza preposizione: è un ablativo di [blue]mezzo[/blue], quindi \"con la spada\"."
      }
    ]
  }
];
