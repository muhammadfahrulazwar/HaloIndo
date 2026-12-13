// Original draft A1 Units 2–10. English explanations and Indonesian examples.
// The draft must still be reviewed against BIPA/CEFR learning outcomes by an educator.
const L=(id,title,subtitle,dialogue,notes,words,quiz)=>({id,title,subtitle,dialogue,notes,words,quiz:quiz.map(([q,answer,...wrong],i)=>{const options=[answer,...wrong];const offset=i%options.length;return {q,options:[...options.slice(offset),...options.slice(0,offset)],answer:(options.length-offset)%options.length}})});
export const a1More=[
L('a1-02-01','Counting to ten','Count everyday objects.',[
['A','Ada berapa apel?','How many apples are there?'],['B','Ada tiga apel.','There are three apples.'],['A','Saya mau dua apel.','I want two apples.']],
[['Numbers and nouns','Numbers usually come before the noun: tiga apel, dua buku. The noun does not need plural marking after a number.'],['Asking how many','Berapa asks how many or how much. Ada berapa apel? asks about the number of apples.']],
[['Satu','One'],['Dua','Two'],['Tiga','Three'],['Empat','Four'],['Lima','Five'],['Enam','Six'],['Tujuh','Seven'],['Delapan','Eight'],['Sembilan','Nine'],['Sepuluh','Ten'],['Apel','Apple'],['Berapa','How many / how much']],
[['Which number is “seven”?','Tujuh','Enam','Delapan'],['Translate “three books”.','Tiga buku','Buku dua','Dua buku'],['What does “Ada berapa apel?” ask?','How many apples are there?','Where are the apples?','What colour are the apples?']]),
L('a1-02-02','Eleven to one hundred','Understand teen numbers and tens.',[
['A','Umur kamu berapa?','How old are you?'],['B','Saya berumur dua puluh tiga tahun.','I am twenty-three years old.'],['A','Kakak saya berumur tiga puluh tahun.','My older sibling is thirty years old.']],
[['Building numbers','Sebelas = eleven; dua belas = twelve. Dua puluh = twenty; dua puluh tiga = twenty-three. Seratus = one hundred.'],['Age','Use umur or berumur with a number and tahun: Umur saya 23 tahun. Saya berumur 23 tahun.']],
[['Sebelas','Eleven'],['Dua belas','Twelve'],['Dua puluh','Twenty'],['Tiga puluh','Thirty'],['Seratus','One hundred'],['Umur','Age'],['Tahun','Year']],
[['What is “twenty-five”?','Dua puluh lima','Lima puluh dua','Dua belas lima'],['How old is the person in the dialogue?','23','30','12'],['Translate “one hundred”.','Seratus','Sepuluh','Seribu']]),
L('a1-02-03','How much is it?','Ask and understand simple prices.',[
['A','Berapa harga buku ini?','How much is this book?'],['B','Lima belas ribu rupiah.','Fifteen thousand rupiah.'],['A','Baik, saya beli satu.','Okay, I’ll buy one.']],
[['Thousands','Seribu is 1,000; lima belas ribu is 15,000. Prices are often stated as a number followed by rupiah.'],['This and that','Ini and itu follow the noun: buku ini, buku itu. They point to this book and that book.']],
[['Harga','Price'],['Ribu','Thousand'],['Rupiah','Indonesian currency'],['Buku','Book'],['Ini','This'],['Itu','That'],['Beli','Buy']],
[['How much is “lima belas ribu rupiah”?','Rp15,000','Rp50,000','Rp5,000'],['How do you say “this book”?','Buku ini','Ini buku itu','Buku harga'],['Which question asks a price?','Berapa harga buku ini?','Ada berapa buku?','Buku ini di mana?']]),
L('a1-02-04','Phone numbers and quantities','Read digits and ask for a quantity.',[
['A','Boleh saya minta nomor teleponmu?','May I have your phone number?'],['B','Nol delapan satu dua, tiga empat lima enam.','Zero eight one two, three four five six.'],['A','Terima kasih.','Thank you.']],
[['Reading digits','Read phone digits one by one: 0812 = nol delapan satu dua. This dialogue uses a fictional short number.'],['Polite questions','Boleh saya minta…? is useful for asking for information or an item.']],
[['Nol','Zero'],['Nomor','Number'],['Telepon','Telephone'],['Minta','Ask for / request'],['Jumlah','Quantity / total'],['Kilo','Kilogram']],
[['Which digit is “nol”?','0','1','9'],['What is “nomor telepon”?','Phone number','Price','Age'],['Read 34 as individual digits.','Tiga empat','Tiga puluh empat','Empat tiga']]),
L('a1-03-01','Meet my family','Introduce close family members.',[
['A','Ini keluarga saya.','This is my family.'],['B','Siapa itu?','Who is that?'],['A','Itu ibu saya. Ayah saya ada di rumah.','That is my mother. My father is at home.']],
[['Possession','The owner follows the object: ibu saya = my mother, rumah mereka = their home.'],['Who?','Siapa asks about a person. Siapa itu? means Who is that?']],
[['Keluarga','Family'],['Ibu','Mother'],['Ayah','Father'],['Orang tua','Parent(s)'],['Siapa','Who'],['Rumah','Home / house']],
[['Translate “my mother”.','Ibu saya','Saya ibu','Ibu kamu'],['Who is at home?','The father','The mother','The friend'],['Ask “Who is that?”','Siapa itu?','Apa ini?','Di mana ibu?']]),
L('a1-03-02','Brothers and sisters','Describe siblings and relationships.',[
['A','Kamu punya saudara?','Do you have siblings?'],['B','Ya, saya punya satu kakak dan satu adik.','Yes, I have one older sibling and one younger sibling.'],['A','Adikmu laki-laki atau perempuan?','Is your younger sibling male or female?']],
[['Age, not gender','Kakak and adik indicate an older or younger sibling regardless of gender. Add laki-laki or perempuan if relevant.'],['And / or','Dan joins possibilities; atau presents alternatives.']],
[['Kakak','Older sibling'],['Adik','Younger sibling'],['Saudara','Sibling / relative'],['Laki-laki','Male'],['Perempuan','Female'],['Punya','Have'],['Dan','And'],['Atau','Or']],
[['“Adik” refers to…','A younger sibling','A parent','An older sibling'],['What is “or”?','Atau','Dan','Punya'],['How many siblings does B have?','Two','One','Three']]),
L('a1-03-03','What does she do?','Talk about simple occupations.',[
['A','Apa pekerjaan ibu kamu?','What does your mother do?'],['B','Ibu saya guru.','My mother is a teacher.'],['A','Ayah saya bekerja sebagai sopir.','My father works as a driver.']],
[['Jobs without a copula','For a simple job description, use a person + occupation: Saya mahasiswa. Ibu saya guru.'],['Sebagai','Bekerja sebagai introduces a role: bekerja sebagai sopir.']],
[['Pekerjaan','Occupation'],['Guru','Teacher'],['Dokter','Doctor'],['Sopir','Driver'],['Mahasiswa','University student'],['Bekerja','Work'],['Sebagai','As']],
[['Which word means “teacher”?','Guru','Dokter','Sopir'],['“Saya mahasiswa” means…','I am a university student.','I am a teacher.','I am working.'],['What does B’s mother do?','Teacher','Doctor','Driver']]),
L('a1-03-04','What is your friend like?','Describe people using basic adjectives.',[
['A','Bagaimana teman baru kamu?','What is your new friend like?'],['B','Dia ramah dan baik.','They are friendly and kind.'],['A','Apakah dia tinggi?','Are they tall?'],['B','Ya, cukup tinggi.','Yes, quite tall.']],
[['Dia','Dia can refer to a person of any gender. Context identifies the person.'],['Simple adjective sentences','Place the adjective after the subject: Dia ramah. Very friendly is sangat ramah.']],
[['Teman','Friend'],['Baru','New'],['Ramah','Friendly'],['Tinggi','Tall / high'],['Pendek','Short'],['Cukup','Quite / enough'],['Sangat','Very'],['Dia','He / she / they (singular)']],
[['Translate “She is very friendly”.','Dia sangat ramah.','Dia ramah pendek.','Teman saya baru.'],['What does “tinggi” mean?','Tall / high','Short','Friendly'],['What does A ask about?','A new friend','A new house','A teacher']]),
L('a1-04-01','Days of the week','Ask what day it is and arrange a date.',[
['A','Hari ini hari apa?','What day is it today?'],['B','Hari ini Senin.','Today is Monday.'],['A','Kita bertemu hari Jumat, ya?','Shall we meet on Friday?']],
[['Days','Indonesian names of the days start with capitals: Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu.'],['Kita','Kita includes the listener (we, including you); kami excludes the listener.']],
[['Hari','Day'],['Senin','Monday'],['Selasa','Tuesday'],['Rabu','Wednesday'],['Kamis','Thursday'],['Jumat','Friday'],['Sabtu','Saturday'],['Minggu','Sunday / week'],['Kita','We (including you)']],
[['Which day is “Rabu”?','Wednesday','Tuesday','Thursday'],['When will they meet?','Friday','Monday','Sunday'],['Which “we” includes the listener?','Kita','Kami','Mereka']]),
L('a1-04-02','Telling the time','Understand hours and simple times.',[
['A','Sekarang jam berapa?','What time is it now?'],['B','Jam tujuh pagi.','Seven in the morning.'],['A','Kelas mulai jam delapan.','Class starts at eight.']],
[['Jam','Jam berapa? asks for a time. Jam tujuh pagi specifies 7 a.m.; jam tujuh malam specifies 7 p.m.'],['Half hours','Setengah delapan means half an hour before eight, i.e. 7:30.']],
[['Jam','Hour / clock'],['Sekarang','Now'],['Mulai','Start'],['Kelas','Class'],['Setengah','Half'],['Menit','Minute']],
[['What time is “setengah delapan”?','7:30','8:30','8:00'],['When does class start?','Eight','Seven','Nine'],['Translate “What time is it now?”','Sekarang jam berapa?','Hari ini hari apa?','Berapa harganya?']]),
L('a1-04-03','My daily routine','Describe ordinary daily activities.',[
['A','Kamu bangun jam berapa?','What time do you wake up?'],['B','Saya bangun jam enam pagi.','I wake up at six in the morning.'],['A','Lalu kamu sarapan?','Then do you have breakfast?'],['B','Ya, lalu saya berangkat kerja.','Yes, then I leave for work.']],
[['Order of events','Lalu and kemudian connect actions in order. Saya bangun, lalu sarapan.'],['Time phrases','Time can appear before or after an action: Pagi hari saya sarapan. Saya sarapan jam tujuh.']],
[['Bangun','Wake up / get up'],['Sarapan','Breakfast / have breakfast'],['Lalu','Then'],['Kemudian','Afterwards'],['Berangkat','Depart'],['Kerja','Work']],
[['What does B do first?','Wake up','Leave for work','Have breakfast'],['Translate “then”.','Lalu','Jam','Bangun'],['“Saya sarapan” means…','I have breakfast.','I sleep.','I study.']]),
L('a1-04-04','Today and tomorrow','Discuss a simple schedule.',[
['A','Besok kamu bekerja?','Do you work tomorrow?'],['B','Tidak, besok saya libur.','No, tomorrow I am off.'],['A','Mau minum kopi besok sore?','Would you like coffee tomorrow afternoon?'],['B','Boleh.','Sure.']],
[['Time markers','Hari ini = today, kemarin = yesterday, besok = tomorrow. Indonesian verbs do not change form to show these times.'],['Negation','Tidak negates most verbs and adjectives: tidak bekerja, tidak panas. Bukan often negates a noun identity.']],
[['Hari ini','Today'],['Kemarin','Yesterday'],['Besok','Tomorrow'],['Libur','Day off / holiday'],['Tidak','Not / no'],['Mau','Want / willing']],
[['When is “besok”?','Tomorrow','Yesterday','Today'],['Is B working tomorrow?','No','Yes','Not mentioned'],['Which word negates “bekerja”?','Tidak','Besok','Mau']]),
L('a1-05-01','Food at a warung','Recognize common foods and drinks.',[
['A','Mau makan apa?','What would you like to eat?'],['B','Saya mau nasi dan ayam.','I would like rice and chicken.'],['A','Mau minum apa?','What would you like to drink?'],['B','Air putih, terima kasih.','Plain drinking water, thank you.']],
[['Food and drink','Makan means to eat; minum means to drink. Mau + verb expresses a wish.'],['Ordering','Saya mau… is a simple way to order; tambah tolong or terima kasih for politeness.']],
[['Makan','Eat'],['Minum','Drink'],['Nasi','Cooked rice'],['Ayam','Chicken'],['Ikan','Fish'],['Sayur','Vegetables'],['Air putih','Plain drinking water'],['Warung','Small local shop / eatery']],
[['What does B order to drink?','Plain water','Coffee','Tea'],['Which noun means cooked rice?','Nasi','Ayam','Sayur'],['Translate “What would you like to eat?”','Mau makan apa?','Mau pergi ke mana?','Mau minum apa?']]),
L('a1-05-02','Tea or coffee?','Express likes and dislikes.',[
['A','Kamu suka kopi?','Do you like coffee?'],['B','Saya lebih suka teh.','I prefer tea.'],['A','Teh manis atau tawar?','Sweet or unsweetened tea?'],['B','Teh tawar, ya.','Unsweetened tea, please.']],
[['Suka','Suka + noun or verb indicates liking: Saya suka teh; saya suka membaca. Lebih suka means prefer.'],['Taste','Manis is sweet; tawar in drinks means plain or unsweetened.']],
[['Kopi','Coffee'],['Teh','Tea'],['Suka','Like'],['Lebih suka','Prefer'],['Manis','Sweet'],['Tawar','Plain / unsweetened'],['Panas','Hot'],['Dingin','Cold']],
[['What drink does B prefer?','Tea','Coffee','Water'],['“Teh tawar” means…','Unsweetened tea','Sweet tea','Hot coffee'],['Which expression means “prefer”?','Lebih suka','Tidak apa-apa','Mau makan']]),
L('a1-05-03','Ordering politely','Use polite requests at a café.',[
['A','Permisi, boleh pesan?','Excuse me, may I order?'],['B','Silakan.','Please go ahead.'],['A','Satu nasi goreng dan satu es teh, tolong.','One fried rice and one iced tea, please.'],['B','Baik.','Certainly.']],
[['Pesan','Pesan can mean order (food or goods). Silakan invites the person to proceed.'],['Counting servings','Satu porsi nasi goreng is one serving of fried rice; satu gelas es teh is one glass of iced tea. In casual orders, the measure word may be omitted.']],
[['Pesan','Order'],['Silakan','Please / go ahead'],['Nasi goreng','Fried rice'],['Es teh','Iced tea'],['Porsi','Serving'],['Gelas','Glass'],['Tambah','Add / extra']],
[['What is “one serving of fried rice”?','Satu porsi nasi goreng','Satu gelas es teh','Dua nasi goreng'],['Which response invites a customer to order?','Silakan','Tidak','Maaf'],['What does A order?','Fried rice and iced tea','Chicken and coffee','Rice and water']]),
L('a1-05-04','Dietary preferences','Tell someone what you do not eat.',[
['A','Apakah makanan ini pedas?','Is this food spicy?'],['B','Ya, sedikit pedas.','Yes, a little spicy.'],['A','Saya tidak makan daging. Ada makanan tanpa daging?','I do not eat meat. Is there food without meat?'],['B','Ada, ini sayur.','Yes, here are vegetables.']],
[['Without','Tanpa + noun means without: tanpa gula (without sugar), tanpa daging (without meat).'],['Food needs','If allergies matter, give clear specific information and confirm ingredients directly; this lesson teaches basic requests, not medical advice.']],
[['Pedas','Spicy'],['Daging','Meat'],['Gula','Sugar'],['Tanpa','Without'],['Makanan','Food'],['Telur','Egg'],['Asin','Salty']],
[['What does “tanpa gula” mean?','Without sugar','Extra sugar','Sweet'],['What does A not eat?','Meat','Vegetables','Rice'],['How do you ask “Is this spicy?”','Apakah ini pedas?','Apakah ini mahal?','Berapa harga ini?']]),
L('a1-06-01','Places around town','Name useful places in a city.',[
['A','Ada bank di sini?','Is there a bank here?'],['B','Ada, dekat pasar.','Yes, near the market.'],['A','Di mana stasiun?','Where is the station?']],
[['There is / there are','Ada introduces existence or location. Ada bank di sini? asks whether there is a bank here.'],['Near and far','Dekat means near; jauh means far. Dekat pasar means near the market.']],
[['Bank','Bank'],['Pasar','Market'],['Stasiun','Station'],['Sekolah','School'],['Rumah sakit','Hospital'],['Toko','Shop'],['Dekat','Near'],['Jauh','Far']],
[['Where is the bank?','Near the market','At the school','Far away'],['What means “hospital”?','Rumah sakit','Stasiun','Toko'],['Which expression asks whether there is a shop here?','Ada toko di sini?','Toko ini mahal.','Saya dari toko.']]),
L('a1-06-02','Asking where','Understand simple location phrases.',[
['A','Permisi, toilet di mana?','Excuse me, where is the toilet?'],['B','Di sebelah kiri pintu.','On the left side of the door.'],['A','Dekat tangga?','Near the stairs?'],['B','Ya, betul.','Yes, that’s right.']],
[['Location phrases','Di sebelah kiri / kanan = on the left / right side. Di depan = in front of; di belakang = behind.'],['Question word','Di mana usually asks “where” and can go before or after what you are asking about.']],
[['Toilet','Toilet'],['Kiri','Left'],['Kanan','Right'],['Depan','Front'],['Belakang','Behind / back'],['Pintu','Door'],['Tangga','Stairs'],['Betul','Correct']],
[['Where is the toilet?','Left of the door','Behind the door','Right of the stairs'],['Translate “right”.','Kanan','Kiri','Depan'],['Which phrase means “behind the house”?','Di belakang rumah','Di depan rumah','Di sebelah kiri rumah']]),
L('a1-06-03','Turn left or right','Follow basic directions.',[
['A','Bagaimana cara ke museum?','How do I get to the museum?'],['B','Jalan lurus, lalu belok kanan.','Go straight, then turn right.'],['A','Museum di sebelah kanan?','Is the museum on the right?'],['B','Ya.','Yes.']],
[['Giving directions','Jalan lurus and belok kanan/kiri are simple imperative instructions. Add lalu to connect steps.'],['Ke','Ke expresses destination or direction: ke museum, ke rumah. Di expresses location.']],
[['Museum','Museum'],['Cara','Way / method'],['Jalan lurus','Go straight'],['Belok','Turn'],['Ke','To / toward'],['Seberang','Opposite side'],['Jalan','Road / walk']],
[['What should A do first?','Go straight','Turn left','Turn right'],['Which means “turn left”?','Belok kiri','Jalan kiri','Belok kanan'],['Complete “Saya pergi ___ museum.”','ke','di','dari']]),
L('a1-06-04','Meet at the station','Arrange a simple meeting location.',[
['A','Kita bertemu di mana?','Where shall we meet?'],['B','Di depan stasiun jam sembilan.','In front of the station at nine.'],['A','Baik, sampai nanti.','Okay, see you later.']],
[['Meeting details','A meeting plan often includes location + time: di depan stasiun jam sembilan.'],['Sampai nanti','Sampai nanti is a common goodbye when you expect to see the person later.']],
[['Bertemu','Meet'],['Di depan','In front of'],['Nanti','Later'],['Sampai nanti','See you later'],['Tempat','Place'],['Janji','Appointment / promise']],
[['Where will they meet?','In front of the station','At the market','Inside the museum'],['When?','Nine','Eight','Seven'],['What does “Sampai nanti” mean?','See you later','Good morning','Excuse me']]),
L('a1-07-01','At the shop','Ask for everyday items.',[
['A','Permisi, ada kaus putih?','Excuse me, do you have a white T-shirt?'],['B','Ada. Mau ukuran apa?','Yes. What size would you like?'],['A','Ukuran M, terima kasih.','Size M, thank you.']],
[['Adjectives after nouns','Kaus putih = white T-shirt. Tas hitam = black bag.'],['Size','Ukuran asks about the size. For clothes, native usage often includes letter sizes S, M, L.']],
[['Kaus','T-shirt'],['Tas','Bag'],['Sepatu','Shoes'],['Celana','Trousers'],['Ukuran','Size'],['Putih','White'],['Hitam','Black'],['Merah','Red']],
[['Choose “white T-shirt”.','Kaus putih','Putih tas','Kaus hitam'],['Which size does A ask for?','M','S','L'],['Which word means “shoes”?','Sepatu','Tas','Celana']]),
L('a1-07-02','Prices and payment','Find out a total and pay.',[
['A','Berapa totalnya?','What is the total?'],['B','Seratus ribu rupiah.','One hundred thousand rupiah.'],['A','Bisa bayar dengan kartu?','Can I pay by card?'],['B','Bisa.','Yes, you can.']],
[['Bayar dengan','Use bayar dengan + payment method: bayar dengan kartu, bayar dengan uang tunai.'],['Totalnya','The suffix -nya often indicates the particular item already understood in context: totalnya = the total.']],
[['Bayar','Pay'],['Total','Total'],['Kartu','Card'],['Uang','Money'],['Uang tunai','Cash'],['Kembalian','Change'],['Struk','Receipt']],
[['What is the total?','Rp100,000','Rp10,000','Rp1,000'],['What payment method does A ask about?','Card','Cash','Transfer'],['Translate “receipt”.','Struk','Harga','Kartu']]),
L('a1-07-03','Colours and preferences','Choose between available options.',[
['A','Tas ini ada warna biru?','Is this bag available in blue?'],['B','Ada biru dan hijau.','There is blue and green.'],['A','Saya pilih yang biru.','I choose the blue one.']],
[['Yang + adjective','Yang biru = the blue one; yang besar = the big one. This is useful when choosing among items already mentioned.'],['Colour','Warna + a colour describes the available colour.']],
[['Warna','Colour'],['Biru','Blue'],['Hijau','Green'],['Kuning','Yellow'],['Cokelat','Brown'],['Pilih','Choose'],['Yang','The one that / which']],
[['What colour does A choose?','Blue','Green','Yellow'],['“Yang besar” means…','The big one','The small one','The green one'],['What is “green”?','Hijau','Biru','Merah']]),
L('a1-07-04','At the market','Discuss simple quantities and prices.',[
['A','Bu, berapa harga jeruk sekilo?','Ma’am, how much are oranges per kilo?'],['B','Dua puluh ribu rupiah.','Twenty thousand rupiah.'],['A','Saya ambil dua kilo.','I’ll take two kilos.']],
[['Polite address','Bu (Ibu) and Pak (Bapak) can be respectful ways to address adults; use them appropriately to the social context.'],['Quantity and total','Sekilo = one kilo. If one kilo is Rp20,000, two kilos cost Rp40,000.']],
[['Jeruk','Orange'],['Sekilo','One kilogram'],['Ambil','Take'],['Murah','Cheap'],['Mahal','Expensive'],['Bu','Ma’am'],['Pak','Sir']],
[['How many kilos does A buy?','Two','One','Three'],['What is the total?','Rp40,000','Rp20,000','Rp60,000'],['Which word means “expensive”?','Mahal','Murah','Ambil']]),
L('a1-08-01','My home','Describe rooms in a house.',[
['A','Rumah kamu besar?','Is your house big?'],['B','Tidak, rumah saya kecil.','No, my house is small.'],['A','Ada berapa kamar?','How many rooms are there?'],['B','Ada dua kamar tidur.','There are two bedrooms.']],
[['Room words','Kamar tidur = bedroom; kamar mandi = bathroom. Ruang tamu is a living or reception room.'],['Simple descriptions','Rumah saya kecil means My house is small; no linking “is” is required.']],
[['Besar','Big'],['Kecil','Small'],['Kamar tidur','Bedroom'],['Kamar mandi','Bathroom'],['Dapur','Kitchen'],['Ruang tamu','Living / reception room'],['Kamar','Room']],
[['How many bedrooms are there?','Two','Three','One'],['Which means “kitchen”?','Dapur','Kamar tidur','Ruang tamu'],['Translate “my house is small”.','Rumah saya kecil.','Rumah kecil kamu.','Kamar saya besar.']]),
L('a1-08-02','Objects in a room','Name furniture and household objects.',[
['A','Buku saya di mana?','Where is my book?'],['B','Di atas meja, dekat lampu.','On the table, near the lamp.'],['A','Terima kasih.','Thank you.']],
[['Above and below','Di atas can mean on/above; di bawah means under/below. Context identifies the exact relationship.'],['Definite objects','Use buku saya, meja itu, or lampu ini to identify an object.']],
[['Meja','Table'],['Kursi','Chair'],['Lampu','Lamp'],['Lemari','Cupboard / wardrobe'],['Di atas','On / above'],['Di bawah','Under / below'],['Kunci','Key']],
[['Where is the book?','On the table','Under the chair','Inside the cupboard'],['Which word means “chair”?','Kursi','Meja','Lampu'],['Translate “under the table”.','Di bawah meja','Di atas meja','Di dalam meja']]),
L('a1-08-03','Where did I put it?','Ask about objects and their location.',[
['A','Kamu lihat kunci saya?','Have you seen my key?'],['B','Ada di dalam tas.','It is inside the bag.'],['A','Oh, di sini. Terima kasih!','Oh, here it is. Thank you!']],
[['Inside and outside','Di dalam = inside; di luar = outside. Di sini = here, di sana = there.'],['Omitted subjects','In short replies, a topic understood by both speakers can be omitted: Ada di dalam tas.']],
[['Lihat','See'],['Di dalam','Inside'],['Di luar','Outside'],['Di sini','Here'],['Di sana','There'],['Cari','Look for'],['Ketemu','Found / meet (colloquial)']],
[['Where is the key?','Inside the bag','On the table','Outside'],['Which means “outside”?','Di luar','Di dalam','Di sini'],['What does “cari” mean?','Look for','Buy','Read']]),
L('a1-08-04','Sharing a home','Talk about simple household activities.',[
['A','Kamu sedang apa?','What are you doing?'],['B','Saya sedang memasak di dapur.','I am cooking in the kitchen.'],['A','Saya bisa bantu?','Can I help?'],['B','Boleh, tolong cuci piring.','Sure, please wash the dishes.']],
[['Sedang','Sedang before a verb marks an action in progress: sedang memasak.'],['Actions','Masak/cuci are common roots. Memasak is a common verb form; cuci piring is a natural short instruction.']],
[['Memasak','Cook'],['Cuci','Wash'],['Piring','Plate / dishes'],['Bantu','Help'],['Bersih','Clean'],['Kotor','Dirty'],['Sapu','Broom / sweep']],
[['What is B doing?','Cooking','Sleeping','Reading'],['Where is B?','In the kitchen','In the bedroom','At the market'],['Translate “please wash the dishes”.','Tolong cuci piring.','Tolong beli piring.','Tolong buka tas.']]),
L('a1-09-01','Buying a ticket','Ask for a ticket and destination.',[
['A','Saya mau satu tiket ke Bandung.','I would like one ticket to Bandung.'],['B','Untuk hari ini?','For today?'],['A','Ya, untuk hari ini.','Yes, for today.']],
[['Destinations','Ke + place expresses a destination: tiket ke Bandung. Dari + place expresses origin.'],['Untuk','Untuk indicates purpose or recipient: untuk hari ini, untuk saya.']],
[['Tiket','Ticket'],['Kereta','Train'],['Bus','Bus'],['Pesawat','Airplane'],['Untuk','For'],['Tujuan','Destination']],
[['Where is A travelling?','Bandung','Jakarta','Surabaya'],['How many tickets?','One','Two','Three'],['Which phrase means “for today”?','Untuk hari ini','Dari hari ini','Ke hari ini']]),
L('a1-09-02','Arriving and departing','Understand transport timing.',[
['A','Kereta berangkat jam berapa?','What time does the train leave?'],['B','Jam sepuluh pagi.','Ten in the morning.'],['A','Sampai jam berapa?','What time does it arrive?'],['B','Jam dua belas siang.','Noon.']],
[['Berangkat and sampai','Berangkat = depart; sampai = arrive or reach. Tiba is another word for arrive.'],['Duration','Dari jam sepuluh sampai jam dua belas means from 10 to 12, a two-hour duration.']],
[['Berangkat','Depart'],['Sampai','Arrive / until'],['Tiba','Arrive'],['Terlambat','Late / delayed'],['Tepat waktu','On time'],['Perjalanan','Journey']],
[['When does the train depart?','10 a.m.','12 noon','2 p.m.'],['How long is the journey?','Two hours','One hour','Three hours'],['Which expression means “on time”?','Tepat waktu','Terlambat','Sampai nanti']]),
L('a1-09-03','Checking in','Communicate at simple accommodation.',[
['A','Selamat sore. Saya sudah pesan kamar.','Good afternoon. I have booked a room.'],['B','Atas nama siapa?','Under whose name?'],['A','Atas nama Alex.','Under Alex’s name.']],
[['Already and not yet','Sudah means already or that something has happened; belum means not yet. Saya sudah pesan kamar.'],['A reservation name','Atas nama siapa? asks whose name a booking or reservation is under.']],
[['Hotel','Hotel'],['Pesan kamar','Book a room'],['Sudah','Already'],['Atas nama','Under the name of'],['Reservasi','Reservation'],['Paspor','Passport']],
[['Has A booked a room?','Yes','No','Not mentioned'],['What does B ask for?','Name on the booking','Room price','Phone number'],['Which means “not yet”?','Belum','Sudah','Sampai']]),
L('a1-09-04','Asking for simple help','Ask for assistance while travelling.',[
['A','Maaf, saya tersesat.','Sorry, I am lost.'],['B','Mau ke mana?','Where are you going?'],['A','Saya mau ke halte bus. Bisa tolong tunjukkan?','I want to go to the bus stop. Could you show me?'],['B','Tentu, lewat sini.','Of course, this way.']],
[['Asking for help','Bisa tolong…? is a polite request. Use Maaf or Permisi to get attention in a respectful way.'],['Direction and route','Lewat sini = via here / this way. Halte bus refers to a bus stop.']],
[['Tersesat','Lost'],['Halte','Stop (e.g. bus stop)'],['Tunjukkan','Show'],['Lewat','Via / pass through'],['Bantuan','Help / assistance'],['Peta','Map']],
[['Where is A trying to go?','The bus stop','The hotel','The market'],['What does “Saya tersesat” mean?','I am lost.','I am late.','I am at home.'],['Which expression asks for assistance politely?','Bisa tolong…?','Sampai nanti.','Saya sudah.']]),
L('a1-10-01','Review: meeting people','Combine greetings, names, origin and family.',[
['A','Halo, nama saya Dita. Kamu dari mana?','Hello, my name is Dita. Where are you from?'],['B','Saya dari Australia. Saya tinggal di Surabaya.','I am from Australia. I live in Surabaya.'],['A','Senang bertemu denganmu.','Nice to meet you.']],
[['Recall origin and location','Dari = from; di = in/at; ke = to. Practice all three with places.'],['Speaking task','Introduce yourself: name, origin, where you live, and one person in your family. Say it aloud, then compare the pattern to earlier lessons.']],
[['Nama saya…','My name is…'],['Saya dari…','I am from…'],['Saya tinggal di…','I live in…'],['Senang bertemu denganmu','Nice to meet you']],
[['Where does B live?','Surabaya','Australia','Bandung'],['Which phrase introduces your name?','Nama saya…','Saya dari…','Saya tinggal di…'],['Fill the gap: Saya ___ Australia.','dari','di','ke']]),
L('a1-10-02','Review: daily life','Combine time, routine, food and preferences.',[
['A','Kamu sarapan jam berapa?','What time do you have breakfast?'],['B','Jam tujuh pagi. Saya makan roti dan minum teh.','At seven in the morning. I eat bread and drink tea.'],['A','Besok kamu libur?','Are you off tomorrow?'],['B','Tidak, saya bekerja.','No, I work.']],
[['Recall time','Jam berapa? is about time; berapa harga? is about price. Besok sets tomorrow as the time of the action.'],['Writing task','Write three sentences about your routine, including one time and one food or drink you like.']],
[['Roti','Bread'],['Sarapan','Breakfast'],['Makan roti','Eat bread'],['Minum teh','Drink tea']],
[['What time is breakfast?','Seven in the morning','Eight in the evening','Noon'],['What does B eat?','Bread','Rice','Fish'],['Is B off tomorrow?','No','Yes','Not mentioned']]),
L('a1-10-03','Review: shopping and directions','Combine prices, numbers and directions.',[
['A','Permisi, pasar di mana?','Excuse me, where is the market?'],['B','Jalan lurus, lalu belok kiri.','Go straight, then turn left.'],['A','Terima kasih. Saya mau beli dua kilo jeruk.','Thank you. I want to buy two kilos of oranges.']],
[['Recall numbers','Two kilos is dua kilo; twenty thousand is dua puluh ribu. Use context to distinguish quantities and prices.'],['Speaking task','Imagine you are buying fruit. Ask the price, say how much you want, and thank the seller.']],
[['Dua kilo','Two kilos'],['Belok kiri','Turn left'],['Berapa harga…?','How much is…?'],['Saya mau beli…','I want to buy…']],
[['Which direction after walking straight?','Left','Right','Back'],['What does A want to buy?','Oranges','Apples','Bread'],['How many kilos?','Two','Three','One']]),
L('a1-10-04','Review: an everyday trip','Combine travel, polite phrases and basic questions.',[
['A','Boleh saya minta satu tiket ke Jakarta?','May I have one ticket to Jakarta?'],['B','Boleh. Kereta berangkat jam delapan pagi.','Certainly. The train departs at eight in the morning.'],['A','Saya belum mengerti. Bisa diulangi?','I don’t understand yet. Could you repeat that?'],['B','Jam delapan pagi.','Eight in the morning.']],
[['Asking for repetition','Bisa diulangi? means Could it be repeated? A useful phrase when you do not catch what someone says.'],['Self-check','Try asking for a ticket, confirming the departure time, and requesting repetition. A multiple-choice quiz tests recognition only; practise speaking as well.']],
[['Bisa diulangi?','Could you repeat that?'],['Belum mengerti','Do not understand yet'],['Jam delapan pagi','Eight in the morning'],['Tiket ke Jakarta','Ticket to Jakarta']],
[['What destination does A request?','Jakarta','Bandung','Surabaya'],['When does the train depart?','8 a.m.','8 p.m.','9 a.m.'],['Ask someone to repeat.','Bisa diulangi?','Berapa harga?','Kamu dari mana?']])
];
