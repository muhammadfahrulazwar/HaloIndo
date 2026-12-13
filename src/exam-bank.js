// Original assessment items. Listening stimuli reuse exact course recordings,
// not the lesson's scored questions. Objectives are practice, not certification.
import {lessons} from './curriculum.js?v=1.0.0-rc.6';
const bank={
 A1:{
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
 ['a1-01-01','Which greeting do you hear?','Good morning','Good night','See you later','Selamat pagi is the morning greeting.'],
 ['a1-02-01','What does the speaker ask about?','The number of apples','The price of a shirt','The time of day','Berapa apel asks how many apples.'],
 ['a1-03-01','Who is being introduced?','The speaker’s family','The speaker’s teacher','A new colleague','Keluarga saya means my family.'],
 ['a1-04-01','What does the speaker want to know?','The day today','The bus fare','The address','Hari ini hari apa asks what day today is.'],
 ['a1-06-01','Which place is mentioned?','A bank','A school','A station','The speaker asks whether there is a bank here.'],
 ['a1-09-04','What is the speaker’s problem?','They are lost','They are hungry','They are late','Tersesat means lost.']],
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
 A2:{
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
 ['a2-01-01','What habit is the speaker asking about?','Getting up','Going to sleep','Eating dinner','Bangun asks about waking.'],
 ['a2-02-01','What is the speaker asking the patient?','Their complaint or symptom','Their address','The payment method','Keluhan means complaint or symptom.'],
 ['a2-03-01','What choice is being discussed?','Bus or train','Walking or cycling','Taxi or plane','The speaker compares bus and train.'],
 ['a2-04-01','What does the customer ask about?','Price per kilogram of mangoes','Number of bananas','Opening time','Sekilonya refers to a kilogram.'],
 ['a2-06-01','What is the invitation?','Eat together Friday evening','Go shopping Monday','Visit the clinic tomorrow','Jumat malam is Friday evening.'],
 ['a2-09-04','What problem is described?','An order has not arrived despite payment','The customer wants a refund before paying','An order arrived too early','Belum diterima contrasts with sudah dibayar.']],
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
 B1:{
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
 ['b1-01-01','What was happening when the lights went out?','Choosing a book in the library','Returning a book tomorrow','Walking home','Sedang memilih marks an ongoing action.'],
 ['b1-02-01','What preference is expressed?','Sketching outside rather than in a room','Studying inside instead of outside','Drawing only at night','Lebih suka… daripada contrasts preferences.'],
 ['b1-03-01','What is the speaker concerned about?','Whether a train connection is still possible','Whether there is a seat','Whether the ticket is refundable','Masih sempat berganti kereta asks about a connection.'],
 ['b1-04-01','Which tasks are mentioned?','Finish a summary and check participants','Send an invoice and close a shop','Write an essay and interview staff','Ringkasan and daftar peserta are the two tasks.'],
 ['b1-06-01','Why is the library closing briefly?','Roof repairs','Staff holidays','New books','Karena perbaikan atap supplies the reason.'],
 ['b1-11-04','What contrasting needs are described?','Quiet space versus discussion space','Indoor versus outdoor sports','Morning versus evening meals','Sementara pairs two different needs.']],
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
 B2:{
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
 ['b2-01-01','What does the tracking evidence establish?','Both delayed shipments stopped at the same location','The exact cause of the delay is proven','The goods are damaged','It reports tracking observations, not cause.'],
 ['b2-02-01','Which advantage is attributed to the internship?','Hands-on experience and mentoring','Lower tuition is guaranteed','Flexible working hours only','Program magang offers experience and mentoring.'],
 ['b2-03-01','What is the advantage of the counter service?','Staff can check paperwork before submission','It automatically approves every form','It is always faster than online service','The speaker distinguishes assistance from speed.'],
 ['b2-04-01','What is the flaw in the headline?','It presents a causal conclusion from a two-day comparison','It gives no headline at all','It proves the park made traffic worse','The report only compares two days.'],
 ['b2-06-01','When might reusable containers be cheaper?','If returned and reused often enough','Immediately in every case','Only if never returned','The statement is conditional.'],
 ['b2-11-04','Why was simpler guidance requested?','Technical terms obscured the first step','Users wanted more specialist vocabulary','Nobody needed the guidance','The barrier is finding the first step.']],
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
 C1:{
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
 ['c1-01-01','What is the argument beneath the concession?','Search results may not represent the full archive','Digital catalogues are inherently harmful','The archive should stop digitizing','Kendati demikian pivots to representativeness.'],
 ['c1-02-01','What makes the objection substantive?','Small traders may lose supplier access','The traders dislike all change','The measure is certain to succeed','The speaker rejects a reductive account.'],
 ['c1-03-01','What tension is highlighted?','Faster closure alongside more repeat complaints','Fewer complaints alongside no change','A complete lack of measurement','Justru contrasts the two indicators.'],
 ['c1-04-01','Which sampling limitation is described?','Unsubscribed users were scarcely reached','All users responded equally','The survey was randomly allocated','The selection mechanism weakens representativeness.'],
 ['c1-06-01','When would cooperation become effective?','After the responsibility division is approved','As soon as the proposal is mentioned','Only after completion of every task','Mulai berlaku setelah sets the condition.'],
 ['c1-09-04','What judgment does the report claim about student speech?','Conversational forms are lower quality because they differ from school writing','Conversational forms are always formal','Students cannot use multiple registers','The reported judgment equates difference with lower quality.']],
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
 C2:{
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
 ['c2-01-01','What is the force of the roof-painting metaphor?','It questions whether the remedy targets the real problem','It criticizes all team effort','It recommends repainting the building','Melainkan narrows the criticism toward relevance.'],
 ['c2-02-01','Which observation supports an interpretation of the bowl?','It remains empty even when guests bring food','It is full every night','Nara gives it away to visitors','Repeated emptiness and the contrasting event support interpretation.'],
 ['c2-03-01','What limits the exception in the policy?','Copies made solely for recovery from damage','All copies made by anyone','Any archival use','Semata-mata narrows purpose.'],
 ['c2-04-01','What premise is carried by the question about stopping neglect?','That the committee has been neglecting input','That neglect has been disproved','That the question is a neutral request for a date','Berhenti presupposes a prior activity.'],
 ['c2-06-01','What can “perhaps another time” imply here?','A polite refusal rather than a definite commitment','A confirmed appointment','A request to change the venue immediately','Context produces an indirect refusal.'],
 ['c2-09-04','What is the actual conflict?','Access hours versus available supporting staff','Agreement to close forever','Disagreement about the building color','One side emphasizes access; the other staffing constraints.']],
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
