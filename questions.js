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
// Attenzione a virgole e virgolette. Ogni elemento finisce con una virgola.
// ------------------------------------------------------------

const QUIZ_DAYS = [
  {
    date: "2027-01-02",
    title: "Il verbo SUM (essere)",
    questions: [
      {
        q: "Che cosa significa \"sumus\"?",
        options: ["io sono", "tu sei", "noi siamo", "essi sono"],
        correct: 2,
        mnemonic: "**-mus** è la desinenza personale della prima persona plurale NOI.\n\n Le [blue]O[/blue]che [blue]S[/blue]occorrono le [blue]T[/blue]ortore con [blue]MUS[/blue]schio e [blue]TIS[/blue]ane [blue]NT[/blue]oniche."
      },
      {
        q: "Che cosa significa \"sunt\"?",
        options: ["essi sono", "egli è", "tu sei", "noi siamo"],
        correct: 0,
        mnemonic: "**-nt** è la desinenza personale della terza persona plurale ESSI.\n\n Le [blue]O[/blue]che [blue]S[/blue]occorrono le [blue]T[/blue]ortore con [blue]MUS[/blue]schio e [blue]TIS[/blue]ane [blue]NT[/blue]oniche."
      },
      {
        q: "Che cosa significa \"es\"?",
        options: ["egli è", "io sono", "tu sei", "voi siete"],
        correct: 2,
        mnemonic: "**-s** è la desinenza personale della seconda persona singolare TU.\n\n Le [blue]O[/blue]che [blue]S[/blue]occorrono le [blue]T[/blue]ortore con [blue]MUS[/blue]schio e [blue]TIS[/blue]ane [blue]NT[/blue]oniche."
      },
      {
        q: "Quale parola significa \"voi siete\"?",
        options: ["est", "estis", "sumus", "sum"],
        correct: 1,
        mnemonic: "**-tis** è la desinenza personale della seconda persona plurale VI.\n\n Le [blue]O[/blue]che [blue]S[/blue]occorrono le [blue]T[/blue]ortore con [blue]MUS[/blue]schio e [blue]TIS[/blue]ane [blue]NT[/blue]oniche."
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
    date: "2027-01-03",
    title: "Prima declinazione (rosa, puella)",
    questions: [
      {
        q: "Qual è il nominativo plurale di \"rosa\"?",
        options: ["rosam", "rosae", "rosas", "rosarum"],
        correct: 1,
        mnemonic: "Una rosa, due rosAE. La -ae è il plurale."
      },
      {
        q: "\"Rosam\" è in quale caso?",
        options: ["nominativo (soggetto)", "genitivo (di)", "accusativo (oggetto)", "vocativo (chiamata)"],
        correct: 2,
        mnemonic: "La -M finale: la cosa \"subisce\". Accusativo = oggetto."
      },
      {
        q: "Come si dice \"della ragazza\"?",
        options: ["puella", "puellam", "puellae", "puellas"],
        correct: 2,
        mnemonic: "Il genitivo singolare è -AE: \"della ragazza\" = puellae."
      },
      {
        q: "Che cosa significa \"puellarum\"?",
        options: ["delle ragazze", "le ragazze", "alla ragazza", "la ragazza"],
        correct: 0,
        mnemonic: "-ARUM = di molte. Pensa a una STANZA piena di ragazze."
      },
      {
        q: "La maggior parte dei nomi della prima declinazione è...",
        options: ["maschile", "femminile", "neutra", "tutte e tre"],
        correct: 1,
        mnemonic: "Finisce in -A, come i nomi di ragazza: Anna, Giulia, Maria."
      }
    ]
  },
  {
    date: "2027-01-04",
    title: "Seconda declinazione (dominus, bellum)",
    questions: [
      {
        q: "Come si dice \"dello schiavo\"?",
        options: ["servus", "servi", "servo", "servum"],
        correct: 1,
        mnemonic: "Il genitivo singolare dei nomi in -us è -I. Servi."
      },
      {
        q: "\"Dominum\" è in quale caso?",
        options: ["accusativo singolare", "nominativo singolare", "genitivo plurale", "vocativo singolare"],
        correct: 0,
        mnemonic: "-um ha la M dell'accusativo. Oggetto = dominum."
      },
      {
        q: "Qual è il plurale di \"bellum\" (guerra)?",
        options: ["belli", "bellae", "bella", "bellos"],
        correct: 2,
        mnemonic: "Il plurale dei neutri finisce in -A. Molte guerre: bellA."
      },
      {
        q: "Come chiami il padrone? \"O ___!\"",
        options: ["dominus", "domine", "dominum", "domini"],
        correct: 1,
        mnemonic: "Il vocativo di -us è -E. Come \"Domine, aiutaci!\""
      },
      {
        q: "Qual è il genitivo di \"ager\" (campo)?",
        options: ["agri", "ageri", "agro", "agrum"],
        correct: 0,
        mnemonic: "La E scappa via: ager, agri."
      }
    ]
  },
  {
    date: "2027-01-05",
    title: "Presente: amare",
    questions: [
      {
        q: "Che cosa significa \"amo\"?",
        options: ["tu ami", "io amo", "egli ama", "noi amiamo"],
        correct: 1,
        mnemonic: "-O finale = \"Oh, sono IO!\" Amo = io amo."
      },
      {
        q: "Che cosa significa \"amas\"?",
        options: ["tu ami", "io amo", "ella ama", "essi amano"],
        correct: 0,
        mnemonic: "-S come TU-S: una persona sola. Amas = tu ami."
      },
      {
        q: "Che cosa significa \"amat\"?",
        options: ["io amo", "tu ami", "egli / ella ama", "noi amiamo"],
        correct: 2,
        mnemonic: "-T come \"lui/lei\" (un terzo). Amat = egli ama."
      },
      {
        q: "Come si dice \"essi amano\"?",
        options: ["amamus", "amatis", "amat", "amant"],
        correct: 3,
        mnemonic: "-NT = LORO. Come sunt: sono (loro), amant: amano."
      },
      {
        q: "Che cosa significa \"laudatis\"?",
        options: ["essi lodano", "noi lodiamo", "voi lodate", "io lodo"],
        correct: 2,
        mnemonic: "-TIS = VOI tutti. Laud- = lodare (pensa a \"lode\")."
      }
    ]
  },
  {
    date: "2027-01-06",
    title: "Ripasso: parole e frasi",
    questions: [
      {
        q: "Che cosa significa \"aqua\"?",
        options: ["acqua", "fuoco", "terra", "campo"],
        correct: 0,
        mnemonic: "Aqua: pensa all'ACQUArio, la casa dell'acqua."
      },
      {
        q: "Traduci: Puella rosam amat.",
        options: [
          "La rosa ama la ragazza.",
          "La ragazza ama la rosa.",
          "Le ragazze amano la rosa.",
          "La ragazza ama le rose."
        ],
        correct: 1,
        mnemonic: "Puella non ha la M: è il soggetto. Rosam ha la M: è l'oggetto."
      },
      {
        q: "Quale caso si usa per il SOGGETTO?",
        options: ["accusativo", "genitivo", "nominativo", "vocativo"],
        correct: 2,
        mnemonic: "Nominativo = NOMINA chi fa l'azione. Chi lo fa? Nominativo."
      },
      {
        q: "Traduci: Servi dominum laudant.",
        options: [
          "Il padrone loda gli schiavi.",
          "Lo schiavo loda il padrone.",
          "Gli schiavi lodano il padrone.",
          "Gli schiavi lodano i padroni."
        ],
        correct: 2,
        mnemonic: "Servi (-i, molti) + laudANT (-nt, essi). Dominum = oggetto."
      },
      {
        q: "In \"Agricola puellam vocat\", quale parola è il complemento oggetto?",
        options: ["agricola", "puellam", "vocat", "non c'è"],
        correct: 1,
        mnemonic: "Cerca la -M! Puellam = la ragazza che viene chiamata."
      }
    ]
  }
];
