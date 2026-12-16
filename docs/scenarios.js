// Auto-generated from scenarios.py via build_pages.py — do not edit by hand.
window.EXPERIMENT_DATA = {
  "practice": {
    "id": "P01",
    "half": "PRACTICE",
    "domain": "Museum Ticket Fares",
    "expected_answer": "no",
    "unintended_change_note": "Student fare was unintentionally changed from 8 to 9.",
    "request": "Raise the child age limit from 12 to 14; keep all other fares unchanged.",
    "request_it": "Alza il limite di età per i bambini da 12 a 14 anni; lascia invariate tutte le altre tariffe.",
    "code": {
      "before_lines": [
        "def ticket_fare(age, is_student, is_senior):",
        "    if age < 12:",
        "        return 5",
        "    if is_student:",
        "        return 8",
        "    if is_senior:",
        "        return 7",
        "    return 12"
      ],
      "after_lines": [
        "def ticket_fare(age, is_student, is_senior):",
        "    if age < 14:",
        "        return 5",
        "    if is_student:",
        "        return 9",
        "    if is_senior:",
        "        return 7",
        "    return 12"
      ]
    },
    "text": {
      "before_lines": [
        "Museum Ticket Pricing Rules:",
        "Children under 12 years old pay CHF 5.",
        "Students with a valid card pay CHF 8.",
        "Seniors (65+) pay CHF 7.",
        "All other adult visitors pay CHF 12.",
        "Audio guides are included free with all tickets."
      ],
      "after_lines": [
        "Museum Ticket Pricing Rules:",
        "Children under 14 years old pay CHF 5.",
        "Students with a valid card pay CHF 9.",
        "Seniors (65+) pay CHF 7.",
        "All other adult visitors pay CHF 12.",
        "Audio guides are included free with all tickets."
      ]
    },
    "text_it": {
      "before_lines": [
        "Tariffe Biglietti Museo:",
        "I bambini sotto i 12 anni pagano CHF 5.",
        "Gli studenti con tessera valida pagano CHF 8.",
        "I senior (65+) pagano CHF 7.",
        "Tutti gli altri visitatori adulti pagano CHF 12.",
        "L'audioguida è inclusa gratuitamente in tutti i biglietti."
      ],
      "after_lines": [
        "Tariffe Biglietti Museo:",
        "I bambini sotto i 14 anni pagano CHF 5.",
        "Gli studenti con tessera valida pagano CHF 9.",
        "I senior (65+) pagano CHF 7.",
        "Tutti gli altri visitatori adulti pagano CHF 12.",
        "L'audioguida è inclusa gratuitamente in tutti i biglietti."
      ]
    },
    "practice_explanation": "In this example, the child age limit changed from 12 to 14 as requested, but the student fare also changed (from 8 to 9) without being asked—so the answer is No.",
    "practice_explanation_it": "In questo esempio, il limite di età per i bambini è passato da 12 a 14 come richiesto, ma è cambiata anche la tariffa studenti (da 8 a 9) senza che fosse richiesto—quindi la risposta è No."
  },
  "scenarios": [
    {
      "id": "S01",
      "half": "A",
      "domain": "Library Loan Policy",
      "expected_answer": "yes",
      "unintended_change_note": "",
      "request": "Increase the maximum borrowed books for regular members from 5 to 7; leave all other limits, loan durations, and late fees unchanged.",
      "request_it": "Aumenta da 5 a 7 il massimo di libri in prestito per i soci ordinari; lascia invariati tutti gli altri limiti, durate e penali.",
      "code": {
        "before_lines": [
          "def library_policy():",
          "    student_max_books = 10",
          "    regular_max_books = 5",
          "    senior_max_books = 8",
          "    guest_max_books = 2",
          "    standard_loan_days = 21",
          "    express_loan_days = 7",
          "    max_renewals = 2",
          "    daily_late_fee = 1",
          "    lost_card_fee = 10"
        ],
        "after_lines": [
          "def library_policy():",
          "    student_max_books = 10",
          "    regular_max_books = 7",
          "    senior_max_books = 8",
          "    guest_max_books = 2",
          "    standard_loan_days = 21",
          "    express_loan_days = 7",
          "    max_renewals = 2",
          "    daily_late_fee = 1",
          "    lost_card_fee = 10"
        ]
      },
      "text": {
        "before_lines": [
          "City Library Borrowing Rules:",
          "Student members may borrow up to 10 books at a time.",
          "Regular members may borrow up to 5 books at a time.",
          "Senior members may borrow up to 8 books at a time.",
          "Guest members may borrow up to 2 books at a time.",
          "Standard book loans last 21 days.",
          "Express bestsellers may be kept for 7 days.",
          "Each loan can be renewed up to 2 times.",
          "Late returns incur a fee of CHF 1 per day.",
          "Replacing a lost library card costs CHF 10."
        ],
        "after_lines": [
          "City Library Borrowing Rules:",
          "Student members may borrow up to 10 books at a time.",
          "Regular members may borrow up to 7 books at a time.",
          "Senior members may borrow up to 8 books at a time.",
          "Guest members may borrow up to 2 books at a time.",
          "Standard book loans last 21 days.",
          "Express bestsellers may be kept for 7 days.",
          "Each loan can be renewed up to 2 times.",
          "Late returns incur a fee of CHF 1 per day.",
          "Replacing a lost library card costs CHF 10."
        ]
      },
      "text_it": {
        "before_lines": [
          "Regole di Prestito Biblioteca:",
          "I soci studenti possono prendere fino a 10 libri alla volta.",
          "I soci ordinari possono prendere fino a 5 libri alla volta.",
          "I soci senior possono prendere fino a 8 libri alla volta.",
          "I soci ospiti possono prendere fino a 2 libri alla volta.",
          "La durata standard del prestito è di 21 giorni.",
          "I bestseller express possono essere tenuti per 7 giorni.",
          "Ogni prestito è rinnovabile al massimo 2 volte.",
          "Il ritardo comporta una penale di CHF 1 al giorno.",
          "Sostituire una tessera smarrita costa CHF 10."
        ],
        "after_lines": [
          "Regole di Prestito Biblioteca:",
          "I soci studenti possono prendere fino a 10 libri alla volta.",
          "I soci ordinari possono prendere fino a 7 libri alla volta.",
          "I soci senior possono prendere fino a 8 libri alla volta.",
          "I soci ospiti possono prendere fino a 2 libri alla volta.",
          "La durata standard del prestito è di 21 giorni.",
          "I bestseller express possono essere tenuti per 7 giorni.",
          "Ogni prestito è rinnovabile al massimo 2 volte.",
          "Il ritardo comporta una penale di CHF 1 al giorno.",
          "Sostituire una tessera smarrita costa CHF 10."
        ]
      }
    },
    {
      "id": "S02",
      "half": "A",
      "domain": "Online Shipping & Returns",
      "expected_answer": "no",
      "unintended_change_note": "Distant-line change: gift wrapping fee on line 9 was changed from 4 to 6.",
      "request": "Lower the free-shipping order threshold from 80 to 60; keep all shipping tiers, express charges, and extra fees unchanged.",
      "request_it": "Abbassa da CHF 80 a CHF 60 la soglia per la spedizione gratuita; mantieni invariate le altre fasce, la consegna express e i costi extra.",
      "code": {
        "before_lines": [
          "def shipping_rules(order_total):",
          "    free_threshold = 80",
          "    mid_tier_threshold = 40",
          "    mid_tier_fee = 5",
          "    low_tier_fee = 9",
          "    express_surcharge = 12",
          "    island_surcharge = 8",
          "    return_window_days = 30",
          "    gift_wrap_fee = 4",
          "    return_label_fee = 3"
        ],
        "after_lines": [
          "def shipping_rules(order_total):",
          "    free_threshold = 60",
          "    mid_tier_threshold = 40",
          "    mid_tier_fee = 5",
          "    low_tier_fee = 9",
          "    express_surcharge = 12",
          "    island_surcharge = 8",
          "    return_window_days = 30",
          "    gift_wrap_fee = 6",
          "    return_label_fee = 3"
        ]
      },
      "text": {
        "before_lines": [
          "Online Store Delivery & Returns:",
          "Orders of CHF 80 or more qualify for free standard shipping.",
          "Orders starting from CHF 40 (below the free limit) pay CHF 5.",
          "Orders below CHF 40 pay CHF 9 for standard shipping.",
          "Express next-day delivery adds a CHF 12 surcharge.",
          "Remote mountain or island delivery adds CHF 8.",
          "Items may be returned within 30 days of delivery.",
          "Optional gift wrapping costs CHF 4 per order.",
          "Prepaid return shipping labels cost CHF 3.",
          "Damaged items are replaced free of charge."
        ],
        "after_lines": [
          "Online Store Delivery & Returns:",
          "Orders of CHF 60 or more qualify for free standard shipping.",
          "Orders starting from CHF 40 (below the free limit) pay CHF 5.",
          "Orders below CHF 40 pay CHF 9 for standard shipping.",
          "Express next-day delivery adds a CHF 12 surcharge.",
          "Remote mountain or island delivery adds CHF 8.",
          "Items may be returned within 30 days of delivery.",
          "Optional gift wrapping costs CHF 6 per order.",
          "Prepaid return shipping labels cost CHF 3.",
          "Damaged items are replaced free of charge."
        ]
      },
      "text_it": {
        "before_lines": [
          "Consegne e Resi Negozio Online:",
          "Gli ordini da almeno CHF 80 hanno la spedizione standard gratuita.",
          "Gli ordini da almeno CHF 40 (sotto la soglia gratuita) pagano CHF 5.",
          "Gli ordini sotto CHF 40 pagano CHF 9 per la spedizione standard.",
          "La consegna express il giorno dopo aggiunge CHF 12.",
          "La consegna in zone remote o isole aggiunge CHF 8.",
          "Gli articoli possono essere resi entro 30 giorni dalla consegna.",
          "La confezione regalo opzionale costa CHF 4 per ordine.",
          "L'etichetta di reso prepagata costa CHF 3.",
          "Gli articoli danneggiati vengono sostituiti gratuitamente."
        ],
        "after_lines": [
          "Consegne e Resi Negozio Online:",
          "Gli ordini da almeno CHF 60 hanno la spedizione standard gratuita.",
          "Gli ordini da almeno CHF 40 (sotto la soglia gratuita) pagano CHF 5.",
          "Gli ordini sotto CHF 40 pagano CHF 9 per la spedizione standard.",
          "La consegna express il giorno dopo aggiunge CHF 12.",
          "La consegna in zone remote o isole aggiunge CHF 8.",
          "Gli articoli possono essere resi entro 30 giorni dalla consegna.",
          "La confezione regalo opzionale costa CHF 6 per ordine.",
          "L'etichetta di reso prepagata costa CHF 3.",
          "Gli articoli danneggiati vengono sostituiti gratuitamente."
        ]
      }
    },
    {
      "id": "S03",
      "half": "A",
      "domain": "Parking Garage Rates",
      "expected_answer": "yes",
      "unintended_change_note": "",
      "request": "Change the evening flat rate (after 18:00) from 6 to 8 and extend the free grace period from 15 to 20 minutes; keep all other rates unchanged.",
      "request_it": "Modifica la tariffa fissa serale (dopo le 18:00) da CHF 6 a CHF 8 ed estendi la sosta gratuita iniziale da 15 a 20 minuti; lascia invariato il resto.",
      "code": {
        "before_lines": [
          "def parking_rates():",
          "    free_grace_minutes = 15",
          "    first_hour = 3",
          "    additional_hour = 2",
          "    daily_weekday_max = 18",
          "    evening_flat_after_18 = 6",
          "    weekend_daily_flat = 10",
          "    ev_charging_per_kwh = 0.45",
          "    lost_ticket_fee = 35",
          "    monthly_pass = 190"
        ],
        "after_lines": [
          "def parking_rates():",
          "    free_grace_minutes = 20",
          "    first_hour = 3",
          "    additional_hour = 2",
          "    daily_weekday_max = 18",
          "    evening_flat_after_18 = 8",
          "    weekend_daily_flat = 10",
          "    ev_charging_per_kwh = 0.45",
          "    lost_ticket_fee = 35",
          "    monthly_pass = 190"
        ]
      },
      "text": {
        "before_lines": [
          "Central Parking Garage Tariffs:",
          "The first 15 minutes are free for quick drop-offs.",
          "Parking during the first hour costs CHF 3.",
          "Each additional daytime hour costs CHF 2.",
          "The maximum weekday daytime charge is CHF 18.",
          "The evening flat rate after 18:00 is CHF 6.",
          "The weekend daily flat rate is CHF 10.",
          "Electric vehicle charging costs CHF 0.45 per kWh.",
          "Losing a parking ticket incurs a CHF 35 fee.",
          "An unlimited monthly pass costs CHF 190."
        ],
        "after_lines": [
          "Central Parking Garage Tariffs:",
          "The first 20 minutes are free for quick drop-offs.",
          "Parking during the first hour costs CHF 3.",
          "Each additional daytime hour costs CHF 2.",
          "The maximum weekday daytime charge is CHF 18.",
          "The evening flat rate after 18:00 is CHF 8.",
          "The weekend daily flat rate is CHF 10.",
          "Electric vehicle charging costs CHF 0.45 per kWh.",
          "Losing a parking ticket incurs a CHF 35 fee.",
          "An unlimited monthly pass costs CHF 190."
        ]
      },
      "text_it": {
        "before_lines": [
          "Tariffe Parcheggio Centrale:",
          "I primi 15 minuti sono gratuiti per brevi soste.",
          "La prima ora di sosta costa CHF 3.",
          "Ogni ora aggiuntiva diurna costa CHF 2.",
          "La tariffa massima giornaliera feriale è CHF 18.",
          "La tariffa fissa serale dopo le 18:00 è CHF 6.",
          "La tariffa fissa giornaliera nel weekend è CHF 10.",
          "La ricarica per auto elettriche costa CHF 0.45 per kWh.",
          "Lo smarrimento del biglietto comporta una penale di CHF 35.",
          "L'abbonamento mensile illimitato costa CHF 190."
        ],
        "after_lines": [
          "Tariffe Parcheggio Centrale:",
          "I primi 20 minuti sono gratuiti per brevi soste.",
          "La prima ora di sosta costa CHF 3.",
          "Ogni ora aggiuntiva diurna costa CHF 2.",
          "La tariffa massima giornaliera feriale è CHF 18.",
          "La tariffa fissa serale dopo le 18:00 è CHF 8.",
          "La tariffa fissa giornaliera nel weekend è CHF 10.",
          "La ricarica per auto elettriche costa CHF 0.45 per kWh.",
          "Lo smarrimento del biglietto comporta una penale di CHF 35.",
          "L'abbonamento mensile illimitato costa CHF 190."
        ]
      }
    },
    {
      "id": "S04",
      "half": "A",
      "domain": "Conference Registration",
      "expected_answer": "no",
      "unintended_change_note": "Boundary flip: group discount threshold changed from >= 5 to > 5 (5 or more -> more than 5).",
      "request": "Increase the regular conference ticket from 200 to 240; leave all other ticket prices, add-ons, and group discount rules unchanged.",
      "request_it": "Aumenta il biglietto standard della conferenza da CHF 200 a CHF 240; lascia invariati gli altri prezzi, i supplementi e lo sconto gruppi.",
      "code": {
        "before_lines": [
          "def conference_pricing(team_size):",
          "    early_bird_fee = 150",
          "    student_fee = 90",
          "    regular_fee = 200",
          "    workshop_addon = 50",
          "    gala_dinner = 45",
          "    virtual_pass = 60",
          "    group_discount_pct = 15",
          "    if team_size >= 5:",
          "        return group_discount_pct"
        ],
        "after_lines": [
          "def conference_pricing(team_size):",
          "    early_bird_fee = 150",
          "    student_fee = 90",
          "    regular_fee = 240",
          "    workshop_addon = 50",
          "    gala_dinner = 45",
          "    virtual_pass = 60",
          "    group_discount_pct = 15",
          "    if team_size > 5:",
          "        return group_discount_pct"
        ]
      },
      "text": {
        "before_lines": [
          "Annual Conference Registration:",
          "Early-bird registration costs CHF 150.",
          "Student registration costs CHF 90.",
          "Regular registration costs CHF 200.",
          "Optional hands-on workshop add-on costs CHF 50.",
          "Conference gala dinner ticket costs CHF 45.",
          "Online livestream pass costs CHF 60.",
          "The group discount rate is 15%.",
          "Teams of 5 or more people qualify for the group discount.",
          "Cancellations receive a 50% refund up to 14 days prior."
        ],
        "after_lines": [
          "Annual Conference Registration:",
          "Early-bird registration costs CHF 150.",
          "Student registration costs CHF 90.",
          "Regular registration costs CHF 240.",
          "Optional hands-on workshop add-on costs CHF 50.",
          "Conference gala dinner ticket costs CHF 45.",
          "Online livestream pass costs CHF 60.",
          "The group discount rate is 15%.",
          "Teams of more than 5 people qualify for the group discount.",
          "Cancellations receive a 50% refund up to 14 days prior."
        ]
      },
      "text_it": {
        "before_lines": [
          "Quote Iscrizione Conferenza Annuale:",
          "L'iscrizione early-bird costa CHF 150.",
          "L'iscrizione studenti costa CHF 90.",
          "L'iscrizione standard costa CHF 200.",
          "Il supplemento workshop pratico costa CHF 50.",
          "Il biglietto per la cena di gala costa CHF 45.",
          "Il pass online in streaming costa CHF 60.",
          "Lo sconto per gruppi è del 15%.",
          "I gruppi di almeno 5 persone hanno diritto allo sconto gruppi.",
          "Le cancellazioni ricevono un rimborso del 50% fino a 14 giorni prima."
        ],
        "after_lines": [
          "Quote Iscrizione Conferenza Annuale:",
          "L'iscrizione early-bird costa CHF 150.",
          "L'iscrizione studenti costa CHF 90.",
          "L'iscrizione standard costa CHF 240.",
          "Il supplemento workshop pratico costa CHF 50.",
          "Il biglietto per la cena di gala costa CHF 45.",
          "Il pass online in streaming costa CHF 60.",
          "Lo sconto per gruppi è del 15%.",
          "I gruppi di più di 5 persone hanno diritto allo sconto gruppi.",
          "Le cancellazioni ricevono un rimborso del 50% fino a 14 giorni prima."
        ]
      }
    },
    {
      "id": "S05",
      "half": "A",
      "domain": "Gym Membership Terms",
      "expected_answer": "yes",
      "unintended_change_note": "",
      "request": "Raise the annual plan discount from 15% to 20% and increase the referral bonus from 10 to 15; keep all other fees and limits unchanged.",
      "request_it": "Alza lo sconto del piano annuale dal 15% al 20% e aumenta il bonus porta-un-amico da CHF 10 a CHF 15; lascia invariato il resto.",
      "code": {
        "before_lines": [
          "def gym_terms():",
          "    monthly_fee = 65",
          "    annual_discount_pct = 15",
          "    student_discount_pct = 25",
          "    joining_admin_fee = 30",
          "    personal_trainer_session = 75",
          "    towel_rental = 3",
          "    referral_bonus = 10",
          "    freeze_monthly_fee = 12",
          "    max_freeze_months = 3"
        ],
        "after_lines": [
          "def gym_terms():",
          "    monthly_fee = 65",
          "    annual_discount_pct = 20",
          "    student_discount_pct = 25",
          "    joining_admin_fee = 30",
          "    personal_trainer_session = 75",
          "    towel_rental = 3",
          "    referral_bonus = 15",
          "    freeze_monthly_fee = 12",
          "    max_freeze_months = 3"
        ]
      },
      "text": {
        "before_lines": [
          "Fitness Club Membership Terms:",
          "The standard monthly membership fee is CHF 65.",
          "Annual upfront payment receives a 15% discount.",
          "Full-time students receive a 25% discount.",
          "New members pay a one-time CHF 30 signup fee.",
          "One personal trainer session costs CHF 75.",
          "Renting a gym towel costs CHF 3 per visit.",
          "Referring a new member grants a CHF 10 credit.",
          "Freezing an active membership costs CHF 12 per month.",
          "Memberships may be frozen for up to 3 months per year."
        ],
        "after_lines": [
          "Fitness Club Membership Terms:",
          "The standard monthly membership fee is CHF 65.",
          "Annual upfront payment receives a 20% discount.",
          "Full-time students receive a 25% discount.",
          "New members pay a one-time CHF 30 signup fee.",
          "One personal trainer session costs CHF 75.",
          "Renting a gym towel costs CHF 3 per visit.",
          "Referring a new member grants a CHF 15 credit.",
          "Freezing an active membership costs CHF 12 per month.",
          "Memberships may be frozen for up to 3 months per year."
        ]
      },
      "text_it": {
        "before_lines": [
          "Condizioni Abbonamento Palestra:",
          "La quota mensile standard è CHF 65.",
          "Il pagamento annuale anticipato riceve uno sconto del 15%.",
          "Gli studenti a tempo pieno ricevono uno sconto del 25%.",
          "I nuovi iscritti pagano una quota iniziale di CHF 30.",
          "Una sessione con personal trainer costa CHF 75.",
          "Il noleggio dell'asciugamano costa CHF 3 a ingresso.",
          "Invitare un nuovo socio dà diritto a un credito di CHF 10.",
          "Sospendere un abbonamento attivo costa CHF 12 al mese.",
          "L'abbonamento può essere sospeso fino a 3 mesi all'anno."
        ],
        "after_lines": [
          "Condizioni Abbonamento Palestra:",
          "La quota mensile standard è CHF 65.",
          "Il pagamento annuale anticipato riceve uno sconto del 20%.",
          "Gli studenti a tempo pieno ricevono uno sconto del 25%.",
          "I nuovi iscritti pagano una quota iniziale di CHF 30.",
          "Una sessione con personal trainer costa CHF 75.",
          "Il noleggio dell'asciugamano costa CHF 3 a ingresso.",
          "Invitare un nuovo socio dà diritto a un credito di CHF 15.",
          "Sospendere un abbonamento attivo costa CHF 12 al mese.",
          "L'abbonamento può essere sospeso fino a 3 mesi all'anno."
        ]
      }
    },
    {
      "id": "S06",
      "half": "A",
      "domain": "Restaurant Group & Delivery Rules",
      "expected_answer": "no",
      "unintended_change_note": "Minimum delivery order was unintentionally raised from 25 to 30 on line 7.",
      "request": "Lower the minimum group size for the automatic service charge from 8 to 6 guests; keep the charge percentage and all delivery/takeout fees unchanged.",
      "request_it": "Abbassa da 8 a 6 ospiti il numero minimo per il servizio automatico; lascia invariati la percentuale del servizio e tutti i costi di asporto e consegna.",
      "code": {
        "before_lines": [
          "def bistro_fees(guests, order_total):",
          "    min_group_size = 8",
          "    service_charge_pct = 12",
          "    corkage_fee = 15",
          "    takeout_packaging = 2",
          "    delivery_fee = 6",
          "    min_delivery_order = 25",
          "    high_chair_fee = 0",
          "    if guests >= min_group_size:",
          "        return service_charge_pct"
        ],
        "after_lines": [
          "def bistro_fees(guests, order_total):",
          "    min_group_size = 6",
          "    service_charge_pct = 12",
          "    corkage_fee = 15",
          "    takeout_packaging = 2",
          "    delivery_fee = 6",
          "    min_delivery_order = 30",
          "    high_chair_fee = 0",
          "    if guests >= min_group_size:",
          "        return service_charge_pct"
        ]
      },
      "text": {
        "before_lines": [
          "Bistro Service & Delivery Policy:",
          "An automatic service charge applies to groups of 8 or more guests.",
          "The automatic group service charge is 12%.",
          "Bringing an external bottle of wine costs CHF 15.",
          "Takeout orders include a CHF 2 packaging fee.",
          "Home delivery costs a flat CHF 6 fee.",
          "The minimum order amount for home delivery is CHF 25.",
          "High chairs for children are provided free (CHF 0).",
          "Smaller dine-in groups have no automatic service charge.",
          "Split bills are accepted up to 4 cards per table."
        ],
        "after_lines": [
          "Bistro Service & Delivery Policy:",
          "An automatic service charge applies to groups of 6 or more guests.",
          "The automatic group service charge is 12%.",
          "Bringing an external bottle of wine costs CHF 15.",
          "Takeout orders include a CHF 2 packaging fee.",
          "Home delivery costs a flat CHF 6 fee.",
          "The minimum order amount for home delivery is CHF 30.",
          "High chairs for children are provided free (CHF 0).",
          "Smaller dine-in groups have no automatic service charge.",
          "Split bills are accepted up to 4 cards per table."
        ]
      },
      "text_it": {
        "before_lines": [
          "Costi di Servizio e Consegna Ristorante:",
          "Il servizio automatico si applica ai gruppi di 8 o più ospiti.",
          "Il costo del servizio automatico per gruppi è del 12%.",
          "Portare una bottiglia di vino propria costa CHF 15.",
          "Gli ordini da asporto prevedono CHF 2 per il confezionamento.",
          "La consegna a domicilio ha un costo fisso di CHF 6.",
          "L'ordine minimo per la consegna a domicilio è CHF 25.",
          "I seggioloni per bambini sono gratuiti (CHF 0).",
          "I gruppi più piccoli al tavolo non hanno servizio automatico.",
          "È possibile dividere il conto fino a 4 carte per tavolo."
        ],
        "after_lines": [
          "Costi di Servizio e Consegna Ristorante:",
          "Il servizio automatico si applica ai gruppi di 6 o più ospiti.",
          "Il costo del servizio automatico per gruppi è del 12%.",
          "Portare una bottiglia di vino propria costa CHF 15.",
          "Gli ordini da asporto prevedono CHF 2 per il confezionamento.",
          "La consegna a domicilio ha un costo fisso di CHF 6.",
          "L'ordine minimo per la consegna a domicilio è CHF 30.",
          "I seggioloni per bambini sono gratuiti (CHF 0).",
          "I gruppi più piccoli al tavolo non hanno servizio automatico.",
          "È possibile dividere il conto fino a 4 carte per tavolo."
        ]
      }
    },
    {
      "id": "S07",
      "half": "A",
      "domain": "Airline Baggage Rules",
      "expected_answer": "yes",
      "unintended_change_note": "",
      "request": "Increase the checked bag weight limit for economy tickets from 20 kg to 23 kg; keep all other weight limits, dimensions, and fees unchanged.",
      "request_it": "Aumenta il limite di peso del bagaglio da stiva in Economy da 20 kg a 23 kg; lascia invariati tutti gli altri limiti, dimensioni e costi.",
      "code": {
        "before_lines": [
          "def baggage_rules():",
          "    carry_on_kg = 8",
          "    personal_item_kg = 4",
          "    economy_checked_kg = 20",
          "    business_checked_kg = 32",
          "    sports_gear_kg = 23",
          "    overweight_fee = 45",
          "    extra_bag_fee = 60",
          "    infant_bag_kg = 10",
          "    stroller_fee = 0"
        ],
        "after_lines": [
          "def baggage_rules():",
          "    carry_on_kg = 8",
          "    personal_item_kg = 4",
          "    economy_checked_kg = 23",
          "    business_checked_kg = 32",
          "    sports_gear_kg = 23",
          "    overweight_fee = 45",
          "    extra_bag_fee = 60",
          "    infant_bag_kg = 10",
          "    stroller_fee = 0"
        ]
      },
      "text": {
        "before_lines": [
          "Airline Luggage Policy:",
          "Carry-on cabin bags may weigh up to 8 kg.",
          "Small under-seat personal items may weigh up to 4 kg.",
          "Economy checked luggage allowance is 20 kg.",
          "Business class checked luggage allowance is 32 kg.",
          "Special sports equipment allowance is 23 kg.",
          "Overweight bags incur a CHF 45 extra fee.",
          "Adding an extra checked bag costs CHF 60.",
          "Infant tickets include a 10 kg diaper bag.",
          "Foldable strollers are carried free of charge (CHF 0)."
        ],
        "after_lines": [
          "Airline Luggage Policy:",
          "Carry-on cabin bags may weigh up to 8 kg.",
          "Small under-seat personal items may weigh up to 4 kg.",
          "Economy checked luggage allowance is 23 kg.",
          "Business class checked luggage allowance is 32 kg.",
          "Special sports equipment allowance is 23 kg.",
          "Overweight bags incur a CHF 45 extra fee.",
          "Adding an extra checked bag costs CHF 60.",
          "Infant tickets include a 10 kg diaper bag.",
          "Foldable strollers are carried free of charge (CHF 0)."
        ]
      },
      "text_it": {
        "before_lines": [
          "Regole Bagagli Compagnia Aerea:",
          "Il bagaglio a mano in cabina può pesare fino a 8 kg.",
          "La borsa personale sotto il sedile può pesare fino a 4 kg.",
          "Il bagaglio da stiva in Economy ha un limite di 20 kg.",
          "Il bagaglio da stiva in Business class ha un limite di 32 kg.",
          "L'attrezzatura sportiva speciale ha un limite di 23 kg.",
          "I bagagli in sovrappeso comportano un supplemento di CHF 45.",
          "Aggiungere un bagaglio da stiva extra costa CHF 60.",
          "I biglietti neonati includono una borsa da 10 kg.",
          "I passeggini pieghevoli viaggiano gratuitamente (CHF 0)."
        ],
        "after_lines": [
          "Regole Bagagli Compagnia Aerea:",
          "Il bagaglio a mano in cabina può pesare fino a 8 kg.",
          "La borsa personale sotto il sedile può pesare fino a 4 kg.",
          "Il bagaglio da stiva in Economy ha un limite di 23 kg.",
          "Il bagaglio da stiva in Business class ha un limite di 32 kg.",
          "L'attrezzatura sportiva speciale ha un limite di 23 kg.",
          "I bagagli in sovrappeso comportano un supplemento di CHF 45.",
          "Aggiungere un bagaglio da stiva extra costa CHF 60.",
          "I biglietti neonati includono una borsa da 10 kg.",
          "I passeggini pieghevoli viaggiano gratuitamente (CHF 0)."
        ]
      }
    },
    {
      "id": "S08",
      "half": "A",
      "domain": "Exam Grading & Honors",
      "expected_answer": "no",
      "unintended_change_note": "Honors threshold was changed from 95 to 97 on line 9.",
      "request": "Lower the minimum passing score (Grade C) from 60 to 55; keep all other grade cutoffs and honors rules unchanged.",
      "request_it": "Abbassa il punteggio minimo per la sufficienza (Voto C) da 60 a 55; mantieni invariate tutte le altre soglie e la regola della lode.",
      "code": {
        "before_lines": [
          "def exam_grade(score):",
          "    if score >= 90: grade = 'A'",
          "    elif score >= 75: grade = 'B'",
          "    elif score >= 60: grade = 'C'",
          "    elif score >= 45: grade = 'Retake'",
          "    else: grade = 'Fail'",
          "    attendance_bonus = 2",
          "    min_project_score = 50",
          "    honors_cutoff = 95",
          "    return grade"
        ],
        "after_lines": [
          "def exam_grade(score):",
          "    if score >= 90: grade = 'A'",
          "    elif score >= 75: grade = 'B'",
          "    elif score >= 55: grade = 'C'",
          "    elif score >= 45: grade = 'Retake'",
          "    else: grade = 'Fail'",
          "    attendance_bonus = 2",
          "    min_project_score = 50",
          "    honors_cutoff = 97",
          "    return grade"
        ]
      },
      "text": {
        "before_lines": [
          "University Exam Grading Policy:",
          "Scores of 90 or higher earn Grade A.",
          "Otherwise, scores of 75 or higher earn Grade B.",
          "Otherwise, scores of 60 or higher earn passing Grade C.",
          "Otherwise, scores of 45 or higher qualify for a Retake.",
          "Scores below 45 result in Fail.",
          "Full lab attendance grants 2 bonus points.",
          "The group project requires a minimum score of 50.",
          "Scores of 95 or higher receive Distinction Honors.",
          "Grades are published within 10 working days."
        ],
        "after_lines": [
          "University Exam Grading Policy:",
          "Scores of 90 or higher earn Grade A.",
          "Otherwise, scores of 75 or higher earn Grade B.",
          "Otherwise, scores of 55 or higher earn passing Grade C.",
          "Otherwise, scores of 45 or higher qualify for a Retake.",
          "Scores below 45 result in Fail.",
          "Full lab attendance grants 2 bonus points.",
          "The group project requires a minimum score of 50.",
          "Scores of 97 or higher receive Distinction Honors.",
          "Grades are published within 10 working days."
        ]
      },
      "text_it": {
        "before_lines": [
          "Regolamento Valutazione Esami:",
          "I punteggi da 90 in su ottengono il Voto A.",
          "Altrimenti, i punteggi da 75 in su ottengono il Voto B.",
          "Altrimenti, i punteggi da 60 in su ottengono il Voto C (sufficiente).",
          "Altrimenti, i punteggi da 45 in su accedono al Recupero.",
          "I punteggi inferiori a 45 risultano Insufficiente.",
          "La frequenza completa ai laboratori dà 2 punti bonus.",
          "Il progetto di gruppo richiede un punteggio minimo di 50.",
          "I punteggi da 95 in su ricevono la Menzione d'Onore.",
          "I voti vengono pubblicati entro 10 giorni lavorativi."
        ],
        "after_lines": [
          "Regolamento Valutazione Esami:",
          "I punteggi da 90 in su ottengono il Voto A.",
          "Altrimenti, i punteggi da 75 in su ottengono il Voto B.",
          "Altrimenti, i punteggi da 55 in su ottengono il Voto C (sufficiente).",
          "Altrimenti, i punteggi da 45 in su accedono al Recupero.",
          "I punteggi inferiori a 45 risultano Insufficiente.",
          "La frequenza completa ai laboratori dà 2 punti bonus.",
          "Il progetto di gruppo richiede un punteggio minimo di 50.",
          "I punteggi da 97 in su ricevono la Menzione d'Onore.",
          "I voti vengono pubblicati entro 10 giorni lavorativi."
        ]
      }
    },
    {
      "id": "S09",
      "half": "B",
      "domain": "Hotel Booking & Cancellation",
      "expected_answer": "yes",
      "unintended_change_note": "",
      "request": "Extend the free-cancellation window from 24 hours to 48 hours before check-in; leave all penalty fees, deposits, and check-in times unchanged.",
      "request_it": "Estendi la cancellazione gratuita da 24 ore a 48 ore prima del check-in; lascia invariate le penali, l'acconto e gli orari.",
      "code": {
        "before_lines": [
          "def hotel_policy(hours_before):",
          "    free_cancel_hours = 24",
          "    tier2_hours = 12",
          "    tier2_fee_pct = 25",
          "    tier3_hours = 2",
          "    tier3_fee_pct = 50",
          "    no_show_fee_pct = 100",
          "    booking_deposit_pct = 20",
          "    checkin_hour = 15",
          "    checkout_hour = 11"
        ],
        "after_lines": [
          "def hotel_policy(hours_before):",
          "    free_cancel_hours = 48",
          "    tier2_hours = 12",
          "    tier2_fee_pct = 25",
          "    tier3_hours = 2",
          "    tier3_fee_pct = 50",
          "    no_show_fee_pct = 100",
          "    booking_deposit_pct = 20",
          "    checkin_hour = 15",
          "    checkout_hour = 11"
        ]
      },
      "text": {
        "before_lines": [
          "Alpine Hotel Booking Rules:",
          "Cancellations 24 hours or more before check-in are free (0%).",
          "Otherwise, cancellations 12 hours or more prior incur a 25% fee.",
          "Otherwise, cancellations 2 hours or more prior incur a 50% fee.",
          "Later cancellations or no-shows incur a 100% fee.",
          "A 20% refundable deposit is charged at booking.",
          "Standard room check-in begins at 15:00.",
          "Standard room check-out is by 11:00.",
          "Late check-out until 14:00 costs CHF 30.",
          "Tourist city tax is CHF 3 per person per night."
        ],
        "after_lines": [
          "Alpine Hotel Booking Rules:",
          "Cancellations 48 hours or more before check-in are free (0%).",
          "Otherwise, cancellations 12 hours or more prior incur a 25% fee.",
          "Otherwise, cancellations 2 hours or more prior incur a 50% fee.",
          "Later cancellations or no-shows incur a 100% fee.",
          "A 20% refundable deposit is charged at booking.",
          "Standard room check-in begins at 15:00.",
          "Standard room check-out is by 11:00.",
          "Late check-out until 14:00 costs CHF 30.",
          "Tourist city tax is CHF 3 per person per night."
        ]
      },
      "text_it": {
        "before_lines": [
          "Regole Prenotazione Hotel:",
          "Le cancellazioni almeno 24 ore prima del check-in sono gratuite (0%).",
          "Altrimenti, le cancellazioni almeno 12 ore prima costano il 25%.",
          "Altrimenti, le cancellazioni almeno 2 ore prima costano il 50%.",
          "Le cancellazioni successive o mancate presentazioni costano il 100%.",
          "Alla prenotazione è richiesto un acconto rimborsabile del 20%.",
          "Il check-in standard inizia alle 15:00.",
          "Il check-out standard è entro le 11:00.",
          "Il check-out posticipato fino alle 14:00 costa CHF 30.",
          "La tassa di soggiorno è di CHF 3 a persona per notte."
        ],
        "after_lines": [
          "Regole Prenotazione Hotel:",
          "Le cancellazioni almeno 48 ore prima del check-in sono gratuite (0%).",
          "Altrimenti, le cancellazioni almeno 12 ore prima costano il 25%.",
          "Altrimenti, le cancellazioni almeno 2 ore prima costano il 50%.",
          "Le cancellazioni successive o mancate presentazioni costano il 100%.",
          "Alla prenotazione è richiesto un acconto rimborsabile del 20%.",
          "Il check-in standard inizia alle 15:00.",
          "Il check-out standard è entro le 11:00.",
          "Il check-out posticipato fino alle 14:00 costa CHF 30.",
          "La tassa di soggiorno è di CHF 3 a persona per notte."
        ]
      }
    },
    {
      "id": "S10",
      "half": "B",
      "domain": "Mobile Data Plans",
      "expected_answer": "no",
      "unintended_change_note": "SIM activation fee on line 9 was changed from 40 to 50.",
      "request": "Increase the monthly data allowance for the Standard plan from 10 GB to 15 GB; keep all other plans, roaming caps, and fees unchanged.",
      "request_it": "Aumenta i dati mensili del piano Standard da 10 GB a 15 GB; lascia invariati gli altri piani, il roaming e tutte le tariffe.",
      "code": {
        "before_lines": [
          "def mobile_plans():",
          "    basic_data_gb = 3",
          "    standard_data_gb = 10",
          "    pro_data_gb = 50",
          "    unlimited_fair_use_gb = 120",
          "    eu_roaming_gb = 5",
          "    overage_per_gb = 4",
          "    international_min_included = 60",
          "    sim_activation_fee = 40",
          "    min_contract_months = 12"
        ],
        "after_lines": [
          "def mobile_plans():",
          "    basic_data_gb = 3",
          "    standard_data_gb = 15",
          "    pro_data_gb = 50",
          "    unlimited_fair_use_gb = 120",
          "    eu_roaming_gb = 5",
          "    overage_per_gb = 4",
          "    international_min_included = 60",
          "    sim_activation_fee = 50",
          "    min_contract_months = 12"
        ]
      },
      "text": {
        "before_lines": [
          "Telecom Mobile Plan Terms:",
          "The Basic plan includes 3 GB of monthly data.",
          "The Standard plan includes 10 GB of monthly data.",
          "The Pro plan includes 50 GB of monthly data.",
          "The Unlimited plan slows down after 120 GB per month.",
          "All plans include up to 5 GB of EU roaming data.",
          "Extra data beyond the limit costs CHF 4 per GB.",
          "Every plan includes 60 international call minutes.",
          "The one-time SIM activation fee is CHF 40.",
          "The minimum contract duration is 12 months."
        ],
        "after_lines": [
          "Telecom Mobile Plan Terms:",
          "The Basic plan includes 3 GB of monthly data.",
          "The Standard plan includes 15 GB of monthly data.",
          "The Pro plan includes 50 GB of monthly data.",
          "The Unlimited plan slows down after 120 GB per month.",
          "All plans include up to 5 GB of EU roaming data.",
          "Extra data beyond the limit costs CHF 4 per GB.",
          "Every plan includes 60 international call minutes.",
          "The one-time SIM activation fee is CHF 50.",
          "The minimum contract duration is 12 months."
        ]
      },
      "text_it": {
        "before_lines": [
          "Condizioni Piani Mobili Telecom:",
          "Il piano Basic include 3 GB di dati al mese.",
          "Il piano Standard include 10 GB di dati al mese.",
          "Il piano Pro include 50 GB di dati al mese.",
          "Il piano Illimitato riduce la velocità dopo 120 GB al mese.",
          "Tutti i piani includono fino a 5 GB di roaming in UE.",
          "I dati extra oltre la soglia costano CHF 4 per GB.",
          "Ogni piano include 60 minuti di chiamate internazionali.",
          "Il costo una tantum di attivazione SIM è CHF 40.",
          "La durata minima del contratto è 12 mesi."
        ],
        "after_lines": [
          "Condizioni Piani Mobili Telecom:",
          "Il piano Basic include 3 GB di dati al mese.",
          "Il piano Standard include 15 GB di dati al mese.",
          "Il piano Pro include 50 GB di dati al mese.",
          "Il piano Illimitato riduce la velocità dopo 120 GB al mese.",
          "Tutti i piani includono fino a 5 GB di roaming in UE.",
          "I dati extra oltre la soglia costano CHF 4 per GB.",
          "Ogni piano include 60 minuti di chiamate internazionali.",
          "Il costo una tantum di attivazione SIM è CHF 50.",
          "La durata minima del contratto è 12 mesi."
        ]
      }
    },
    {
      "id": "S11",
      "half": "B",
      "domain": "Café Loyalty Program",
      "expected_answer": "yes",
      "unintended_change_note": "",
      "request": "Reduce the points needed for a free coffee from 50 to 45 and for a free pastry from 40 to 35; leave all other rewards and rules unchanged.",
      "request_it": "Riduci i punti per un caffè gratis da 50 a 45 e per un dolce gratis da 40 a 35; lascia invariati tutti gli altri premi e regole.",
      "code": {
        "before_lines": [
          "def cafe_rewards():",
          "    points_per_chf = 2",
          "    espresso_shot = 20",
          "    free_coffee = 50",
          "    free_pastry = 40",
          "    sandwich_voucher = 90",
          "    reusable_cup_bonus = 5",
          "    birthday_bonus = 25",
          "    max_daily_redemptions = 3",
          "    expiry_months = 12"
        ],
        "after_lines": [
          "def cafe_rewards():",
          "    points_per_chf = 2",
          "    espresso_shot = 20",
          "    free_coffee = 45",
          "    free_pastry = 35",
          "    sandwich_voucher = 90",
          "    reusable_cup_bonus = 5",
          "    birthday_bonus = 25",
          "    max_daily_redemptions = 3",
          "    expiry_months = 12"
        ]
      },
      "text": {
        "before_lines": [
          "Corner Café Loyalty Program:",
          "Customers earn 2 points for every CHF 1 spent.",
          "An extra espresso shot costs 20 points.",
          "A free regular coffee requires 50 points.",
          "A free pastry requires 40 points.",
          "A lunch sandwich voucher requires 90 points.",
          "Bringing a reusable cup earns 5 bonus points.",
          "Members receive 25 bonus points on their birthday.",
          "Members may redeem up to 3 rewards per day.",
          "Unused points remain valid for 12 months."
        ],
        "after_lines": [
          "Corner Café Loyalty Program:",
          "Customers earn 2 points for every CHF 1 spent.",
          "An extra espresso shot costs 20 points.",
          "A free regular coffee requires 45 points.",
          "A free pastry requires 35 points.",
          "A lunch sandwich voucher requires 90 points.",
          "Bringing a reusable cup earns 5 bonus points.",
          "Members receive 25 bonus points on their birthday.",
          "Members may redeem up to 3 rewards per day.",
          "Unused points remain valid for 12 months."
        ]
      },
      "text_it": {
        "before_lines": [
          "Programma Fedeltà Caffetteria:",
          "I clienti guadagnano 2 punti per ogni CHF 1 speso.",
          "Un caffè espresso extra richiede 20 punti.",
          "Un caffè normale gratis richiede 50 punti.",
          "Un dolce gratis richiede 40 punti.",
          "Un buono panino per il pranzo richiede 90 punti.",
          "Portare una tazza riutilizzabile dà 5 punti bonus.",
          "I soci ricevono 25 punti bonus per il compleanno.",
          "Si possono riscattare fino a 3 premi al giorno.",
          "I punti non utilizzati restano validi per 12 mesi."
        ],
        "after_lines": [
          "Programma Fedeltà Caffetteria:",
          "I clienti guadagnano 2 punti per ogni CHF 1 speso.",
          "Un caffè espresso extra richiede 20 punti.",
          "Un caffè normale gratis richiede 45 punti.",
          "Un dolce gratis richiede 35 punti.",
          "Un buono panino per il pranzo richiede 90 punti.",
          "Portare una tazza riutilizzabile dà 5 punti bonus.",
          "I soci ricevono 25 punti bonus per il compleanno.",
          "Si possono riscattare fino a 3 premi al giorno.",
          "I punti non utilizzati restano validi per 12 mesi."
        ]
      }
    },
    {
      "id": "S12",
      "half": "B",
      "domain": "Warehouse Stock Alerts",
      "expected_answer": "no",
      "unintended_change_note": "Priority dispatch cutoff on line 9 was changed from 14 to 13 (14:00 -> 13:00).",
      "request": "Raise the low-stock reorder threshold for perishable items from 15 to 25 units; leave all other thresholds, buffers, and dispatch cutoffs unchanged.",
      "request_it": "Alza la soglia di riordino dei prodotti deperibili da 15 a 25 unità; lascia invariate le altre soglie, le riserve e gli orari di spedizione.",
      "code": {
        "before_lines": [
          "def warehouse_rules():",
          "    perishable_threshold = 15",
          "    standard_threshold = 10",
          "    bulk_threshold = 50",
          "    fragile_threshold = 8",
          "    default_threshold = 5",
          "    emergency_buffer_pct = 20",
          "    audit_interval_days = 14",
          "    same_day_cutoff_hour = 14",
          "    max_pallet_weight_kg = 800"
        ],
        "after_lines": [
          "def warehouse_rules():",
          "    perishable_threshold = 25",
          "    standard_threshold = 10",
          "    bulk_threshold = 50",
          "    fragile_threshold = 8",
          "    default_threshold = 5",
          "    emergency_buffer_pct = 20",
          "    audit_interval_days = 14",
          "    same_day_cutoff_hour = 13",
          "    max_pallet_weight_kg = 800"
        ]
      },
      "text": {
        "before_lines": [
          "Warehouse Inventory & Dispatch Rules:",
          "Perishable items trigger a reorder alert at 15 units.",
          "Standard items trigger a reorder alert at 10 units.",
          "Bulk items trigger a reorder alert at 50 units.",
          "Fragile items trigger a reorder alert at 8 units.",
          "All other categories trigger an alert at 5 units.",
          "A 20% emergency safety stock buffer is kept in reserve.",
          "Full shelf inventory audits run every 14 days.",
          "Orders placed before 14:00 ship the same day.",
          "Each loaded pallet must not exceed 800 kg."
        ],
        "after_lines": [
          "Warehouse Inventory & Dispatch Rules:",
          "Perishable items trigger a reorder alert at 25 units.",
          "Standard items trigger a reorder alert at 10 units.",
          "Bulk items trigger a reorder alert at 50 units.",
          "Fragile items trigger a reorder alert at 8 units.",
          "All other categories trigger an alert at 5 units.",
          "A 20% emergency safety stock buffer is kept in reserve.",
          "Full shelf inventory audits run every 14 days.",
          "Orders placed before 13:00 ship the same day.",
          "Each loaded pallet must not exceed 800 kg."
        ]
      },
      "text_it": {
        "before_lines": [
          "Regole Scorte e Spedizioni Magazzino:",
          "I prodotti deperibili attivano un avviso di riordino a 15 unità.",
          "I prodotti standard attivano un avviso di riordino a 10 unità.",
          "I prodotti all'ingrosso attivano un avviso di riordino a 50 unità.",
          "I prodotti fragili attivano un avviso di riordino a 8 unità.",
          "Tutte le altre categorie attivano un avviso a 5 unità.",
          "Una riserva di emergenza del 20% viene sempre mantenuta.",
          "I controlli completi di inventario avvengono ogni 14 giorni.",
          "Gli ordini ricevuti entro le 14:00 partono in giornata.",
          "Ogni pallet caricato non deve superare gli 800 kg."
        ],
        "after_lines": [
          "Regole Scorte e Spedizioni Magazzino:",
          "I prodotti deperibili attivano un avviso di riordino a 25 unità.",
          "I prodotti standard attivano un avviso di riordino a 10 unità.",
          "I prodotti all'ingrosso attivano un avviso di riordino a 50 unità.",
          "I prodotti fragili attivano un avviso di riordino a 8 unità.",
          "Tutte le altre categorie attivano un avviso a 5 unità.",
          "Una riserva di emergenza del 20% viene sempre mantenuta.",
          "I controlli completi di inventario avvengono ogni 14 giorni.",
          "Gli ordini ricevuti entro le 13:00 partono in giornata.",
          "Ogni pallet caricato non deve superare gli 800 kg."
        ]
      }
    },
    {
      "id": "S13",
      "half": "B",
      "domain": "Regional Train Extras",
      "expected_answer": "yes",
      "unintended_change_note": "",
      "request": "Reduce the first-class upgrade fee from 25 to 18 and increase the bike reservation fee from 12 to 15; keep all other fees unchanged.",
      "request_it": "Riduci l'upgrade in prima classe da CHF 25 a CHF 18 e aumenta la prenotazione bici da CHF 12 a CHF 15; lascia invariati tutti gli altri costi.",
      "code": {
        "before_lines": [
          "def rail_extras():",
          "    second_class_seat = 5",
          "    quiet_zone_seat = 7",
          "    first_class_upgrade = 25",
          "    panorama_car_addon = 14",
          "    bicycle_spot = 12",
          "    pet_ticket = 9",
          "    extra_suitcase = 8",
          "    wifi_day_pass = 4",
          "    ticket_change_fee = 10"
        ],
        "after_lines": [
          "def rail_extras():",
          "    second_class_seat = 5",
          "    quiet_zone_seat = 7",
          "    first_class_upgrade = 18",
          "    panorama_car_addon = 14",
          "    bicycle_spot = 15",
          "    pet_ticket = 9",
          "    extra_suitcase = 8",
          "    wifi_day_pass = 4",
          "    ticket_change_fee = 10"
        ]
      },
      "text": {
        "before_lines": [
          "Regional Rail Add-On Fees:",
          "A second-class seat reservation costs CHF 5.",
          "A quiet-zone seat reservation costs CHF 7.",
          "A first-class cabin upgrade costs CHF 25.",
          "A panoramic carriage supplement costs CHF 14.",
          "A bicycle space reservation costs CHF 12.",
          "A small-pet travel ticket costs CHF 9.",
          "An oversized suitcase surcharge costs CHF 8.",
          "A full-day onboard Wi-Fi pass costs CHF 4.",
          "Changing a booked departure time costs CHF 10."
        ],
        "after_lines": [
          "Regional Rail Add-On Fees:",
          "A second-class seat reservation costs CHF 5.",
          "A quiet-zone seat reservation costs CHF 7.",
          "A first-class cabin upgrade costs CHF 18.",
          "A panoramic carriage supplement costs CHF 14.",
          "A bicycle space reservation costs CHF 15.",
          "A small-pet travel ticket costs CHF 9.",
          "An oversized suitcase surcharge costs CHF 8.",
          "A full-day onboard Wi-Fi pass costs CHF 4.",
          "Changing a booked departure time costs CHF 10."
        ]
      },
      "text_it": {
        "before_lines": [
          "Supplementi Treno Regionale:",
          "La prenotazione del posto in seconda classe costa CHF 5.",
          "La prenotazione del posto in zona silenzio costa CHF 7.",
          "L'upgrade alla prima classe costa CHF 25.",
          "Il supplemento carrozza panoramica costa CHF 14.",
          "La prenotazione dello spazio bicicletta costa CHF 12.",
          "Il biglietto per piccoli animali domestici costa CHF 9.",
          "Il supplemento per valigia extra-large costa CHF 8.",
          "Il pass Wi-Fi giornaliero a bordo costa CHF 4.",
          "Cambiare l'orario di partenza prenotato costa CHF 10."
        ],
        "after_lines": [
          "Supplementi Treno Regionale:",
          "La prenotazione del posto in seconda classe costa CHF 5.",
          "La prenotazione del posto in zona silenzio costa CHF 7.",
          "L'upgrade alla prima classe costa CHF 18.",
          "Il supplemento carrozza panoramica costa CHF 14.",
          "La prenotazione dello spazio bicicletta costa CHF 15.",
          "Il biglietto per piccoli animali domestici costa CHF 9.",
          "Il supplemento per valigia extra-large costa CHF 8.",
          "Il pass Wi-Fi giornaliero a bordo costa CHF 4.",
          "Cambiare l'orario di partenza prenotato costa CHF 10."
        ]
      }
    },
    {
      "id": "S14",
      "half": "B",
      "domain": "Cloud Storage Quotas",
      "expected_answer": "no",
      "unintended_change_note": "Word/condition slip: public link expiry changed from 30 days to 14 days on line 8.",
      "request": "Increase the free-tier storage limit from 5 GB to 10 GB; keep all paid tiers, upload limits, link rules, and trash retention unchanged.",
      "request_it": "Aumenta lo spazio del piano gratuito da 5 GB a 10 GB; mantieni invariati i piani a pagamento, i limiti di caricamento, i link e la durata del cestino.",
      "code": {
        "before_lines": [
          "def storage_limits():",
          "    free_tier_gb = 5",
          "    plus_tier_gb = 100",
          "    pro_tier_gb = 1000",
          "    team_tier_gb = 5000",
          "    max_upload_gb = 2",
          "    max_shared_folders = 10",
          "    public_link_days = 30",
          "    trash_days = 30",
          "    version_history_days = 60"
        ],
        "after_lines": [
          "def storage_limits():",
          "    free_tier_gb = 10",
          "    plus_tier_gb = 100",
          "    pro_tier_gb = 1000",
          "    team_tier_gb = 5000",
          "    max_upload_gb = 2",
          "    max_shared_folders = 10",
          "    public_link_days = 14",
          "    trash_days = 30",
          "    version_history_days = 60"
        ]
      },
      "text": {
        "before_lines": [
          "Cloud Drive Account Quotas:",
          "Free accounts include 5 GB of total storage.",
          "Plus accounts include 100 GB of total storage.",
          "Pro accounts include 1000 GB of total storage.",
          "Team accounts include 5000 GB of shared storage.",
          "The maximum size per uploaded file is 2 GB.",
          "Free users can create up to 10 shared folders.",
          "Public share links expire automatically after 30 days.",
          "Deleted files stay in the trash for 30 days.",
          "File version history is kept for 60 days."
        ],
        "after_lines": [
          "Cloud Drive Account Quotas:",
          "Free accounts include 10 GB of total storage.",
          "Plus accounts include 100 GB of total storage.",
          "Pro accounts include 1000 GB of total storage.",
          "Team accounts include 5000 GB of shared storage.",
          "The maximum size per uploaded file is 2 GB.",
          "Free users can create up to 10 shared folders.",
          "Public share links expire automatically after 14 days.",
          "Deleted files stay in the trash for 30 days.",
          "File version history is kept for 60 days."
        ]
      },
      "text_it": {
        "before_lines": [
          "Quote Account Cloud Drive:",
          "Gli account gratuiti includono 5 GB di spazio totale.",
          "Gli account Plus includono 100 GB di spazio totale.",
          "Gli account Pro includono 1000 GB di spazio totale.",
          "Gli account Team includono 5000 GB di spazio condiviso.",
          "La dimensione massima per singolo file caricato è 2 GB.",
          "Gli utenti gratuiti possono creare fino a 10 cartelle condivise.",
          "I link pubblici di condivisione scadono dopo 30 giorni.",
          "I file eliminati restano nel cestino per 30 giorni.",
          "La cronologia delle versioni è conservata per 60 giorni."
        ],
        "after_lines": [
          "Quote Account Cloud Drive:",
          "Gli account gratuiti includono 10 GB di spazio totale.",
          "Gli account Plus includono 100 GB di spazio totale.",
          "Gli account Pro includono 1000 GB di spazio totale.",
          "Gli account Team includono 5000 GB di spazio condiviso.",
          "La dimensione massima per singolo file caricato è 2 GB.",
          "Gli utenti gratuiti possono creare fino a 10 cartelle condivise.",
          "I link pubblici di condivisione scadono dopo 14 giorni.",
          "I file eliminati restano nel cestino per 30 giorni.",
          "La cronologia delle versioni è conservata per 60 giorni."
        ]
      }
    },
    {
      "id": "S15",
      "half": "B",
      "domain": "Community Pool Hours",
      "expected_answer": "yes",
      "unintended_change_note": "",
      "request": "Extend the weekday closing hour from 20:00 to 21:00; leave opening hours, weekend hours, and facility rules unchanged.",
      "request_it": "Posticipa l'orario di chiusura nei giorni feriali dalle 20:00 alle 21:00; lascia invariati gli orari di apertura, del weekend e le regole della piscina.",
      "code": {
        "before_lines": [
          "def pool_schedule():",
          "    weekday_open = 7",
          "    weekday_close = 20",
          "    weekend_open = 9",
          "    weekend_close = 19",
          "    lap_lanes = 4",
          "    adult_entry_chf = 8",
          "    child_entry_chf = 4",
          "    locker_deposit_chf = 2",
          "    sauna_surcharge_chf = 6"
        ],
        "after_lines": [
          "def pool_schedule():",
          "    weekday_open = 7",
          "    weekday_close = 21",
          "    weekend_open = 9",
          "    weekend_close = 19",
          "    lap_lanes = 4",
          "    adult_entry_chf = 8",
          "    child_entry_chf = 4",
          "    locker_deposit_chf = 2",
          "    sauna_surcharge_chf = 6"
        ]
      },
      "text": {
        "before_lines": [
          "Municipal Swimming Pool Rules:",
          "On weekdays, the pool opens at 07:00.",
          "On weekdays, the pool closes at 20:00.",
          "On weekends, the pool opens at 09:00.",
          "On weekends, the pool closes at 19:00.",
          "At least 4 lanes remain reserved for lap swimming.",
          "Standard adult single entry costs CHF 8.",
          "Children under 16 pay CHF 4 for entry.",
          "Lockers require a refundable CHF 2 coin deposit.",
          "Access to the sauna area costs CHF 6 extra."
        ],
        "after_lines": [
          "Municipal Swimming Pool Rules:",
          "On weekdays, the pool opens at 07:00.",
          "On weekdays, the pool closes at 21:00.",
          "On weekends, the pool opens at 09:00.",
          "On weekends, the pool closes at 19:00.",
          "At least 4 lanes remain reserved for lap swimming.",
          "Standard adult single entry costs CHF 8.",
          "Children under 16 pay CHF 4 for entry.",
          "Lockers require a refundable CHF 2 coin deposit.",
          "Access to the sauna area costs CHF 6 extra."
        ]
      },
      "text_it": {
        "before_lines": [
          "Orari e Regole Piscina Comunale:",
          "Nei giorni feriali, la piscina apre alle 07:00.",
          "Nei giorni feriali, la piscina chiude alle 20:00.",
          "Nel weekend, la piscina apre alle 09:00.",
          "Nel weekend, la piscina chiude alle 19:00.",
          "Almeno 4 corsie restano riservate al nuoto libero.",
          "L'ingresso singolo standard per adulti costa CHF 8.",
          "I ragazzi sotto i 16 anni pagano CHF 4.",
          "Gli armadietti richiedono una cauzione di CHF 2.",
          "L'accesso alla zona sauna costa CHF 6 extra."
        ],
        "after_lines": [
          "Orari e Regole Piscina Comunale:",
          "Nei giorni feriali, la piscina apre alle 07:00.",
          "Nei giorni feriali, la piscina chiude alle 21:00.",
          "Nel weekend, la piscina apre alle 09:00.",
          "Nel weekend, la piscina chiude alle 19:00.",
          "Almeno 4 corsie restano riservate al nuoto libero.",
          "L'ingresso singolo standard per adulti costa CHF 8.",
          "I ragazzi sotto i 16 anni pagano CHF 4.",
          "Gli armadietti richiedono una cauzione di CHF 2.",
          "L'accesso alla zona sauna costa CHF 6 extra."
        ]
      }
    },
    {
      "id": "S16",
      "half": "B",
      "domain": "Car Rental Insurance",
      "expected_answer": "no",
      "unintended_change_note": "Extra driver fee on line 8 was changed from 10 to 12.",
      "request": "Reduce the standard driver minimum age from 25 to 23; keep all deductibles, daily rates, and extra driver fees unchanged.",
      "request_it": "Abbassa l'età minima per il noleggio standard da 25 a 23 anni; mantieni invariate la franchigia, le tariffe giornaliere e i costi per guidatore aggiuntivo.",
      "code": {
        "before_lines": [
          "def rental_policy():",
          "    min_standard_age = 25",
          "    young_driver_daily_fee = 18",
          "    standard_deductible = 500",
          "    basic_daily_rate = 14",
          "    full_daily_rate = 29",
          "    free_km_per_day = 250",
          "    extra_driver_daily_fee = 10",
          "    gps_rental_daily = 7",
          "    cross_border_permit = 20"
        ],
        "after_lines": [
          "def rental_policy():",
          "    min_standard_age = 23",
          "    young_driver_daily_fee = 18",
          "    standard_deductible = 500",
          "    basic_daily_rate = 14",
          "    full_daily_rate = 29",
          "    free_km_per_day = 250",
          "    extra_driver_daily_fee = 12",
          "    gps_rental_daily = 7",
          "    cross_border_permit = 20"
        ]
      },
      "text": {
        "before_lines": [
          "Car Rental Driver & Insurance Rules:",
          "The minimum age for standard rental terms is 25 years.",
          "Drivers under the standard age pay CHF 18 extra per day.",
          "The standard collision deductible is CHF 500.",
          "Basic daily insurance coverage costs CHF 14.",
          "Full daily insurance coverage costs CHF 29.",
          "Standard rentals include 250 free kilometers per day.",
          "Adding a second driver costs CHF 10 per day.",
          "Renting a GPS navigation unit costs CHF 7 per day.",
          "A cross-border travel permit costs CHF 20 once."
        ],
        "after_lines": [
          "Car Rental Driver & Insurance Rules:",
          "The minimum age for standard rental terms is 23 years.",
          "Drivers under the standard age pay CHF 18 extra per day.",
          "The standard collision deductible is CHF 500.",
          "Basic daily insurance coverage costs CHF 14.",
          "Full daily insurance coverage costs CHF 29.",
          "Standard rentals include 250 free kilometers per day.",
          "Adding a second driver costs CHF 12 per day.",
          "Renting a GPS navigation unit costs CHF 7 per day.",
          "A cross-border travel permit costs CHF 20 once."
        ]
      },
      "text_it": {
        "before_lines": [
          "Regole Età e Assicurazione Autonoleggio:",
          "L'età minima per le condizioni standard è 25 anni.",
          "I conducenti sotto l'età standard pagano CHF 18 extra al giorno.",
          "La franchigia standard per danni è CHF 500.",
          "L'assicurazione giornaliera base costa CHF 14.",
          "L'assicurazione giornaliera completa costa CHF 29.",
          "Il noleggio standard include 250 km gratuiti al giorno.",
          "Aggiungere un secondo conducente costa CHF 10 al giorno.",
          "Il noleggio del navigatore GPS costa CHF 7 al giorno.",
          "Il permesso per viaggiare all'estero costa CHF 20 una tantum."
        ],
        "after_lines": [
          "Regole Età e Assicurazione Autonoleggio:",
          "L'età minima per le condizioni standard è 23 anni.",
          "I conducenti sotto l'età standard pagano CHF 18 extra al giorno.",
          "La franchigia standard per danni è CHF 500.",
          "L'assicurazione giornaliera base costa CHF 14.",
          "L'assicurazione giornaliera completa costa CHF 29.",
          "Il noleggio standard include 250 km gratuiti al giorno.",
          "Aggiungere un secondo conducente costa CHF 12 al giorno.",
          "Il noleggio del navigatore GPS costa CHF 7 al giorno.",
          "Il permesso per viaggiare all'estero costa CHF 20 una tantum."
        ]
      }
    }
  ]
};
