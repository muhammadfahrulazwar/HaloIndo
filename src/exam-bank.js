// Original assessment items. Listening stimuli reuse exact course recordings,
// not the lesson's scored questions. Objectives are practice, not certification.
import {lessons} from './curriculum.js?v=1.2.0';
const bank={
 BIPA1:{
 minutes:20,
 reading:[
 ['Rina tinggal di Bandung. Ia bekerja di toko buku. Setiap hari ia naik bus pada pukul tujuh.',[
 ['Where does Rina live?','Bandung','Surabaya','Jakarta','The first sentence names Bandung.'],
 ['Where does she work?','A bookshop','A hospital','A restaurant','Toko buku means bookshop.'],
 ['How does she travel to work?','By bus','By train','On foot','Naik bus means to take a bus.']]],
 ['Warung Pak Dani buka dari Senin sampai Sabtu. Hari ini hari Selasa. Sari membeli nasi dan dua gelas teh. Ia membayar dua puluh ribu rupiah.',[
 ['Which day is it?','Tuesday','Sunday','Friday','Selasa means Tuesday.'],
 ['What does Sari buy?','Rice and two glasses of tea','Rice and one coffee','Two bowls of soup','Dua gelas teh means two glasses of tea.'],
 ['How much does she pay?','Rp20,000','Rp2,000','Rp200,000','Dua puluh ribu is twenty thousand.']]]
 ],
 listening:[
 ['bipa1-01-01','Which greeting do you hear?','Good morning','Good night','See you later','Selamat pagi is the morning greeting.'],
 ['bipa1-02-01','What does the speaker ask about?','The number of apples','The price of a shirt','The time of day','Berapa apel asks how many apples.'],
 ['bipa1-03-01','Who is being introduced?','The speaker’s family','The speaker’s teacher','A new colleague','Keluarga saya means my family.'],
 ['bipa1-04-01','What does the speaker want to know?','The day today','The bus fare','The address','Hari ini hari apa asks what day today is.'],
 ['bipa1-06-01','Which place is mentioned?','A bank','A school','A station','The speaker asks whether there is a bank here.'],
 ['bipa1-09-04','What is the speaker’s problem?','They are lost','They are hungry','They are late','Tersesat means lost.']],
 vocab:[
 ['What does “rumah” mean?','House','Road','Garden','Rumah = house.'],
 ['What is “air” in Indonesian?','Water','Wind','Fire','Indonesian air means water.'],
 ['What does “besok” mean?','Tomorrow','Yesterday','Now','Besok means tomorrow.'],
 ['What is “teman”?','Friend','Mother','Shop','Teman means friend.'],
 ['What does “murah” mean?','Cheap','Expensive','Far','Murah describes a low price.'],
 ['What is “makan”?','Eat','Sleep','Read','Makan means to eat.']],
 grammar:[
 ['Complete: Ini ___ saya. (This is my book.)','buku','saya buku','buku-buku saya punya','Possession normally follows the noun.'],
 ['Choose the natural phrase for “three apples”.','tiga apel','apel tiga-tiga','apel tiganya','Numbers normally precede a noun.'],
 ['Complete: Saya ___ guru. (I am not a teacher.)','bukan','tidak','belum','Bukan negates a noun identity.'],
 ['Complete: Dia ___ bekerja. (He/she is not working.)','tidak','bukan','ada','Tidak negates a verb.'],
 ['Ask where the station is.','Di mana stasiun?','Berapa stasiun?','Kapan stasiun?','Di mana asks where.'],
 ['Which means “this house”?','rumah ini','ini rumah-rumah','rumah itu','Ini follows the noun when identifying it.']],
 writing:'Write 40–60 Indonesian words introducing yourself, your home and your daily routine.',
 speaking:'Introduce yourself in Indonesian for 45–60 seconds. Say your name, where you live, what you do and one thing you like.',
 sample:'Use Saya…, Saya tinggal di…, and Saya suka…; check simple word order and everyday vocabulary.'
 },
 BIPA2:{
 minutes:25,
 reading:[
 ['Mira biasanya naik motor ke kantor. Sejak minggu lalu, ia naik kereta karena motornya sedang diperbaiki. Kereta lebih murah, tetapi ia harus berangkat lebih pagi.',[
 ['Why has Mira changed transport?','Her motorcycle is being repaired','Her office has moved','The train is closed','Sedang diperbaiki indicates an ongoing repair.'],
 ['When did she change her routine?','Last week','Tomorrow','Last month','Sejak minggu lalu means since last week.'],
 ['What disadvantage does she mention?','She leaves earlier','The train costs more','She cannot travel','Harus berangkat lebih pagi indicates an earlier start.']]],
 ['Doni mengundang Rudi ke acara makan malam pada Sabtu. Rudi belum bisa memastikan karena masih menunggu jadwal kerja. Ia berjanji memberi kabar paling lambat Jumat sore.',[
 ['Why is Rudi unsure?','His work schedule is not confirmed','He already declined','He does not know Doni','Masih menunggu jadwal kerja explains his uncertainty.'],
 ['When is dinner?','Saturday','Friday afternoon','Sunday','Pada Sabtu identifies the event.'],
 ['By when will Rudi contact Doni?','Friday afternoon','Monday morning','Saturday night','Paling lambat means no later than.']]]
 ],
 listening:[
 ['bipa2-01-01','What habit is the speaker asking about?','Getting up','Going to sleep','Eating dinner','Bangun asks about waking.'],
 ['bipa2-02-01','What is the speaker asking the patient?','Their complaint or symptom','Their address','The payment method','Keluhan means complaint or symptom.'],
 ['bipa2-03-01','What choice is being discussed?','Bus or train','Walking or cycling','Taxi or plane','The speaker compares bus and train.'],
 ['bipa2-04-01','What does the customer ask about?','Price per kilogram of mangoes','Number of bananas','Opening time','Sekilonya refers to a kilogram.'],
 ['bipa2-06-01','What is the invitation?','Eat together Friday evening','Go shopping Monday','Visit the clinic tomorrow','Jumat malam is Friday evening.'],
 ['bipa2-09-04','What problem is described?','An order has not arrived despite payment','The customer wants a refund before paying','An order arrived too early','Belum diterima contrasts with sudah dibayar.']],
 vocab:[
 ['“Biasanya” expresses…','A usual habit','An impossible event','A direct prohibition','Biasanya means usually.'],
 ['What is a “keluhan”?','Complaint or symptom','Invitation','Discount','Keluhan describes a complaint.'],
 ['What is “sebaiknya”?','It would be better to','As long as','As soon as','Sebaiknya introduces a recommendation.'],
 ['What does “terlambat” mean?','Late','Early','Ready','Terlambat indicates lateness.'],
 ['What does “pesanan” mean?','Order','Receipt','Queue','Pesanan is something ordered.'],
 ['What does “jadwal” refer to?','Schedule','Recipe','Direction','Jadwal means schedule.']],
 grammar:[
 ['Complete: Ia tinggal di sini ___ tahun lalu.','sejak','daripada','padahal','Sejak introduces a starting point.'],
 ['The train is faster than the bus.','Kereta lebih cepat daripada bus.','Kereta paling cepat dari bus saja.','Kereta cepat karena bus.','Lebih … daripada expresses comparison.'],
 ['Complete: Saya ___ makan, jadi tidak lapar.','sudah','belum','akan','Sudah means an action is completed.'],
 ['Complete: Pesanan belum datang, ___ sudah dibayar.','padahal','agar','jika','Padahal contrasts expectation with reality.'],
 ['Choose a polite request.','Bisa tolong buka pintunya?','Buka pintunya sekarang!','Pintu buka saya.','Bisa tolong softens the request.'],
 ['Complete: Bawa payung ___ tidak kehujanan.','agar','sejak','daripada','Agar introduces a purpose.']],
 writing:'Write 70–100 words inviting a friend to an event. Include time, place, travel options and how to reply.',
 speaking:'Describe a recent change in your routine for 1–2 minutes and give two reasons.',
 sample:'Use frequency expressions, sejak, sudah/belum, comparisons and polite invitations; explain a reason with karena.'
 },
 BIPA3:{
 minutes:30,
 reading:[
 ['Perpustakaan kampung awalnya hanya buka pada hari kerja. Setelah warga mengusulkan jam tambahan, pengelola mencoba membuka pada Sabtu selama satu bulan. Hasilnya, jumlah pengunjung meningkat, tetapi petugas merasa jadwal baru terlalu padat. Pihak pengelola akan mengevaluasi jadwal sebelum memperpanjang uji coba.',[
 ['What prompted the trial?','A community proposal','A new building','A fall in book prices','Warga mengusulkan jam tambahan identifies the initiative.'],
 ['What problem emerged?','Staff found their schedule too busy','Visitors disliked Saturdays','Books were unavailable','Petugas merasa jadwal baru terlalu padat.'],
 ['What will happen next?','The schedule will be evaluated','Saturday opening will be permanent immediately','The library will close','A planned evaluation comes before extension.']]],
 ['Sebuah kelompok pemuda hendak membersihkan sungai. Hujan menyebabkan kegiatan ditunda, sehingga mereka menggunakan waktu untuk menyusun daftar alat dan membagi tugas. Pekan berikutnya kegiatan akan dilanjutkan jika kondisi aman. Koordinator meminta peserta tetap memantau pengumuman.',[
 ['Why was the event postponed?','Rain','A lack of interest','A missing announcement','Hujan menyebabkan kegiatan ditunda states the cause.'],
 ['How did the group use the delay?','Prepare equipment and divide tasks','Cancel the project permanently','Buy a new river','They made planning preparations.'],
 ['What should participants do?','Watch for updates','Arrive regardless of weather','Ignore the coordinator','Tetap memantau pengumuman asks participants to monitor notices.']]]
 ],
 listening:[
 ['bipa3-01-01','What was happening when the lights went out?','Choosing a book in the library','Returning a book tomorrow','Walking home','Sedang memilih marks an ongoing action.'],
 ['bipa3-02-01','What preference is expressed?','Sketching outside rather than in a room','Studying inside instead of outside','Drawing only at night','Lebih suka… daripada contrasts preferences.'],
 ['bipa3-03-01','What is the speaker concerned about?','Whether a train connection is still possible','Whether there is a seat','Whether the ticket is refundable','Masih sempat berganti kereta asks about a connection.'],
 ['bipa3-04-01','Which tasks are mentioned?','Finish a summary and check participants','Send an invoice and close a shop','Write an essay and interview staff','Ringkasan and daftar peserta are the two tasks.'],
 ['bipa3-06-01','Why is the library closing briefly?','Roof repairs','Staff holidays','New books','Karena perbaikan atap supplies the reason.'],
 ['bipa3-11-04','What contrasting needs are described?','Quiet space versus discussion space','Indoor versus outdoor sports','Morning versus evening meals','Sementara pairs two different needs.']],
 vocab:[
 ['Tertunda means…','Delayed','Approved','Forgotten','Tertunda = delayed.'],
 ['Ringkasan is…','A summary','A receipt','A warning','Ringkasan condenses main ideas.'],
 ['Pengumuman is…','Announcement','Complaint','Schedule conflict','Pengumuman is a public notice.'],
 ['Senggang describes…','Free time','Urgent work','An obstacle','Senggang describes available time.'],
 ['“Perbaikan” refers to…','Repair or improvement','Cancellation','Departure','Perbaikan denotes fixing or improving.'],
 ['“Memantau” means…','Monitor','Refuse','Promise','Memantau is to monitor developments.']],
 grammar:[
 ['Complete: Kegiatan ditunda ___ hujan deras.','akibat','walaupun','agar','Akibat introduces a cause.'],
 ['Which means a completed task is prioritized?','Tugas itu didahulukan.','Tugas itu mendahulukan.','Tugas itu sedang dahulu.','Di- makes the task the affected subject.'],
 ['Complete: Saya sedang membaca ___ listrik padam.','ketika','supaya','sejak itu','Ketika locates an interrupting event.'],
 ['Choose a balanced contrast.','Sebagian ingin tenang, sementara yang lain ingin berdiskusi.','Sebagian ingin tenang karena yang lain tenang.','Sebagian ingin tenang agar yang lain ingin.','Sementara contrasts parallel groups.'],
 ['Complete: Acara tetap berjalan ___ hujan ringan.','meskipun','sehingga','karena itu','Meskipun introduces a concession.'],
 ['Complete: Kami menyusun daftar alat ___ pekerjaan lebih teratur.','agar','padahal','akibat','Agar links the action to a purpose.']],
 writing:'Write 120–160 words about a community activity that faced a problem. Explain the sequence, response and recommendation.',
 speaking:'Tell a two-minute story about a disruption and how you solved it; explain what you would do differently.',
 sample:'Use chronology, causes, contrast and a concrete recommendation; connect paragraphs with logical transitions.'
 },
 BIPA4:{
 minutes:35,
 reading:[
 ['Sebuah kota memperluas layanan administrasi daring. Data awal menunjukkan antrean di loket berkurang, tetapi tidak diketahui apakah pemohon yang kesulitan menggunakan internet berhasil mengajukan dokumen. Evaluator menyarankan agar pemerintah menilai tingkat penyelesaian permohonan, bukan sekadar jumlah kunjungan ke loket.',[
 ['What finding is established?','Counter queues declined','All applicants succeeded','Digital exclusion disappeared','Only the queue reduction is established.'],
 ['What remains unknown?','Whether internet-limited applicants succeeded','Whether the service exists','Whether there was a queue','The text explicitly marks this gap.'],
 ['Which measure is recommended?','Application completion rate','Number of office visits alone','Number of advertisements','Completion better measures the intended outcome.']]],
 ['Perusahaan menawarkan kemasan isi ulang dengan harga awal lebih tinggi. Model biaya menunjukkan penghematan jika pelanggan mengembalikan wadah cukup sering. Namun, model belum memasukkan biaya pengumpulan di wilayah terpencil. Manajer mengusulkan pengujian terpisah sebelum menerapkan sistem di seluruh wilayah.',[
 ['Under what condition does the model predict savings?','Containers are returned often','All packaging is free','Customers never return containers','Jika restricts the prediction.'],
 ['What is missing from the model?','Remote-area collection costs','The initial price','The number of containers','The text identifies omitted collection costs.'],
 ['Why test separately?','To validate assumptions in different conditions','To guarantee the result in advance','To remove customer choice','Separate testing addresses uncertainty.']]]
 ],
 listening:[
 ['bipa4-01-01','What does the tracking evidence establish?','Both delayed shipments stopped at the same location','The exact cause of the delay is proven','The goods are damaged','It reports tracking observations, not cause.'],
 ['bipa4-02-01','Which advantage is attributed to the internship?','Hands-on experience and mentoring','Lower tuition is guaranteed','Flexible working hours only','Program magang offers experience and mentoring.'],
 ['bipa4-03-01','What is the advantage of the counter service?','Staff can check paperwork before submission','It automatically approves every form','It is always faster than online service','The speaker distinguishes assistance from speed.'],
 ['bipa4-04-01','What is the flaw in the headline?','It presents a causal conclusion from a two-day comparison','It gives no headline at all','It proves the park made traffic worse','The report only compares two days.'],
 ['bipa4-06-01','When might reusable containers be cheaper?','If returned and reused often enough','Immediately in every case','Only if never returned','The statement is conditional.'],
 ['bipa4-11-04','Why was simpler guidance requested?','Technical terms obscured the first step','Users wanted more specialist vocabulary','Nobody needed the guidance','The barrier is finding the first step.']],
 vocab:[
 ['Pelacakan refers to…','Tracking','Approval','Negotiation','Pelacakan concerns following a location or status.'],
 ['Pendampingan means…','Guidance or mentoring','Cancellation','An expense','Pendampingan supports someone through a process.'],
 ['Permohonan means…','Application or request','Announcement','Rejection','Permohonan is a formal request.'],
 ['Kemacetan refers to…','Congestion','Availability','Reliability','Kemacetan often describes traffic congestion.'],
 ['Ketersediaan means…','Availability','Difficulty','Obligation','Ketersediaan is whether something is available.'],
 ['“Asumsi” is…','An assumption','A confirmed outcome','An apology','An assumption is a premise used in reasoning.']],
 grammar:[
 ['Choose the cautious conclusion from two observations.','Data mengindikasikan perubahan, tetapi belum membuktikan sebabnya.','Data pasti membuktikan semua sebab.','Data tidak pernah menunjukkan perubahan.','Mengindikasikan and belum membuktikan distinguish evidence from proof.'],
 ['Complete: Penghematan mungkin tercapai ___ wadah dikembalikan.','jika','padahal','meskipun tidak','Jika sets a condition.'],
 ['Choose the balanced comparison.','Layanan daring cepat, sedangkan loket menawarkan bantuan.','Layanan daring cepat agar loket cepat.','Layanan daring cepat sejak bantuan.','Sedangkan contrasts two criteria.'],
 ['Complete: ___ semua cabang menyediakan layanan tersebut.','Tidak','Belum tentu semua selalu','Semua tidak semua','Tidak semua restricts availability without saying none.'],
 ['Choose the phrase that marks an inference.','Berdasarkan data sementara, tampaknya…','Sudah pasti tanpa data…','Tidak ada alasan untuk memeriksa…','Berdasarkan and tampaknya mark a qualified inference.'],
 ['Complete: Biaya perlu ditinjau ulang, ___ keputusan belum final.','oleh karena itu','daripada','semenjak','Oleh karena itu signals a consequence.']],
 writing:'Write 160–220 words comparing two approaches to a public service. State criteria, evidence, limitations and a recommendation.',
 speaking:'Present a 2–3 minute argument for one option, acknowledge a counterargument, then explain what evidence would change your mind.',
 sample:'Use sedangkan, jika, berdasarkan and belum terkonfirmasi; separate observation from conclusion and qualify assumptions.'
 },
 BIPA5:{
 minutes:40,
 reading:[
 ['Sebuah lembaga mengumumkan percepatan penanganan pengaduan. Kendati demikian, ukuran yang dipublikasikan hanya mencatat waktu hingga tiket ditutup, bukan apakah masalah terselesaikan. Kenaikan pengaduan ulang justru mendorong pertanyaan tentang mutu penyelesaian. Evaluasi seharusnya mengaitkan data administratif dengan pengalaman pengguna.',[
 ['What is the central critique?','The reported proxy may not measure resolution quality','All administrative data are worthless','Complaints were never closed','The concession accepts speed but questions the outcome.'],
 ['What does the repeat-complaint increase suggest?','A reason to investigate unresolved problems','Proof of fraud','Proof of better service','The text treats it as a signal, not conclusive proof.'],
 ['Which evaluation approach follows?','Connect operational measures with user experience','Stop collecting data','Use closure speed exclusively','The final sentence recommends linking measures.']]],
 ['Dalam perundingan, mitra menyetujui prinsip kerja sama dengan syarat pembagian tanggung jawab ditetapkan tertulis. Persetujuan itu tidak serta-merta berlaku sebagai kontrak. Apabila pembahasan rincian menemui jalan buntu, kedua pihak dapat meninjau kembali lingkup awal tanpa meniadakan niat baik yang telah dinyatakan.',[
 ['What exactly was accepted?','The principle, conditional on written responsibilities','An unconditional final contract','Every future proposal','Pada prinsipnya and dengan syarat limit assent.'],
 ['What is not implied by the agreement?','An immediately effective contract','Willingness to discuss','A condition for responsibilities','Tidak serta-merta explicitly denies immediate effect.'],
 ['What is the function of the last sentence?','Preserve room for renegotiation without rejecting goodwill','Deny any past agreement','Require immediate cancellation','The clause distinguishes scope from intention.']]]
 ],
 listening:[
 ['bipa5-01-01','What is the argument beneath the concession?','Search results may not represent the full archive','Digital catalogues are inherently harmful','The archive should stop digitizing','Kendati demikian pivots to representativeness.'],
 ['bipa5-02-01','What makes the objection substantive?','Small traders may lose supplier access','The traders dislike all change','The measure is certain to succeed','The speaker rejects a reductive account.'],
 ['bipa5-03-01','What tension is highlighted?','Faster closure alongside more repeat complaints','Fewer complaints alongside no change','A complete lack of measurement','Justru contrasts the two indicators.'],
 ['bipa5-04-01','Which sampling limitation is described?','Unsubscribed users were scarcely reached','All users responded equally','The survey was randomly allocated','The selection mechanism weakens representativeness.'],
 ['bipa5-06-01','When would cooperation become effective?','After the responsibility division is approved','As soon as the proposal is mentioned','Only after completion of every task','Mulai berlaku setelah sets the condition.'],
 ['bipa5-09-04','What judgment does the report claim about student speech?','Conversational forms are lower quality because they differ from school writing','Conversational forms are always formal','Students cannot use multiple registers','The reported judgment equates difference with lower quality.']],
 vocab:[
 ['Kendati demikian means…','Even so','Consequently','For instance','It signals a concession and pivot.'],
 ['Keberatan means…','Objection','Agreement','Exemption','Keberatan expresses a concern or objection.'],
 ['Pengaduan ulang means…','Repeat complaint','New policy','First observation','Ulang marks repetition.'],
 ['Tingkat respons means…','Response rate','Response length','Response quality guarantee','Tingkat indicates a rate or level.'],
 ['Pada prinsipnya means…','In principle','Without conditions','Retrospectively','The phrase qualifies assent.'],
 ['“Serta-merta” means…','Immediately or automatically','Exceptionally','Gradually','Tidak serta-merta denies an automatic result.']],
 grammar:[
 ['Which construction acknowledges one claim while pivoting to a critique?','Kendati demikian, indikator tersebut belum memadai.','Oleh karena itu, semua indikator pasti tepat.','Misalnya, tidak ada masalah.','Kendati demikian marks concession.'],
 ['Choose the limitation on an assertion.','Temuan itu belum tentu berlaku di semua wilayah.','Temuan itu pasti berlaku di mana pun.','Temuan itu tidak mungkin dievaluasi.','Belum tentu restricts generalization.'],
 ['Complete: Persetujuan berlaku ___ syarat tertulis dipenuhi.','setelah','sebaliknya','alih-alih','Setelah specifies the effective condition.'],
 ['Choose an expression of indirect evidence.','Indikator ini memberi petunjuk, bukan kepastian.','Indikator ini membuktikan segala sesuatu.','Indikator ini tanpa makna apa pun.','Bukan kepastian distinguishes an indicator from proof.'],
 ['Complete: Bukan sekadar biaya, ___ juga akses dipertimbangkan.','melainkan','sejak','sehingga','Melainkan redirects or expands the contrast.'],
 ['Choose a formal alternative to a sweeping claim.','Sebagian temuan perlu dibaca dalam konteks sampelnya.','Semua temuan benar tanpa syarat.','Temuan itu pasti menyesatkan.','The first option qualifies scope and context.']],
 writing:'Write 220–300 words evaluating a policy report. Distinguish the thesis, evidence, selection effects and a defensible alternative.',
 speaking:'Give a three-minute analytical briefing. Steelman the strongest objection and state what your conclusion does not establish.',
 sample:'Use concessions and careful qualifiers; distinguish an indicator from an outcome and provisional acceptance from a final commitment.'
 },
 BIPA6:{
 minutes:45,
 reading:[
 ['Dalam esai itu, keterbukaan arsip diibaratkan jendela yang baru saja dibersihkan. Pembaca diajak melihat lebih jelas, tetapi bingkai jendela tetap menentukan apa yang tampak. Metafora tersebut tidak menyangkal manfaat akses; ia mempertanyakan batas yang mungkin tidak terlihat oleh pengguna. Karena itu, transparansi teknis tidak identik dengan keterwakilan pengetahuan.',[
 ['What does the window frame represent?','Boundaries shaping what becomes visible','The literal archive building','Proof that no archive can be useful','The frame symbolizes selection and limits.'],
 ['Which interpretation is most defensible?','Access can improve while representational limits remain','Transparency has no benefit','All missing records were deliberately hidden','The metaphor preserves benefit while narrowing the critique.'],
 ['What relationship is rejected?','Equivalence between technical transparency and representativeness','Any relationship between access and archives','The value of metaphor in essays','Tidak identik rejects equivalence, not all connection.']]],
 ['Pedoman menyatakan bahwa berkas dapat dibagikan kepada peneliti terdaftar apabila identitas pribadi telah dianonimkan, kecuali berkas yang diberikan semata-mata untuk pemulihan sistem internal. Pengecualian itu tidak mencakup penggunaan penelitian lanjutan. Perumusan ulang harus mempertahankan batas tujuan tersebut agar kelonggaran prosedur tidak berubah menjadi kewenangan yang lebih luas.',[
 ['What is the ordinary condition for sharing with researchers?','Personal identities must be anonymized','Anyone may receive the files','Anonymization is always optional','Apabila introduces the standard condition.'],
 ['How narrowly is the exception defined?','Only internal system recovery','All later research','Any convenient administrative purpose','Semata-mata restricts the purpose.'],
 ['What is the risk of imprecise paraphrase?','Expanding a limited exception into broader authority','Making the text shorter','Replacing Indonesian with English','The text warns of changing the scope of permission.']]]
 ],
 listening:[
 ['bipa6-01-01','What is the force of the roof-painting metaphor?','It questions whether the remedy targets the real problem','It criticizes all team effort','It recommends repainting the building','Melainkan narrows the criticism toward relevance.'],
 ['bipa6-02-01','Which observation supports an interpretation of the bowl?','It remains empty even when guests bring food','It is full every night','Nara gives it away to visitors','Repeated emptiness and the contrasting event support interpretation.'],
 ['bipa6-03-01','What limits the exception in the policy?','Copies made solely for recovery from damage','All copies made by anyone','Any archival use','Semata-mata narrows purpose.'],
 ['bipa6-04-01','What premise is carried by the question about stopping neglect?','That the committee has been neglecting input','That neglect has been disproved','That the question is a neutral request for a date','Berhenti presupposes a prior activity.'],
 ['bipa6-06-01','What can “perhaps another time” imply here?','A polite refusal rather than a definite commitment','A confirmed appointment','A request to change the venue immediately','Context produces an indirect refusal.'],
 ['bipa6-09-04','What is the actual conflict?','Access hours versus available supporting staff','Agreement to close forever','Disagreement about the building color','One side emphasizes access; the other staffing constraints.']],
 vocab:[
 ['Pangkal persoalan means…','Root of the problem','A cosmetic result','A temporary exception','Pangkal refers to the underlying origin.'],
 ['Pembacaan in literary discussion means…','Interpretive reading','The physical book cover','An inventory total','The term describes an interpretation.'],
 ['Cakupan means…','Scope','Approval','An irrelevant detail','Cakupan defines the extent of something.'],
 ['Anggapan tersembunyi means…','Implicit assumption','Explicit numerical result','Proven conclusion','It refers to an unstated premise.'],
 ['Penolakan halus refers to…','Tactful refusal','Formal approval','A literal guarantee','Halus describes its indirect or gentle delivery.'],
 ['Semata-mata means…','Solely','Usually','Incidentally','It strictly limits the relevant purpose.']],
 grammar:[
 ['Which reformulation preserves a restricted exception?','Pengecualian berlaku hanya untuk pemulihan sistem.','Pengecualian berlaku untuk semua tujuan.','Pemulihan sistem tidak pernah dibolehkan.','Hanya preserves the restrictive scope.'],
 ['Complete: Ia tidak menolak tujuannya, ___ cara mencapainya.','melainkan mempertanyakan','karena menjamin','sehingga menyetujui','Melainkan redirects the criticism.'],
 ['Which sentence separates a question’s presupposition from proof?','Pertanyaan itu mengandaikan pengabaian; hal itu belum terbukti.','Pertanyaan itu membuktikan pengabaian.','Pertanyaan itu tidak membawa anggapan apa pun.','An assumption is not automatically evidence.'],
 ['Choose the best qualified interpretive claim.','Motif itu dapat dibaca sebagai lambang kehilangan, mengingat kemunculannya berulang.','Motif itu pasti hanya berarti satu hal.','Motif itu tidak mungkin bermakna.','Dapat dibaca and the evidence preserve interpretive openness.'],
 ['Which phrase signals indirect disagreement without overstating it?','Saya memahami tujuannya; barangkali penerapannya perlu ditinjau.','Tujuannya pasti salah total.','Saya setuju tanpa keberatan apa pun.','Barangkali introduces a tactful qualified suggestion.'],
 ['Choose the logical distinction.','Keterbukaan memperluas akses, tetapi tidak dengan sendirinya menjamin keterwakilan.','Keterbukaan selalu sama dengan keterwakilan.','Keterbukaan menghapus semua masalah.','Tidak dengan sendirinya denies automatic entailment.']],
 writing:'Write 300–400 words analyzing two plausible interpretations of a text or policy. Preserve exceptions and qualifications, then argue for the stronger reading.',
 speaking:'Give a four-minute nuanced analysis of a dispute. Identify implicit premises, explain two readings and propose a principled compromise without erasing disagreement.',
 sample:'Preserve scope, modality and implicit premises; use evidence to justify interpretation, distinguish literal and pragmatic meaning, and acknowledge limitations.'
 },
 BIPA7:{minutes:35,reading:[
 ['Sebelum menandatangani nota kesepahaman, kedua lembaga menyepakati klausul denda berjenjang disertai masa tenggang lima hari kerja untuk keadaan kahar. Pendekatan tersebut dipilih agar sanksi tetap proporsional terhadap keterlambatan ringan tanpa mengurangi kepastian tanggung jawab hukum.',[
 ['Why did both institutions choose a tiered penalty clause?','To keep sanctions proportional to minor delays while preserving legal accountability','To eliminate all legal responsibility for late delivery','To postpone signing the memorandum indefinitely','Proporsional terhadap keterlambatan ringan explains the rationale.'],
 ['What is the five-working-day grace period reserved for?','Force majeure circumstances (keadaan kahar)','Routine quarterly evaluations','Voluntary budget increases','Keadaan kahar is the formal Indonesian term for force majeure.'],
 ['Which stage precedes the final signature in the passage?','Agreeing on the tiered penalty and grace-period clause','Canceling the entire partnership','Publishing an editorial critique','Sebelum menandatangani marks the prior agreement.']]],
 ['Dalam tajuk rencana edisi pagi ini, redaksi menilai bahwa pembatasan kendaraan pribadi di pusat kota semestinya didahului perluasan rute angkutan pengumpan. Tanpa prasyarat infrastruktur tersebut, kebijakan berisiko membebani pekerja pinggiran kota dan memicu penolakan publik yang meluas.',[
 ['Whose official stance does a tajuk rencana represent?','The newspaper’s editorial board','An anonymous commuter group','A private vehicle manufacturer','Redaksi names the editorial board.'],
 ['What sequence does the editorial recommend?','Expand feeder transit routes before restricting private vehicles','Restrict private vehicles first and build transit years later','Cancel public transit funding downtown','Didahului specifies what should come first.'],
 ['What risk does the editorial warn about if prerequisites are skipped?','Burdening suburban commuters and triggering broad public pushback','Reducing downtown air quality further','Eliminating all editorial columns','Membebani pekerja pinggiran kota and penolakan publik state the risk.']]]
 ],
 listening:[
 ['bipa7-01-01','What does the first speaker propose agreeing on before discussing costs?','Benchmarks of success for both sides','A permanent price freeze','Immediate cancellation of staged payments','Tolok ukur keberhasilan names the shared benchmark.'],
 ['bipa7-02-02','What drove the third-quarter surge in participation?','Launching the online registration channel','A nationwide television advertisement','Cutting service hours in half','Melainkan attributes the surge to the online channel.'],
 ['bipa7-04-01','What weakness is identified in the draft proposal background?','It is too descriptive and lacks a clear empirical gap','It contains too many budget tables','It omits the project title','Terlalu deskriptif and kesenjangan nyata explain the critique.'],
 ['bipa7-06-03','Why is the reported 100% jump in tourist visits potentially misleading?','Its baseline was a travel-restriction period two years earlier','No tourists visited during the current year','The figure excluded all domestic hotels','Padahal introduces the low baseline period.'],
 ['bipa7-07-01','How does the novel’s first-person perspective limit the reader?','Events are known only through the protagonist’s memory','Every character’s thoughts are equally revealed','The story is told strictly via official laws','Sudut pandang orang pertama yang terbatas restricts access.'],
 ['bipa7-10-01','What should a dense scholarly abstract convey immediately?','Problem, method, results, and research novelty','A long personal autobiography','Only raw interview transcripts','Masalah, metode, hasil, dan kebaruan riset lists the core elements.']],
 vocab:[
 ['Keadaan kahar means…','Force majeure','Quarterly audit','Literary motif','Keadaan kahar is the standard Indonesian legal term for force majeure.'],
 ['Tajuk rencana refers to…','An official editorial by the editorial board','A personal diary entry','A financial invoice','Tajuk rencana expresses the newsroom’s institutional stance.'],
 ['Serapan anggaran means…','Budget absorption','Tax exemption','Currency inflation','Serapan anggaran tracks how much allocated budget is realized.'],
 ['Celah penelitian means…','Research gap','Published bibliography','Experimental equipment','Celah penelitian identifies what prior studies have not yet answered.'],
 ['Hak jawab refers to…','Right of reply in the media','Copyright registration','Oral exam score','Hak jawab is the formal right to rectify inaccurate press coverage.'],
 ['Penutur paripurna refers to…','A mastery-level speaker','A first-day beginner','A silent observer','Paripurna denotes complete, mastery-level proficiency in BIPA 7.']],
 grammar:[
 ['Complete formally: Garansi diperpanjang dua tahun ___ pemeliharaan berkala dipatuhi.','dengan prasyarat','meskipun tidak','seolah-olah','Dengan prasyarat introduces a formal binding precondition.'],
 ['Which transition smoothly pivots from a fair concession to a rebuttal?','Kendati demikian, argumen tersebut luput memperhitungkan biaya transisi.','Oleh karena itu, semua pihak langsung setuju tanpa syarat.','Barangkali tidak ada argumen sama sekali.','Kendati demikian signals a nuanced concessive pivot.'],
 ['Choose the correct standard Indonesian spelling (EYD V).','Evaluasi dilaksanakan enam bulan pascapelatihan.','Evaluasi dilaksanakan enam bulan pasca pelatihan.','Evaluasi dilaksanakan enam bulan pasca-pelatihan.','Bound prefix pasca- attaches directly without a space or hyphen before lowercase words.'],
 ['Which sentence separates a primary cause from a contributing factor?','Dua pertiga keterlambatan berakar pada revisi spesifikasi, sementara kendala kirim menjadi faktor penyerta.','Semua keterlambatan disebabkan oleh satu hal tanpa faktor lain.','Tidak ada keterlambatan yang dapat ditelusuri.','Berakar pada and faktor penyerta distinguish primary and secondary causes.'],
 ['Which statement preserves scholarly restraint in an executive summary?','Temuan ini berlaku pada enam kecamatan sampel dan tidak dapat langsung digeneralisasikan secara nasional.','Temuan dari satu desa pasti berlaku untuk seluruh negara.','Data sampel tidak perlu menyebutkan batasan cakupan.','Explicit scope limits protect methodological accuracy.'],
 ['Choose the deontic phrasing typical of a formal editorial.','Pemerintah daerah semestinya memperluas rute pengumpan sebelum menerapkan tarif kemacetan.','Pemerintah daerah kemarin lupa membeli bus.','Mungkin rute pengumpan tidak ada hubungannya.','Semestinya expresses normative institutional obligation.']],
 writing:'Write 350–450 words in formal Indonesian: draft either an institutional policy editorial (tajuk rencana) or a scholarly abstract plus thematic literature synthesis. Include a fair counterargument, precise register, and verifiable recommendations.',
 speaking:'Deliver a five-minute BIPA 7 capstone presentation in Indonesian analyzing a complex public, cultural, or academic issue. Integrate evidence, address a skeptical counterargument diplomatically, and adapt register smoothly for an expert audience.',
 sample:'Demonstrate near-native register control (ragam baku, diplomatic hedging, deontic modality, and coherent discourse structure), ground claims in evidence, acknowledge scope limits, and synthesize competing perspectives gracefully.'
 }
};
const skillNames=['reading','listening','vocabulary','grammar'];
export const examLevels=Object.keys(bank);
const make=(tuple,skill,i,text='',audio=null)=>{const [question,correct,a,b,explanation]=tuple;const options=[correct,a,b];const shift=[...question].reduce((h,c)=>(Math.imul(h,31)+c.charCodeAt(0))|0,19)>>>0;const rotation=shift%3;const ordered=[...options.slice(3-rotation),...options.slice(0,3-rotation)];return {id:skill+'-'+(i+1),skill,question,options:ordered,answer:rotation,explanation,text,audio};};
export function examFor(level){
 if(!Object.hasOwn(bank,level))return null;const b=bank[level];
 const questions=[];
 for(const [passage,items] of b.reading)for(const q of items)questions.push(make(q,'reading',questions.length,passage));
 for(const [lessonId,...q] of b.listening){const l=lessons.find(x=>x.id===lessonId);const [speaker,text,translation]=l.dialogue[0];questions.push(make(q,'listening',questions.length,'',{lessonId,speaker,text,translation}));}
 for(const q of b.vocab)questions.push(make(q,'vocabulary',questions.length));
 for(const q of b.grammar)questions.push(make(q,'grammar',questions.length));
 return {level,minutes:b.minutes,questions,skills:skillNames,writing:b.writing,speaking:b.speaking,sample:b.sample};
}
export const skillLabels={reading:'Reading',listening:'Listening',vocabulary:'Vocabulary',grammar:'Grammar'};
export const writingRubric=['Responds to the complete task','Ideas are clearly organised','Appropriate vocabulary and register','Grammar and spelling support meaning'];
export const speakingRubric=['Covers every required point','Ideas connect clearly','Pronunciation is understandable','Vocabulary and grammar support meaning'];
