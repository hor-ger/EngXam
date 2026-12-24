require("dotenv").config();
const mongoose = require("mongoose");
const Module = require("./Module");

const modules = [
  {
    order: 1,
    title: "Coffee Shop & Everyday Basics",
    level: "A2",
    passScore: 70,
    vocabPairs: [
      { term: "receipt", match: "blokk / nyugta" },
      { term: "to refill", match: "újratölteni" },
      { term: "decaf", match: "koffeinmentes" },
      { term: "change", match: "visszajáró" }
    ],
    grammar: {
      topic: "Present Simple vs. Present Continuous (routines vs. right now)",
      questions: [
        {
          sentence: "I usually ___ black coffee, but today I ___ a cappuccino.",
          options: ["drink / am having", "am drinking / have", "drink / have"],
          answerIndex: 0,
          ruleHint: "Szokás: Present Simple; mostani kivétel: Present Continuous."
        },
        {
          sentence: "___ you want the receipt with you?",
          options: ["Are", "Do", "Have"],
          answerIndex: 1,
          ruleHint: "Állapot/szándék (want) kérdése Present Simple-ben Do-val."
        }
      ]
    },
    reading: {
      passage: "At Corner Roast, most regulars order a filter coffee before work. Today the machine is being cleaned, so the barista offers Americano or tea and reminds guests to keep their card receipts for loyalty points.",
      questions: [
        {
          prompt: "Why are regulars offered tea today?",
          options: ["The coffee machine is being cleaned.", "They ran out of sugar.", "The café is closing early."],
          answerIndex: 0
        },
        {
          prompt: "What is the receipt used for?",
          options: ["Parking discount", "Loyalty points", "Table booking"],
          answerIndex: 1
        }
      ]
    },
    roleplay: {
      scenario: "You are in a café ordering coffee and asking about milk options and the bill.",
      starterPrompt: "Hi, what can I get you today?",
      targetTurns: 3,
      rubricHint: "Use polite requests (could/would) and clarify price or size."
    },
    writing: {
      prompt: "Write a short message to a colleague recommending a café near the office (mentioning prices, seating, and opening hours).",
      minWords: 60,
      rubricHint: "Clear A2 sentences, practical details, basic connectors."
    }
  },
  {
    order: 2,
    title: "Supermarket & Household Shopping",
    level: "A2",
    passScore: 70,
    vocabPairs: [
      { term: "discount", match: "kedvezmény" },
      { term: "expiry date", match: "lejárati dátum" },
      { term: "aisle", match: "folyosó / sor" },
      { term: "in stock", match: "raktáron" }
    ],
    grammar: {
      topic: "Countable / Uncountable & Quantifiers (some, any, much, many)",
      questions: [
        {
          sentence: "We don't have ___ sparkling water left in the trolley.",
          options: ["some", "any", "much"],
          answerIndex: 1,
          ruleHint: "Tagadó mondatban többnyire 'any' áll."
        },
        {
          sentence: "How ___ olive oil do we need for this week?",
          options: ["many", "much", "few"],
          answerIndex: 1,
          ruleHint: "Megszámlálhatatlan főnévnél (olive oil) 'much'."
        }
      ]
    },
    reading: {
      passage: "Weekend promotions apply to dairy and bakery items only when scanned with a store card. Customers should check the unit price per kilogram rather than the front label.",
      questions: [
        {
          prompt: "How do you get the weekend promotion?",
          options: ["By scanning a store card", "By buying 10 items", "By paying in cash"],
          answerIndex: 0
        },
        {
          prompt: "What does the text advise comparing?",
          options: ["Package colors", "Unit price per kg", "Brand logos"],
          answerIndex: 1
        }
      ]
    },
    roleplay: {
      scenario: "Ask a shop assistant where an item is, check if it is on sale, and confirm the return policy.",
      starterPrompt: "Excuse me, are you looking for something specific?",
      targetTurns: 3,
      rubricHint: "Ask direct questions about location, price, and receipts."
    },
    writing: {
      prompt: "Write a shopping list note to your partner/roommate explaining what to buy and why.",
      minWords: 60,
      rubricHint: "Use 'some/any', quantities, and clear reasons."
    }
  },
  {
    order: 3,
    title: "Commuting, Public Transport & Parking",
    level: "A2",
    passScore: 70,
    vocabPairs: [
      { term: "delay", match: "késés" },
      { term: "platform", match: "vágány / peron" },
      { term: "fine", match: "bírság" },
      { term: "season ticket", match: "bérlet" }
    ],
    grammar: {
      topic: "Past Simple vs. Past Continuous (what happened during a trip)",
      questions: [
        {
          sentence: "I ___ for the bus when it started raining heavily.",
          options: ["waited", "was waiting", "am waiting"],
          answerIndex: 1,
          ruleHint: "Folyamatban lévő háttércselekvés: Past Continuous."
        },
        {
          sentence: "Did you ___ the parking ticket on the windscreen?",
          options: ["leave", "left", "leaving"],
          answerIndex: 0,
          ruleHint: "Did + ige alapalakja."
        }
      ]
    },
    reading: {
      passage: "Due to track maintenance between 07:00 and 09:00, replacement buses depart from the main station entrance. Valid train passes are accepted without extra charges.",
      questions: [
        {
          prompt: "Where do replacement buses leave from?",
          options: ["The main station entrance", "The underground garage", "The airport terminal"],
          answerIndex: 0
        },
        {
          prompt: "Do train pass holders pay extra?",
          options: ["Yes, a full ticket", "No, passes are accepted", "Only on weekends"],
          answerIndex: 1
        }
      ]
    },
    roleplay: {
      scenario: "You missed your connection and need to ask about the next departure and ticket validity.",
      starterPrompt: "Information desk, how can I help?",
      targetTurns: 3,
      rubricHint: "State the problem clearly and ask about time/rules."
    },
    writing: {
      prompt: "Write a short email to your manager explaining why you arrived late this morning.",
      minWords: 65,
      rubricHint: "Use Past Simple for events and apologize politely."
    }
  },
  {
    order: 4,
    title: "Appointments, Pharmacy & Health",
    level: "A2",
    passScore: 70,
    vocabPairs: [
      { term: "prescription", match: "recept" },
      { term: "side effect", match: "mellékhatás" },
      { term: "appointment", match: "időpont" },
      { term: "painkiller", match: "fájdalomcsillapító" }
    ],
    grammar: {
      topic: "Modals of Advice & Obligation (should, must, have to)",
      questions: [
        {
          sentence: "You ___ take this tablet on an empty stomach; it can upset your digestion.",
          options: ["shouldn't", "don't have to", "must"],
          answerIndex: 0,
          ruleHint: "Tanács/óvatos tiltás: shouldn't."
        },
        {
          sentence: "Do I ___ book a follow-up visit in person?",
          options: ["should", "have to", "musting"],
          answerIndex: 1,
          ruleHint: "Kérdésben a külső kötelezettségre 'have to' a természetes."
        }
      ]
    },
    reading: {
      passage: "Walk-in consultations are available until 14:00 for minor symptoms. For repeat prescriptions, submit your request online at least 48 hours in advance.",
      questions: [
        {
          prompt: "When can you visit without an appointment?",
          options: ["Until 14:00", "After 18:00", "Only on Sundays"],
          answerIndex: 0
        },
        {
          prompt: "How early should repeat prescriptions be requested?",
          options: ["1 hour before", "48 hours in advance", "Once a year"],
          answerIndex: 1
        }
      ]
    },
    roleplay: {
      scenario: "At the pharmacy, ask for help with a mild headache and check dosage rules.",
      starterPrompt: "Good morning, what symptoms do you have?",
      targetTurns: 3,
      rubricHint: "Mention frequency, allergies/other meds, and timing."
    },
    writing: {
      prompt: "Write a message to reschedule a dental or doctor appointment to next week.",
      minWords: 60,
      rubricHint: "Polite tone, reason, two alternative times."
    }
  },
  {
    order: 5,
    title: "Banking, Bills & Everyday Admin",
    level: "A2",
    passScore: 70,
    vocabPairs: [
      { term: "due date", match: "határidő / esedékesség" },
      { term: "transfer", match: "átutalás" },
      { term: "statement", match: "kivonat" },
      { term: "fee", match: "díj / költség" }
    ],
    grammar: {
      topic: "Present Perfect with Ever / Just / Already / Yet",
      questions: [
        {
          sentence: "Have you paid the electricity bill ___?",
          options: ["already", "yet", "ago"],
          answerIndex: 1,
          ruleHint: "Kérdésben a 'már/még' jelentéshez 'yet' áll a végén."
        },
        {
          sentence: "I have just ___ the bank transfer.",
          options: ["sent", "send", "sending"],
          answerIndex: 0,
          ruleHint: "Present Perfect: have/has + V3 (sent)."
        }
      ]
    },
    reading: {
      passage: "Direct debits are processed on the fifth business day of each month. Please ensure sufficient balance one day earlier to avoid returned-payment fees.",
      questions: [
        {
          prompt: "When should the balance be ready?",
          options: ["One day before the 5th", "At the end of the month", "Only on Fridays"],
          answerIndex: 0
        },
        {
          prompt: "What happens if funds are missing?",
          options: ["Interest is refunded", "Fees may apply", "Account closes immediately"],
          answerIndex: 1
        }
      ]
    },
    roleplay: {
      scenario: "Call customer support about an unknown charge on your card statement.",
      starterPrompt: "Thank you for calling support. Which transaction are you asking about?",
      targetTurns: 3,
      rubricHint: "Give date/amount context and ask next steps."
    },
    writing: {
      prompt: "Write a short email to a utility provider asking for clarification on a higher monthly bill.",
      minWords: 65,
      rubricHint: "Reference number/period, polite inquiry, requested action."
    }
  },
  {
    order: 5.5,
    title: "Checkpoint Summary (Modules 1–5)",
    level: "A2-Review",
    passScore: 70,
    vocabPairs: [
      { term: "refund policy", match: "visszatérítési feltétel" },
      { term: "replacement bus", match: "pótlóbusz" },
      { term: "direct debit", match: "csoportos beszedés" },
      { term: "dosage", match: "adagolás" }
    ],
    grammar: {
      topic: "Modules 1–5 Review (Tenses, Quantifiers, Modals, Present Perfect)",
      questions: [
        {
          sentence: "We haven't got ___ receipts left, so I ___ ask the cashier for a copy.",
          options: ["any / will", "some / am", "much / have"],
          answerIndex: 0,
          ruleHint: "Tagadásban 'any', helyszíni döntésre 'will'."
        },
        {
          sentence: "While I ___ for the pharmacy queue, I noticed the expiry date.",
          options: ["waited", "was waiting", "have waited"],
          answerIndex: 1,
          ruleHint: "Folyamatban lévő háttér: Past Continuous."
        }
      ]
    },
    reading: {
      passage: "Last Tuesday a morning bus delay made Daniel miss his 08:30 clinic slot. On the way back he stopped at the supermarket to use a discount voucher, then paid his utility bill before the due date to avoid late fees.",
      questions: [
        {
          prompt: "Which topics from Modules 1–5 appear in Daniel's day?",
          options: ["Transport, health, shopping and bills", "Only banking and hotels", "Only coffee shops and contracts"],
          answerIndex: 0
        },
        {
          prompt: "Why did Daniel pay the bill early?",
          options: ["To avoid late fees", "To get a free ticket", "To cancel his card"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Quick wrap-up call combining a delayed errand, a receipt/discount check, and an appointment reschedule.",
      starterPrompt: "Hi, how can I help you sort out today's schedule?",
      targetTurns: 3,
      rubricHint: "Connect at least two of the 1–5 topics clearly."
    },
    writing: {
      prompt: "Write a short recap email to a family member covering a busy errand day: include a café/shopping stop, a transport delay, a health/appointment update, and a bill status.",
      minWords: 85,
      rubricHint: "Weave together Modules 1–5 naturally."
    }
  },
  {
    order: 6,
    title: "Hotels, Travel & Directions",
    level: "A2",
    passScore: 70,
    vocabPairs: [
      { term: "deposit", match: "kaució / előleg" },
      { term: "check-out", match: "kijelentkezés" },
      { term: "luggage storage", match: "csomagmegőrző" },
      { term: "refundable", match: "visszatéríthető" }
    ],
    grammar: {
      topic: "Comparatives, Superlatives & Indirect Questions",
      questions: [
        {
          sentence: "Could you tell me where the ___ tram stop is?",
          options: ["near", "nearest", "most near"],
          answerIndex: 1,
          ruleHint: "Szűkített körben felsőfok: nearest."
        },
        {
          sentence: "This room is ___ than the one we had last year.",
          options: ["quieter", "more quiet", "quietest"],
          answerIndex: 0,
          ruleHint: "Rövid melléknév középfoka: -er."
        }
      ]
    },
    reading: {
      passage: "Standard check-in starts at 15:00. Guests arriving earlier may leave bags at reception free of charge, and breakfast is served from 07:00 to 10:30.",
      questions: [
        {
          prompt: "What is free for early arrivals?",
          options: ["Spa access", "Luggage storage", "Airport taxi"],
          answerIndex: 1
        },
        {
          prompt: "When does breakfast end?",
          options: ["At 10:30", "At 07:00", "At 15:00"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "At a hotel reception, ask for a quieter room and confirm late check-out options.",
      starterPrompt: "Welcome! Do you have a reservation under your name?",
      targetTurns: 3,
      rubricHint: "Explain preference politely and check extra costs."
    },
    writing: {
      prompt: "Write a short review of a hotel or guesthouse you stayed at for a weekend trip.",
      minWords: 70,
      rubricHint: "Pros/cons, comparisons, recommendation."
    }
  },
  {
    order: 7,
    title: "Workplace Communication & Emails",
    level: "A2",
    passScore: 70,
    vocabPairs: [
      { term: "attachment", match: "melléklet" },
      { term: "deadline", match: "határidő" },
      { term: "to forward", match: "továbbítani" },
      { term: "agenda", match: "napirend" }
    ],
    grammar: {
      topic: "Future Forms (will vs. going to vs. Present Continuous for plans)",
      questions: [
        {
          sentence: "We ___ the client call at 10:00; the invite is already in your calendar.",
          options: ["are having", "will have", "have had"],
          answerIndex: 0,
          ruleHint: "Egyeztetett időpontú terv: Present Continuous."
        },
        {
          sentence: "Don't worry, I ___ send you the updated PDF right now.",
          options: ["am going to", "will", "did"],
          answerIndex: 1,
          ruleHint: "Helyszíni felajánlás/ígéret: will."
        }
      ]
    },
    reading: {
      passage: "Please review the draft proposal before Thursday's meeting and add comments in the shared document. Final figures will be confirmed after finance approves the budget.",
      questions: [
        {
          prompt: "Where should feedback be added?",
          options: ["In the shared document", "On paper only", "In a phone call"],
          answerIndex: 0
        },
        {
          prompt: "Who approves the budget?",
          options: ["Reception", "Finance", "Marketing"],
          answerIndex: 1
        }
      ]
    },
    roleplay: {
      scenario: "Coordinate with a coworker to split tasks before a Friday deadline.",
      starterPrompt: "Do you have two minutes to divide up the report sections?",
      targetTurns: 3,
      rubricHint: "Confirm ownership, timing, and next check-in."
    },
    writing: {
      prompt: "Write a polite follow-up email to a colleague asking for a missing attachment.",
      minWords: 65,
      rubricHint: "Clear subject context, polite request, deadline."
    }
  },
  {
    order: 8,
    title: "Complaints, Refunds & Problem Solving",
    level: "A2",
    passScore: 70,
    vocabPairs: [
      { term: "faulty", match: "hibás / működésképtelen" },
      { term: "replacement", match: "cserekészülék / csere" },
      { term: "warranty", match: "garancia" },
      { term: "refund", match: "visszatérítés" }
    ],
    grammar: {
      topic: "First Conditional (if + present, will / can + base verb)",
      questions: [
        {
          sentence: "If the item doesn't work properly, we ___ offer a full refund.",
          options: ["would", "will", "did"],
          answerIndex: 1,
          ruleHint: "Reális jövőbeli feltétel: First Conditional (will)."
        },
        {
          sentence: "Unless you keep the invoice, it ___ be harder to claim warranty.",
          options: ["is", "will", "was"],
          answerIndex: 1,
          ruleHint: "Unless = if not; várható következményhez 'will'."
        }
      ]
    },
    reading: {
      passage: "Damaged parcels must be reported within 48 hours of delivery with photos of the outer box. Replacements are shipped free once the return label is scanned.",
      questions: [
        {
          prompt: "What is required with a damage report?",
          options: ["Photos of the outer box", "A notarized letter", "In-person pickup"],
          answerIndex: 0
        },
        {
          prompt: "When is the replacement sent?",
          options: ["After the return label is scanned", "Next year", "Before ordering"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Complain politely about a delayed or damaged delivery and negotiate a solution.",
      starterPrompt: "I see your order is marked delivered. What seems to be the issue?",
      targetTurns: 3,
      rubricHint: "Stay firm and polite, state preferred outcome."
    },
    writing: {
      prompt: "Write a complaint email to an online store requesting either a replacement or a refund.",
      minWords: 75,
      rubricHint: "Order details, issue, clear resolution request."
    }
  },
  {
    order: 9,
    title: "Meetings, Opinions & Negotiations",
    level: "A2",
    passScore: 70,
    vocabPairs: [
      { term: "compromise", match: "kompromisszum" },
      { term: "quote", match: "árajánlat" },
      { term: "availability", match: "elérhetőség / szabad időpont" },
      { term: "to postpone", match: "elhalasztani" }
    ],
    grammar: {
      topic: "Passive Voice Basics (Present & Past Simple)",
      questions: [
        {
          sentence: "The venue contract ___ signed last Tuesday.",
          options: ["is", "was", "has"],
          answerIndex: 1,
          ruleHint: "Múlt idejű szenvedő szerkezet: was/were + V3."
        },
        {
          sentence: "Invitations ___ sent out by email two weeks before the event.",
          options: ["are", "were", "do"],
          answerIndex: 0,
          ruleHint: "Általános gyakorlat: are + sent."
        }
      ]
    },
    reading: {
      passage: "Two catering quotes were compared this week. Option A includes vegetarian platters at no extra cost, while Option B is cheaper overall but charges separately for staff.",
      questions: [
        {
          prompt: "What is an advantage of Option A?",
          options: ["Free vegetarian platters", "Lowest total price", "Free flights"],
          answerIndex: 0
        },
        {
          prompt: "What is extra in Option B?",
          options: ["Staff costs", "Tables", "Parking"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Discuss two service options with a colleague and agree on a practical compromise.",
      starterPrompt: "Which option fits our budget better in your opinion?",
      targetTurns: 3,
      rubricHint: "Compare trade-offs and reach a clear decision."
    },
    writing: {
      prompt: "Write a short summary of a meeting decision (chosen option, budget note, next steps).",
      minWords: 75,
      rubricHint: "Structured summary, clear action items."
    }
  },
  {
    order: 10,
    title: "Service Requests & Bridge to B2",
    level: "A2",
    passScore: 75,
    vocabPairs: [
      { term: "invoice", match: "számla" },
      { term: "confirmation", match: "visszaigazolás" },
      { term: "schedule", match: "időbeosztás / ütemterv" },
      { term: "inquiry", match: "megkeresés / érdeklődés" }
    ],
    grammar: {
      topic: "Mixed A2 Review (Conditionals, Modals, Tenses in Requests)",
      questions: [
        {
          sentence: "If the room is available on Friday, we ___ confirm the booking today.",
          options: ["will", "would", "did"],
          answerIndex: 0,
          ruleHint: "Reális feltételhez First Conditional: will."
        },
        {
          sentence: "We ___ double-check the address before sending the final notice.",
          options: ["must", "mustn't", "weren't"],
          answerIndex: 0,
          ruleHint: "Kötelező ellenőrzés: must."
        }
      ]
    },
    reading: {
      passage: "Booking changes are free up to 24 hours before arrival. Please reply to the confirmation email with your updated time so the front desk can prepare your key.",
      questions: [
        {
          prompt: "When are booking changes free?",
          options: ["Up to 24 hours before arrival", "Only on the day itself", "Never"],
          answerIndex: 0
        },
        {
          prompt: "How should you send the new time?",
          options: ["By replying to the confirmation email", "By postal mail", "By SMS only"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Confirm a group booking with a coordinator: check dates, room size, payment terms, and cancellation rules.",
      starterPrompt: "Good afternoon! How can I help with your upcoming group booking?",
      targetTurns: 3,
      rubricHint: "Cover dates, capacity, payment, and clear confirmation."
    },
    writing: {
      prompt: "Write a formal inquiry email asking for availability, pricing, and cancellation terms for a small team session.",
      minWords: 80,
      rubricHint: "Clear structure, polite phrasing, concrete questions."
    }
  },
  {
    order: 10.5,
    title: "Checkpoint Summary (Modules 6–10)",
    level: "A2-Review",
    passScore: 75,
    vocabPairs: [
      { term: "cancellation terms", match: "lemondási feltételek" },
      { term: "revised quote", match: "módosított árajánlat" },
      { term: "missing attachment", match: "hiányzó melléklet" },
      { term: "warranty claim", match: "garanciális igény" }
    ],
    grammar: {
      topic: "Modules 6–10 Review (First Conditional, Passive, Future Forms)",
      questions: [
        {
          sentence: "If the quote ___ approved today, the invoice will be sent tomorrow.",
          options: ["is", "was", "will be"],
          answerIndex: 0,
          ruleHint: "First Conditional if-tagmondatában jelen idő áll."
        },
        {
          sentence: "The hotel booking ___ postponed because of the flight change.",
          options: ["was", "is", "has"],
          answerIndex: 0,
          ruleHint: "Múltbeli esemény szenvedőben: was + V3."
        }
      ]
    },
    reading: {
      passage: "After the team moved a hotel booking due to a schedule conflict, they requested a revised quote without cancellation fees. Support also attached a replacement invoice after a faulty equipment report was approved.",
      questions: [
        {
          prompt: "Which Modules 6–10 themes appear in the passage?",
          options: ["Travel, negotiations, complaints and service requests", "Only groceries and pharmacies", "Only school exams"],
          answerIndex: 0
        },
        {
          prompt: "What was issued after the fault report?",
          options: ["A replacement invoice", "A parking fine", "A loyalty card"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Handle a supplier follow-up covering a rescheduled hotel stay, a revised quote, and a warranty/invoice check.",
      starterPrompt: "Thanks for following up—what needs to be updated on the booking and invoice?",
      targetTurns: 3,
      rubricHint: "Reference dates, terms, and clear next steps."
    },
    writing: {
      prompt: "Write a concise status email combining Modules 6–10: mention a hotel/travel adjustment, a missing attachment or deadline, a service complaint/refund note, and a confirmed quote.",
      minWords: 95,
      rubricHint: "Cohesive multi-topic A2/upper-A2 email."
    }
  },
  {
    order: 11,
    title: "Renting, Leases & Maintenance",
    level: "A2+",
    passScore: 72,
    vocabPairs: [
      { term: "landlord", match: "bérbeadó / tulajdonos" },
      { term: "utility meter", match: "mérőóra" },
      { term: "notice period", match: "felmondási idő" },
      { term: "plumber", match: "vízvezeték-szerelő" }
    ],
    grammar: {
      topic: "Used to vs. Would (past habits & living situations)",
      questions: [
        {
          sentence: "We ___ live near the city centre, before we moved here.",
          options: ["used to", "are used to", "using to"],
          answerIndex: 0,
          ruleHint: "Korábbi állapot/szokás: used to + ige."
        },
        {
          sentence: "The landlord didn't ___ raise the rent this year.",
          options: ["use to", "used to", "using"],
          answerIndex: 0,
          ruleHint: "Tagadásban 'didn't use to'."
        }
      ]
    },
    reading: {
      passage: "Tenants must report plumbing leaks within 24 hours. Routine repairs are covered by the owner, while damage caused by misuse is deducted from the deposit.",
      questions: [
        {
          prompt: "How fast must leaks be reported?",
          options: ["Within 24 hours", "Within 30 days", "At lease end"],
          answerIndex: 0
        },
        {
          prompt: "When is money taken from the deposit?",
          options: ["For damage from misuse", "For annual inspections", "For paying on time"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Message your landlord about a leaking tap and ask who pays for the repair.",
      starterPrompt: "Hi, I got your message about the flat. What exactly is happening?",
      targetTurns: 3,
      rubricHint: "Describe urgency, access times, and responsibility."
    },
    writing: {
      prompt: "Write a polite email to a property manager requesting a meter reading check and repair visit.",
      minWords: 80,
      rubricHint: "Clear facts, polite tone, suggested time windows."
    }
  },
  {
    order: 12,
    title: "Car Ownership, Insurance & Repairs",
    level: "A2+",
    passScore: 72,
    vocabPairs: [
      { term: "breakdown", match: "lerobbanás / műszaki hiba" },
      { term: "excess / deductible", match: "önrész" },
      { term: "MOT / inspection", match: "műszaki vizsga" },
      { term: "towing", match: "autómentés / vontatás" }
    ],
    grammar: {
      topic: "Relative Clauses (who, which, where, that)",
      questions: [
        {
          sentence: "The garage ___ fixed my brakes also does winter tyre storage.",
          options: ["which", "who", "where"],
          answerIndex: 2,
          ruleHint: "Helyszínre utaló vonatkozó névmás: where."
        },
        {
          sentence: "The mechanic ___ inspected the car gave a written estimate.",
          options: ["who", "where", "which"],
          answerIndex: 0,
          ruleHint: "Személyre: who / that."
        }
      ]
    },
    reading: {
      passage: "Comprehensive policies cover towing up to 100 km, provided you call the assistance hotline before arranging a private truck.",
      questions: [
        {
          prompt: "What is required for covered towing?",
          options: ["Calling the assistance hotline first", "Paying cash at the garage", "Submitting a photo next month"],
          answerIndex: 0
        },
        {
          prompt: "What distance limit is mentioned?",
          options: ["100 km", "10 km", "No limit"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Call roadside assistance or a service shop to explain a warning light and ask for a cost estimate.",
      starterPrompt: "Service desk, is the car safe to drive right now?",
      targetTurns: 3,
      rubricHint: "Share symptoms, location, and ask about deductible/timing."
    },
    writing: {
      prompt: "Write an email to an insurance agent asking how a minor claim affects next year's premium.",
      minWords: 85,
      rubricHint: "Policy context, direct questions, relative clauses."
    }
  },
  {
    order: 13,
    title: "Tech Support, Accounts & Security",
    level: "A2+",
    passScore: 72,
    vocabPairs: [
      { term: "two-factor authentication", match: "kétfaktoros azonosítás" },
      { term: "outage", match: "kimaradás / leállás" },
      { term: "backup", match: "biztonsági mentés" },
      { term: "suspicious link", match: "gyanús hivatkozás" }
    ],
    grammar: {
      topic: "Reported Speech Basics (statements & requests)",
      questions: [
        {
          sentence: "The IT team said they ___ the server by noon.",
          options: ["would fix", "will fix", "fixing"],
          answerIndex: 0,
          ruleHint: "Függő beszédben múltbeli bevezetés mellett: would."
        },
        {
          sentence: "Support asked me ___ my password with anyone.",
          options: ["not to share", "to not sharing", "don't share"],
          answerIndex: 0,
          ruleHint: "Tiltó kérés függő beszédben: not to + infinitive."
        }
      ]
    },
    reading: {
      passage: "Banks never ask for one-time codes by phone. If you receive an unexpected login alert, change your password from the official app and enable hardware keys.",
      questions: [
        {
          prompt: "What should you do after a suspicious alert?",
          options: ["Change the password in the official app", "Reply with your PIN", "Ignore all accounts"],
          answerIndex: 0
        },
        {
          prompt: "What do banks not ask for by phone?",
          options: ["One-time codes", "Your name", "Call-back consent"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Contact IT support because your work account is locked after a travel login.",
      starterPrompt: "Helpdesk here—have you already checked your spam folder for a reset link?",
      targetTurns: 3,
      rubricHint: "Verify facts calmly, ask for safe recovery steps."
    },
    writing: {
      prompt: "Write a short internal notice reminding colleagues how to spot phishing emails and keep backups.",
      minWords: 85,
      rubricHint: "Actionable bullet-style clarity in prose, reported/imperative forms."
    }
  },
  {
    order: 14,
    title: "Restaurants, Dietary Needs & Hosting",
    level: "A2+",
    passScore: 72,
    vocabPairs: [
      { term: "allergen", match: "allergén" },
      { term: "set menu", match: "fix menü / degusztációs sor" },
      { term: "service charge", match: "szervizdíj" },
      { term: "corkage", match: "dugó pénz / saját ital díja" }
    ],
    grammar: {
      topic: "Too / Enough & So / Such (describing service & portions)",
      questions: [
        {
          sentence: "The dining room wasn't quiet ___ for a business discussion.",
          options: ["enough", "too", "such"],
          answerIndex: 0,
          ruleHint: "Melléknév után: adjective + enough."
        },
        {
          sentence: "It was ___ a helpful waiter that we left a bigger tip.",
          options: ["such", "so", "too"],
          answerIndex: 0,
          ruleHint: "Főneves szerkezet előtt: such a + adj + noun."
        }
      ]
    },
    reading: {
      passage: "Tables for eight or more require a 10% service charge and advance notice for gluten-free dishes. Split bills are available only before card payments are processed.",
      questions: [
        {
          prompt: "When must guests ask for split bills?",
          options: ["Before paying by card", "After leaving the restaurant", "At reservation time only"],
          answerIndex: 0
        },
        {
          prompt: "What applies to large groups?",
          options: ["A 10% service charge", "Free dessert", "No menu limits"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Book a table for six guests, check nut/gluten options, and confirm seating near a quiet corner.",
      starterPrompt: "Good evening, how can I help with your reservation?",
      targetTurns: 3,
      rubricHint: "State headcount, dietary restrictions, and billing preference."
    },
    writing: {
      prompt: "Write an email to a restaurant manager thanking them or asking to adjust a group menu.",
      minWords: 85,
      rubricHint: "Specific details, polite requests, clear timing."
    }
  },
  {
    order: 15,
    title: "Job Interviews, Skills & Career Shifts",
    level: "A2+",
    passScore: 75,
    vocabPairs: [
      { term: "reference", match: "referencia / ajánlólevél" },
      { term: "probation", match: "próbaidő" },
      { term: "shift handover", match: "műszakátadás" },
      { term: "workload", match: "munkaterhelés" }
    ],
    grammar: {
      topic: "Present Perfect Continuous (for / since duration in career talk)",
      questions: [
        {
          sentence: "I ___ in operations for nearly ten years, so I handle pressure well.",
          options: ["have been working", "am working", "work"],
          answerIndex: 0,
          ruleHint: "Múltban kezdődött és most is tartó folyamat: have/has been + -ing."
        },
        {
          sentence: "She has managed the regional team ___ 2022.",
          options: ["since", "for", "during"],
          answerIndex: 0,
          ruleHint: "Kezdőpont előtt 'since', időtartam előtt 'for'."
        }
      ]
    },
    reading: {
      passage: "Candidates should bring two concrete examples of solving a client issue. The role includes a three-month probation period and hybrid work after initial training.",
      questions: [
        {
          prompt: "What should candidates prepare?",
          options: ["Two examples of client problem-solving", "A handwritten CV", "Salary receipts"],
          answerIndex: 0
        },
        {
          prompt: "When does hybrid work start?",
          options: ["After initial training", "On day one", "Never"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Answer an interview question about transferring practical experience into a new role.",
      starterPrompt: "Tell me about a time you had to learn a new process quickly.",
      targetTurns: 3,
      rubricHint: "Use situation, action, and measurable result."
    },
    writing: {
      prompt: "Write a short cover-note paragraph summarizing your reliability, key skills, and availability.",
      minWords: 90,
      rubricHint: "Confident A2+/B1-bridge tone, accurate for/since usage."
    }
  },
  {
    order: 15.5,
    title: "Checkpoint Summary (Modules 11–15)",
    level: "A2+-Review",
    passScore: 75,
    vocabPairs: [
      { term: "lease renewal", match: "bérleti szerződés megújítása" },
      { term: "account recovery", match: "fiók-helyreállítás" },
      { term: "dietary note", match: "étrendi megjegyzés" },
      { term: "transferable skills", match: "átvihető készségek" }
    ],
    grammar: {
      topic: "Modules 11–15 Review (Used to, Relative Clauses, Reported Speech, For/Since)",
      questions: [
        {
          sentence: "The colleague ___ handled our IT backups has been leading training since May.",
          options: ["who", "where", "what"],
          answerIndex: 0,
          ruleHint: "Személyre vonatkozó névmás: who."
        },
        {
          sentence: "They told us the flat wasn't quiet ___ for remote calls.",
          options: ["enough", "too much", "such"],
          answerIndex: 0,
          ruleHint: "Melléknév + enough."
        }
      ]
    },
    reading: {
      passage: "While relocating for a new role, Peter arranged car insurance checks, reported a heating fault to his landlord, updated his two-factor login settings, and booked a team dinner with allergen notes.",
      questions: [
        {
          prompt: "Which areas from Modules 11–15 are combined here?",
          options: ["Housing, car, IT security, dining and career relocation", "Only banking and flights", "Only sports and hobbies"],
          answerIndex: 0
        },
        {
          prompt: "What security step did Peter take?",
          options: ["Updated two-factor login settings", "Shared his password", "Disabled backups"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Brief relocation check-in covering a lease/repair update, an account lock, and a team dinner booking.",
      starterPrompt: "How is the move going—do you need help sorting out any loose ends?",
      targetTurns: 3,
      rubricHint: "Summarize issues and confirm priorities."
    },
    writing: {
      prompt: "Write an update email weaving together Modules 11–15: mention a housing/car item, a tech/security check, a dinner booking note, and your current work experience.",
      minWords: 105,
      rubricHint: "Structured, accurate, natural transitions."
    }
  },
  {
    order: 16,
    title: "Contracts, Terms & Fine Print",
    level: "A2+",
    passScore: 75,
    vocabPairs: [
      { term: "clause", match: "záradék / pont" },
      { term: "renewal", match: "megújítás" },
      { term: "liability", match: "felelősség" },
      { term: "in writing", match: "írásban" }
    ],
    grammar: {
      topic: "Second Conditional Basics (hypothetical situations)",
      questions: [
        {
          sentence: "If we ___ the contract earlier, we would avoid the price increase.",
          options: ["signed", "sign", "would sign"],
          answerIndex: 0,
          ruleHint: "Second Conditional if-tagmondat: Past Simple."
        },
        {
          sentence: "What ___ you do if the supplier changed the delivery terms?",
          options: ["would", "will", "did"],
          answerIndex: 0,
          ruleHint: "Feltételes kérdés: would + alapige."
        }
      ]
    },
    reading: {
      passage: "Subscriptions renew automatically unless cancelled 14 days before the billing cycle. Any verbal promise has no effect unless confirmed in writing.",
      questions: [
        {
          prompt: "How do you stop automatic renewal?",
          options: ["Cancel 14 days before billing", "Call after billing", "Ignore the invoice"],
          answerIndex: 0
        },
        {
          prompt: "What counts as binding?",
          options: ["Written confirmation", "A casual chat", "A rumor"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Ask a vendor to clarify a renewal clause and request written terms before signing.",
      starterPrompt: "We're ready to send over the agreement—do you have any questions first?",
      targetTurns: 3,
      rubricHint: "Ask about notice periods, fees, and written proof."
    },
    writing: {
      prompt: "Write a short email asking for clarification on two contract clauses before signing.",
      minWords: 90,
      rubricHint: "Polite skepticism, clear questions, Second Conditional where fit."
    }
  },
  {
    order: 17,
    title: "Data, Reports & Explaining Trends",
    level: "A2+",
    passScore: 75,
    vocabPairs: [
      { term: "sharp drop", match: "éles visszaesés" },
      { term: "steady growth", match: "egyenletes növekedés" },
      { term: "benchmark", match: "viszonyítási alap" },
      { term: "outlier", match: "kiugró érték" }
    ],
    grammar: {
      topic: "Prepositions of Time & Change (by, between, during, over)",
      questions: [
        {
          sentence: "Costs fell ___ 12% over the third quarter.",
          options: ["by", "at", "for"],
          answerIndex: 0,
          ruleHint: "Változás mértéke: fell by X%."
        },
        {
          sentence: "Response times improved ___ March and June.",
          options: ["between", "from", "since"],
          answerIndex: 0,
          ruleHint: "Between ... and ... pár."
        }
      ]
    },
    reading: {
      passage: "While ticket volume rose by 18% last month, average resolution time stayed flat because two new templates reduced repetitive replies.",
      questions: [
        {
          prompt: "What stayed unchanged?",
          options: ["Average resolution time", "Ticket volume", "Template count"],
          answerIndex: 0
        },
        {
          prompt: "What helped handle more tickets?",
          options: ["Two new templates", "Longer shifts", "Fewer channels"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Brief a teammate on last month's numbers and explain one unexpected spike.",
      starterPrompt: "Before the stand-up, what stood out in the monthly report?",
      targetTurns: 3,
      rubricHint: "State trend, cause, and recommended follow-up."
    },
    writing: {
      prompt: "Write a brief 3-part report summary: key trend, main reason, and one next action.",
      minWords: 90,
      rubricHint: "Accurate trend verbs and prepositions."
    }
  },
  {
    order: 18,
    title: "Public Services, Travel Disruptions & Policy",
    level: "A2+",
    passScore: 75,
    vocabPairs: [
      { term: "diversion", match: "terelés / kerülőút" },
      { term: "compensation", match: "kártalanítás / kompenzáció" },
      { term: "eligibility", match: "jogosultság" },
      { term: "supporting documents", match: "igazoló dokumentumok" }
    ],
    grammar: {
      topic: "Modal Verbs in the Past (could have, should have)",
      questions: [
        {
          sentence: "We ___ checked the strike calendar before booking the early flight.",
          options: ["should have", "must have", "can have"],
          answerIndex: 0,
          ruleHint: "Utólagos megbánás/tanács a múltra: should have + V3."
        },
        {
          sentence: "You ___ taken the regional train instead of waiting two hours.",
          options: ["could have", "shouldn't have", "are"],
          answerIndex: 0,
          ruleHint: "El nem használt múltbeli lehetőség: could have + V3."
        }
      ]
    },
    reading: {
      passage: "Passengers delayed over three hours may apply for statutory compensation within 60 days. Keep boarding passes and hotel receipts as supporting documents.",
      questions: [
        {
          prompt: "What is the claim deadline?",
          options: ["Within 60 days", "Within 24 hours", "Within 1 year"],
          answerIndex: 0
        },
        {
          prompt: "Which items should be kept?",
          options: ["Boarding passes and hotel receipts", "Only emails", "Unused vouchers"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Submit a disruption inquiry explaining why you took an alternative route and what proof you have.",
      starterPrompt: "Claims support—can you confirm your booking reference and delay length?",
      targetTurns: 3,
      rubricHint: "Present timeline, receipts, and clear request."
    },
    writing: {
      prompt: "Write a formal compensation request referencing a delay, extra costs, and attached receipts.",
      minWords: 95,
      rubricHint: "Clear structure, polite firmness, accurate past modals."
    }
  },
  {
    order: 19,
    title: "Persuasion, Proposals & Trade-Offs",
    level: "A2+",
    passScore: 75,
    vocabPairs: [
      { term: "drawback", match: "hátrány / hátulütő" },
      { term: "pilot phase", match: "próbaüzem / kísérleti szakasz" },
      { term: "cost-effective", match: "költséghatékony" },
      { term: "stakeholder", match: "érintett fél" }
    ],
    grammar: {
      topic: "Linking Words of Contrast & Concession (although, despite, however)",
      questions: [
        {
          sentence: "___ the higher upfront cost, the tool saves hours every week.",
          options: ["Despite", "Although", "However"],
          answerIndex: 0,
          ruleHint: "Főnévi szerkezet előtt: Despite + noun phrase."
        },
        {
          sentence: "___ the schedule is tight, we can run a two-week pilot.",
          options: ["Although", "Despite", "Therefore"],
          answerIndex: 0,
          ruleHint: "Tagmondat előtt: Although + subject + verb."
        }
      ]
    },
    reading: {
      passage: "Running a two-week pilot lets the team test workflows without locking into an annual contract, although IT will need one day for setup.",
      questions: [
        {
          prompt: "Why start with a pilot?",
          options: ["To test without a long lock-in", "To skip IT setup", "To double the budget"],
          answerIndex: 0
        },
        {
          prompt: "What does IT need?",
          options: ["One day for setup", "Three months", "No involvement"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Pitch a practical compromise to a skeptical manager who worries about disruption.",
      starterPrompt: "I'm still hesitant—why shouldn't we just wait until next quarter?",
      targetTurns: 3,
      rubricHint: "Acknowledge risk, propose pilot/guardrails, state benefit."
    },
    writing: {
      prompt: "Write a short proposal recommending one option over another, including one drawback and how to manage it.",
      minWords: 100,
      rubricHint: "Balanced persuasion, clear contrast connectors."
    }
  },
  {
    order: 20,
    title: "A2 Mastery & B1 Readiness Exam",
    level: "A2+",
    passScore: 80,
    vocabPairs: [
      { term: "feasibility", match: "megvalósíthatóság" },
      { term: "mitigation", match: "kockázatcsökkentés" },
      { term: "deliverable", match: "vállalt eredmény / kimenet" },
      { term: "sign-off", match: "végső jóváhagyás" }
    ],
    grammar: {
      topic: "Full A2–B1 Bridge Review (Conditionals, Modals, Passive, Connectors)",
      questions: [
        {
          sentence: "If we had confirmed earlier, we ___ a better rate, though today's offer is still fair.",
          options: ["could have secured", "will secure", "securing"],
          answerIndex: 0,
          ruleHint: "Múltbeli feltételes lehetőség: could have + V3."
        },
        {
          sentence: "The final brief ___ reviewed before sign-off.",
          options: ["must be", "must", "is being"],
          answerIndex: 0,
          ruleHint: "Kötelező szenvedő szerkezet: must be + V3."
        }
      ]
    },
    reading: {
      passage: "Before signing the quarterly agreement, operations verified refund terms, mapped a fallback supplier, and set a weekly review so minor delays would not derail delivery.",
      questions: [
        {
          prompt: "What risk control did operations add?",
          options: ["A fallback supplier and weekly review", "Removing all deadlines", "Paying 100% upfront"],
          answerIndex: 0
        },
        {
          prompt: "When did verification happen?",
          options: ["Before signing the agreement", "After the contract expired", "During delivery only"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "Final A2 readiness check: negotiate scope, terms, and a fallback plan with a partner.",
      starterPrompt: "We're almost ready to close—what final conditions do you need confirmed?",
      targetTurns: 4,
      rubricHint: "Demonstrate clarity, politeness, risk awareness, and closure."
    },
    writing: {
      prompt: "Write a structured decision email summarizing terms, risks, mitigation steps, and next actions before moving to B1.",
      minWords: 110,
      rubricHint: "Clear B1-ready structure built on solid A2 accuracy."
    }
  },
  {
    order: 20.5,
    title: "Checkpoint Summary (Modules 16–20)",
    level: "A2-Final-Review",
    passScore: 80,
    vocabPairs: [
      { term: "fallback plan", match: "tartalékterv" },
      { term: "billing cycle", match: "elszámolási ciklus" },
      { term: "statutory claim", match: "jogszabályi igény" },
      { term: "pilot scope", match: "kísérleti hatókör" }
    ],
    grammar: {
      topic: "Modules 16–20 Review (Second/Third Hints, Past Modals, Contrast, Prepositions)",
      questions: [
        {
          sentence: "___ the delay lasted four hours, the claim was approved after receipts were uploaded.",
          options: ["Although", "Despite", "By"],
          answerIndex: 0,
          ruleHint: "Tagmondat előtt 'Although'."
        },
        {
          sentence: "Support costs dropped ___ 9% between January and March.",
          options: ["by", "for", "at"],
          answerIndex: 0,
          ruleHint: "Eltérés mértéke: dropped by."
        }
      ]
    },
    reading: {
      passage: "Following a transit disruption, the team reviewed renewal clauses, compared quarterly metrics, proposed a low-risk pilot, and documented fallback steps prior to sign-off.",
      questions: [
        {
          prompt: "Which Modules 16–20 elements are synthesized here?",
          options: ["Contracts, metrics, disruptions, proposals and sign-off", "Only vocabulary lists", "Only greeting phrases"],
          answerIndex: 0
        },
        {
          prompt: "What preceded final sign-off?",
          options: ["Documenting fallback steps", "Cancelling the project", "Skipping review"],
          answerIndex: 0
        }
      ]
    },
    roleplay: {
      scenario: "End-of-A2 debrief: defend a recommendation using metrics, contract terms, and a disruption fallback.",
      starterPrompt: "Before we unlock B1, walk me through your final readiness summary.",
      targetTurns: 3,
      rubricHint: "Integrate Modules 16–20 concisely."
    },
    writing: {
      prompt: "Write a comprehensive A2 capstone recap integrating contracts/terms, trend figures, a disruption/compensation note, and a pilot proposal with mitigation.",
      minWords: 120,
      rubricHint: "Demonstrates readiness for B1 modules."
    }
  }
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  for (const mod of modules) {
    await Module.updateOne({ order: mod.order }, { $set: mod }, { upsert: true });
  }
  await mongoose.disconnect();
}

run();