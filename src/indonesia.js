// Original English learning notes. Sources are listed per article; external
// links are optional and never required to read the offline content.
export const sources={
  profile:['Ministry of Foreign Affairs · About Indonesia','https://kemlu.go.id/en/brussel/kebijakan/tentang-indonesia'],
  identity:['Ministry of Foreign Affairs · National identity','https://kemlu.go.id/files-service/storage/repositori/72908/2018-03-07%20InfoGrafis%20Indonesia.pdf'],
  history:['Ministry of Foreign Affairs · Indonesia in a nutshell','https://kemlu.go.id/files/repositori/74504/Business%20Guide%20Indonesia-EN.pdf#page=5'],
  language:['Indonesia Travel · Indonesian language','https://www.indonesia.travel/id/en/general-information/bahasa'],
  people:['Indonesia Travel · People & culture','https://www.indonesia.travel/in/en/general-information/people-and-culture'],
  time:['Indonesia Travel · Time differences','https://www.indonesia.travel/id/id/general-information/time-differences'],
  currency:['Indonesia Travel · Currency','https://www.indonesia.travel/id/en/general-information/currency'],
  batik:['UNESCO · Indonesian Batik','https://ich.unesco.org/en/RL/indonesian-batik-00170'],
  angklung:['UNESCO · Indonesian Angklung','https://ich.unesco.org/en/RL/indonesian-angklung-00393'],
  wayang:['UNESCO · Wayang puppet theatre','https://ich.unesco.org/en/RL/wayang-kulit-00063'],
  gamelan:['UNESCO · Gamelan','https://ich.unesco.org/en/RL/gamelan-01607'],
  heritage:['UNESCO · Indonesian cultural heritage','https://ich.unesco.org/en/state/indonesia-ID?lang=en'],
  rendang:['Indonesia Travel · Rendang','https://www.indonesia.travel/id/id/travel-ideas/gastronomy/rendang-the-legendary-dish-from-west-sumatra'],
  cuisine:['Indonesia Travel · Indonesian cuisine','https://www.indonesia.travel/id/en/travel-ideas/gastronomy/don-t-leave-indonesia-before-you-get-a-taste-of-these-12-favorite-local-foods'],
  temple:['Indonesia Travel · Responsible cultural travel','https://www.indonesia.travel/us/en/travel-ideas/culture/5-extraordinary-cultural-travel-ideas-to-explore-in-bali'],
  nyepi:['Indonesia Travel · Nyepi','https://www.indonesia.travel/id/id/travel-ideas/culture/nyepi-balis-new-years-day-of-complete-silence'],
  borobudur:['UNESCO · Borobudur','https://whc.unesco.org/en/list/592/'],
  prambanan:['UNESCO · Prambanan','https://whc.unesco.org/en/list/642/'],
  komodo:['UNESCO · Komodo National Park','https://whc.unesco.org/en/list/609/'],
  world:['UNESCO · Indonesia World Heritage','https://whc.unesco.org/en/statesparties/ID/'],
  slang:['Queensland Curriculum & Assessment Authority · Indonesian syllabus','https://www.qcaa.qld.edu.au/downloads/senior-qce/syllabuses/see_indonesian_19_syll.pdf#page=16'],
  colloquial:['Speak Indo · Colloquial vs formal','https://speak-indo.com/grammar/colloquial']
};
export const categories=[
  {id:'basics',title:'Indonesia 101',glyph:'✳',description:'The essentials: identity, language and everyday life.'},
  {id:'geography',title:'Geography & Regions',glyph:'◎',description:'Islands, regions and time zones.'},
  {id:'history',title:'History of Indonesia',glyph:'▥',description:'From historic monuments to independence.'},
  {id:'culture',title:'Culture & Traditions',glyph:'◇',description:'Local traditions and shared values.'},
  {id:'food',title:'Indonesian Cuisine',glyph:'♨',description:'Regional flavors and everyday meals.'},
  {id:'etiquette',title:'Etiquette & Daily Life',glyph:'☷',description:'Communicate with care and respect.'},
  {id:'travel',title:'Travel & Destinations',glyph:'⌖',description:'Heritage sites, nature and visiting responsibly.'},
  {id:'arts',title:'Arts & Entertainment',glyph:'♫',description:'Textiles, music and storytelling.'},
  {id:'facts',title:'Interesting Facts',glyph:'✦',description:'Small discoveries about a diverse country.'}
];
const a=(id,category,title,summary,paragraphs,words,fact,refs)=>({id,category,title,summary,paragraphs,words,fact,refs});
export const articles=[
  a('country-at-a-glance','basics','Indonesia at a glance','Meet the country behind the language.',[
    'Indonesia is a Southeast Asian archipelago lying between the Indian Ocean and the Pacific Ocean. Its many islands connect communities through trade, migration and shared public institutions.',
    'The national flag is red above white, and the currency is the rupiah. Bahasa Indonesia is the common national language. The motto on the Garuda emblem, Bhinneka Tunggal Ika, invites people to see diversity as part of a shared identity.',
    'There is no single Indonesian way of life. Food, home languages, clothing and customs can change considerably between places. Approach each new community with curiosity rather than assumptions.'
  ],[['negara','country'],['bendera','flag'],['pulau','island'],['rupiah','Indonesian currency']],'Indonesia’s national motto celebrates unity while recognizing differences.',['profile','identity','people']),
  a('one-language-many-voices','basics','One language, many voices','How Indonesian connects multilingual communities.',[
    'Bahasa Indonesia is the national and official language used in schools, government and much of the media. It enables communication between people who may have grown up speaking different languages.',
    'Indonesian is not the only language spoken in Indonesia. Many families also use regional languages such as Javanese or Sundanese. A person may speak a regional language at home and Indonesian with classmates or colleagues.',
    'As a learner, use the Indonesian you know and listen to how people respond. Ask what a local word means instead of assuming that every unfamiliar expression is standard Indonesian.'
  ],[['bahasa','language'],['bahasa daerah','regional language'],['berbicara','to speak'],['arti','meaning']],'Many Indonesians switch languages depending on who they are speaking to.',['language','people']),
  a('money-and-everyday-essentials','basics','Money and everyday essentials','Recognize prices and everyday signs.',[
    'Prices in Indonesia use rupiah (Rp, or IDR internationally). A written price such as Rp10.000 uses a dot to separate thousands. It means ten thousand rupiah, not ten rupiah.',
    'In everyday situations, notice signs such as masuk (entrance), keluar (exit), buka (open) and tutup (closed). They are useful outside a classroom.',
    'Payment methods vary by shop and location. Ask whether a seller accepts your preferred method. For actual exchange rates, check a current source; a printed language example is not a currency conversion.'
  ],[['harga','price'],['masuk','enter'],['keluar','exit'],['buka','open'],['tutup','closed']],'Rp is the usual symbol for the Indonesian rupiah.',['currency']),
  a('islands-and-regions','geography','An archipelago of regions','Look beyond a single island.',[
    'Thousands of islands make up Indonesia. Sumatra lies to the west of Java, while Kalimantan is the Indonesian part of Borneo. Sulawesi has a distinctive shape with long peninsulas.',
    'Bali and the Nusa Tenggara islands lie east of Java. Farther east are the Maluku islands and the Indonesian provinces on and around western New Guinea. Each region contains varied landscapes, languages and communities.',
    'The sea connects as well as separates islands. In Indonesian, pulau is an island, laut is a sea and selat is a strait. These words are useful when reading maps or travel descriptions.'
  ],[['pulau','island'],['laut','sea'],['selat','strait'],['kepulauan','archipelago']],'Kalimantan refers to the Indonesian part of the island of Borneo.',['profile','identity']),
  a('three-time-zones','geography','Three time zones','Understand WIB, WITA and WIT.',[
    'Indonesia is spread wide enough to use three time zones: Waktu Indonesia Barat (WIB, UTC+7), Waktu Indonesia Tengah (WITA, UTC+8) and Waktu Indonesia Timur (WIT, UTC+9).',
    'Jakarta and much of western Indonesia use WIB; Bali uses WITA; Papua uses WIT. When it is noon in Jakarta, it is 1 p.m. in Bali and 2 p.m. in Papua.',
    'When arranging a call or a trip, confirm which local time is meant. The phrase jam berapa? asks what time it is or what time an event happens.'
  ],[['waktu','time'],['barat','west'],['tengah','central'],['timur','east']],'There is a two-hour difference between WIB and WIT.',['time']),
  a('proclamation','history','The road to independence','Why 17 August matters.',[
    'The modern Indonesian republic emerged after a long period of colonial rule and a struggle for self-determination. During the Second World War, Japan occupied the Dutch East Indies.',
    'On 17 August 1945, Sukarno and Mohammad Hatta proclaimed Indonesia independent. The declaration became a defining moment in the creation of the republic; the struggle for international recognition continued afterward.',
    'Today, the date is celebrated as Independence Day. Communities may hold flag ceremonies and neighborhood games. The word merdeka expresses freedom or independence.'
  ],[['merdeka','independent'],['kemerdekaan','independence'],['upacara','ceremony'],['sejarah','history']],'Indonesian Independence Day falls on 17 August.',['history']),
  a('temples-and-the-past','history','Stories carved in stone','Two historic monuments on Java.',[
    'Borobudur and Prambanan are major monuments of Java’s historical religious and artistic life. Borobudur is a Buddhist monument whose construction dates to the eighth and ninth centuries.',
    'Prambanan is a Hindu temple complex associated particularly with Shiva. Reliefs, towers and carefully arranged structures show the achievements of earlier societies in Java.',
    'These places help visitors see Indonesia as a country whose history reaches far beyond the modern republic. Both are internationally recognized heritage sites.'
  ],[['candi','temple monument'],['batu','stone'],['sejarah','history'],['warisan','heritage']],'Both Borobudur and Prambanan became UNESCO World Heritage properties in 1991.',['borobudur','prambanan','world']),
  a('unity-in-diversity','culture','Living with diversity','A shared identity with many local practices.',[
    'Indonesia’s motto, Bhinneka Tunggal Ika, emphasizes belonging across differences. Many communities have distinctive local languages, ceremonies, clothing and social practices.',
    'Gotong royong is a useful expression for working together to help a community. It can describe neighbors cleaning a shared space or people collaborating on a local event.',
    'Not everyone observes the same traditions. When you visit, ask about the particular setting and follow the guidance of the people who host you.'
  ],[['gotong royong','mutual help'],['adat','local custom'],['masyarakat','community'],['berbeda','different']],'Gotong royong describes cooperative community work.',['people','identity']),
  a('nyepi-and-celebrations','culture','Nyepi and local celebrations','Understand one of Bali’s important traditions.',[
    'Nyepi is the Balinese Hindu New Year and is associated with silence and reflection. It is very different from a festive countdown with fireworks.',
    'On Nyepi, people in Bali observe restrictions on normal public activity. If visiting the island around the holiday, consult local guidance and your accommodation about arrangements.',
    'Religious and cultural holidays across Indonesia reflect local traditions and different faiths. Learn the meaning of an occasion before joining or taking photographs.'
  ],[['hari raya','religious holiday'],['hening','quiet'],['tradisi','tradition'],['menghormati','to respect']],'Balinese Hindu communities welcome their New Year with a period of quiet reflection.',['nyepi','people']),
  a('rendang-and-padang','food','Rendang and Minangkabau food','Discover the flavors of West Sumatra.',[
    'Rendang is associated with Minangkabau cooking from West Sumatra. Meat is traditionally simmered with coconut milk and spices until it takes on the rich flavor of the seasoning.',
    'Minangkabau restaurants are familiar far beyond their home region. They offer a variety of dishes that can include vegetables, fish and different preparations of meat.',
    'When ordering, ask about ingredients and the level of chili. The same dish may have different recipes, so do not infer ingredients from a dish name alone.'
  ],[['santan','coconut milk'],['rempah','spice'],['daging','meat'],['pedas','spicy']],'Rendang is closely associated with the Minangkabau culinary tradition.',['rendang','cuisine']),
  a('rice-and-street-food','food','Everyday meals and street food','Recognize common dish names.',[
    'Nasi goreng is fried rice, usually seasoned and served with additions chosen by the cook. Sate refers to skewered food; sauces and ingredients vary from place to place.',
    'Gado-gado combines vegetables with a peanut-based dressing. Soto refers to a family of soups with distinctive regional styles.',
    'A warung is a small local shop or eatery. Try using the phrase Saya mau pesan… (I would like to order…). Ask about allergens or dietary requirements explicitly rather than relying on a general translation.'
  ],[['nasi','cooked rice'],['goreng','fried'],['warung','small shop or eatery'],['pesan','to order']],'Soto is not one fixed recipe: different regions have their own styles.',['cuisine']),
  a('greeting-with-respect','etiquette','Greetings and respectful address','Choose words for the relationship.',[
    'Selamat pagi is a morning greeting. Permisi is helpful when passing someone or getting their attention. Saying terima kasih makes a simple transaction feel more considerate.',
    'Pak (from Bapak) and Bu (from Ibu) are polite forms of address often used for adults. Kak can be used in some familiar service or social situations. Names and forms of address depend on the relationship.',
    'When uncertain, begin with a polite form and let the other person guide you. A friendly tone and respectful distance matter as much as the exact expression.'
  ],[['permisi','excuse me'],['terima kasih','thank you'],['Pak','Mr / respectful address'],['Bu','Ms / respectful address']],'Pak and Bu are useful respectful forms of address, not only family words.',['language']),
  a('visiting-and-respect','etiquette','Being a considerate guest','Small habits for visiting homes and sacred places.',[
    'Observe how your host handles shoes before entering their home, and ask if you are unsure. Customs differ between households and locations.',
    'At sacred sites, follow posted clothing, access and photography instructions. In many Balinese temples, modest clothing and attention to ceremonies are especially important.',
    'A useful phrase is Boleh saya…? (May I…?). Use it to ask permission rather than treating a person or a ceremony as a tourist attraction.'
  ],[['tamu','guest'],['sepatu','shoes'],['boleh','may / allowed'],['izin','permission']],'Boleh saya…? is an easy way to ask permission politely.',['temple','language']),
  a('central-java-heritage','travel','Borobudur and Prambanan','Explore heritage with attention to its meaning.',[
    'Borobudur is a Buddhist monument in Central Java. Its terraces and stone reliefs form a carefully planned journey through Buddhist imagery.',
    'Prambanan is another important temple complex in Java, known for Hindu architecture. Visiting the two sites can help you recognize distinct historical traditions.',
    'Access rules, tickets and opening times can change. Check the site operator’s current information before travel, and observe directions intended to protect the monuments.'
  ],[['relief','carved relief'],['wisata','tourism'],['pengunjung','visitor'],['pemandu','guide']],'Borobudur is Buddhist, while the central Prambanan complex is Hindu.',['borobudur','prambanan']),
  a('komodo-nature','travel','Komodo and island nature','Meet an exceptional island ecosystem.',[
    'Komodo National Park lies between Sumbawa and Flores. Its islands include Komodo, Rinca and Padar, with dry landscapes as well as marine habitats.',
    'The park protects wild Komodo dragons and other wildlife. Reef ecosystems are an important part of the surrounding waters.',
    'Respect conservation restrictions and the instructions of local guides. Nature travel is an opportunity to learn about a place, not a reason to disturb its wildlife.'
  ],[['taman nasional','national park'],['satwa','wildlife'],['terumbu karang','coral reef'],['alam','nature']],'Wild Komodo dragons live on several islands in eastern Indonesia.',['komodo']),
  a('batik','arts','Batik: stories in cloth','Learn how a traditional textile is made.',[
    'Batik artists control which areas of fabric receive color by applying wax before dyeing. Repeating this process can produce designs with several colors.',
    'Different communities and workshops have developed their own pattern traditions. Some designs have ceremonial meanings; others are used in ordinary clothing.',
    'UNESCO inscribed Indonesian Batik as intangible cultural heritage in 2009. That recognition concerns the knowledge, practice and meanings of the craft, not just the finished fabric.'
  ],[['kain','cloth'],['lilin','wax'],['warna','color'],['motif','pattern']],'Wax is used to resist dye when making traditional batik.',['batik']),
  a('angklung-and-gamelan','arts','Making music together','Two important Indonesian music traditions.',[
    'An angklung uses bamboo tubes that sound when the frame moves. In an ensemble, players coordinate the different pitches to make music together.',
    'Gamelan is a musical ensemble with instruments including gongs and tuned percussion. Styles, instruments and occasions vary among communities.',
    'Both traditions involve knowledge handed from musicians to learners. Listen for the way individual parts fit together rather than focusing only on a single melody.'
  ],[['bambu','bamboo'],['alat musik','musical instrument'],['nada','pitch'],['bersama','together']],'Angklung ensembles depend on players coordinating individual musical parts.',['angklung','gamelan']),
  a('wayang','arts','Wayang and storytelling','More than a puppet show.',[
    'Wayang is a family of performance traditions involving puppets and storytelling. Wayang kulit uses flat leather puppets, while other styles use carved wooden figures.',
    'A dalang directs the performance and brings the characters to life. Music and local performance conventions contribute to the experience.',
    'Wayang can communicate humor, moral questions and social commentary. The tradition has developed different forms as it has spread across communities.'
  ],[['wayang','traditional puppet theatre'],['dalang','puppeteer'],['cerita','story'],['bayangan','shadow']],'Wayang kulit uses shadows created with flat leather puppets.',['wayang']),
  a('intangible-heritage','facts','Heritage that people practice','Understand a different kind of heritage.',[
    'Cultural heritage includes more than buildings and objects. It can also consist of skills, knowledge and practices carried on by communities.',
    'UNESCO’s intangible heritage listings for Indonesia include traditions such as batik, angklung and gamelan. Each represents practices whose continuity depends on people learning and sharing them.',
    'Compare this with a World Heritage property such as Borobudur. One emphasis is on living cultural practices; the other concerns an internationally significant place.'
  ],[['warisan budaya','cultural heritage'],['keterampilan','skill'],['pengetahuan','knowledge'],['melestarikan','to preserve']],'World Heritage places and intangible heritage practices are distinct UNESCO recognition systems.',['heritage','world']),
  a('names-of-indonesia','facts','Words you will encounter','Recognize names and expressions connected with Indonesia.',[
    'Nusantara is a term often associated with the Indonesian archipelago. You may meet it in the names of books, food businesses and cultural programs.',
    'Garuda Pancasila is the national emblem. Its ribbon bears the motto Bhinneka Tunggal Ika, and the flag is often called Merah Putih, literally red and white.',
    'Try spotting these expressions when reading Indonesian signs or descriptions. Learning the cultural meaning behind a phrase helps you understand more than its literal translation.'
  ],[['Nusantara','archipelago / cultural term'],['merah','red'],['putih','white'],['semboyan','motto']],'Merah Putih is a common name for Indonesia’s red-and-white flag.',['identity','profile'])
];
export const survival=[
  {title:'Greetings & help',items:[['Halo.','Hello.'],['Terima kasih.','Thank you.'],['Permisi.','Excuse me.'],['Maaf.','Sorry.'],['Tolong bantu saya.','Please help me.'],['Saya tidak mengerti.','I do not understand.'],['Bisa bicara lebih pelan?','Could you speak more slowly?']]},
  {title:'Getting around',items:[['Di mana toilet?','Where is the toilet?'],['Di mana stasiun?','Where is the station?'],['Saya mau ke hotel.','I want to go to the hotel.'],['Berapa lama?','How long does it take?'],['Tolong berhenti di sini.','Please stop here.'],['Apakah ini jalan yang benar?','Is this the right way?']]},
  {title:'Food & shopping',items:[['Berapa harganya?','How much does it cost?'],['Saya mau pesan ini.','I would like to order this.'],['Tidak pedas, ya.','Not spicy, please.'],['Apa bahan-bahannya?','What are the ingredients?'],['Saya alergi kacang tanah.','I am allergic to peanuts.'],['Bisa bayar dengan kartu?','Can I pay by card?']]},
  {title:'Accommodation & communication',items:[['Saya sudah memesan kamar.','I have booked a room.'],['Jam berapa check-out?','What time is check-out?'],['Apakah ada Wi-Fi?','Is there Wi-Fi?'],['Bisa tuliskan alamatnya?','Could you write down the address?'],['Apakah Anda bisa berbahasa Inggris?','Can you speak English?']]},
  {title:'Getting assistance',items:[['Saya perlu bantuan.','I need help.'],['Saya kehilangan dompet.','I have lost my wallet.'],['Di mana kantor polisi?','Where is the police station?'],['Tolong panggil ambulans.','Please call an ambulance.'],['Saya perlu penerjemah.','I need an interpreter.']]}
];
export const slang=[
  ['nggak / gak','tidak','no / not','Aku nggak tahu.','I do not know.','Very common in everyday speech; use tidak in formal writing.'],
  ['udah','sudah','already','Aku udah makan.','I have already eaten.','Informal shortening.'],
  ['aja','saja','just / only','Di sini aja.','Just here.','Common in relaxed conversation.'],
  ['banget','sangat / sekali','very / really','Enak banget!','Really delicious!','Usually follows the adjective.'],
  ['gimana','bagaimana','how','Gimana kabarmu?','How are you?','Informal question form.'],
  ['kayak','seperti','like / similar to','Kayak hujan.','It looks like rain.','Use seperti for formal writing.'],
  ['gue / gua','saya / aku','I','Gue mau pulang.','I want to go home.','Associated with Jakarta and familiar peer groups; not for every relationship.'],
  ['lo / lu','Anda / kamu','you','Lo udah makan?','Have you eaten?','Familiar speech, particularly around Jakarta; avoid with strangers or elders unless invited.'],
  ['gapapa','tidak apa-apa','it is okay','Gapapa, santai aja.','It is okay, just relax.','Informal text-message spelling.'],
  ['ngerti','mengerti','understand','Aku baru ngerti.','I only just understood.','Common colloquial shortening.'],
  ['bentar','sebentar','a moment','Tunggu bentar.','Wait a moment.','Use sebentar in more careful speech.'],
  ['makasih','terima kasih','thanks','Makasih ya!','Thanks!','Relaxed alternative; terima kasih is safer with unfamiliar people.']
];
const q=(article,question,options,answer,explanation)=>({article,question,options,answer,explanation});
export const culturalQuiz=[
  q('country-at-a-glance','What colors are on the Indonesian flag?',['Blue and white','Red and white','Green and red'],1,'Red is the upper band and white is the lower band.'),
  q('one-language-many-voices','What is the national language?',['Javanese','Sundanese','Indonesian'],2,'Indonesian connects people across language communities.'),
  q('money-and-everyday-essentials','What does Rp stand for?',['Rupiah','Regional passport','Rice portion'],0,'Rupiah is the currency of Indonesia.'),
  q('islands-and-regions','Kalimantan is the Indonesian part of which island?',['Java','Borneo','Bali'],1,'Kalimantan is the Indonesian part of Borneo.'),
  q('three-time-zones','When it is noon in Jakarta, what time is it in Bali?',['11 a.m.','Noon','1 p.m.'],2,'Bali uses WITA, one hour ahead of WIB.'),
  q('proclamation','When is Indonesian Independence Day?',['17 August','1 January','10 November'],0,'Indonesia proclaimed independence on 17 August 1945.'),
  q('unity-in-diversity','What does gotong royong describe?',['Individual competition','Working together to help','An instrument'],1,'It describes community cooperation and mutual help.'),
  q('nyepi-and-celebrations','Which tradition is associated with silence and reflection in Bali?',['Rendang','Wayang','Nyepi'],2,'Nyepi marks the Balinese Hindu New Year.'),
  q('rendang-and-padang','Which regional food tradition is associated with rendang?',['Minangkabau','Papuan','Balinese'],0,'Rendang is closely connected with Minangkabau cooking.'),
  q('greeting-with-respect','What is a polite way to say excuse me?',['Goreng','Permisi','Laut'],1,'Permisi is useful to get attention or pass someone.'),
  q('komodo-nature','What is Komodo National Park known for protecting?',['Polar bears','Penguins','Komodo dragons'],2,'The park protects wild Komodo dragons and other wildlife.'),
  q('batik','What is applied to resist dye in traditional batik?',['Wax','Salt','Sand'],0,'Wax protects areas of the fabric from dye.'),
  q('angklung-and-gamelan','What material is used for the sounding tubes of angklung?',['Glass','Bamboo','Marble'],1,'Angklung uses bamboo tubes.'),
  q('wayang','Who directs a traditional wayang puppet performance?',['Tamu','Pemandu','Dalang'],2,'Dalang is the puppeteer and storyteller.'),
  q('temples-and-the-past','Which religious tradition is Borobudur associated with?',['Buddhist','Hindu','Islamic'],0,'Borobudur is a Buddhist monument.'),
  q('intangible-heritage','Which is an example of intangible cultural heritage?',['A mountain','The practice of making batik','A stone tower'],1,'Intangible heritage concerns living skills, knowledge and traditions.')
];
export const articleById=id=>articles.find(x=>x.id===id);
export const categoryById=id=>categories.find(x=>x.id===id);
export const articlesFor=id=>articles.filter(x=>x.category===id);
export function searchArticles(term){
  const words=String(term).trim().toLowerCase().split(/\s+/).filter(Boolean);
  return articles.filter(x=>words.every(w=>[x.title,x.summary,categoryById(x.category).title,...x.paragraphs,...x.words.flat()].join(' ').toLowerCase().includes(w)));
}
export function dailyArticle(date=new Date()){
  const day=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);
  return articles[((day%articles.length)+articles.length)%articles.length];
}
