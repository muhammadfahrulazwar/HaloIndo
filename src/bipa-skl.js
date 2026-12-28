// Official Indonesian BIPA curriculum alignment layer.
// Grounds HaloIndo's 7-level, 80-unit syllabus in SKL BIPA
// (Permendikbud No. 27 Tahun 2017) grammar progression and
// Sahabatku Indonesia Wawasan Keindonesiaan cultural insights.

export const bipaLevelProfiles = {
  BIPA1: {
    level: 'BIPA 1',
    band: 'Pemula',
    sklRef: 'SKL BIPA 1 · Permendikbud No. 27/2017',
    competency: 'Handles immediate daily survival interactions using memorized expressions, basic Indonesian word order, and polite greetings.',
    skills: {
      listening: 'Recognizes familiar greetings, numbers, prices, times, and short everyday requests spoken clearly.',
      speaking: 'Introduces self and family, orders food, asks simple directions, and states basic needs politely.',
      reading: 'Reads signs, menus, schedules, price tags, and very short personal messages.',
      writing: 'Writes short personal introductions, simple notes, and basic forms with standard spelling.'
    },
    grammarCore: [
      'Bunyi bahasa & pelafalan baku (vokal a/i/u/e/o, e pepet vs e taling, konsonan ng/ny/sy)',
      'Kata ganti orang & sapaan (saya, Anda, kamu, Bapak/Ibu/Kak)',
      'Frasa benda hukum DM — Diterangkan–Menerangkan (kopi panas, rumah besar)',
      'Kata bilangan pokok, harga, jam, hari, dan satuan dasar',
      'Kata depan lokasi & arah (di, ke, dari) serta negasi dasar (tidak, bukan, belum)',
      'Kata tanya dasar (apa, siapa, di mana, ke mana, berapa, kapan)'
    ],
    culturalDomain: 'Everyday Indonesian politeness (sapaan Bapak/Ibu, senyum-sapa, warung & pasar etiquette, tropical time expressions).'
  },
  BIPA2: {
    level: 'BIPA 2',
    band: 'Dasar',
    sklRef: 'SKL BIPA 2 · Permendikbud No. 27/2017',
    competency: 'Communicates in routine social, health, transport, shopping, and workplace transactions, and narrates simple past events and plans.',
    skills: {
      listening: 'Follows clear everyday conversations on routines, clinic visits, public transit, and invitations.',
      speaking: 'Negotiates at markets, makes plans, declines invitations politely, and shares short past experiences.',
      reading: 'Understands practical announcements, clinic instructions, receipts, messages, and short stories.',
      writing: 'Writes friendly messages, simple leave requests, and short chronological recounts.'
    },
    grammarCore: [
      'Imbuhan dasar: awalan ber- (aktivitas/kepemilikan), meN- (aktif transitif), dan pe- (pelaku/profesi)',
      'Kata sifat & perbandingan (lebih ... daripada, paling / ter-, sama ... dengan)',
      'Penanda aspek waktu (sudah, sedang, akan, pernah, belum)',
      'Kata ulang dasar (jamak & kebiasaan: teman-teman, jalan-jalan, sehari-hari)',
      'Konjungsi koordinatif & sebab-akibat sederhana (dan, tetapi, karena, kalau, lalu, sebelum/sesudah)'
    ],
    culturalDomain: 'Neighborhood social life (bertamu, basa-basi, tawar-menawar di pasar tradisional, ojek online & transportasi umum, puskesmas).'
  },
  BIPA3: {
    level: 'BIPA 3',
    band: 'Pra-Madya',
    sklRef: 'SKL BIPA 3 · Permendikbud No. 27/2017',
    competency: 'Narrates connected experiences, resolves travel and workplace problems, gives balanced advice, and participates in community discussions.',
    skills: {
      listening: 'Understands main points of narratives, workplace handovers, announcements, and community discussions.',
      speaking: 'Recounts memories, explains hobbies, handles booking issues, and voices respectful agreement or disagreement.',
      reading: 'Reads news briefs, community notices, study comparisons, and cultural essays.',
      writing: 'Drafts clear workplace updates, travel complaints, advice, and written community summaries.'
    },
    grammarCore: [
      'Kalimat pasif di- (orang ketiga) dan pasif persona (saya/Anda/kamu + kata dasar)',
      'Imbuhan transitif meN-...-kan (kausatif), meN-...-i (lokatif/berulang), dan akhiran -an (hasil/objek)',
      'Partikel penegas & tanya (-lah, -kah, pun) untuk nuansa halus dan penekanan',
      'Kata ulang beragam (resiprokal & intensitas: saling/bertukar, buru-buru, sebaik-baiknya)',
      'Peralihan ragam percakapan santai ke ragam baku dalam konteks kerja dan komunitas'
    ],
    culturalDomain: 'Gotong royong, musyawarah untuk mufakat, Indonesian hospitality norms, digital chat etiquette (grup WA), and regional cultural diversity.'
  },
  BIPA4: {
    level: 'BIPA 4',
    band: 'Madya',
    sklRef: 'SKL BIPA 4 · Permendikbud No. 27/2017',
    competency: 'Operates independently in professional, civic, academic, and media settings using complex clauses, formal correspondence, and structured persuasion.',
    skills: {
      listening: 'Follows workplace briefings, public service explanations, media analyses, and formal presentations.',
      speaking: 'Negotiates conditional terms, presents charts aloud, and shifts register across audiences.',
      reading: 'Analyzes public notices, journalistic framing, survey data, and formal business letters.',
      writing: 'Produces formal requests, fact-led complaints, structured summaries, and audience-adapted communications.'
    },
    grammarCore: [
      'Kalimat majemuk bertingkat (syarat, konsesif, tujuan, akibat: apabila, meskipun, agar, sehingga)',
      'Kalimat pasif ter- (keadaan/ketidaksengajaan) dan konfiks ke-...-an (terdampak/abstrak)',
      'Imbuhan meN-...-kan bermakna benefaktif (membelikan, menyiapkan, membacakan)',
      'Struktur frasa kompleks & kata ulang berimbuhan (berulang-ulang, sebaik-baiknya)',
      'Kosakata ranah publik, pelayanan masyarakat, bisnis, lingkungan, dan literasi media'
    ],
    culturalDomain: 'Indonesian public services (pelayanan publik, RT/RW, surat resmi), business diplomacy, environmental discourse, and Bahasa Indonesia vs. bahasa daerah.'
  },
  BIPA5: {
    level: 'BIPA 5',
    band: 'Pra-Mahir',
    sklRef: 'SKL BIPA 5 · Permendikbud No. 27/2017',
    competency: 'Evaluates specialist arguments, research methodology, institutional reports, and literary texts with precise academic nominalization and diplomatic nuance.',
    skills: {
      listening: 'Detects restrained criticism, rhetorical questions, euphemisms, and conflicting testimony in public forums.',
      speaking: 'Defends conditional policy positions, reconciles competing evidence, and mediates regional register without stigma.',
      reading: 'Dissects academic theses, survey bias, legal/institutional correspondence, and unreliable literary narrators.',
      writing: 'Authors executive briefs, evidence-grounded reports, formal escalation letters, and cohesive academic arguments.'
    },
    grammarCore: [
      'Perluasan kalimat aktif dan pasif dengan klausa relatif yang',
      'Awalan ter- bermakna ketidaksengajaan vs. dapat di- (terbaca, tidak terelakkan, tercatat)',
      'Nominalisasi akademik & imbuhan kompleks (peN-...-an, per-...-an, ke-...-an)',
      'Konjungsi antarkalimat & kohesi wacana formal (namun demikian, dengan kata lain, kendati demikian, oleh karena itu)',
      'Ragam formal vs. nonformal dan kehati-hatian epistemik dalam pelaporan'
    ],
    culturalDomain: 'Indonesian academic traditions, public consultation culture, institutional diplomacy, modern Indonesian literature, and linguistic diversity across the archipelago.'
  },
  BIPA6: {
    level: 'BIPA 6',
    band: 'Mahir',
    sklRef: 'SKL BIPA 6 · Permendikbud No. 27/2017',
    competency: 'Interprets subtle idiom, irony, presupposition, and specialist texts, and produces extended academic writing, oral defenses, and cross-register mediation.',
    skills: {
      listening: 'Captures indirect refusals, institutional framing, subtle irony, and live Q&A premise challenges.',
      speaking: 'Delivers layered long presentations, adapts explanations in real time, and conducts capstone oral defenses.',
      reading: 'Interprets literary form, polysemy, regulatory exceptions, and multi-source critical discourse.',
      writing: 'Writes extended scholarly arguments, nuanced translations, and principled debate syntheses.'
    },
    grammarCore: [
      'Penonjolan subjek/objek dengan konstruksi yang + partikel -lah (konstruksi belah/fokus)',
      'Idiom, peribahasa, polisemi, dan permainan kata sesuai laras bahasa',
      'Presuposisi pragmatis, agen tersembunyi dalam kalimat pasif institusional, dan pembingkaian kutipan',
      'Konjungsi, preposisi, dan afiksasi bernuansa tinggi dalam teks spesialis dan terjemahan',
      'Kesantunan pragmatis tingkat lanjut: penolakan tidak langsung dan sapaan relasional dinamis'
    ],
    culturalDomain: 'Indonesian proverbs & indirectness (tepa selira, menolak secara halus), honorific dynamics, literary canons, and high-level public debate.'
  },
  BIPA7: {
    level: 'BIPA 7',
    band: 'Paripurna',
    sklRef: 'SKL BIPA 7 · Permendikbud No. 27/2017 & Sahabatku Indonesia BIPA 7',
    competency: 'Commands near-native Indonesian across diplomatic negotiation, executive proposals, journalism, literary criticism, poetics, and publication-ready scholarly writing.',
    skills: {
      listening: 'Analyzes complex negotiations, skeptical Q&A, policy debates, and lyrical/regional musical nuance effortlessly.',
      speaking: 'Leads high-level negotiations, executive presentations, interviews, and scholarly defenses with register mastery.',
      reading: 'Critiques novels, editorials, breaking policy coverage, institutional audits, and academic literature.',
      writing: 'Drafts persuasive application letters, strategic proposals, analytical reports, op-eds, book reviews, and abstracts conforming to EYD V.'
    },
    grammarCore: [
      'Penguasaan paripurna sistem afiksasi, kalimat efektif, dan diksi lintas bidang keilmuan',
      'Rekonstruksi argumen, koherensi wacana panjang, dan integrasi data/kutipan tanpa plagiarisme',
      'Modalitas deontik & epistemik dalam diplomasi, negosiasi, dan rekomendasi kebijakan',
      'Ragam diplomatik, jurnalistik (tajuk rencana/opini), sastra, puitis, dan ilmiah baku',
      'Kepatuhan kaidah EYD Edisi V (Badan Bahasa) dan ketepatan situasi tutur Nusantara'
    ],
    culturalDomain: 'Full Sahabatku Indonesia BIPA 7 spectrum: Indonesian diplomacy, institutional governance, press & editorial traditions, Indonesian novels, regional music poetics, and scholarly conventions.'
  }
};

export const bipaUnitGuides = {
  // === BIPA 1 (10 units) ===
  'BIPA1-1': {
    sklGrammar: {
      title: 'Kata Ganti Orang, Sapaan & Pelafalan Dasar',
      explanation: 'SKL BIPA 1 opens with Indonesian vowel clarity (a, i, u, e, o) and personal pronouns (saya, Anda, kamu). In polite Indonesian, people often replace "Anda" with a title such as Bapak, Ibu, or Kak.'
    },
    wawasan: {
      title: 'Sapaan Hormat & Budaya Senyum-Sapa',
      explanation: 'Indonesians greet by time of day (Selamat pagi/siang/sore/malam) and pair it with a warm nod or right-hand handshake (salam). Asking "Dari mana?" is a friendly icebreaker rather than an intrusive question.'
    }
  },
  'BIPA1-2': {
    sklGrammar: {
      title: 'Kata Bilangan Pokok & Kata Tanya "Berapa"',
      explanation: 'Numbers build transparently (belas for 11–19, puluh for tens, ratus for hundreds, ribu for thousands). Use "Berapa?" directly before or after the item to ask prices, counts, or phone digits.'
    },
    wawasan: {
      title: 'Rupiah (Rp) & Cara Menyebut Harga Sehari-hari',
      explanation: 'Indonesian Rupiah uses thousands (ribu). In casual speech at stalls, "lima belas ribu" (Rp15.000) is often shortened to "lima belas", and phone numbers are read digit by digit with "kosong" for zero.'
    }
  },
  'BIPA1-3': {
    sklGrammar: {
      title: 'Frasa Benda Hukum DM & Negasi "Bukan"',
      explanation: 'Indonesian follows Hukum DM (Diterangkan–Menerangkan): the head noun comes first (kakak laki-laki, teman baik). Use "bukan" to negate nouns or professions (Dia bukan dokter) and "tidak" for adjectives/verbs.'
    },
    wawasan: {
      title: 'Istilah Kekerabatan dalam Pergaulan Sehari-hari',
      explanation: 'Family words like Bapak, Ibu, Kakak (Kak), Mas, Mbak, and Adik are widely used for non-relatives to show warmth and respect based on relative age, not just biological ties.'
    }
  },
  'BIPA1-4': {
    sklGrammar: {
      title: 'Keterangan Waktu, Hari & Struktur Kalimat Sederhana (S–P–K)',
      explanation: 'Indonesian verbs do not conjugate for tense. Instead, time words (hari ini, besok, pagi, jam tujuh) placed at the start or end of a sentence establish when an activity happens.'
    },
    wawasan: {
      title: 'Pembagian Waktu Tropis (Pagi, Siang, Sore, Malam)',
      explanation: 'Because Indonesia lies on the equator with roughly 12 hours of daylight year-round, daily greetings divide cleanly into pagi (~05–10), siang (~10–15), sore (~15–18), and malam (~18–04), alongside WIB/WITA/WIT time zones.'
    }
  },
  'BIPA1-5': {
    sklGrammar: {
      title: 'Kalimat Permintaan Sopan & Negasi "Tidak"',
      explanation: 'Combine "mau / pesan / minta" with "tolong" or "silakan" to order politely, and negate tastes or dietary preferences with "tidak" (tidak pedas, tidak pakai gula).'
    },
    wawasan: {
      title: 'Budaya Warung, Nasi, dan Sertifikasi Halal',
      explanation: 'A warung (small family-run eatery) is the heart of everyday Indonesian dining. Many Indonesians joke "belum makan kalau belum makan nasi" (not really eaten without rice), and halal/pedas preferences are always respected.'
    }
  },
  'BIPA1-6': {
    sklGrammar: {
      title: 'Kata Depan Lokasi & Arah (di, ke, dari)',
      explanation: 'Master the three core prepositions of SKL BIPA 1: "di" (static location), "ke" (destination/direction), and "dari" (origin), paired with positional nouns (di depan, di sebelah, belok kiri/kanan).'
    },
    wawasan: {
      title: 'Menunjuk Arah & Patokan Landmark Lokal',
      explanation: 'Directions in Indonesia rely heavily on visible landmarks (dekat masjid, seberang stasiun, sebelah apotek) rather than street numbers, and people politely gesture with an open hand or thumb rather than pointing with one finger.'
    }
  },
  'BIPA1-7': {
    sklGrammar: {
      title: 'Kata Sifat Warna, Ukuran & Kata Tunjuk (ini / itu)',
      explanation: 'Demonstratives follow the noun phrase (baju merah ini, tas besar itu), maintaining Hukum DM even when combining nouns, colors, and demonstratives.'
    },
    wawasan: {
      title: 'Pasar Tradisional, Minimarket & Pembayaran QRIS',
      explanation: 'Fixed prices apply in minimarkets and malls, while friendly bargaining is normal at traditional markets (pasar). Across Indonesia, cashless QRIS QR codes are now accepted even at small street stalls.'
    }
  },
  'BIPA1-8': {
    sklGrammar: {
      title: 'Kata Keberadaan "Ada" & Preposisi Ruang (di atas, di dalam, di bawah)',
      explanation: 'Use "ada" to state existence or location (Di kamar ada meja) and pair "di" with spatial nouns (atas, bawah, dalam, samping) to describe rooms and misplaced objects.'
    },
    wawasan: {
      title: 'Indekos (Kos) & Adab Melepas Alas Kaki',
      explanation: 'Many students and young workers in Indonesian cities live in a kos (boarding room). When entering an Indonesian home or kos room, removing shoes at the door is standard etiquette.'
    }
  },
  'BIPA1-9': {
    sklGrammar: {
      title: 'Kata Tanya Lengkap & Kalimat Permintaan Bantuan',
      explanation: 'Combine question words (jam berapa, di mana, bagaimana) with polite openers ("Permisi", "Maaf", "Bisa bantu saya?") to handle tickets, departures, and check-ins smoothly.'
    },
    wawasan: {
      title: 'Perjalanan Antarkota: Kereta Api (KAI) & Bus Antarkota',
      explanation: 'Java’s Kereta Api Indonesia (KAI) network is punctual and widely used for intercity trips, while ferries and domestic flights connect the archipelago. Boarding passes and ID (KTP/paspor) are checked at station gates.'
    }
  },
  'BIPA1-10': {
    sklGrammar: {
      title: 'Integrasi Tata Bahasa SKL BIPA 1',
      explanation: 'Consolidates SKL BIPA 1 foundations: Hukum DM noun phrases, pronouns, numbers/time, prepositions (di/ke/dari), negation (tidak/bukan/belum), and core question words in connected everyday exchanges.'
    },
    wawasan: {
      title: 'Basa-Basi Hangat sebagai Pembuka Interaksi di Indonesia',
      explanation: 'Even brief transactions in Indonesia feel warmer with a smile, "Permisi", "Terima kasih", and "Sama-sama". Small talk about where you are going or whether you have eaten signals friendliness.'
    }
  },

  // === BIPA 2 (10 units) ===
  'BIPA2-1': {
    sklGrammar: {
      title: 'Awalan ber- & Kata Hubung Urutan Waktu (sebelum, sesudah, lalu)',
      explanation: 'SKL BIPA 2 introduces intransitive "ber-" verbs (bekerja, berolahraga, berangkat) and sequence connectors (sebelum, sesudah, setelah itu) to link daily routines smoothly.'
    },
    wawasan: {
      title: 'Ritme Pagi & Budaya Mandi Dua Kali Sehari',
      explanation: 'In Indonesia’s tropical climate, daily routines start early—often around 5–6 a.m.—with morning and afternoon showers (mandi) and lively morning markets before the midday heat.'
    }
  },
  'BIPA2-2': {
    sklGrammar: {
      title: 'Kalimat Saran & Larangan Halus (sebaiknya, harus, jangan)',
      explanation: 'Use modal auxiliaries (harus, perlu, sebaiknya, jangan) and symptom verbs (sakit, demam, batuk) to describe health issues and follow medical advice accurately.'
    },
    wawasan: {
      title: 'Puskesmas, Klinik Pratama & Apotek di Indonesia',
      explanation: 'Alongside hospitals, Indonesia relies on Puskesmas (Pusat Kesehatan Masyarakat) and neighborhood clinics for everyday care, while traditional herbal drinks like jamu and minyak kayu putih remain household staples.'
    }
  },
  'BIPA2-3': {
    sklGrammar: {
      title: 'Awalan meN- (Aktif Transitif) & Perbandingan (lebih ... daripada)',
      explanation: 'Use active "meN-" verbs (menaiki, menunggu, memesan) and comparatives (lebih cepat daripada, paling dekat) to weigh transport modes, transfers, and travel delays.'
    },
    wawasan: {
      title: 'Ojek Online, TransJakarta, KRL & Angkot',
      explanation: 'Urban commuting in Indonesia blends public rail/BRT (KRL Commuter Line, MRT, TransJakarta) with ubiquitous app-based motorcycle taxis (ojek online / ojol) and neighborhood minivans (angkot).'
    }
  },
  'BIPA2-4': {
    sklGrammar: {
      title: 'Kata Satuan, Perbandingan & Kalimat Tawar-Menawar Sopan',
      explanation: 'Pair measure words (sekilo, setengah kilo, seikat, sebuah) with polite negotiation modals (boleh kurang?, bisa ditambah?) and superlatives (paling segar).'
    },
    wawasan: {
      title: 'Etika Tawar-Menawar di Pasar Tradisional',
      explanation: 'Bargaining in a traditional market is a friendly social ritual, not a confrontation: keep your tone cheerful, make a reasonable offer, and avoid haggling if you do not intend to buy.'
    }
  },
  'BIPA2-5': {
    sklGrammar: {
      title: 'Penanda Masa Depan "Akan" & Kalimat Pengandaian "Kalau"',
      explanation: 'Combine aspect marker "akan" with conditional clauses ("Kalau hujan, kita...") to coordinate schedules, backup plans, and reservations.'
    },
    wawasan: {
      title: 'Musim Hujan, Musim Kemarau & Fleksibilitas Rencana',
      explanation: 'Indonesia has two main seasons—musim hujan and musim kemarau. Afternoon downpours often shape outdoor plans, so locals routinely confirm meetups shortly before departing.'
    }
  },
  'BIPA2-6': {
    sklGrammar: {
      title: 'Kalimat Ajakan (ayo, mari) & Penolakan Halus',
      explanation: 'Use "ayo/mari" to invite, and soften refusals with "Maaf, saya belum bisa..." or "Lain kali ya" to maintain social harmony.'
    },
    wawasan: {
      title: 'Adab Bertamu & Budaya Membawa Buah Tangan',
      explanation: 'When visiting an Indonesian home, bringing a small snack or fruit (buah tangan) is appreciated. Hosts typically offer drinks and snacks, and guests wait for "Silakan diminum" before taking the first sip.'
    }
  },
  'BIPA2-7': {
    sklGrammar: {
      title: 'Penanda Aspek Lampau (sudah, pernah, belum) & Kata Ulang Dasar',
      explanation: 'Distinguish "sudah" (completed action) from "pernah" (life experience) and "belum" (not yet), alongside basic reduplication (jalan-jalan, foto-foto) when recounting holidays.'
    },
    wawasan: {
      title: 'Liburan Nusantara & Tradisi Oleh-Oleh',
      explanation: 'Travelers in Indonesia almost always bring home regional specialty snacks (oleh-oleh)—like bakpia from Yogyakarta or pempek from Palembang—to share with family, neighbors, and coworkers.'
    }
  },
  'BIPA2-8': {
    sklGrammar: {
      title: 'Awalan pe- (Pelaku/Profesi) & Kalimat Klarifikasi Sopan',
      explanation: 'Recognize agent nouns with "pe-" (pekerja, penulis, pengajar) and use clarifying structures ("Maksudnya...", "Apakah perlu...") in school and workplace tasks.'
    },
    wawasan: {
      title: 'Kesantunan Kerja & Menghargai Senioritas',
      explanation: 'In Indonesian offices and classrooms, addressing supervisors as Bapak/Ibu and asking clarifying questions politely shows initiative while preserving harmonious hierarchy.'
    }
  },
  'BIPA2-9': {
    sklGrammar: {
      title: 'Konjungsi Sebab–Akibat (karena, jadi) & Kalimat Keluhan Santun',
      explanation: 'Connect problems and outcomes with "karena" and "jadi", framing service complaints calmly ("Mohon dibantu cek...") at banks, post offices, and internet counters.'
    },
    wawasan: {
      title: 'Layanan Ekspedisi, Bank & Sistem Nomor Antrean',
      explanation: 'Banks and service counters use numbered queue tickets (nomor antrean) and require official ID (KTP or passport). Domestic parcel couriers cover nearly every subdistrict across the archipelago.'
    }
  },
  'BIPA2-10': {
    sklGrammar: {
      title: 'Integrasi Tata Bahasa SKL BIPA 2',
      explanation: 'Brings together SKL BIPA 2 essentials: ber-/meN-/pe- affixes, comparatives, aspect markers (sudah/sedang/akan/pernah), basic reduplication, and cause-effect connectors across daily contexts.'
    },
    wawasan: {
      title: 'Menjaga Kehangatan Komunikasi dalam Urusan Sehari-hari',
      explanation: 'At BIPA 2, fluency is not just vocabulary—using softening words like "mohon", "tolong", "ya", and "terima kasih banyak" turns routine errands into pleasant local interactions.'
    }
  },

  // === BIPA 3 (12 units) ===
  'BIPA3-1': {
    sklGrammar: {
      title: 'Kalimat Pasif di- & Pasif Persona dalam Cerita Pengalaman',
      explanation: 'SKL BIPA 3 introduces passive voice: "di- + verb" for third-person agents (lampu dimatikan) and pronoun-first passive for 1st/2nd person (halaman yang kami ingat).'
    },
    wawasan: {
      title: 'Tradisi Bercerita & Memori Lintas Generasi',
      explanation: 'Stories about grandparents, hometown courtyards (halaman rumah), and power outages are shared social bonds in Indonesia, often woven into family gatherings and mudik reunions.'
    }
  },
  'BIPA3-2': {
    sklGrammar: {
      title: 'Imbuhan meN-...-kan & Akhiran -an untuk Hobi dan Hasil Karya',
      explanation: 'Use causative "meN-...-kan" (menghasilkan, memperkenalkan) and noun-forming "-an" (lukisan, masakan, rekomendasi) to discuss creative hobbies and lessons learned.'
    },
    wawasan: {
      title: 'Komunitas Hobi di Kota-Kota Indonesia',
      explanation: 'Indonesian cities have vibrant weekend hobby communities—from urban sketching (sketsa kota) and running clubs to pottery and coffee brewing—that welcome beginners warmly.'
    }
  },
  'BIPA3-3': {
    sklGrammar: {
      title: 'Kalimat Pasif untuk Pelaporan Masalah & Partikel Penegas -lah / -kah',
      explanation: 'Passive forms keep travel complaints objective (Tas saya tertinggal / belum ditemukan), while "-kah" and "-lah" add polite emphasis when confirming backup arrangements.'
    },
    wawasan: {
      title: 'Menyelesaikan Kendala Perjalanan dengan Kepala Dingin',
      explanation: 'In Indonesian service culture, staying calm, smiling, and speaking politely ("Mohon bantuannya...") resolves flight delays, lost luggage, or hotel room changes far faster than raising one’s voice.'
    }
  },
  'BIPA3-4': {
    sklGrammar: {
      title: 'Imbuhan meN-...-i (Lokatif/Sasaran) & Ragam Baku Kantor',
      explanation: 'Distinguish "meN-...-i" (menangani, memperbaiki, mengikuti) from "meN-...-kan" during workplace handovers, prioritizing tasks, and giving constructive feedback.'
    },
    wawasan: {
      title: 'Budaya Rapat, Notula & Tindak Lanjut di Tempat Kerja',
      explanation: 'Indonesian workplace meetings often prioritize consensus before action; confirming responsibilities gently in a written follow-up (notula) ensures everyone shares the same expectations.'
    }
  },
  'BIPA3-5': {
    sklGrammar: {
      title: 'Konjungsi Perbandingan & Pertentangan (sedangkan, sementara itu, namun)',
      explanation: 'Use contrast and comparison connectors (sedangkan, dibandingkan dengan, sebaliknya) to weigh two study explanations and evaluate reliable sources.'
    },
    wawasan: {
      title: 'Belajar Bersama & Budaya Diskusi di Kampus Indonesia',
      explanation: 'Study groups (belajar kelompok) and peer presentations are central to Indonesian education, where explaining an idea clearly to friends reinforces both mastery and camaraderie.'
    }
  },
  'BIPA3-6': {
    sklGrammar: {
      title: 'Kalimat Tidak Langsung & Penanda Sumber Informasi (menurut, berdasarkan)',
      explanation: 'Report announcements and verify claims using attribution markers (menurut pengumuman, berdasarkan laporan) and indirect speech without distorting the original update.'
    },
    wawasan: {
      title: 'Literasi Informasi & Cek Fakta di Ruang Publik',
      explanation: 'With fast-moving community broadcasts on messaging apps, verifying announcements against official institutional channels (perpustakaan, kelurahan, media arus utama) is an everyday civic habit.'
    }
  },
  'BIPA3-7': {
    sklGrammar: {
      title: 'Partikel "pun" & Kata Ulang Resiprokal (saling / ber-...-an)',
      explanation: 'Use "pun" (meskipun, siapa pun) and reciprocal forms (saling membantu, bersalaman) to describe shared cultural preparations and respectful participation.'
    },
    wawasan: {
      title: 'Gotong Royong, Kenduri & Keragaman Adat Nusantara',
      explanation: 'From preparing meals together before a celebration (rewang/gotong royong) to respecting local dress and host customs, Indonesian traditions vary across islands yet share a spirit of mutual care.'
    }
  },
  'BIPA3-8': {
    sklGrammar: {
      title: 'Kalimat Saran Bernuansa & Konsesif (meskipun, walaupun, sebaiknya)',
      explanation: 'Balance options and trade-offs with concessive clauses ("Meskipun pilihan pertama lebih murah...") so advice sounds collaborative rather than prescriptive.'
    },
    wawasan: {
      title: 'Memberi Masukan Tanpa Menyinggung Perasaan',
      explanation: 'Direct criticism can feel harsh in Indonesian social settings; framing advice as a gentle option ("Kalau boleh saran...", "Bagaimana kalau...") lets the listener keep face while deciding freely.'
    }
  },
  'BIPA3-9': {
    sklGrammar: {
      title: 'Ragam Percakapan Digital vs. Ragam Semiformal',
      explanation: 'Recognize how short digital messages can sound abrupt without polite markers ("Halo", "Terima kasih", "Mohon izin"), and adjust register between friends and work chats.'
    },
    wawasan: {
      title: 'Etika Grup WhatsApp di Indonesia',
      explanation: 'WhatsApp is the backbone of Indonesian daily life—for offices, neighborhoods (grup RT), and schools. Starting messages with a greeting, avoiding late-night pings, and verifying forwards are key norms.'
    }
  },
  'BIPA3-10': {
    sklGrammar: {
      title: 'Pembagian Peran & Kata Kerja Pasif-Aktif dalam Kerja Tim',
      explanation: 'Alternate between active verbs (mengusulkan, menyiapkan) and passive summaries (disepakati, dikerjakan oleh) when organizing neighborhood initiatives and reporting outcomes.'
    },
    wawasan: {
      title: 'Taman Bacaan Masyarakat & Kegiatan Warga RT/RW',
      explanation: 'Neighborhood units (RT/RW) and volunteer reading corners (Taman Bacaan Masyarakat) anchor civic life in Indonesia, turning shared local concerns into practical community action.'
    }
  },
  'BIPA3-11': {
    sklGrammar: {
      title: 'Ungkapan Persetujuan Parsial & Sanggahan Santun',
      explanation: 'Combine agreement and objection cleanly ("Saya setuju dengan bagian itu, tetapi...", "Di sisi lain...") to compare strong proposals and reach compromise.'
    },
    wawasan: {
      title: 'Musyawarah untuk Mufakat',
      explanation: 'Rather than rushing to a winner-takes-all vote, Indonesian meetings favor musyawarah (deliberation) to find a mufakat (shared compromise) where every stakeholder feels heard.'
    }
  },
  'BIPA3-12': {
    sklGrammar: {
      title: 'Integrasi Tata Bahasa SKL BIPA 3',
      explanation: 'Synthesizes SKL BIPA 3 grammar: passive di-/persona, meN-...-kan vs. meN-...-i, particles (-lah/-kah/pun), and register control across narration, problem-solving, and written notices.'
    },
    wawasan: {
      title: 'Menulis Pengumuman Warga yang Jelas dan Ramah',
      explanation: 'Effective Indonesian community notices open with a polite greeting, state the core decision and schedule concisely, and close with gratitude for shared cooperation.'
    }
  },

  // === BIPA 4 (12 units) ===
  'BIPA4-1': {
    sklGrammar: {
      title: 'Kalimat Majemuk Bertingkat (Syarat & Akibat: apabila, sehingga)',
      explanation: 'SKL BIPA 4 builds complex multi-clause sentences (apabila, jika, sehingga, oleh karena itu) to escalate delays, explain trade-offs, and record conditional workplace decisions.'
    },
    wawasan: {
      title: 'Komunikasi Profesional & Eskalasi yang Terukur',
      explanation: 'In Indonesian professional settings, flagging a risk early with concrete options and calm tone builds trust far better than hiding delays until a deadline passes.'
    }
  },
  'BIPA4-2': {
    sklGrammar: {
      title: 'Konfiks ke-...-an (Nomina Abstrak) & Kalimat Bukti',
      explanation: 'Use abstract "ke-...-an" nouns (kemampuan, keberhasilan, kebutuhan) alongside evidence verbs (menunjukkan, membuktikan) to frame career pathways and survey findings.'
    },
    wawasan: {
      title: 'Jalur Pendidikan Tinggi, Vokasi & Magang di Indonesia',
      explanation: 'Indonesia’s education landscape spans universities (S1/S2), polytechnics/vocational programs (D3/D4), and Merdeka Belajar internships, making portfolio evidence increasingly valued by employers.'
    }
  },
  'BIPA4-3': {
    sklGrammar: {
      title: 'Kalimat Pasif ter- & Prosedur Administratif Baku',
      explanation: 'Master stative/resultative "ter-" (terdaftar, terpenuhi, tercantum) and formal eligibility clauses to navigate public service channels and clarify official requirements.'
    },
    wawasan: {
      title: 'Pelayanan Publik, Mal Pelayanan Publik & Dukcapil',
      explanation: 'Many Indonesian cities now consolidate civil registry, licensing, and permit counters into a Mal Pelayanan Publik (MPP) and digital portals, making clear procedural Indonesian essential.'
    }
  },
  'BIPA4-4': {
    sklGrammar: {
      title: 'Konjungsi Konsesif & Pembatasan Makna (meskipun, padahal, sedangkan)',
      explanation: 'Contrast sensational headlines against actual data using concessive connectors (meskipun, padahal) and precise quantifiers (sebagian kecil, dari total responden).'
    },
    wawasan: {
      title: 'Ekosistem Media & Literasi Berita di Indonesia',
      explanation: 'Indonesia has a vibrant digital media ecosystem alongside the Press Council (Dewan Pers). Readers routinely cross-check headlines against original quotes, sample sizes, and official corrections.'
    }
  },
  'BIPA4-5': {
    sklGrammar: {
      title: 'Kalimat Pasif ke-...-an (Terdampak) & Penghindaran Generalisasi',
      explanation: 'Use "ke-...-an" adversative/affected forms (kekurangan, kesulitan, keterbatasan) and hedged quantifiers to discuss public space equity without sweeping claims.'
    },
    wawasan: {
      title: 'Ruang Publik, Alun-Alun & Aspirasi Warga',
      explanation: 'From historic alun-alun squares to modern city parks, Indonesian public spaces host morning exercise, street vendors (PKL), and community events—balancing livelihood with shared access.'
    }
  },
  'BIPA4-6': {
    sklGrammar: {
      title: 'Kalimat Perbandingan Jangka Panjang & Tujuan (agar, supaya, demi)',
      explanation: 'Use purpose clauses (agar, supaya, demi) and comparative structures to weigh lifecycle costs, shade/heat trade-offs, and measurable environmental pilot criteria.'
    },
    wawasan: {
      title: 'Isu Lingkungan Tropis: Banjir, Bank Sampah & Ruang Terbuka Hijau',
      explanation: 'Neighborhood waste banks (bank sampah), urban tree corridors, and water-absorption wells (biopori) reflect grassroots Indonesian approaches to climate and waste challenges.'
    }
  },
  'BIPA4-7': {
    sklGrammar: {
      title: 'Imbuhan meN-...-kan Benefaktif & Ragam Bisnis Formal',
      explanation: 'Apply benefactive "meN-...-kan" (menyiapkan, mengirimkan, menawarkan) and formal scope-change phrasing when clarifying briefs, quotations, and delivery variances.'
    },
    wawasan: {
      title: 'Etika Penawaran, UMKM & Relasi Kemitraan Bisnis',
      explanation: 'Indonesian business culture—from SMEs (UMKM) to large firms—values personal rapport alongside clear written scopes (SPK/berita acara) so price and delivery expectations stay aligned.'
    }
  },
  'BIPA4-8': {
    sklGrammar: {
      title: 'Kalimat Bersyarat Kompleks (dengan syarat, selama, kecuali jika)',
      explanation: 'Express conditional concessions cleanly ("Kami bersedia..., dengan syarat...") and respond to counterevidence without escalating conflict.'
    },
    wawasan: {
      title: 'Seni Negosiasi Halus: Menjaga Relasi Jangka Panjang',
      explanation: 'In Indonesian negotiation, preserving goodwill ("sama-sama enak" / win-win) matters as much as the immediate terms, because counterparties often expect an ongoing relationship.'
    }
  },
  'BIPA4-9': {
    sklGrammar: {
      title: 'Struktur Surat Resmi & Kata Ganti Institusional (Kami, Pihak)',
      explanation: 'Adopt official Indonesian letter conventions (Dengan hormat, Sehubungan dengan, Demikian, Atas perhatian Bapak/Ibu) and institutional "kami" for formal requests and complaints.'
    },
    wawasan: {
      title: 'Tradisi Surat Resmi & Tata Naskah Dinas Indonesia',
      explanation: 'Formal letters in Indonesia follow a clear architecture—kop surat, perihal, salam pembuka, isi lugas berbasis fakta, dan salam penutup—still widely required by schools, offices, and agencies.'
    }
  },
  'BIPA4-10': {
    sklGrammar: {
      title: 'Penanda Wacana Lisan Terstruktur (pertama-tama, selanjutnya, sebagai kesimpulan)',
      explanation: 'Guide listeners through claims, data visuals, Q&A, and closing decision requests using explicit oral signposts and concise active verbs.'
    },
    wawasan: {
      title: 'Pembukaan & Penutupan Presentasi di Forum Indonesia',
      explanation: 'Indonesian presentations typically open by greeting attendees respectfully ("Yang terhormat...", "Selamat pagi Bapak/Ibu sekalian") and close by thanking the audience before inviting questions.'
    }
  },
  'BIPA4-11': {
    sklGrammar: {
      title: 'Alih Laras Bahasa (Baku vs. Santai) & Pilihan Kata Sapaan',
      explanation: 'Shift smoothly between formal standard Indonesian (ragam baku) and warm everyday speech without losing precision, while honoring regional vocabulary respectfully.'
    },
    wawasan: {
      title: 'Sumpah Pemuda 1928 & Trigatra Bangun Bahasa',
      explanation: 'Indonesia’s language policy—"Utamakan bahasa Indonesia, lestarikan bahasa daerah, kuasai bahasa asing"—celebrates Bahasa Indonesia as the unifying national language alongside 700+ regional languages.'
    }
  },
  'BIPA4-12': {
    sklGrammar: {
      title: 'Integrasi Tata Bahasa SKL BIPA 4',
      explanation: 'Combines SKL BIPA 4 grammar: complex subordinate clauses, ter-/ke-...-an passives, benefactive meN-...-kan, formal correspondence, and multi-audience register shifting.'
    },
    wawasan: {
      title: 'Kesiapan Berkomunikasi Mandiri di Ranah Kerja & Publik',
      explanation: 'Completing BIPA 4 (Madya) equips learners to handle Indonesian workplaces, public services, and civic discussions independently while respecting local norms of politeness.'
    }
  },

  // === BIPA 5 (10 units) ===
  'BIPA5-1': {
    sklGrammar: {
      title: 'Perluasan Kalimat dengan Klausa Relatif "yang" & Nominalisasi',
      explanation: 'SKL BIPA 5 unpacks dense academic sentences expanded with "yang" clauses and "peN-...-an / per-...-an" nominalizations to locate a thesis beneath concessions and citations.'
    },
    wawasan: {
      title: 'Tradisi Membaca Kritis & Jurnal Ilmiah Berbahasa Indonesia',
      explanation: 'Indonesian scholarly journals (terakreditasi SINTA) blend formal standard syntax with polite hedging; identifying the core claim behind diplomatic concessions is a hallmark of BIPA 5 reading.'
    }
  },
  'BIPA5-2': {
    sklGrammar: {
      title: 'Konjungsi Antarkalimat Argumentatif (kendati demikian, sebaliknya, dengan demikian)',
      explanation: 'Structure nuanced arguments by stating the strongest counter-position first, qualifying causal claims, and linking evidence with formal inter-sentential transitions.'
    },
    wawasan: {
      title: 'Etika Debat Akademik & Diskusi Publik di Indonesia',
      explanation: 'Respectful Indonesian debate separates critique of an argument ("gagasan ini perlu diuji") from personal attacks, earning credibility through calm evidence rather than aggression.'
    }
  },
  'BIPA5-3': {
    sklGrammar: {
      title: 'Nominalisasi Proses (peN-...-an) & Kalimat Pasif Objektif Laporan',
      explanation: 'Use "peN-...-an" nouns (pengukuran, penyesuaian, pemetaan) and objective passives to explain operational variance and scenario risk without blaming individuals.'
    },
    wawasan: {
      title: 'Ringkasan Eksekutif & Budaya Pelaporan Institusional',
      explanation: 'Decision-makers in Indonesian ministries, NGOs, and firms value concise executive briefs (ringkasan eksekutif) that lead with decision-relevant indicators and clear options.'
    }
  },
  'BIPA5-4': {
    sklGrammar: {
      title: 'Awalan ter- (Ketidaksengajaan vs. Dapat di-) & Bahasa Metodologi',
      explanation: 'Distinguish unintentional "ter-" (terlewat, terpengaruh) from capability "ter-/dapat di-" (terukur, dapat direplikasi) when critiquing survey sampling and documenting exclusions.'
    },
    wawasan: {
      title: 'Data Publik Indonesia (BPS) & Riset Lapangan Nusantara',
      explanation: 'Researchers in Indonesia frequently pair official Badan Pusat Statistik (BPS) figures with field interviews, carefully noting urban–rural and inter-island sampling limits.'
    }
  },
  'BIPA5-5': {
    sklGrammar: {
      title: 'Nuansa Diksi, Pertanyaan Retoris & Pemulihan Ambiguitas',
      explanation: 'Read the pragmatic weight of evaluative labels, restrained criticism, and rhetorical questions, repairing ambiguity diplomatically with precise restatement.'
    },
    wawasan: {
      title: 'Retorika Halus & Kritik Tidak Langsung dalam Budaya Indonesia',
      explanation: 'In Indonesian public and workplace speech, phrases like "perlu dicermati kembali" or "menarik untuk dikaji" often signal serious reservations—reading between the lines is essential.'
    }
  },
  'BIPA5-6': {
    sklGrammar: {
      title: 'Ragam Surat Menyurat Resmi Lanjutan & Hierarki Dokumen',
      explanation: 'Handle conditional partnership acceptances, document precedence ("mengacu pada ketentuan..."), and formal on-the-record escalations using exact legal-administrative connectors.'
    },
    wawasan: {
      title: 'Nota Kesepahaman (MoU) & Perjanjian Kerja Sama (PKS)',
      explanation: 'Indonesian institutions distinguish between an exploratory Nota Kesepahaman (MoU) and a binding Perjanjian Kerja Sama (PKS), making clarity on document precedence crucial.'
    }
  },
  'BIPA5-7': {
    sklGrammar: {
      title: 'Sudut Pandang Narasi, Gaya Bahasa & Implikatur Sastra',
      explanation: 'Analyze how shifts in pronoun choice, sensory verbs, and reported speech expose an unreliable narrator’s attitude and support competing literary readings.'
    },
    wawasan: {
      title: 'Jejak Sastra Indonesia Modern',
      explanation: 'From Balai Pustaka and Pujangga Baru to contemporary Indonesian fiction, literary voices often layer personal memory with quiet social commentary and regional texture.'
    }
  },
  'BIPA5-8': {
    sklGrammar: {
      title: 'Eufemisme Institusional & Sintesis Kesaksian Publik',
      explanation: 'Deconstruct vague institutional euphemisms into concrete accountable actors and synthesize conflicting public testimonies without amplifying misinformation.'
    },
    wawasan: {
      title: 'Konsultasi Publik & Bahasa Kebijakan di Indonesia',
      explanation: 'Public hearings (uji publik / dengar pendapat) bring together citizens, academics, and officials; distinguishing consultation from binding consent is a recurring civic theme.'
    }
  },
  'BIPA5-9': {
    sklGrammar: {
      title: 'Variasi Regional, Sapaan Lintas Konteks & Bahasa Lugas Presisi',
      explanation: 'Mediate regional Indonesian expressions and technical jargon into accessible plain language without stigmatizing local varieties or losing analytical precision.'
    },
    wawasan: {
      title: 'Bahasa Indonesia sebagai Bahasa Persatuan di Tengah 700+ Bahasa Daerah',
      explanation: 'Regional accents and loanwords (from Javanese, Sundanese, Minang, Malay, Betawi, Papuan, and Eastern Indonesian varieties) enrich daily Indonesian and carry deep identity value.'
    }
  },
  'BIPA5-10': {
    sklGrammar: {
      title: 'Integrasi Tata Bahasa SKL BIPA 5',
      explanation: 'Consolidates SKL BIPA 5 mastery: expanded relative clauses, ter- nuances, academic nominalization (peN-...-an / per-...-an), formal cohesion, and epistemic precision.'
    },
    wawasan: {
      title: 'Komunikasi Strategis di Forum Komite & Kebijakan',
      explanation: 'At BIPA 5 (Pra-Mahir), learners can defend conditional policy recommendations in Indonesian committees, transparently distinguishing firm findings from provisional estimates.'
    }
  },

  // === BIPA 6 (10 units) ===
  'BIPA6-1': {
    sklGrammar: {
      title: 'Idiom, Peribahasa, Polisemi & Kesesuaian Laras',
      explanation: 'SKL BIPA 6 deepens idiomatic command—matching figurative force, wordplay, and irony to the exact social register without overusing clichés in formal prose.'
    },
    wawasan: {
      title: 'Kekayaan Peribahasa & Ungkapan Nusantara',
      explanation: 'Classical proverbs ("Air beriak tanda tak dalam", "Sambil menyelam minum air") and modern idioms remain vivid in Indonesian speeches, editorials, and everyday wit.'
    }
  },
  'BIPA6-2': {
    sklGrammar: {
      title: 'Penonjolan Fokus ("yang ... -lah") & Analisis Bentuk Sastra',
      explanation: 'Use cleft/focus constructions ("Bentuk narasinyalah yang...") to highlight interpretive claims, withheld perspective, and intertextual allusions in literary essays.'
    },
    wawasan: {
      title: 'Tradisi Kritik Sastra & Alusi Budaya Indonesia',
      explanation: 'Indonesian literature frequently echoes wayang archetypes, oral pantun rhythms, and historical turning points—rewarding readers who attend to both form and cultural allusion.'
    }
  },
  'BIPA6-3': {
    sklGrammar: {
      title: 'Klausa Pengecualian (kecuali apabila, sepanjang tidak) & Terminologi Spesialis',
      explanation: 'Parse the exact scope of legal/technical exceptions, distinguish proxy indicators from outcomes, and mediate conflicting specialist definitions clearly.'
    },
    wawasan: {
      title: 'Bahasa Hukum, Standar Nasional (SNI) & Istilah Bidang Ilmu',
      explanation: 'Indonesian technical and regulatory texts rely on standardized terminology curated by Badan Bahasa (KBBI & Glosarium), where a single qualifier like "kecuali" shifts legal scope.'
    }
  },
  'BIPA6-4': {
    sklGrammar: {
      title: 'Presuposisi Pragmatis & Agen Tersembunyi dalam Pasif Institusional',
      explanation: 'Identify loaded presuppositions in leading questions and recover omitted agents hidden behind agentless institutional passives ("telah ditetapkan", "dilakukan penyesuaian").'
    },
    wawasan: {
      title: 'Analisis Wacana Kritis di Ruang Media & Institusi',
      explanation: 'In Indonesian parliamentary debates, press briefings, and corporate statements, passive phrasing often softens institutional responsibility; spotting who acted is key to critical reading.'
    }
  },
  'BIPA6-5': {
    sklGrammar: {
      title: 'Terjemahan Nuansa Relasional, Ambiguitas & Kehati-hatian Epistemik',
      explanation: 'Preserve relational markers (kami vs. kita, sapaan), deliberate ambiguity, and epistemic hedging when translating or adapting genres between Indonesian and other languages.'
    },
    wawasan: {
      title: 'Kami vs. Kita & Tantangan Penerjemahan Lintas Budaya',
      explanation: 'Indonesian’s inclusive "kita" vs. exclusive "kami" encodes social solidarity that English "we" flattens—a classic benchmark of high-level cross-cultural translation.'
    }
  },
  'BIPA6-6': {
    sklGrammar: {
      title: 'Kesantunan Pragmatis Lanjutan & Penolakan Tidak Langsung',
      explanation: 'Decode indirect refusals ("Nanti saya kabari ya", "Insyaallah diusahakan") and calibrate honorifics as professional or personal relationships evolve.'
    },
    wawasan: {
      title: 'Tepa Selira, Sungkan & Menjaga Muka dalam Interaksi Indonesia',
      explanation: 'Concepts like tepa selira (empathy/restraint) and sungkan (respectful hesitation) shape how Indonesians disagree or decline without fracturing long-term social harmony.'
    }
  },
  'BIPA6-7': {
    sklGrammar: {
      title: 'Penulisan Akademik Panjang, Integrasi Sumber & Delimitasi Kesimpulan',
      explanation: 'Position an original thesis, weave citations by analytical role (mendukung, mengontraskan, membatasi), and delimit validity cleanly under scholarly critique.'
    },
    wawasan: {
      title: 'Standar Penulisan Ilmiah & Etika Sitasi di Perguruan Tinggi Indonesia',
      explanation: 'Indonesian universities enforce strict academic integrity (anti-plagiarism, precise attribution, and EYD V conformity) across theses, dissertations, and national journals.'
    }
  },
  'BIPA6-8': {
    sklGrammar: {
      title: 'Presentasi Berlapis, Adaptasi Lisan Spontan & Jawaban Tantangan Premis',
      explanation: 'Layer extended talks for mixed audiences, pivot explanations in real time, and address premise challenges calmly using focus constructions and accountable closing commitments.'
    },
    wawasan: {
      title: 'Forum Seminar Nasional & Diskusi Panel di Indonesia',
      explanation: 'Indonesian academic and policy panels often feature moderators, discussants (pembahas), and open floor Q&A—demanding poise, concision, and respectful engagement with every questioner.'
    }
  },
  'BIPA6-9': {
    sklGrammar: {
      title: 'Kalimat Kontrafaktual, Rekonsiliasi Data & Kompromi Berprinsip',
      explanation: 'Construct counterfactual arguments ("Seandainya... niscaya..."), reconcile conflicting datasets, and negotiate debate terms toward a principled compromise.'
    },
    wawasan: {
      title: 'Debat Berbasis Data & Semangat Kebinekaan',
      explanation: 'Productive public debate in Indonesia’s plural society (Bhinneka Tunggal Ika) balances rigorous data scrutiny with shared commitment to inclusive, workable solutions.'
    }
  },
  'BIPA6-10': {
    sklGrammar: {
      title: 'Integrasi Tata Bahasa SKL BIPA 6',
      explanation: 'Synthesizes SKL BIPA 6 mastery: focus constructions (yang + -lah), idiom/irony, presupposition analysis, multi-register translation, and capstone oral defense.'
    },
    wawasan: {
      title: 'Kematangan Mahir: Jembatan Bahasa dan Budaya',
      explanation: 'At BIPA 6 (Mahir), learners act not only as fluent speakers but as cultural mediators capable of navigating specialist, academic, and nuanced interpersonal Indonesian.'
    }
  },

  // === BIPA 7 (10 units — Sahabatku Indonesia BIPA 7) ===
  'BIPA1-11': {
    sklGrammar: {
      title: 'Pelafalan Baku (e Pepet/Taling, ng/ny), Sapaan & Negasi bukan/tidak/belum',
      explanation: 'Directly trains SKL BIPA 1 phonological contrasts (sepeda vs sate, bunga, nyanyi), polite kinship address terms (Bapak/Ibu/Kak/Mas/Mbak), and the three-way negation contrast between bukan, tidak, and belum.'
    },
    wawasan: {
      title: 'Tata Krama Sapaan, Pamit, Tangan Kanan & Tradisi Oleh-Oleh',
      explanation: 'Reflects Sahabatku Indonesia BIPA 1 foundations: addressing elders respectfully, announcing departure with pamit, offering items with the right hand, and sharing oleh-oleh from travels.'
    }
  },
  'BIPA2-11': {
    sklGrammar: {
      title: 'Ungkapan Musim Tropis, Perbandingan lebih…daripada/paling & ber-/meN-',
      explanation: 'Consolidates SKL BIPA 2 weather expressions (turun hujan, gerah), polite advice (sebaiknya), comparative/superlative degrees (lebih harum daripada, paling menyegarkan), and everyday ber- vs meN- verbs.'
    },
    wawasan: {
      title: 'Dua Musim Tropis Indonesia & Ragam Kuliner Nusantara',
      explanation: 'Aligned with Sahabatku Indonesia BIPA 2 themes: adapting clothing to musim hujan and musim kemarau, and navigating iconic regional flavors from rendang and soto Betawi to gudeg and sate lilit.'
    }
  },
  'BIPA3-13': {
    sklGrammar: {
      title: 'Pasif di-, Pasif Persona (sudah saya pesan) & Kontras meN-…-kan vs meN-…-i',
      explanation: 'Targets core SKL BIPA 3 morphology: distinguishing third-person di- passives from first/second-person pasif persona, and separating causative/transfer -kan verbs from locative/target -i verbs.'
    },
    wawasan: {
      title: 'Pariwisata Nusantara, Mudik Lebaran, Nyepi & 17 Agustus',
      explanation: 'Aligned with Sahabatku Indonesia BIPA 3 cultural units: responsible marine eco-tourism across Indonesia’s three time zones and understanding major national celebrations from mudik to Nyepi and Independence Day.'
    }
  },
  'BIPA4-13': {
    sklGrammar: {
      title: 'Pasif Ketidaksengajaan ter-, Konfiks Adversatif ke-…-an & Benefaktif meN-…-kan',
      explanation: 'Focuses on SKL BIPA 4 nuanced verb voice: accidental/stative ter- (tertinggal), adversative ke-…-an (kehujanan, kehabisan), benefactive meN-…-kan (membelikan, membawakan), and counter-expectation padahal.'
    },
    wawasan: {
      title: 'Warisan Takbenda (Batik, Wayang, Gamelan), Layanan Imigrasi & Gotong Royong',
      explanation: 'Aligned with Sahabatku Indonesia BIPA 4 civic and heritage topics: UNESCO-recognized Indonesian arts, practical KITAS/immigration counter interactions, and RT/RW kerja bakti mutual cooperation.'
    }
  },
  'BIPA5-11': {
    sklGrammar: {
      title: 'Perluasan Klausa Relatif yang, Nominalisasi peN-…-an/per-…-an & Kohesi Wacana',
      explanation: 'Trains SKL BIPA 5 academic and civic prose: dense noun phrases via nested yang clauses, policy nominalizations (pembangunan, pemberdayaan, pemerataan), bukan…melainkan contrasts, and inter-sentence connectors.'
    },
    wawasan: {
      title: 'Sumpah Pemuda 1928, Bhinneka Tunggal Ika & Konektivitas Maritim Nusantara',
      explanation: 'Aligned with Sahabatku Indonesia BIPA 5 historical and socio-economic themes: how Malay became the inclusive bahasa persatuan, living pluralism from Kakawin Sutasoma, and eastern-western sea-toll logistics.'
    }
  },
  'BIPA6-11': {
    sklGrammar: {
      title: 'Penonjolan Fokus (-lah + yang), Gaya Bahasa Sastra & Retorika Peribahasa/Pantun',
      explanation: 'Exercises SKL BIPA 6 stylistic mastery: cleft focus fronting (bahasa Indonesialah yang…), calibrated proverb deployment, pantun a-b-a-b structure, and literary diction analysis across Indonesian eras.'
    },
    wawasan: {
      title: 'Peribahasa, Pantun UNESCO, Sastra Lintas Angkatan & Diplomasi Budaya BIPA',
      explanation: 'Aligned with Sahabatku Indonesia BIPA 6 literary and diplomatic themes: from Balai Pustaka and Chairil Anwar to contemporary authors and the 2023 UNESCO General Conference recognition of Bahasa Indonesia.'
    }
  },
  'BIPA7-1': {
    sklGrammar: {
      title: 'Modalitas Diplomatik & Konstruksi Konsesi Bersyarat (Negosiasi)',
      explanation: 'SKL BIPA 7 applies deontic and epistemic modality (patut dipertimbangkan, dapat disepakati dengan ketentuan) to frame mutual interests, break deadlocks, and formalize terms.'
    },
    wawasan: {
      title: 'Diplomasi Indonesia & Prinsip Musyawarah dalam Negosiasi Tingkat Tinggi',
      explanation: 'Reflecting Sahabatku Indonesia BIPA 7 Unit 1 (Negosiasi), Indonesian institutional negotiation blends firm preparation with calm, face-saving diplomacy to secure durable agreements.'
    }
  },
  'BIPA7-2': {
    sklGrammar: {
      title: 'Retorika Presentasi Eksekutif & Penafsiran Data Lisan',
      explanation: 'Master authoritative openings, precise verbal interpretation of complex charts, and poised responses to skeptical Q&A using cohesive discourse markers and kalimat efektif.'
    },
    wawasan: {
      title: 'Presentasi Eksekutif & Forum Ilmiah di Indonesia',
      explanation: 'Aligned with Sahabatku Indonesia BIPA 7 Unit 2 (Presentasi), high-stakes Indonesian talks pair formal courtesy with crisp data synthesis and a clear call to action.'
    }
  },
  'BIPA7-3': {
    sklGrammar: {
      title: 'Ragam Surat Lamaran Kerja Baku & Bahasa Wawancara Kepemimpinan',
      explanation: 'Craft persuasive Indonesian application letters conforming to EYD V, articulate measurable leadership impact, and negotiate role expectations with professional tact.'
    },
    wawasan: {
      title: 'Etika Melamar Kerja & Budaya Profesional Lintas Budaya di Indonesia',
      explanation: 'Aligned with Sahabatku Indonesia BIPA 7 Unit 3 (Melamar Pekerjaan), Indonesian hiring values both concrete achievements and cultural fit, humility, and collaborative leadership.'
    }
  },
  'BIPA7-4': {
    sklGrammar: {
      title: 'Koherensi Proposal Strategis: Latar Belakang, Sasaran & Tata Kelola',
      explanation: 'Link problem justification, measurable outputs (luaran terukur), budget rationale, and risk mitigation using tight nominalization and formal causal-purpose syntax.'
    },
    wawasan: {
      title: 'Format Proposal Kegiatan & Hibah Institusional di Indonesia',
      explanation: 'Aligned with Sahabatku Indonesia BIPA 7 Unit 4 (Proposal), Indonesian institutional proposals follow a transparent arc from Latar Belakang and Tujuan to RAB (Rencana Anggaran Biaya) and Jadwal.'
    }
  },
  'BIPA7-5': {
    sklGrammar: {
      title: 'Bahasa Laporan Analitis: Objektivitas, Akar Masalah & Rekomendasi',
      explanation: 'Distill executive summaries, report variance transparently without deflecting root causes, and pair qualitative field evidence with actionable deontic recommendations.'
    },
    wawasan: {
      title: 'Laporan Pertanggungjawaban (LPJ) & Akuntabilitas Organisasi',
      explanation: 'Aligned with Sahabatku Indonesia BIPA 7 Unit 5 (Laporan), formal Indonesian reports balance quantitative accountability with field context so institutions can act constructively.'
    }
  },
  'BIPA7-6': {
    sklGrammar: {
      title: 'Ragam Jurnalistik Baku: Berita Keras vs. Pembingkaian Kebijakan',
      explanation: 'Distinguish inverted-pyramid hard news from framing bias, verify statistical claims, and synthesize multi-source breaking developments in crisp, neutral journalistic Indonesian.'
    },
    wawasan: {
      title: 'Pers Nasional, Kode Etik Jurnalistik & Diskursus Kebijakan Publik',
      explanation: 'Aligned with Sahabatku Indonesia BIPA 7 Unit 6 (Berita Terkini), Indonesia’s press tradition emphasizes cover-both-sides verification and public-interest policy accountability.'
    }
  },
  'BIPA7-7': {
    sklGrammar: {
      title: 'Bahasa Kritik Sastra, Simbolisme & Resensi Buku',
      explanation: 'Deploy literary-critical terminology (alur, sudut pandang, motif, latar sosial) to trace historical currents in Indonesian novels and author balanced, incisive book reviews.'
    },
    wawasan: {
      title: 'Novel Indonesia sebagai Cermin Sejarah dan Masyarakat',
      explanation: 'Aligned with Sahabatku Indonesia BIPA 7 Unit 7 (Novel), Indonesian novels—from Pram, Mangunwijaya, and Nh. Dini to Dee Lestari and Eka Kurniawan—illuminate the nation’s social evolution.'
    }
  },
  'BIPA7-8': {
    sklGrammar: {
      title: 'Bahasa Puitis, Metafora, Satire & Penerjemahan Lirik Lagu',
      explanation: 'Analyze poetic diction, metaphor, irony, and rhythmic phrasing in Indonesian lyrics, balancing semantic fidelity with singability across languages.'
    },
    wawasan: {
      title: 'Musik Indonesia: Keroncong, Dangdut, Pop & Akar Tradisi Daerah',
      explanation: 'Aligned with Sahabatku Indonesia BIPA 7 Unit 8 (Lagu Favorit), Indonesian songwriting weaves regional scales, folk poetry, and sharp social satire (as in Iwan Fals or Efek Rumah Kaca).'
    }
  },
  'BIPA7-9': {
    sklGrammar: {
      title: 'Arsitektur Tajuk Rencana, Opini & Hak Jawab',
      explanation: 'Master editorial architecture—clear stance, anticipated counterarguments, rhetorical restraint, and formal right-of-reply prose without ad hominem drift.'
    },
    wawasan: {
      title: 'Tradisi Tajuk Rencana & Kolom Opini di Media Indonesia',
      explanation: 'Aligned with Sahabatku Indonesia BIPA 7 Unit 9 (Editorial), Indonesian newspapers’ Tajuk Rencana and Opini pages serve as major arenas for civic reflection and public accountability.'
    }
  },
  'BIPA7-10': {
    sklGrammar: {
      title: 'Penulisan Karya Ilmiah, Abstrak, EYD V & Sintesis BIPA 7',
      explanation: 'Synthesizes full SKL BIPA 7 command: publication-grade abstracts, literature synthesis without patchwriting, methodological defense, and strict EYD Edisi V compliance.'
    },
    wawasan: {
      title: 'Badan Bahasa, EYD Edisi V & Penguasaan Paripurna BIPA 7',
      explanation: 'Aligned with Sahabatku Indonesia BIPA 7 Unit 10 (Karya Ilmiah), mastery at BIPA 7 honors both the codified elegance of EYD V and the living cultural nuance of Indonesian society.'
    }
  }
};

export function bipaLevelProfile(levelId) {
  return bipaLevelProfiles[String(levelId || '').toUpperCase()] || null;
}

export function bipaUnitGuide(levelId, unitIndex) {
  const key = `${String(levelId || '').toUpperCase()}-${Number(unitIndex) + 1}`;
  return bipaUnitGuides[key] || null;
}
