// Original BIPA 1–6 supplement lessons aligned with SKL BIPA (Permendikbud No. 27/2017)
// and Sahabatku Indonesia (Badan Bahasa) thematic and grammatical progressions.
function lesson(id,title,subtitle,dialogue,notes,words,questions,task){
  const [,unit,slot]=id.split('-');
  const offset=Number(unit)+Number(slot);
  return {id,title,subtitle,notes,words,task,
    dialogue:dialogue.map(([line,translation],index)=>[index%2?'B':'A',line,translation]),
    quiz:questions.map(([q,correct,...options],index)=>{const answer=(offset+index)%3;options.splice(answer,0,correct);return{q,options,answer};})};
}

export const bipaSupplementUnits={
  BIPA1:'Pronunciation, address terms & etiquette',
  BIPA2:'Tropical seasons, weather & regional cuisine',
  BIPA3:'Archipelago tourism, festivals & passive voice',
  BIPA4:'Indonesian arts, heritage & public services',
  BIPA5:'Indonesian history, diversity & civic discourse',
  BIPA6:'Proverbs, classic literature & cultural diplomacy'
};

export const bipaSupplementLessons=[
  // =========================================================================
  // BIPA 1 · Unit 11: Pronunciation, address terms & etiquette
  // =========================================================================
  lesson('bipa1-11-01','Indonesian sounds: e pepet, e taling & ng/ny','Hear and pronounce key Indonesian vowel and consonant contrasts clearly.',[
    ['Selamat pagi, Bu. Bagaimana cara membaca kata sepeda dan sate?','Good morning, Ma’am. How do you pronounce the words sepeda and sate?'],
    ['Huruf e pada sepeda dibaca lemah, sedangkan pada sate dibaca jelas seperti é.','The letter e in sepeda is pronounced softly (schwa), while in sate it is pronounced clearly like é.'],
    ['Lalu bagaimana bunyi ng dan ny pada kata bunga dan nyanyi?','Then how do ng and ny sound in the words bunga and nyanyi?'],
    ['Keduanya dibaca sebagai satu bunyi lembut, bukan dipisah satu per satu.','Both are pronounced as a single smooth sound, not separated one by one.']
  ],[
    ['Two pronunciations of the letter e','Indonesian uses e pepet (schwa, as in sepeda and kelas) and e taling (clear é, as in sate and meja). Listening to native models helps you distinguish minimal pairs such as tahu vs tau or teras.'],
    ['Digraphs ng, ny, and c','The pairs ng (bunga, siang) and ny (nyanyi, banyak) represent single nasal consonants, and c (cuaca, baca) is always pronounced like English ch in chair.']
  ],[
    ['Lafal','Pronunciation'],
    ['Sepeda','Bicycle'],
    ['Bunga','Flower'],
    ['Nyanyi','To sing'],
    ['Jelas','Clear'],
    ['Lembut','Soft / gentle']
  ],[
    ['How is the first e in sepeda pronounced?','As a soft schwa (e pepet).','As a long English ee.','It is silent.'],
    ['How should ng in bunga be pronounced?','As a single smooth nasal sound.','As two separate stops n then g.','Like English j.'],
    ['Which word contains the clear e taling sound?','Sate','Kelas','Enam'],
    ['What does lafal mean?','Pronunciation','Address term','Polite farewell']
  ],
  'Practice reading aloud five pairs of Indonesian words contrasting e pepet (sepeda, kelas, enam) and e taling (sate, meja, sore), plus ng/ny words (bunga, nyanyi, siang).'),

  lesson('bipa1-11-02','Polite address terms: Bapak, Ibu, Kak, Mas, Mbak','Choose the right Indonesian form of address for age, setting, and region.',[
    ['Permisi, Pak. Apakah ruang kelas BIPA ada di lantai dua?','Excuse me, Sir. Is the BIPA classroom on the second floor?'],
    ['Betul, Mbak. Lurus saja, lalu belok kanan dekat perpustakaan.','That’s right, Miss. Just go straight, then turn right near the library.'],
    ['Terima kasih banyak, Pak. Boleh saya menyapa staf perpustakaan dengan sebutan Kak?','Thank you very much, Sir. May I address the library staff as Kak?'],
    ['Boleh sekali jika usianya sebaya atau sedikit lebih tua, dan gunakan Bapak atau Ibu untuk orang yang lebih senior.','Certainly if they are around your age or slightly older, and use Bapak or Ibu for someone more senior.']
  ],[
    ['Kinship-based address terms (sapaan)','In Indonesian, calling an older person kamu can sound abrupt. Using Bapak/Pak (Sir) and Ibu/Bu (Ma’am) shows respect in both formal and everyday situations.'],
    ['Youth and regional terms','Kak/Kakak is widely used across Indonesia for peers and slightly older staff, while Mas (older brother) and Mbak (older sister) are common in Java.']
  ],[
    ['Sapaan','Form of address'],
    ['Bapak','Sir / Mr. / father'],
    ['Ibu','Ma’am / Mrs. / mother'],
    ['Kakak','Older sibling / polite peer address'],
    ['Sebaya','Of the same age'],
    ['Lantai dua','Second floor']
  ],[
    ['Which address term is safest for a senior teacher or official?','Bapak or Ibu','Kamu','Dik'],
    ['When is Kak appropriate?','For a peer or slightly older staff member across Indonesia.','Only for government ministers.','Only when writing a legal contract.'],
    ['Where is the BIPA classroom in the dialogue?','On the second floor near the library.','On the ground floor by the gate.','Outside the campus.'],
    ['What does sapaan mean?','Form of address','Classroom schedule','Library card']
  ],
  'Write four short Indonesian greetings addressing: a senior professor, a café barista around your age, a market vendor in Yogyakarta, and a new classmate.'),

  lesson('bipa1-11-03','Negation made clear: bukan, tidak & belum','Negate nouns, verbs, adjectives, and unfinished actions accurately.',[
    ['Maaf, apakah kamu sudah makan siang hari ini?','Excuse me, have you eaten lunch today?'],
    ['Belum, saya masih menunggu teman di kantin.','Not yet, I am still waiting for a friend at the canteen.'],
    ['Apakah menu di meja itu nasi goreng?','Is that dish on the table fried rice?'],
    ['Bukan, itu nasi kuning, dan rasanya tidak pedas.','No, that is yellow rice, and it is not spicy.']
  ],[
    ['Bukan vs. tidak','Use bukan to negate nouns and pronouns (Bukan nasi goreng, bukan saya). Use tidak to negate verbs and adjectives (tidak pedas, tidak pergi).'],
    ['Belum for “not yet”','When someone asks Sudah makan?, answer Belum (not yet) rather than Tidak, because belum leaves open that the action will happen later.']
  ],[
    ['Bukan','Not (for nouns)'],
    ['Tidak','Not (for verbs and adjectives)'],
    ['Belum','Not yet'],
    ['Sudah','Already'],
    ['Nasi kuning','Turmeric yellow rice'],
    ['Pedas','Spicy']
  ],[
    ['Which negation correctly completes: Itu ___ buku saya?','Bukan','Tidak','Belum'],
    ['How do you politely answer “Sudah makan?” if you have not eaten yet?','Belum.','Bukan.','Jangan.'],
    ['Which negation fits an adjective like pedas?','Tidak pedas','Bukan pedas','Belum pedas'],
    ['What dish is on the table in the dialogue?','Nasi kuning','Nasi goreng','Sate ayam']
  ],
  'Write six simple Indonesian sentences: two with bukan (nouns), two with tidak (verbs/adjectives), and two with belum (unfinished daily routines).'),

  lesson('bipa1-11-04','Polite leave-taking, right hand & everyday etiquette','Use permisi, pamit, and culturally appropriate gestures in Indonesian visits.',[
    ['Bu Sari, hari sudah sore. Saya pamit pulang dulu, ya.','Mrs. Sari, it is getting late afternoon. I will take my leave to go home now.'],
    ['Baik, terima kasih sudah mampir. Hati-hati di jalan, ya.','Alright, thank you for stopping by. Be careful on the road.'],
    ['Permisi, ini oleh-oleh kecil untuk keluarga Ibu.','Excuse me, this is a small gift for your family.'],
    ['Wah, terima kasih banyak! Mari saya antar sampai gerbang depan.','Oh, thank you very much! Let me walk you to the front gate.']
  ],[
    ['Taking leave with pamit','Leaving quietly without saying goodbye can feel impolite in Indonesia. Saying Saya pamit dulu signals warmth and respect toward your host.'],
    ['Right-hand etiquette and oleh-oleh','Always give and receive items—such as gifts (oleh-oleh) or money—with your right hand (or both hands). Bringing a small snack from a trip is a cherished custom.']
  ],[
    ['Pamit','To take one’s leave / say goodbye'],
    ['Mampir','To stop by / drop in'],
    ['Hati-hati di jalan','Be careful on the road / safe travels'],
    ['Oleh-oleh','Souvenir / gift brought from a trip'],
    ['Tangan kanan','Right hand'],
    ['Gerbang depan','Front gate']
  ],[
    ['What does “Saya pamit pulang dulu” express?','A polite announcement that you are heading home.','A request to stay overnight.','An apology for arriving late.'],
    ['How should you hand over oleh-oleh in Indonesia?','With your right hand or both hands.','With your left hand only.','By placing it on the floor without speaking.'],
    ['What is a natural host reply when a guest leaves?','Hati-hati di jalan, ya.','Selamat pagi.','Bukan saya.'],
    ['What does mampir mean?','To stop by','To cook','To borrow']
  ],
  'Role-play a four-line Indonesian leave-taking dialogue with a host family, using pamit, mampir, oleh-oleh, and hati-hati di jalan.'),

  // =========================================================================
  // BIPA 2 · Unit 11: Tropical seasons, weather & regional cuisine
  // =========================================================================
  lesson('bipa2-11-01','Indonesia’s two tropical seasons: hujan & kemarau','Describe Indonesia’s rainy and dry seasons and plan daily activities around them.',[
    ['Bulan Januari di Bandung biasanya sering turun hujan pada sore hari.','In January in Bandung, it usually rains often in the late afternoon.'],
    ['Benar, sekarang sedang musim hujan, jadi saya selalu membawa payung lipat di tas.','Right, it is currently the rainy season, so I always carry a folding umbrella in my bag.'],
    ['Kalau musim kemarau mulai bulan apa di sini?','Around which month does the dry season start here?'],
    ['Biasanya sekitar bulan Mei sampai September, udaranya lebih cerah dan cocok untuk jalan-jalan.','Usually around May to September, the air is brighter and great for traveling around.']
  ],[
    ['Two tropical seasons','Instead of four seasons, Indonesia has musim hujan (rainy season, roughly October–April) and musim kemarau (dry season, roughly May–September).'],
    ['Expressing weather naturally','Indonesian often pairs turun hujan (rain falls) or cuaca cerah/mendung (sunny/overcast weather) without a dummy subject like English “it”.']
  ],[
    ['Musim hujan','Rainy season'],
    ['Musim kemarau','Dry season'],
    ['Payung lipat','Folding umbrella'],
    ['Mendung','Overcast / cloudy'],
    ['Cerah','Bright / sunny'],
    ['Lembap','Humid']
  ],[
    ['Which two seasons does Indonesia experience?','Musim hujan and musim kemarau.','Musim dingin and musim semi.','Only dry weather all year.'],
    ['Why does Speaker B keep a folding umbrella in their bag?','Because it is the rainy season and afternoon rain is frequent.','Because it is snowing in Bandung.','Because umbrellas are required inside libraries.'],
    ['When does the dry season typically occur in the dialogue?','Around May to September.','Only in December.','Every February.'],
    ['What does mendung mean?','Overcast / cloudy','Very cold','Dry wind']
  ],
  'Write a short 6-sentence Indonesian paragraph comparing musim hujan and musim kemarau in a city in Indonesia, mentioning what you wear and carry in each season.'),

  lesson('bipa2-11-02','Dressing for tropical heat and sudden downpours','Talk about breathable clothing, humidity, and practical weather advice.',[
    ['Hari ini cuaca di Jakarta panas dan cukup lembap, ya.','Today the weather in Jakarta is hot and quite humid, isn’t it?'],
    ['Iya, sebaiknya pakai baju katun yang tipis supaya tidak gerah saat naik kereta.','Yes, it is better to wear thin cotton clothes so you do not feel stifled on the train.'],
    ['Awan di barat mulai gelap; sepertinya sebentar lagi akan hujan deras.','The clouds in the west are getting dark; it looks like it will rain heavily soon.'],
    ['Untung saya memakai jaket anti-air dan sandal yang cepat kering.','Luckily I am wearing a waterproof jacket and sandals that dry quickly.']
  ],[
    ['Gerah vs. panas','Panas describes hot temperature or food, while gerah describes the uncomfortable, sticky feeling of tropical heat and humidity.'],
    ['Advice with sebaiknya','Sebaiknya (it is best / you had better) gives gentle, practical suggestions without sounding bossy.']
  ],[
    ['Gerah','Stifled / uncomfortably warm and humid'],
    ['Baju katun','Cotton shirt / clothes'],
    ['Hujan deras','Heavy rain / downpour'],
    ['Jaket anti-air','Waterproof jacket'],
    ['Cepat kering','Quick-drying'],
    ['Sebaiknya','Preferably / it is better to']
  ],[
    ['What does gerah specifically describe?','Feeling uncomfortably hot and sticky in humid weather.','Feeling freezing cold in the mountains.','Feeling hungry before dinner.'],
    ['Why does Speaker B recommend thin cotton clothing?','So you do not feel stifled on the train.','Because cotton is waterproof.','Because trains are very cold.'],
    ['What sign tells Speaker A that heavy rain is coming?','Dark clouds in the west.','Strong snow in the north.','A dry breeze at noon.'],
    ['Which word politely introduces practical advice?','Sebaiknya','Bukan','Belum']
  ],
  'Write five Indonesian weather tips using sebaiknya for a newcomer visiting Jakarta or Bali during the transition between dry and rainy seasons.'),

  lesson('bipa2-11-03','Tasting regional dishes of Nusantara','Order iconic Indonesian regional foods and describe flavors and ingredients.',[
    ['Saya ingin mencoba makanan khas daerah di rumah makan ini. Apa yang paling terkenal?','I would like to try regional specialties at this restaurant. What is the most famous dish?'],
    ['Kalau suka rasa gurih dan berbumbu kuat, cobalah rendang dari Sumatra Barat atau soto Betawi.','If you like savory and richly spiced flavors, try rendang from West Sumatra or soto Betawi.'],
    ['Bagaimana dengan gudeg dari Yogyakarta? Apakah rasanya pedas?','What about gudeg from Yogyakarta? Does it taste spicy?'],
    ['Tidak, gudeg terbuat dari nangka muda dan rasanya manis, biasanya disajikan bersama sambal terpisah.','No, gudeg is made from young jackfruit and tastes sweet, usually served with chili sauce on the side.']
  ],[
    ['Regional flavor profiles','Indonesian cuisine varies widely by region: Padang/Minangkabau dishes like rendang are rich and spicy, while Central Javanese dishes like gudeg lean sweet and savory.'],
    ['Ordering politely with terbuat dari & terpisah','Asking Terbuat dari apa? (What is it made of?) and requesting sambal terpisah (chili sauce on the side) helps learners manage spice levels and dietary needs.']
  ],[
    ['Makanan khas','Regional specialty food'],
    ['Gurih','Savory / umami'],
    ['Rendang','Slow-braised spiced beef from West Sumatra'],
    ['Gudeg','Sweet young-jackfruit stew from Yogyakarta'],
    ['Nangka muda','Young jackfruit'],
    ['Terpisah','Separate / on the side']
  ],[
    ['Where does rendang originate?','West Sumatra.','Yogyakarta.','Bali.'],
    ['What is the main ingredient and flavor of gudeg?','Young jackfruit with a sweet flavor.','Fried fish with a sour broth.','Spicy noodles with peanut sauce.'],
    ['Why is sambal terpisah helpful when ordering?','It lets you add chili sauce to taste on the side.','It makes the dish cheaper.','It means no rice is included.'],
    ['What does gurih mean?','Savory / rich','Bitter','Frozen']
  ],
  'Describe three Indonesian regional dishes in 6–8 Indonesian sentences: state where each comes from, its main ingredient (terbuat dari), and its taste (manis, gurih, pedas).'),

  lesson('bipa2-11-04','Comparing places and foods: lebih…daripada & paling','Make natural comparisons and use everyday ber- and meN- verbs.',[
    ['Menurutmu, mana yang lebih enak: sate ayam Madura atau sate lilit Bali?','In your opinion, which is tastier: Madura chicken satay or Balinese sate lilit?'],
    ['Keduanya enak, tetapi sate lilit lebih harum karena memakai serai dan parutan kelapa.','Both are delicious, but sate lilit is more fragrant because it uses lemongrass and grated coconut.'],
    ['Kalau minuman segar saat cuaca panas, es kelapa muda tetap yang paling saya sukai.','For a refreshing drink in hot weather, young coconut ice is still the one I like most.'],
    ['Setuju! Setelah berjalan kaki di pasar, minum es kelapa muda memang terasa paling menyegarkan.','Agreed! After walking around the market, drinking young coconut ice really feels the most refreshing.']
  ],[
    ['Comparative & superlative patterns','Use lebih + adjective + daripada for “more … than” (lebih harum daripada), and paling + adjective or ter- for “the most …” (paling menyegarkan).'],
    ['Everyday ber- vs. meN- verbs','Berjalan (to walk) uses ber- for intransitive daily activity, while memakai (to use/wear) uses meN- with a direct object (serai dan kelapa).']
  ],[
    ['Lebih…daripada','More … than'],
    ['Paling','Most (superlative)'],
    ['Harum','Fragrant'],
    ['Serai','Lemongrass'],
    ['Es kelapa muda','Young coconut iced drink'],
    ['Menyegarkan','Refreshing']
  ],[
    ['Why does Speaker B find sate lilit more fragrant?','Because it uses lemongrass and grated coconut.','Because it is served cold.','Because it has no spices.'],
    ['Which pattern expresses “the most refreshing”?','Paling menyegarkan','Lebih menyegarkan daripada','Belum menyegarkan'],
    ['What verb prefix appears in berjalan kaki?','ber- (intransitive activity)','di- (passive)','ke- (accidental)'],
    ['What drink does Speaker A like most in hot weather?','Es kelapa muda','Kopi panas','Teh tawar']
  ],
  'Write six Indonesian comparison sentences comparing two Indonesian cities, two dishes, and two drinks using lebih…daripada, paling, and at least two ber-/meN- verbs.'),

  // =========================================================================
  // BIPA 3 · Unit 13: Archipelago tourism, festivals & passive voice
  // =========================================================================
  lesson('bipa3-13-01','Planning an archipelago trip: Yogyakarta to Raja Ampat','Discuss Indonesian destinations, heritage sites, and eco-tourism ethics.',[
    ['Liburan semester depan kami berencana mengunjungi Yogyakarta dan Danau Toba sebelum terbang ke Raja Ampat.','Next semester break we plan to visit Yogyakarta and Lake Toba before flying to Raja Ampat.'],
    ['Rute itu menarik sekali, tetapi sebaiknya jadwalnya tidak terlalu padat karena jarak antarpulau di Indonesia cukup jauh.','That route is very exciting, but the schedule should not be too packed because inter-island distances in Indonesia are quite far.'],
    ['Di Raja Ampat, terumbu karangnya dilindungi secara ketat sehingga wisatawan diminta tidak menyentuh karang saat menyelam.','In Raja Ampat, the coral reefs are strictly protected so tourists are asked not to touch the coral while diving.'],
    ['Bagus sekali; wisata bahari memang harus dijalankan bersama masyarakat lokal agar kelestarian alamnya tetap terjaga.','That is great; marine tourism truly must be run together with local communities so nature’s preservation stays protected.']
  ],[
    ['Passive di- for rules and conservation','Indonesian strongly favors passive di- when the focus is on what is protected or expected: terumbu karangnya dilindungi (the reefs are protected), wisatawan diminta (tourists are asked).'],
    ['Archipelago geography awareness','Indonesia spans three time zones (WIB, WITA, WIT) and over 17,000 islands; planning realistic transit days is essential for multi-island travel.']
  ],[
    ['Wisata bahari','Marine tourism'],
    ['Terumbu karang','Coral reef'],
    ['Dilindungi','Is/are protected'],
    ['Antarpulau','Inter-island'],
    ['Kelestarian alam','Environmental preservation'],
    ['Masyarakat lokal','Local community']
  ],[
    ['Why does Speaker B caution against a packed schedule?','Because inter-island distances across Indonesia are quite far.','Because flights only run once a month.','Because Yogyakarta is closed during holidays.'],
    ['What conservation rule applies in Raja Ampat?','Tourists are asked not to touch the coral reefs while diving.','Boats are banned from entering the province.','Visitors must bring their own coral.'],
    ['Why is passive di- used in “terumbu karangnya dilindungi”?','It highlights the protected reefs and institutional rule rather than a single actor.','It refers only to past actions.','It makes the sentence informal slang.'],
    ['What does wisata bahari mean?','Marine tourism','Mountain climbing','City shopping']
  ],
  'Write a 120-word Indonesian travel plan for two Indonesian islands (such as Yogyakarta and Bali or Danau Toba), using at least three passive di- verbs to explain local rules and attractions.'),

  lesson('bipa3-13-02','Indonesian festivals: Lebaran, Nyepi & 17 Agustus','Understand major national and cultural celebrations across Indonesia.',[
    ['Mengapa menjelang hari raya Idulfitri stasiun kereta dan terminal bus selalu penuh sesak?','Why are train stations and bus terminals always packed ahead of Eid al-Fitr?'],
    ['Karena jutaan orang melakukan tradisi mudik untuk berkumpul dan bersilaturahmi dengan keluarga di kampung halaman.','Because millions of people observe the mudik homecoming tradition to gather and reconnect with family in their hometown.'],
    ['Berbeda sekali dengan suasana Hari Raya Nyepi di Bali yang seluruh pulaunya hening selama dua puluh empat jam, ya.','Quite different from Nyepi Day in Bali, when the entire island is silent for twenty-four hours, right?'],
    ['Betul, sedangkan pada tujuh belas Agustus warga merayakan Hari Kemerdekaan dengan upacara bendera dan lomba kampung yang meriah.','Right, whereas on August seventeenth residents celebrate Independence Day with a flag ceremony and lively neighborhood games.']
  ],[
    ['Cultural diversity in national holidays','Indonesia officially recognizes major religious and national holidays, including Idulfitri (Lebaran), Nyepi (Balinese Day of Silence), Waisak, Natal, Imlek, and Hari Kemerdekaan (17 Agustus).'],
    ['Contrasting customs with sedangkan','Sedangkan (whereas/while) links two contrasting facts cleanly within one sentence, ideal for comparing traditions across regions.']
  ],[
    ['Mudik','Annual homecoming travel before major holidays'],
    ['Silaturahmi','Warm social/family gathering and reconnecting'],
    ['Kampung halaman','Hometown / ancestral village'],
    ['Hari Raya Nyepi','Balinese Hindu Day of Silence'],
    ['Upacara bendera','Flag-raising ceremony'],
    ['Lomba kampung','Neighborhood Independence Day games']
  ],[
    ['What is the purpose of mudik before Idulfitri?','To travel home and reconnect with family in one’s hometown.','To stay indoors in complete silence for 24 hours.','To attend a university graduation.'],
    ['What distinguishes Hari Raya Nyepi in Bali?','The entire island observes twenty-four hours of silence.','Neighborhoods hold outdoor fireworks all night.','Intercity trains run at double frequency.'],
    ['How do communities typically celebrate 17 Agustus?','With flag ceremonies and lively neighborhood games.','By closing all public squares for a week.','By fasting from sunrise to sunset.'],
    ['What is the function of sedangkan in the final turn?','To contrast Nyepi with Independence Day celebrations.','To express a cause-and-effect reason.','To ask a polite yes/no question.']
  ],
  'Write an Indonesian comparison paragraph (120 words) contrasting two Indonesian celebrations (such as Lebaran, Nyepi, or 17 Agustus) using sedangkan and berbeda dengan.'),

  lesson('bipa3-13-03','Passive voice in action: pasif di- & pasif persona','Switch smoothly between third-person di- passive and first/second-person passive.',[
    ['Tiket kereta menuju Yogyakarta sudah saya pesan semalam lewat aplikasi resmi.','I already booked the train tickets to Yogyakarta last night via the official app.'],
    ['Bagus! Penginapannya juga sudah dikonfirmasi oleh pihak hotel pagi tadi.','Great! The accommodation was also confirmed by the hotel this morning.'],
    ['Peta rute kuliner yang kamu kirim kemarin akan kami bawa selama perjalanan.','We will bring the culinary route map that you sent yesterday during the trip.'],
    ['Jangan lupa jadwal kunjungan museumnya dicek lagi karena beberapa museum tutup pada hari Senin.','Do not forget to check the museum visiting schedule again because several museums close on Mondays.']
  ],[
    ['Two Indonesian passive patterns (SKL BIPA 3)','Use di- + verb (+ oleh + 3rd person) for third-person agents: dikonfirmasi oleh pihak hotel. For 1st/2nd person agents (saya, kamu, kami, Anda), drop di- and place the pronoun directly before the bare verb stem: sudah saya pesan, akan kami bawa.'],
    ['No intervening words in pasif persona','Aspect markers like sudah or akan go BEFORE the pronoun in pasif persona (sudah saya pesan, never *saya sudah pesan* in strict passive structure with fronted object).']
  ],[
    ['Sudah saya pesan','Has been booked by me'],
    ['Dikonfirmasi','Confirmed (passive)'],
    ['Akan kami bawa','Will be brought by us'],
    ['Penginapan','Lodging / accommodation'],
    ['Pihak hotel','The hotel management / side'],
    ['Jadwal kunjungan','Visiting schedule']
  ],[
    ['Which sentence correctly uses first-person passive (pasif persona)?','Tiket itu sudah saya pesan.','Tiket itu sudah dipesan saya.','Tiket itu saya sudah dipesan.'],
    ['Why does “sudah dikonfirmasi oleh pihak hotel” use di-?','Because the agent (pihak hotel) is third person.','Because it is an imperative command.','Because it describes an accidental event.'],
    ['Why should the travelers recheck the museum schedule?','Because several museums close on Mondays.','Because museums only open at midnight.','Because tickets are sold only on trains.'],
    ['Where does akan sit in “akan kami bawa”?','Directly before the pronoun kami.','Between kami and bawa.','At the end of the verb bawa.']
  ],
  'Rewrite five active Indonesian travel sentences into passive voice: three using third-person di- and two using first/second-person pasif persona (sudah saya…, akan kami…).'),

  lesson('bipa3-13-04','Precision with meN-…-kan vs. meN-…-i','Distinguish causative/benefactive -kan verbs from locative/repetitive -i verbs.',[
    ['Pemandu wisata menjelaskan sejarah Candi Prambanan sambil menemani rombongan berkeliling kompleks.','The tour guide explained the history of Prambanan Temple while accompanying the group around the complex.'],
    ['Ia juga mengingatkan kami agar selalu menghormati area suci yang masih dipakai untuk sembahyang.','They also reminded us to always respect the sacred areas still used for prayer.'],
    ['Setelah tur selesai, panitia membagikan buku saku dan mengantar kami kembali ke penginapan.','After the tour ended, the committee distributed pocket guides and escorted us back to the lodging.'],
    ['Pengalaman itu benar-benar memperkaya pemahaman saya tentang warisan budaya Nusantara.','That experience truly enriched my understanding of the archipelago’s cultural heritage.']
  ],[
    ['meN-…-kan (causative / transferring)','Verbs with -kan often move an object or cause a state: menjelaskan (make clear/explain), membagikan (distribute to others), mengingatkan (cause someone to remember).'],
    ['meN-…-i (locative / directed at a person or place)','Verbs with -i target a recipient or location directly: menemani rombongan (accompany the group), menghormati area suci (respect the sacred area), mengunjungi candi (visit the temple).']
  ],[
    ['Menjelaskan','To explain / clarify'],
    ['Menemani','To accompany'],
    ['Mengingatkan','To remind'],
    ['Menghormati','To respect'],
    ['Membagikan','To distribute / hand out'],
    ['Warisan budaya','Cultural heritage']
  ],[
    ['What is the core difference between menemani and membagikan?','Menemani targets a person directly (-i), while membagikan transfers an item (-kan).','Menemani is passive and membagikan is active.','Both can only be used for food.'],
    ['Why did the guide remind the group about sacred areas?','Because some areas are still actively used for prayer.','Because photography is encouraged inside shrines.','Because the temple closes at noon.'],
    ['Which verb in the dialogue means “to enrich”?','Memperkaya','Mengantar','Berkeliling'],
    ['What did the committee distribute after the tour?','Pocket guides (buku saku).','Train tickets.','Umbrellas.']
  ],
  'Write six Indonesian sentences about a cultural visit, pairing three meN-…-kan verbs (menjelaskan, membagikan, mengingatkan) with three meN-…-i verbs (mengunjungi, menemani, menghormati).'),

  // =========================================================================
  // BIPA 4 · Unit 13: Indonesian arts, heritage & public services
  // =========================================================================
  lesson('bipa4-13-01','Batik, wayang & gamelan: living intangible heritage','Discuss the craftsmanship and social philosophy behind Indonesian traditional arts.',[
    ['Banyak orang mengira batik hanyalah motif kain, padahal batik sebenarnya adalah teknik perintangan warna menggunakan malam dan canting.','Many people assume batik is merely a fabric pattern, whereas batik is actually a wax-resist dyeing technique using wax and a canting spout.'],
    ['Prosesnya pun membutuhkan ketelatenan tinggi; sehelai batik tulis halus bisa memakan waktu berbulan-bulan hingga rampung.','Its process also demands great patience; a single piece of fine hand-drawn batik can take months to finish.'],
    ['Hal serupa terlihat pada pertunjukan wayang kulit dan gamelan, di mana dalang serta para pengrawit harus menjaga keselarasan sepanjang malam.','Something similar appears in wayang kulit and gamelan performances, where the puppeteer and musicians must maintain harmony throughout the night.'],
    ['Tidak mengherankan bila ketiganya diakui sebagai warisan budaya takbenda yang terus dihidupkan oleh perajin muda masa kini.','It is no surprise that all three are recognized as intangible cultural heritage kept alive by today’s young artisans.']
  ],[
    ['Padahal for correcting misconceptions','Padahal (whereas in fact / when actually) is a hallmark of BIPA 4 discourse for countering common assumptions politely and precisely.'],
    ['UNESCO-recognized Indonesian arts','Indonesian batik (2009), wayang puppet theater (2003), angklung (2010), and gamelan (2021) are recognized by UNESCO as Intangible Cultural Heritage (warisan budaya takbenda).']
  ],[
    ['Batik tulis','Hand-drawn wax-resist batik'],
    ['Canting','Copper spout tool for applying liquid wax'],
    ['Ketelatenan','Meticulous patience / perseverance'],
    ['Dalang','Wayang shadow-puppet master'],
    ['Warisan takbenda','Intangible heritage'],
    ['Keselarasan','Harmony / alignment']
  ],[
    ['What misconception does Speaker A correct with padahal?','That batik is merely a printed pattern rather than a wax-resist technique.','That batik is only worn in Bali.','That batik cannot be made by young artisans.'],
    ['What tool is used to apply liquid wax (malam) in batik tulis?','Canting','Gamelan','Wayang'],
    ['Who leads a wayang kulit performance alongside the gamelan musicians?','The dalang (puppet master).','The museum curator.','The local mayor.'],
    ['What does ketelatenan mean?','Meticulous patience','Rapid production','Loud applause']
  ],
  'Write a 150-word Indonesian cultural feature explaining one Indonesian traditional art (batik, wayang, gamelan, or angklung), using padahal to address one common misconception.'),

  lesson('bipa4-13-02','Navigating immigration & public bureaucracy in Indonesia','Handle KITAS extensions, bank accounts, and official counters in formal Indonesian.',[
    ['Selamat siang, Pak. Saya ingin mengajukan perpanjangan izin tinggal terbatas dan sudah mendaftar antrean secara daring.','Good afternoon, Sir. I would like to apply for a limited stay permit extension and have already registered for the queue online.'],
    ['Baik, silakan serahkan paspor asli, surat sponsor dari kampus, serta salinan domisili terbaru untuk diperiksa petugas.','Certainly; please hand over your original passport, the sponsor letter from your university, and a copy of your latest residence certificate for officer verification.'],
    ['Semua berkas sudah saya lengkapi dalam map ini; kira-kira berapa hari kerja proses perekaman biometrik dan penerbitannya?','I have compiled all documents in this folder; roughly how many working days does the biometric capture and issuance process take?'],
    ['Jika berkas dinyatakan lengkap, pengambilan foto dilakukan hari ini dan izin tinggal elektronik akan terbit dalam lima hari kerja.','If the dossier is declared complete, the photo capture is done today and the electronic stay permit will be issued within five working days.']
  ],[
    ['Public service vocabulary','Key Indonesian administrative terms for foreign residents include izin tinggal terbatas (KITAS/ITAS), surat sponsor, surat domisili, berkas (dossier/documents), and hari kerja (working days).'],
    ['Polite institutional requests','Using Saya ingin mengajukan… (I wish to apply for…) and kira-kira berapa hari kerja… maintains respectful bureaucratic register at Indonesian public counters.']
  ],[
    ['Izin tinggal terbatas','Limited stay permit (ITAS/KITAS)'],
    ['Antrean daring','Online queue / appointment'],
    ['Surat sponsor','Sponsor letter'],
    ['Berkas','Official documents / dossier'],
    ['Perekaman biometrik','Biometric capture'],
    ['Hari kerja','Working days']
  ],[
    ['Which three documents does the officer request?','Original passport, university sponsor letter, and latest residence certificate copy.','Driver’s license, plane ticket, and hotel receipt.','Student ID, bank card, and birth certificate.'],
    ['How long does electronic stay permit issuance take if the dossier is complete?','Within five working days.','Within two months.','Only after leaving the country.'],
    ['What does mengajukan mean in bureaucratic Indonesian?','To submit / apply for','To cancel','To photocopy'],
    ['When is the photo/biometric step completed if files are complete?','On the same day.','Next month.','By mail only.']
  ],
  'Draft a six-turn Indonesian dialogue at an Indonesian immigration office or bank counter: request a service with mengajukan, confirm required berkas, and ask about processing time.'),

  lesson('bipa4-13-03','Accidental passive ter- & adversative ke-…-an','Express unintended outcomes, states, and unexpected experiences naturally.',[
    ['Maaf saya agak terlambat; tadi berkas domisili saya tertinggal di meja kos sehingga harus kembali dulu.','Sorry I am a bit late; earlier my residence certificate was accidentally left on my boarding-house desk so I had to go back first.'],
    ['Tidak masalah, yang penting dokumennya tidak sampai hilang dan nomor antreannya masih berlaku.','No problem; what matters is that the document was not lost and the queue number is still valid.'],
    ['Di jalan tadi saya juga sempat kehujanan deras karena lupa membawa jas hujan.','On the way here I also got caught in heavy rain because I forgot to bring a raincoat.'],
    ['Untung ruang tunggu kantor ini berpendingin udara ringan, jadi baju Anda bisa cepat kering sebelum dipanggil.','Luckily this office waiting room has light air-conditioning, so your clothes can dry quickly before you are called.']
  ],[
    ['Accidental / stative passive ter- (SKL BIPA 4)','Prefix ter- marks an unintentional action or resulting state: tertinggal (accidentally left behind), terkunci (locked), tertulis (written). Compare with intentional ditinggalkan (deliberately left).'],
    ['Adversative circumfix ke-…-an','Ke-…-an expresses being negatively affected by an external event: kehujanan (caught in the rain), kesiangan (overslept), kehabisan (ran out of).']
  ],[
    ['Tertinggal','Accidentally left behind'],
    ['Kehujanan','Caught in the rain'],
    ['Berlaku','Valid / in effect'],
    ['Jas hujan','Raincoat'],
    ['Kesiangan','Overslept / caught by late morning'],
    ['Kehabisan','Ran out of (adversely)']
  ],[
    ['Why does Speaker A say tertinggal instead of ditinggalkan?','Because leaving the document behind was accidental, not deliberate.','Because it happened in the future.','Because tertinggal is formal slang.'],
    ['What grammatical meaning does ke-…-an carry in kehujanan?','Being adversely affected by rain (caught in the rain).','Enjoying a rainy vacation.','Forecasting next week’s weather.'],
    ['Why is Speaker A’s late arrival still manageable?','The document was not lost and the queue number is still valid.','The office is closed until tomorrow.','Online queues do not expire for a year.'],
    ['Which word means “ran out of” in an inconvenient way?','Kehabisan','Berlaku','Tertulis']
  ],
  'Write six Indonesian sentences recounting a hectic errand day: use three ter- verbs (tertinggal, terkunci, tertutup) and three ke-…-an verbs (kehujanan, kesiangan, kehabisan).'),

  lesson('bipa4-13-04','Benefactive meN-…-kan & community gotong royong','Describe helping others and collective neighborhood cooperation in Indonesia.',[
    ['Setiap Minggu pagi warga di lingkungan kami mengadakan kerja bakti untuk membersihkan selokan sebelum puncak musim hujan.','Every Sunday morning residents in our neighborhood hold a community cleanup to clear the drains before the peak of the rainy season.'],
    ['Kemarin Pak RT juga membelikan peralatan tambahan dan menyiapkan minuman hangat bagi seluruh peserta.','Yesterday the neighborhood chief also bought extra tools and prepared warm drinks for all participants.'],
    ['Semangat gotong royong seperti ini membuat pendatang baru cepat merasa diterima di tengah masyarakat.','A spirit of mutual cooperation like this helps newcomers quickly feel welcomed in the community.'],
    ['Betul, saya pun senang bisa ikut membawakan makanan ringan buatan sendiri untuk dibagikan saat istirahat.','True, I was also happy to bring homemade snacks for everyone to share during the break.']
  ],[
    ['Benefactive meN-…-kan','When a verb takes a beneficiary, meN-…-kan means doing something FOR someone else: membelikan peralatan (buy tools for others), membawakan makanan (bring food for others), membuatkan teh (make tea for someone).'],
    ['Gotong royong & RT/RW','Gotong royong (mutual community cooperation) and local neighborhood units (RT/RW) are pillars of Indonesian civic life, visible in kerja bakti cleanups and neighborhood events.']
  ],[
    ['Gotong royong','Mutual community cooperation'],
    ['Kerja bakti','Voluntary community service / cleanup'],
    ['Pak RT','Neighborhood unit head (Rukun Tetangga)'],
    ['Membelikan','To buy (something) for someone'],
    ['Membawakan','To bring (something) for someone'],
    ['Selokan','Drainage channel / gutter']
  ],[
    ['Why do residents hold kerja bakti before the peak rainy season?','To clear neighborhood drains and prevent flooding.','To build a new shopping mall.','To practice for a sports tournament.'],
    ['What does the -kan suffix add in “membelikan peralatan”?','A benefactive meaning—buying tools for the participants.','An accidental event.','A past-tense marker.'],
    ['Who is Pak RT in an Indonesian neighborhood?','The head of the local neighborhood unit (Rukun Tetangga).','A national cabinet minister.','A university dean.'],
    ['How does gotong royong affect newcomers?','It helps them feel welcomed and integrated into the community.','It exempts them from speaking Indonesian.','It requires paying an entry fee.']
  ],
  'Write a 150-word Indonesian reflection on a community event or gotong royong experience, using at least four benefactive meN-…-kan verbs (membelikan, membawakan, membuatkan, menyiapkan).'),

  // =========================================================================
  // BIPA 5 · Unit 11: Indonesian history, diversity & civic discourse
  // =========================================================================
  lesson('bipa5-11-01','Sumpah Pemuda 1928 & the birth of Bahasa Indonesia','Analyze how the 1928 Youth Pledge shaped Indonesian national unity and language policy.',[
    ['Menarik sekali bahwa jauh sebelum kemerdekaan tahun seribu sembilan ratus empat puluh lima, para pemuda telah menyepakati bahasa Indonesia sebagai bahasa persatuan pada Kongres Pemuda kedua tahun seribu sembilan ratus dua puluh delapan.','It is remarkable that long before independence in 1945, youths had already agreed on Indonesian as the language of unity at the Second Youth Congress in 1928.'],
    ['Keputusan memilih bahasa Melayu sebagai fondasi bahasa nasional yang inklusif justru meredam persaingan antardaerah yang memiliki penutur jauh lebih besar.','The decision to choose Malay as the foundation of an inclusive national language actually defused rivalry among regions with much larger speaker populations.'],
    ['Dengan demikian, bahasa Indonesia berkembang bukan sebagai alat dominasi satu suku, melainkan sebagai jembatan komunikasi lintas kepulauan.','Thus, Indonesian developed not as an instrument of domination by one ethnic group, but as a communication bridge across the archipelago.'],
    ['Warisan sejarah itulah yang menjelaskan mengapa hingga kini pemeliharaan bahasa daerah tetap berjalan berdampingan dengan penguatan bahasa nasional.','That historical legacy explains why to this day the preservation of regional languages continues side by side with strengthening the national language.']
  ],[
    ['Bukan…melainkan in formal argument','Bukan sebagai X, melainkan sebagai Y sharpens analytical contrasts in academic and civic Indonesian far more effectively than casual tapi.'],
    ['Language policy triad (Trigatra Bangun Bahasa)','Badan Bahasa promotes Utamakan Bahasa Indonesia, Lestarikan Bahasa Daerah, Kuasai Bahasa Asing—balancing national unity with over 700 regional languages.']
  ],[
    ['Sumpah Pemuda','The 1928 Youth Pledge'],
    ['Bahasa persatuan','Language of unity'],
    ['Inklusif','Inclusive'],
    ['Meredam persaingan','To defuse rivalry'],
    ['Berdampingan','Side by side / coexisting'],
    ['Bahasa daerah','Regional / heritage language']
  ],[
    ['Why was Malay chosen as the basis for Bahasa Indonesia in 1928?','Because it served as an inclusive lingua franca that defused rivalry among larger ethnic groups.','Because it was the only language spoken in Java.','Because colonial law banned all other languages.'],
    ['What contrast is framed by bukan…melainkan in turn 3?','Not an instrument of single-group dominance, but an archipelago-wide bridge.','Not a spoken language, but a written code only.','Not a modern policy, but an ancient myth.'],
    ['How do regional languages relate to Bahasa Indonesia today according to Speaker B?','Regional language preservation coexists alongside strengthening the national language.','Regional languages are being replaced by law.','Only one regional language is permitted per island.'],
    ['What does meredam persaingan mean?','To defuse rivalry','To spark conflict','To measure population']
  ],
  'Write a 180-word Indonesian analytical paragraph on why Sumpah Pemuda 1928 succeeded in establishing Bahasa Indonesia, using bukan…melainkan and dengan demikian.'),

  lesson('bipa5-11-02','Bhinneka Tunggal Ika: living pluralism in practice','Discuss Indonesia’s national motto and how plural communities negotiate everyday coexistence.',[
    ['Semboyan Bhinneka Tunggal Ika yang berakar dari Kakawin Sutasoma bukan sekadar slogan seremonial, melainkan prinsip pengelolaan keberagaman di ruang publik.','The motto Bhinneka Tunggal Ika, rooted in the Kakawin Sutasoma, is not merely a ceremonial slogan, but a principle for managing diversity in public spaces.'],
    ['Di banyak kota, kita dapat menyaksikan rumah ibadah berbagai agama berdiri berdekatan dan saling mendukung saat hari besar keagamaan tiba.','In many cities, we can witness houses of worship of various faiths standing side by side and supporting one another when religious holidays arrive.'],
    ['Meski demikian, kerukunan sosial yang kokoh tidak hadir secara otomatis, melainkan memerlukan dialog antarkelompok yang terus dirawat.','Even so, resilient social harmony does not emerge automatically, but requires intergroup dialogue that is continually nurtured.'],
    ['Pendidikan kewargaan yang menekankan empati lintas budaya menjadi kunci agar perbedaan dipandang sebagai kekuatan bersama, bukan sumber kecurigaan.','Civic education that emphasizes cross-cultural empathy is key so that differences are viewed as shared strength rather than a source of suspicion.']
  ],[
    ['Relative clause expansion (perluasan yang, SKL BIPA 5)','BIPA 5 academic discourse packs precision into noun phrases via nested yang clauses: pendidikan kewargaan yang menekankan empati lintas budaya.'],
    ['Historical roots of Bhinneka Tunggal Ika','Coined by Mpu Tantular in the 14th-century Old Javanese poem Kakawin Sutasoma, Bhinneka Tunggal Ika translates as “Unity in Diversity” (different yet one).']
  ],[
    ['Semboyan','Motto / emblem phrase'],
    ['Keberagaman','Diversity'],
    ['Kerukunan sosial','Social harmony'],
    ['Pendidikan kewargaan','Civic education'],
    ['Meski demikian','Even so / nevertheless'],
    ['Lintas budaya','Cross-cultural']
  ],[
    ['From which classical text does Bhinneka Tunggal Ika originate?','Kakawin Sutasoma.','Nagarakretagama.','Babad Tanah Jawi.'],
    ['What does Speaker A argue is necessary to sustain social harmony?','Ongoing intergroup dialogue that is continually nurtured.','Avoiding any public discussion of diversity.','Enforcing identical local customs everywhere.'],
    ['How does meski demikian function in turn 3?','It introduces a nuanced qualification to the previous optimistic observation.','It gives a chronological date.','It concludes the conversation abruptly.'],
    ['What role does civic education play in the final turn?','It fosters cross-cultural empathy so diversity is seen as shared strength.','It replaces religious holidays.','It limits local languages in schools.']
  ],
  'Write a 180-word Indonesian opinion essay on managing diversity in a plural city, using at least three expanded yang clauses and the connectors meski demikian and melainkan.'),

  lesson('bipa5-11-03','Maritime archipelago & equitable regional development','Analyze infrastructure, connectivity, and sustainable development across eastern and western Indonesia.',[
    ['Pembangunan konektivitas maritim melalui tol laut bertujuan menekan disparitas harga bahan pokok antara kawasan barat dan timur Indonesia.','Building maritime connectivity through the sea toll aims to curb staple-goods price disparities between western and eastern Indonesia.'],
    ['Namun, penguatan pelabuhan saja belum memadai apabila tidak diiringi pemberdayaan industri pengolahan hasil laut di daerah asal.','However, strengthening ports alone is insufficient if not accompanied by empowering marine-processing industries in the regions of origin.'],
    ['Benar; tanpa muatan balik yang bernilai tambah, kapal logistik berisiko kembali kosong sehingga biaya operasional tetap tinggi.','True; without value-added return cargo, logistics vessels risk returning empty so operating costs remain high.'],
    ['Oleh sebab itu, sinergi antara pemerintah daerah, koperasi nelayan, dan pelaku usaha menjadi prasyarat pemerataan ekonomi yang berkelanjutan.','Therefore, synergy among regional governments, fishers’ cooperatives, and businesses is a prerequisite for sustainable economic equity.']
  ],[
    ['Nominalization: peN-…-an vs. per-…-an (SKL BIPA 5)','Formal Indonesian relies on nominalization to turn processes into policy concepts: pembangunan (development), pemberdayaan (empowerment), pemerataan (equitable distribution), and penguatan (strengthening).'],
    ['Archipelagic economics','Muatan balik (return cargo) and disparitas harga (price disparity) are core terms in Indonesian maritime logistics and regional policy discussions.']
  ],[
    ['Konektivitas maritim','Maritime connectivity'],
    ['Disparitas harga','Price disparity'],
    ['Pemberdayaan','Empowerment'],
    ['Muatan balik','Return cargo / backhaul'],
    ['Pemerataan ekonomi','Economic equity / equal distribution'],
    ['Koperasi nelayan','Fishers’ cooperative']
  ],[
    ['What is the primary goal of Indonesia’s sea toll (tol laut) program?','To reduce staple-goods price disparities between western and eastern regions.','To ban regional fishing cooperatives.','To replace all air travel with ferries.'],
    ['Why is port construction alone considered insufficient?','Without local marine-processing industries, ships risk returning empty with high costs.','Because eastern Indonesia has no coastline.','Because ports cannot handle staple goods.'],
    ['Which noun is formed with peN-…-an nominalization to mean “empowerment”?','Pemberdayaan','Pelabuhan','Perikanan'],
    ['What does muatan balik refer to?','Return cargo carried on a ship’s backhaul voyage.','A tax refund for passengers.','An emergency anchor.']
  ],
  'Write a 180-word Indonesian policy brief on regional connectivity in Indonesia, incorporating at least five peN-…-an / per-…-an nominalizations (pembangunan, pemberdayaan, pemerataan, penguatan, peningkatan).'),

  lesson('bipa5-11-04','Nominalization & formal cohesion in civic writing','Transform conversational clauses into crisp, cohesive institutional Indonesian.',[
    ['Dalam naskah kebijakan publik, kalimat yang terlalu panjang dan berulang sering mengaburkan pokok persoalan yang ingin disampaikan.','In public policy texts, overly long and repetitive sentences often obscure the core issue being conveyed.'],
    ['Salah satu teknik perbaikannya adalah mengubah klausa kerja menjadi frasa nomina yang padat, seperti mengganti “warga kurang terlibat” menjadi “rendahnya partisipasi warga”.','One revision technique is converting verbal clauses into dense noun phrases, such as replacing “citizens are little involved” with “low citizen participation”.'],
    ['Selain kepadatan makna, pemilihan konjungsi antarkalimat seperti selain itu, sebaliknya, dan oleh karena itu menjaga alur penalaran tetap runtut.','Beyond semantic density, choosing inter-sentence conjunctions like selain itu, sebaliknya, and oleh karena itu keeps the line of reasoning orderly.'],
    ['Dengan perpaduan struktur yang ringkas dan kohesi yang terjaga, pembaca dapat menilai argumen secara objektif tanpa tersesat dalam basa-basi.','With a combination of concise structure and maintained cohesion, readers can evaluate arguments objectively without getting lost in fluff.']
  ],[
    ['Clause-to-noun-phrase condensation','Turning “warga kurang terlibat” into “rendahnya partisipasi warga” (adjective + -nya + noun phrase) is a key BIPA 5 academic writing move.'],
    ['Inter-sentence cohesion markers','Distinguish intra-sentence conjunctions (karena, sedangkan) from inter-sentence connectors followed by a comma (Oleh karena itu, Sebaliknya, Selain itu, Dengan demikian,).']
  ],[
    ['Naskah kebijakan','Policy text / draft'],
    ['Mengaburkan','To obscure / blur'],
    ['Frasa nomina','Noun phrase'],
    ['Alur penalaran','Line of reasoning'],
    ['Runtut','Orderly / coherent'],
    ['Kohesi','Cohesion']
  ],[
    ['How does Speaker B condense “warga kurang terlibat” for formal writing?','Into “rendahnya partisipasi warga”.','Into “warga tidak mau ikut lagi”.','By deleting the subject completely.'],
    ['Which punctuation follows inter-sentence connectors like “Oleh karena itu”?','A comma immediately after the connector.','A question mark.','No punctuation at all.'],
    ['What does runtut mean when describing an argument?','Orderly and logically coherent.','Emotional and dramatic.','Informal and improvised.'],
    ['What problem do repetitive long sentences cause in policy drafts?','They obscure the core issue being communicated.','They make the text too short.','They eliminate nominalizations.']
  ],
  'Rewrite four conversational Indonesian sentences into formal policy prose using adjective + -nya nominalization and three inter-sentence connectors (Selain itu, Sebaliknya, Oleh karena itu).'),

  // =========================================================================
  // BIPA 6 · Unit 11: Proverbs, classic literature & cultural diplomacy
  // =========================================================================
  lesson('bipa6-11-01','Indonesian proverbs (peribahasa) in persuasive speech','Interpret and deploy classic Indonesian proverbs naturally in formal and everyday contexts.',[
    ['Dalam forum musyawarah tadi, ungkapan “di mana bumi dipijak, di situ langit dijunjung” langsung mencairkan ketegangan antara tim pusat dan perwakilan daerah.','In the deliberation forum earlier, the proverb “where the earth is trodden, there the sky is upheld” immediately defused tension between the central team and regional delegates.'],
    ['Peribahasa itu sangat tepat karena mengingatkan kita untuk menghormati adat dan kearifan setempat di mana pun kita bekerja.','That proverb is very apt because it reminds us to respect local customs and wisdom wherever we work.'],
    ['Begitu pula prinsip “berat sama dipikul, ringan sama dijinjing” yang merangkum etos solidaritas tanpa perlu penjelasan panjang lebar.','Likewise, the principle “heavy carried together on the shoulder, light carried together in hand” sums up an ethos of solidarity without needing a lengthy explanation.'],
    ['Penguasaan peribahasa memang memperkaya daya ungkap, asalkan dipilih secara cermat agar terasa wajar dan tidak terkesan dipaksakan.','Mastery of proverbs truly enriches expressive power, provided they are chosen carefully so they feel natural rather than forced.']
  ],[
    ['Pragmatic role of peribahasa','Indonesian proverbs encode shared cultural ethics—adaptability (di mana bumi dipijak…), solidarity (berat sama dipikul…), and humility (seperti ilmu padi: makin berisi makin merunduk).'],
    ['Register calibration','Using one well-placed proverb in a speech or essay signals BIPA 6 cultural fluency, whereas stringing several together sounds artificial.']
  ],[
    ['Peribahasa','Proverb / traditional saying'],
    ['Kearifan setempat','Local wisdom'],
    ['Mencairkan ketegangan','To defuse tension / break the ice'],
    ['Etos solidaritas','Ethos of solidarity'],
    ['Daya ungkap','Expressive power'],
    ['Dipaksakan','Forced / contrived']
  ],[
    ['What ethic does “di mana bumi dipijak, di situ langit dijunjung” convey?','Respecting the customs and norms of the place where you live or work.','Never traveling away from one’s hometown.','Prioritizing central rules over local traditions.'],
    ['What does “berat sama dipikul, ringan sama dijinjing” symbolize?','Sharing both heavy burdens and light tasks together in solidarity.','Competing individually for rewards.','Avoiding difficult work.'],
    ['What caution does Speaker B give about using proverbs?','Choose them carefully so they feel natural and not forced.','Use at least five proverbs in every paragraph.','Avoid proverbs in formal forums.'],
    ['What does daya ungkap mean?','Expressive power','Legal authority','Physical endurance']
  ],
  'Write a 200-word Indonesian speech excerpt for a cross-cultural gathering that weaves in two authentic peribahasa naturally and explains their relevance to modern collaboration.'),

  lesson('bipa6-11-02','The art of pantun: sampiran, isi & social warmth','Analyze the four-line structure of pantun and craft original verses for Indonesian occasions.',[
    ['Mengapa banyak pembicara di Indonesia suka membuka atau menutup pidato resmi dengan sebait pantun?','Why do many speakers in Indonesia like to open or close a formal speech with a stanza of pantun?'],
    ['Karena pantun memadukan ketepatan bunyi rima a-b-a-b dengan kehangatan sosial sehingga suasana forum terasa lebih akrab dan berbudaya.','Because pantun blends precise a-b-a-b rhyme with social warmth so the forum atmosphere feels friendlier and more cultured.'],
    ['Dua larik pertama berfungsi sebagai sampiran yang membangun citra alam atau keseharian, sedangkan dua larik terakhir menyampaikan isi atau pesan utamanya.','The first two lines serve as the sampiran building images of nature or daily life, while the final two lines deliver the isi or core message.'],
    ['Benar, dan keindahan pantun justru lahir ketika sampiran dan isi saling bertaut secara musikal tanpa terasa menggurui pendengar.','Right, and the beauty of pantun emerges precisely when the sampiran and isi interlock musically without sounding preachy to listeners.']
  ],[
    ['Pantun anatomy','A traditional pantun has four lines of 8–12 syllables with cross-rhyme (a-b-a-b): lines 1–2 are the sampiran (poetic lead-in), and lines 3–4 are the isi (meaning/advice/humor).'],
    ['Living diplomatic & ceremonial craft','Recognized by UNESCO (2020), pantun remains vibrant in weddings (balas pantun), university openings, and diplomatic speeches across Indonesia and the Malay world.']
  ],[
    ['Sebait pantun','A stanza of pantun'],
    ['Sampiran','Opening two-line poetic lead-in of a pantun'],
    ['Isi','Concluding two-line core message of a pantun'],
    ['Larik','Line of verse'],
    ['Rima silang','Cross-rhyme (a-b-a-b)'],
    ['Menggurui','To lecture / sound preachy']
  ],[
    ['What is the function of the first two lines (sampiran) of a pantun?','To set imagery and musical rhyme leading into the message.','To state legal citations.','To summarize the speaker’s biography.'],
    ['What rhyme scheme defines a classic four-line pantun?','a-b-a-b (cross-rhyme).','a-a-b-b only.','Unrhymed free verse.'],
    ['Why do Indonesian public speakers use pantun in formal events?','To create social warmth and cultural resonance without sounding preachy.','Because prose speeches are prohibited.','To shorten the event by skipping introductions.'],
    ['What does menggurui mean?','To sound preachy / patronizing','To applaud warmly','To recite from memory']
  ],
  'Compose two original Indonesian pantun stanzas (a-b-a-b rhyme, 8–12 syllables per line): one to open a cultural seminar and one to thank hosts at the end of a visit.'),

  lesson('bipa6-11-03','From Balai Pustaka to contemporary Indonesian literature','Trace thematic shifts and stylistic voices across eras of Indonesian literary history.',[
    ['Jika kita menelusuri sejarah sastra Indonesia, novel era Balai Pustaka pada tahun seribu sembilan ratus dua puluhan banyak menyoroti benturan antara adat lama dan cita-cita kaum muda.','If we trace Indonesian literary history, Balai Pustaka-era novels of the 1920s often highlighted the clash between old custom and the aspirations of youth.'],
    ['Memasuki Angkatan empat puluh lima, puisi Chairil Anwar justru mendobrak gaya bahasa yang mendayu-dayu dengan diksi yang lugas, padat, dan penuh daya hidup.','Entering the 1945 Generation, Chairil Anwar’s poetry broke through sentimental phrasing with direct, dense diction full of vitality.'],
    ['Sementara itu, penulis kontemporer kerap memadukan sejarah lokal, ingatan kolektif, dan kritik sosial dengan bahasa Indonesia yang cair dan berlapis.','Meanwhile, contemporary writers frequently blend local history, collective memory, and social critique with fluid, layered Indonesian.'],
    ['Membaca lintas angkatan seperti itu memperlihatkan bahwa bahasa Indonesia terus berevolusi mengikuti kegelisahan dan harapan tiap zaman.','Reading across literary generations like that reveals that Indonesian keeps evolving alongside the anxieties and hopes of each era.']
  ],[
    ['Literary generations (angkatan sastra)','Key milestones include Balai Pustaka (1920s, e.g., Siti Nurbaya), Pujangga Baru (1930s), Angkatan ’45 (Chairil Anwar, Idrus), and modern/contemporary voices exploring regional memory and global themes.'],
    ['Stylistic analysis vocabulary','Diksi (diction), lugas (direct/unadorned), mendayu-dayu (melodramatic/sentimental), and berlapis (layered) equip BIPA 6 learners to discuss literary style with precision.']
  ],[
    ['Sastra Indonesia','Indonesian literature'],
    ['Benturan adat','Clash of custom / tradition'],
    ['Diksi','Diction / word choice'],
    ['Lugas','Direct / unadorned'],
    ['Ingatan kolektif','Collective memory'],
    ['Kegelisahan zaman','Anxieties of an era']
  ],[
    ['What central conflict characterized many 1920s Balai Pustaka novels?','The clash between traditional custom and youth aspirations.','Space exploration and robotics.','International maritime trade law.'],
    ['How did Chairil Anwar’s Angkatan ’45 style differ from earlier sentimental poetry?','He used direct, dense, vital diction rather than melodramatic phrasing.','He wrote exclusively in rhyme-bound pantun.','He avoided contemporary themes completely.'],
    ['What does diksi mean?','Diction / word choice','Page numbering','Book cover design'],
    ['What insight comes from reading across literary generations?','That Indonesian continuously evolves with each era’s anxieties and hopes.','That literary language never changes over time.','That contemporary writers ignore local history.']
  ],
  'Write a 200-word Indonesian literary commentary comparing two eras or works of Indonesian literature, analyzing diksi, theme, and social context.'),

  lesson('bipa6-11-04','Stylistic emphasis (yang + -lah) & BIPA cultural diplomacy','Use cleft focus structures and articulate Indonesia’s language diplomacy abroad.',[
    ['Melalui program BIPA di berbagai universitas dunia, bahasa Indonesialah yang kini menjadi pintu masuk utama bagi mahasiswa asing untuk memahami dinamika Asia Tenggara.','Through BIPA programs at universities worldwide, it is the Indonesian language that now serves as a primary gateway for international students to understand Southeast Asian dynamics.'],
    ['Tidak sedikit pula alumni BIPA yang kemudian berperan sebagai jembatan diplomasi budaya, penerjemah sastra, hingga peneliti kajian Nusantara.','Quite a few BIPA alumni also go on to serve as bridges of cultural diplomacy, literary translators, and researchers in archipelago studies.'],
    ['Pengakuan bahasa Indonesia sebagai bahasa resmi Sidang Umum UNESCO pada akhir tahun dua ribu dua puluh tiga kian mempertegas posisi strategis tersebut.','The recognition of Indonesian as an official language of the UNESCO General Conference in late 2023 further underscored that strategic standing.'],
    ['Pada akhirnya, kemahiran berbahasalah yang membuka ruang dialog setara antarbangsa, jauh melampaui sekadar kemampuan menerjemahkan kata.','Ultimately, it is language mastery that opens a space for equal dialogue among nations, reaching far beyond the mere ability to translate words.']
  ],[
    ['Focus fronting with -lah + yang (SKL BIPA 6)','Attaching -lah to a fronted subject followed by yang creates high-register rhetorical focus: bahasa Indonesialah yang menjadi pintu masuk… (“it is specifically Indonesian that serves as the gateway…”).'],
    ['UNESCO General Conference recognition','In November 2023, the 42nd UNESCO General Conference designated Bahasa Indonesia as an official language of the General Conference—a milestone in Indonesia’s internasionalisasi bahasa Indonesia.']
  ],[
    ['Diplomasi budaya','Cultural diplomacy'],
    ['Pintu masuk utama','Primary gateway'],
    ['Kajian Nusantara','Archipelago / Indonesian studies'],
    ['Sidang Umum UNESCO','UNESCO General Conference'],
    ['Mempertegas','To underscore / reaffirm'],
    ['Dialog setara','Equal dialogue']
  ],[
    ['What rhetorical effect does “bahasa Indonesialah yang…” create?','It places strong, formal focus on Indonesian as the specific gateway.','It turns the sentence into a casual question.','It negates the subject.'],
    ['What international milestone is cited from late 2023?','Indonesian was recognized as an official language of the UNESCO General Conference.','BIPA programs were reduced to three levels.','Indonesian replaced all regional languages in Southeast Asia.'],
    ['What roles do BIPA alumni often take on according to Speaker B?','Cultural diplomacy bridges, literary translators, and archipelago-studies researchers.','Only tourist guides during summer breaks.','Exclusively software engineers.'],
    ['What does mempertegas mean?','To underscore / reaffirm','To postpone','To summarize briefly']
  ],
  'Write a 200-word Indonesian closing reflection on cultural diplomacy and learning BIPA, using at least two focused -lah + yang cleft sentences.')
];
