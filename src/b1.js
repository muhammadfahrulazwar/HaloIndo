// Original B1 lessons. English instructions and translations accompany Indonesian input.
function lesson(id, title, subtitle, dialogue, notes, words, questions, task) {
  const slot = Number(id.slice(-2));
  const unit = Number(id.slice(3, 5));
  return {
    id, title, subtitle,
    dialogue: dialogue.map(([line, translation], index) => [index % 2 ? 'B' : 'A', line, translation]),
    notes, words,
    quiz: questions.map(([q, correct, ...options], index) => {
      const answer = (unit + slot + index) % 3;
      options.splice(answer, 0, correct);
      return {q, options, answer};
    }),
    task
  };
}

export const b1Lessons = [
  // Unit 1 — Stories and Memories
  lesson('b1-01-01', 'When the lights went out', 'Set the scene, introduce an interruption, and continue the story.', [
    ['Waktu lampu padam, aku sedang memilih buku di perpustakaan.', 'When the lights went out, I was choosing a book in the library.'],
    ['Kamu langsung pulang atau menunggu di sana?', 'Did you go straight home or wait there?'],
    ['Awalnya kami tetap di tempat. Begitu petugas membuka pintu samping, kami keluar bersama.', 'At first we stayed where we were. As soon as the attendant opened the side door, we went out together.'],
    ['Untung kamu tidak sendirian. Kapan lampunya menyala lagi?', 'Luckily you were not alone. When did the lights come back on?'],
    ['Tak lama kemudian. Aku bahkan sempat kembali untuk meminjam buku itu.', 'Not long after. I even had time to go back and borrow the book.'],
  ], [
    ['Background and interruption', 'Sedang memilih sets up an action in progress. Waktu lampu padam brings in the shorter event. Ketika is a neutral alternative to conversational waktu.'],
    ['Move the story forward', 'Awalnya gives the initial state, begitu introduces an immediate next action, and tak lama kemudian marks a short interval.'],
  ], [['Awalnya','At first'],['Padam','To go out (of a light or fire)'],['Begitu','As soon as (before a clause)'],['Petugas','Attendant / staff member'],['Sempat','To get a chance to / have time to']],
  [['What was already happening when the lights went out?','The speaker was choosing a book.','The attendant was opening the side door.','The speaker was already going home.'],['What happened right after the side door opened?','The group went out together.','The lights came back on immediately.','The speaker started looking for a book.'],['Which linker best introduces the initial reaction?','Awalnya','Tak lama kemudian','Begitu'],['What does sempat kembali tell you?','The speaker managed to come back.','The speaker had planned to return but could not.','The speaker was required to return.']],
  'Tell a friend about an interruption in six connected sentences. Name the setting, say what you were doing, describe the interruption, and end with your reaction. Check that the listener can put the events in order.'),
  lesson('b1-01-02', 'A missed turn', 'Explain how a mistake changed a trip and how your feelings changed.', [
    ['Kami kira jalan di sebelah pasar menuju pantai. Ternyata jalan itu berakhir di kebun.', 'We thought the road beside the market led to the beach. It turned out it ended at a garden.'],
    ['Jadi kalian harus memutar balik?', 'So you had to turn back?'],
    ['Iya. Tadinya aku kesal karena hari mulai gelap, tetapi seorang warga menunjukkan jalan lain.', 'Yes. I was annoyed at first because it was getting dark, but a local showed us another route.'],
    ['Akhirnya kalian sempat melihat matahari terbenam?', 'Did you end up getting to see the sunset?'],
    ['Tidak, tetapi rasa kesalku hilang. Kami justru menemukan warung yang enak dekat pantai.', 'No, but I stopped feeling annoyed. We ended up finding a good food stall near the beach instead.'],
  ], [
    ['Expectation and discovery', 'Kami kira gives the original belief. Ternyata introduces the fact discovered later. Tadinya describes an earlier situation or feeling.'],
    ['When the outcome surprises you', 'Justru highlights a reversal or an unexpected result. Use tetapi to link a setback to a positive outcome.'],
  ], [['Ternyata','It turned out that'],['Memutar balik','To turn back'],['Tadinya','At first / originally'],['Kesal','Annoyed'],['Justru','Instead / contrary to expectation']],
  [['What did the travellers get wrong?','Where the road led.','What time the market closed.','Where the food stall was.'],['Why did the narrator feel annoyed initially?','It was getting dark.','The resident would not help.','The beach was closed.'],['Which word introduces the discovery that the road ended at a garden?','Ternyata','Tadinya','Akhirnya'],['Which summary includes the change in feeling?','The narrator was annoyed at first and cheered up after finding a good stall.','The narrator was pleased until the group reached the stall.','The narrator stayed annoyed because the group was still lost.']],
  'Write a short account of a wrong assumption on a trip. Use kira and ternyata, explain what helped, and describe how you felt before and after.'),
  lesson('b1-01-03', 'The courtyard we remember', 'Compare an old habit with the present and explain what changed.', [
    ['Dulu kita sering bermain di halaman ini sampai dipanggil pulang.', 'We used to play in this yard until we were called home.'],
    ['Sekarang halamannya lebih sepi sejak lapangan baru dibuka.', 'These days the yard is quieter, ever since the new field opened.'],
    ['Aku kangen suasananya. Meski kecil, halaman ini selalu ramai menjelang sore.', 'I miss the atmosphere. Small as it was, the yard was always lively toward late afternoon.'],
    ['Kalau begitu, bagaimana kalau kita ajak teman-teman lama berkumpul di sini?', 'In that case, how about we invite our old friends to get together here?'],
    ['Boleh. Kita tanyakan dulu apakah tempat ini masih bisa dipakai untuk berkumpul.', 'Sure. Let’s first ask whether we can still use this place to get together.'],
  ], [
    ['Then and now', 'Dulu plus sering marks a past habit. Sejak lapangan baru dibuka supplies the starting point of the present situation.'],
    ['Nostalgia in two registers', 'Kangen is common among friends. Rindu is common in more careful or written Indonesian. Meski introduces a fact that contrasts with what follows.'],
  ], [['Halaman','Yard / courtyard'],['Sepi','Quiet / with few people'],['Kangen','To miss someone or something (casual)'],['Menjelang','As a time approaches'],['Berkumpul','To get together']],
  [['When did the yard become quieter?','After the new field opened.','When afternoon games ended each day.','Before the new field opened.'],['What does the speaker miss?','The atmosphere of the old yard.','The larger field.','Being called home early.'],['Which phrase means “toward late afternoon”?','Menjelang sore','Sejak pagi','Sampai malam'],['What needs to be checked before inviting old friends?','Whether the yard can still be used for a gathering.','Whether the field has officially opened.','Whether the yard used to be smaller.']],
  'Describe a place you know in two short paragraphs. Compare one past habit with the present, give a reason for the change, and suggest one way to reconnect with it.'),
  lesson('b1-01-04', 'Grandmother’s first journey', 'Retell somebody else’s memory and distinguish it from your own reaction.', [
    ['Kata Nenek, pertama kali naik kereta, beliau membawa bekal untuk satu hari.', 'Grandmother said that the first time she took the train, she packed food for a whole day.'],
    ['Apa perjalanannya memang selama itu?', 'Was the journey really that long?'],
    ['Tidak. Menurut ceritanya, beliau takut kereta berhenti lama di tengah jalan.', 'No. According to her story, she was afraid the train would stop for a long time along the way.'],
    ['Lalu apa yang terjadi dengan bekalnya?', 'Then what happened to the food she packed?'],
    ['Beliau membaginya dengan penumpang lain. Bagiku, itu bagian paling hangat dari ceritanya.', 'She shared it with other passengers. To me, that is the warmest part of the story.'],
  ], [
    ['Attribute a memory', 'Kata Nenek is a natural spoken way to report her words. Menurut ceritanya sets up a paraphrase of what she said. Bagiku introduces your own view.'],
    ['Respectful reference', 'Beliau is a respectful third-person pronoun. In this family story it refers to Grandmother. Dia is more neutral and familiar.'],
  ], [['Bekal','Food or supplies taken along'],['Beliau','He / she (respectful)'],['Penumpang','Passenger'],['Membagi','To share / divide'],['Bagiku','To me / in my view']],
  [['Why did Grandmother pack so much food?','She worried about a long stop along the way.','She knew the journey took a whole day.','She had promised a meal to other passengers.'],['Who received some food?','Other passengers.','The people waiting at her destination.','Only Grandmother’s relatives.'],['Which phrase signals the narrator’s own opinion?','Bagiku','Kata Nenek','Menurut ceritanya'],['Why is beliau used here?','It refers to Grandmother respectfully.','It marks speech that happened yesterday.','It shows that Grandmother was talking about herself.']],
  'Retell a four-event memory from an interview or a fictional relative. Attribute the details twice. Finish with your own reaction and make its source clear.'),
  // Unit 2 — Hobbies and Interests
  lesson('b1-02-01', 'Why I sketch outdoors', 'Compare ways to spend your free time and justify your preference.', [
    ['Kalau sedang senggang, aku lebih suka menggambar di luar daripada di kamar.', 'When I have free time, I prefer drawing outside to drawing in my room.'],
    ['Bukannya lebih susah kalau cahaya terus berubah?', 'Isn’t it harder if the light keeps changing?'],
    ['Memang. Namun, justru karena itu aku belajar menangkap bentuk dengan cepat.', 'It is. But that is exactly why I learn to capture shapes quickly.'],
    ['Kalau hujan, kamu tetap pergi?', 'If it rains, do you still go out?'],
    ['Biasanya aku berteduh sambil menggambar dari teras. Pemandangannya berbeda, tetapi latihannya tetap berguna.', 'I usually shelter on a veranda and draw from there. The view is different, but it is still useful practice.'],
  ], [
    ['Compare activities', 'Lebih suka X daripada Y compares preferences. Give the reason in a new clause, as in karena cahaya berubah.'],
    ['Acknowledge the trade-off', 'Memang acknowledges the other person’s point. Namun or conversational tapi then introduces why you still prefer your option.'],
  ], [['Senggang','Free / unoccupied'],['Menangkap bentuk','To capture shapes'],['Berteduh','To take shelter'],['Teras','Veranda / terrace'],['Pemandangan','View / scenery']],
  [['What makes changing light useful to the speaker?','It makes them practise drawing shapes quickly.','It lets them finish details more slowly.','It keeps the view the same.'],['What does the speaker do when it rains?','Draws from a sheltered veranda.','Always returns to their room.','Waits outside until the rain ends.'],['Which phrase completes lebih suka menggambar di luar ___ di kamar?','daripada','hingga','sejak'],['What does Memang acknowledge?','Drawing outside with changing light is harder.','Drawing outside is only possible without rain.','Drawing on a veranda is not useful.']],
  'Compare two ways to practise a hobby. State your preference, acknowledge one downside, and explain how you would adapt if the conditions changed.'),
  lesson('b1-02-02', 'Making room for a beginner', 'Offer an invitation and negotiate a condition so a beginner can join.', [
    ['Mau ikut latihan bulu tangkis hari Sabtu? Kami masih kekurangan satu orang.', 'Want to join our badminton practice on Saturday? We are still one person short.'],
    ['Mau, asalkan aku boleh ikut bagian pemanasan dulu. Aku belum pernah main ganda.', 'I’d like to, as long as I can join the warm-up first. I’ve never played doubles.'],
    ['Bisa. Nanti kita berpasangan dengan pemain yang sudah terbiasa.', 'Of course. Later we’ll pair up with players who are used to it.'],
    ['Kalau raketku rusak, apa aku boleh pinjam satu?', 'If my racket is broken, can I borrow one?'],
    ['Boleh. Aku bawa raket cadangan supaya kamu bisa langsung ikut.', 'Sure. I’ll bring a spare racket so you can join in straight away.'],
  ], [
    ['A condition for saying yes', 'Asalkan gives the condition that makes an offer acceptable. Kalau introduces a possible situation, such as a broken racket.'],
    ['Explain an adjustment', 'Supaya identifies the purpose of bringing the spare racket. Mau ikut? is a casual invitation; Apakah Anda berminat ikut? suits a more formal contact.'],
  ], [['Kekurangan','To be short of'],['Asalkan','As long as / provided that'],['Pemanasan','Warm-up'],['Main ganda','To play doubles'],['Cadangan','Spare / reserve']],
  [['Under what condition does the beginner accept?','They can join the warm-up first.','They can skip the warm-up.','They can bring their usual doubles partner.'],['How does the inviter address the equipment problem?','They will bring a spare racket.','They will reschedule practice.','They will lend a racket only after doubles.'],['Which word introduces the purpose of bringing a spare?','Supaya','Asalkan','Meskipun'],['Which version best suits a formal invitation?','Apakah Anda berminat ikut?','Mau ikut, nggak?','Ayo, ikut saja!']],
  'Role-play an invitation to an activity requiring equipment. Let the beginner set one condition. Agree on an adjustment, then confirm the time and what each person will bring.'),
  lesson('b1-02-03', 'Learning from a failed batch', 'Describe a setback and explain how it changed your approach.', [
    ['Roti buatanku bantat lagi. Padahal aku sudah mengikuti takaran di resep.', 'My bread came out dense again, even though I followed the quantities in the recipe.'],
    ['Kamu mendiamkan adonannya sampai mengembang?', 'Did you let the dough rest until it rose?'],
    ['Aku hanya menunggu setengah jam. Rupanya adonan perlu waktu lebih lama karena dapurnya dingin.', 'I waited only half an hour. Apparently the dough needed longer because the kitchen was cold.'],
    ['Terus, apa yang akan kamu ubah?', 'So what will you change?'],
    ['Besok aku akan melihat perubahan adonan. Meskipun jadwalnya jadi lebih longgar, aku tetap akan mencatat waktunya.', 'Tomorrow I’ll watch how the dough changes. Even if my schedule becomes more flexible, I’ll still record the timing.'],
  ], [
    ['Unexpected contrast', 'Padahal links a result to a fact that makes it surprising. Rupanya introduces what the speaker realised or inferred.'],
    ['Commitment despite a change', 'Meskipun X, tetap Y means that Y still holds even with X. Terus in the follow-up is conversational. Lalu works in a more neutral retelling.'],
  ], [['Bantat','Dense / failed to rise (baking)'],['Takaran','Measured quantity'],['Adonan','Dough / batter'],['Mengembang','To rise / expand'],['Longgar','Loose / flexible']],
  [['What had the speaker followed correctly?','The quantities in the recipe.','A longer resting time.','A new way of warming the kitchen.'],['What likely slowed down the dough?','The cold kitchen.','The size of the loaf after baking.','The decision to record the timing.'],['Which connector highlights the surprising failure despite following the quantities?','Padahal','Supaya','Asalkan'],['What does the speaker still intend to do?','Record the timing.','Rest the dough exactly thirty minutes.','Stop watching the dough.']],
  'Describe a failed attempt at a hobby. Explain what made the outcome surprising, give a likely cause, name the change you will try, and say what you will keep doing.'),
  lesson('b1-02-04', 'A recommendation that fits', 'Recommend a hobby using the other person’s time, budget, and interests.', [
    ['Aku ingin hobi yang tidak mahal dan bisa disela kalau ada urusan lain.', 'I want an inexpensive hobby I can interrupt when something else comes up.'],
    ['Kalau kamu suka mencatat, membuat jurnal cocok untukmu. Lima menit pun cukup untuk satu catatan.', 'If you like taking notes, keeping a journal could suit you. Even five minutes is enough for one entry.'],
    ['Menulis setiap hari rasanya berat. Apa ada pilihan lain?', 'Writing every day feels like a lot. Is there another option?'],
    ['Coba fotografi dengan ponsel. Kamu bisa mulai dari benda di rumah tanpa membeli alat tambahan.', 'Try phone photography. You can start with objects at home without buying extra equipment.'],
    ['Itu lebih sesuai dengan minatku. Aku akan mulai dengan memotret benda yang sering kupakai.', 'That suits my interests better. I’ll start by photographing things I often use.'],
  ], [
    ['Fit and criteria', 'Cocok untuk connects a suggestion to a person or need. Lebih sesuai dengan compares fit against a stated criterion.'],
    ['Small quantities and constraints', 'Lima menit pun cukup means even five minutes is enough. Tanpa plus an action identifies what is unnecessary.'],
  ], [['Disela','To be interrupted'],['Jurnal','Journal'],['Catatan','Note / entry'],['Alat tambahan','Additional equipment'],['Memotret','To photograph']],
  [['What is one requirement for the hobby?','It can be interrupted.','It has a strict daily deadline.','It requires joining a club.'],['Why does journalling initially sound suitable?','An entry can be short.','It depends on buying special tools.','It requires a long uninterrupted period.'],['Why is phone photography suggested?','It can begin at home with equipment the learner has.','It gives the learner a daily writing routine.','It requires replacing their phone first.'],['Which phrase ties a recommendation directly to someone’s interests?','Lebih sesuai dengan minatmu.','Lebih mahal dari perkiraanku.','Selesai sebelum waktunya.']],
  'Write a recommendation for someone who has fifteen minutes and a limited budget. Give two options, compare them against both constraints, and suggest a realistic first step.'),
  // Unit 3 — Travel Problems
  lesson('b1-03-01', 'A delay and a connection', 'Clarify a travel disruption and find out whether a connection is still possible.', [
    ['Permisi, kereta saya tertunda akibat gangguan jalur. Apakah saya masih sempat berganti kereta di Cirebon?', 'Excuse me, my train is delayed due to a track disruption. Will I still have time to transfer in Cirebon?'],
    ['Untuk sementara, perkiraan keterlambatannya empat puluh menit. Kereta lanjutan Anda berangkat pukul berapa?', 'For now, the estimated delay is forty minutes. What time does your connecting train depart?'],
    ['Pukul dua, dan semula saya dijadwalkan tiba pukul satu lewat dua puluh.', 'At two, and I was originally scheduled to arrive at one twenty.'],
    ['Waktunya terlalu mepet. Silakan hubungi petugas di dalam kereta untuk menanyakan pilihan berikutnya.', 'That leaves too little time. Please contact staff on board to ask about the next options.'],
    ['Baik. Jadi empat puluh menit itu perkiraan sementara, ya?', 'All right. So forty minutes is a provisional estimate, correct?'],
  ], [
    ['Report a cause and an estimate', 'Akibat often introduces a cause in announcements. Perkiraan and untuk sementara signal that the time may change.'],
    ['Check your understanding', 'Jadi …, ya? repeats the key point for confirmation. Waktunya mepet is conversational; waktunya sangat terbatas is more formal.'],
  ], [['Tertunda','Delayed'],['Gangguan jalur','Track / route disruption'],['Perkiraan','Estimate'],['Kereta lanjutan','Connecting train'],['Mepet','Very tight (time, casual)']],
  [['Is forty minutes a confirmed final delay?','No, it is the current estimate.','Yes, the ticket guarantees it.','No, it is the original travel duration.'],['Why is the connection at risk?','The delay uses up the original forty-minute gap.','The passenger booked a different station.','The staff say no transfer is allowed.'],['Who should the passenger contact next?','Staff on board.','A hotel receptionist.','The person waiting in Cirebon.'],['Which expression flags a potentially changing estimate?','Untuk sementara','Pada akhirnya','Tepat waktu']],
  'Ask a transport employee about a delay. State your original arrival and connection times, clarify what is estimated, and repeat back where you should get help.'),
  lesson('b1-03-02', 'Reporting a missing bag', 'Give identifying details and establish where and when a bag was last seen.', [
    ['Saya mau melaporkan tas yang tertinggal di bus dari Bandung.', 'I’d like to report a bag left behind on the bus from Bandung.'],
    ['Bisa sebutkan ciri-cirinya dan tempat terakhir Anda melihatnya?', 'Could you describe its features and where you last saw it?'],
    ['Tasnya biru tua dengan tali merah. Terakhir saya melihatnya di rak di atas kursi saya.', 'It’s dark blue with a red strap. I last saw it in the rack above my seat.'],
    ['Apakah ada tanda pengenal pada tas itu?', 'Is there an identifying tag on the bag?'],
    ['Ada nama saya di bagian dalam. Kalau ditemukan, bolehkah saya mengambilnya di terminal ini?', 'My name is inside it. If it’s found, may I collect it at this terminal?'],
    ['Boleh. Kami akan mencatat nomor yang bisa dihubungi.', 'Yes. We will write down a number where you can be reached.'],
  ], [
    ['Tracking a missing object', 'Terakhir saya melihatnya means the last time I saw it. The suffix -nya points back to the bag. Tertinggal presents the bag as left behind.'],
    ['Polite future requests', 'Kalau ditemukan means if it is found. Bolehkah saya …? is a courteous permission request in a service encounter.'],
  ], [['Tertinggal','Left behind'],['Ciri-ciri','Identifying features'],['Tali','Strap / rope'],['Rak','Rack / shelf'],['Tanda pengenal','Identifying tag']],
  [['Which description would identify the bag?','Dark blue with a red strap.','Red with a dark blue strap.','Dark blue with an external paper tag.'],['Where did the passenger last see it?','In the rack over their seat.','At the terminal counter.','Under their seat.'],['What does kalau ditemukan refer to?','The possibility that the bag will be found.','The condition that the name must be outside.','The fact that the bag has already been returned.'],['What information does staff want for follow-up?','A reachable number.','The price of the bag.','A different terminal address.']],
  'Prepare a lost-property report in six sentences. Include the route, location last seen, two identifying features and the desired collection arrangement.'),
  lesson('b1-03-03', 'A quieter room', 'Describe a disruption politely, ask for a different room, and negotiate the timing.', [
    ['Maaf, suara dari bawah terdengar jelas di kamar saya sampai larut malam.', 'Excuse me, I can clearly hear the noise from downstairs in my room until late at night.'],
    ['Mohon maaf atas gangguannya. Kamar yang menghadap halaman baru tersedia besok siang.', 'We’re sorry for the disturbance. A room facing the courtyard will become available tomorrow afternoon.'],
    ['Apakah barang saya bisa dipindahkan setelah saya kembali sore hari?', 'Could my belongings be moved after I return in the late afternoon?'],
    ['Bisa. Kami bisa menahan kamar itu sampai pukul enam jika Anda mengonfirmasinya sekarang.', 'Yes. We can hold the room until six if you confirm it now.'],
    ['Saya konfirmasi, ya. Mohon catat bahwa saya akan datang sebelum pukul enam.', 'I’ll confirm it now. Please note that I’ll come before six.'],
  ], [
    ['Describe the effect', 'Terdengar says what is audible. Sampai larut malam tells the hotel how long it affects you. Mohon maaf atas … is a formal service apology.'],
    ['Negotiate without naming the mover', 'Bisa dipindahkan focuses on what can be moved. Setelah introduces the timing. Jika gives the condition for holding the room.'],
  ], [['Terdengar','Audible / can be heard'],['Larut malam','Late at night'],['Menghadap','To face (a direction)'],['Dipindahkan','To be moved'],['Menahan kamar','To hold a room']],
  [['Why does the guest want to move?','Noise is audible late at night.','The courtyard room is smaller.','The room is unavailable in the afternoon.'],['When will a courtyard room first be available?','Tomorrow afternoon.','Tonight after six.','Tomorrow morning.'],['What condition applies to holding the room until six?','The guest must confirm now.','The guest must move all their belongings now.','The guest must return after six.'],['Which request leaves the identity of the mover open?','Apakah barang saya bisa dipindahkan?','Apakah saya wajib memindahkan barang sendiri?','Kapan Anda memindahkan barang saya?']],
  'Role-play a hotel complaint. Name the problem and its effect, propose a change, accept a workable condition, and repeat back the final deadline.'),
  lesson('b1-03-04', 'Confirming plan B', 'Compare alternatives and confirm an itinerary after a cancellation.', [
    ['Perjalanan laut sore ini dibatalkan. Kita bisa naik bus malam atau berangkat besok pagi.', 'This afternoon’s sailing has been cancelled. We can take the night bus or leave tomorrow morning.'],
    ['Kalau naik bus malam, kita tiba sebelum acara dimulai. Namun, kita harus berganti bus sekali.', 'If we take the night bus, we arrive before the event starts. However, we need to change buses once.'],
    ['Kalau besok pagi, perjalanannya langsung. Sayangnya kita akan melewatkan pembukaan.', 'If we leave tomorrow morning, the journey is direct. Unfortunately we’ll miss the opening.'],
    ['Kita naik bus malam saja. Seandainya bus pertama terlambat, apakah ada bus lanjutan lain?', 'Let’s take the night bus. If the first bus were late, would there be another connecting bus?'],
    ['Ada satu lagi. Jadi aku pesan dua tiket malam ini dan segera kirim rincian perpindahannya.', 'There is one more. So I’ll book two tickets for tonight and send the transfer details right away.'],
  ], [
    ['Real and hypothetical options', 'Kalau introduces a realistic option. Seandainya lets you imagine a possible setback and ask what would happen.'],
    ['Summarise the decision', 'Jadi introduces the result of a discussion. State what you will do and what information you will share.'],
  ], [['Dibatalkan','Cancelled'],['Berganti bus','To change buses'],['Melewatkan','To miss / skip'],['Pembukaan','Opening (of an event)'],['Rincian','Details']],
  [['What is the trade-off for taking the night bus?','They arrive in time but need to transfer.','They miss the opening but can travel directly.','They travel directly and arrive before the opening.'],['What happens with the morning option?','They miss the opening.','They must transfer twice.','They arrive before the event.'],['What hypothetical does Seandainya introduce?','The first bus could be late.','The sailing might already have arrived.','The opening might be cancelled.'],['What will the person booking send?','Transfer details.','The morning sailing schedule.','A refund request.']],
  'Send a travel companion an eighty-word update after a cancellation. Compare two options, explain your chosen trade-off, and confirm one back-up and one detail still to be checked.'),
  // Unit 4 — Workplace Conversations
  lesson('b1-04-01', 'What needs to go first?', 'Reprioritise tasks when requests compete and explain the consequences.', [
    ['Siang ini saya harus menyelesaikan ringkasan dan mengecek daftar peserta.', 'This afternoon I need to finish the summary and check the participant list.'],
    ['Daftar peserta perlu didahulukan karena panitia menunggu jumlah pastinya.', 'The participant list needs to come first because the committee is waiting for the exact number.'],
    ['Kalau begitu, ringkasannya baru bisa saya kirim besok pagi. Apakah masih sempat dibaca sebelum rapat?', 'In that case, I can only send the summary tomorrow morning. Will there still be time to read it before the meeting?'],
    ['Masih. Kirim daftar peserta hari ini, lalu tulis catatan singkat kalau masih ada nama yang belum pasti.', 'Yes. Send the list today, then add a short note if any names are still unconfirmed.'],
    ['Baik, saya akan menandai nama yang belum terkonfirmasi.', 'All right, I’ll mark the names that are not yet confirmed.'],
  ], [
    ['Talk about task priority', 'Didahulukan puts the task first in the sentence. Mendahulukan takes an object, as in saya mendahulukan daftar.'],
    ['Earliest possible time', 'Baru bisa … besok means tomorrow is the earliest point. Kalau begitu introduces what follows from an instruction.'],
  ], [['Ringkasan','Summary'],['Didahulukan','To be prioritised'],['Panitia','Organising committee'],['Jumlah pasti','Exact number'],['Terkonfirmasi','Confirmed']],
  [['Which item is most urgent?','The participant list.','The meeting summary.','The next morning’s meeting notes.'],['Why is the list urgent?','The committee needs the exact count.','The writer has already finished the summary.','The meeting has been moved to this afternoon.'],['When is the earliest the summary can be sent?','Tomorrow morning.','This afternoon.','After the meeting.'],['What should be marked on the list?','Names still awaiting confirmation.','Names from last year’s list.','Names of everyone on the committee.']],
  'Write a work message listing two competing tasks. Propose an order, give the reason, identify what will move to tomorrow, and state how you will report uncertainties.'),
  lesson('b1-04-02', 'Handing over the front desk', 'Give a handover that distinguishes completed, pending, and blocked work.', [
    ['Sebelum pulang, saya mau menyerahkan catatan untuk giliran besok.', 'Before leaving, I’d like to hand over the notes for tomorrow’s shift.'],
    ['Mana yang sudah selesai dan mana yang masih harus ditindaklanjuti?', 'What is finished, and what still needs following up?'],
    ['Paket sudah diterima, tetapi tanda terimanya belum ditandatangani. Kurir akan kembali besok.', 'The package has arrived, but the receipt hasn’t been signed. The courier will come back tomorrow.'],
    ['Kalau kurir datang sebelum saya tiba, siapa yang bisa menandatangani?', 'If the courier comes before I arrive, who can sign?'],
    ['Tolong minta penjaga pagi menandatangani, lalu simpan salinannya di laci depan.', 'Please ask the morning attendant to sign it, then keep a copy in the front drawer.'],
  ], [
    ['Status using passive forms', 'Sudah diterima and belum ditandatangani distinguish two states of the same delivery. The di- prefix attaches directly to the verb.'],
    ['A fallback with an owner', 'Kalau … sebelum saya tiba sets a condition. Minta someone to do an action, then use lalu to add the next step.'],
  ], [['Menyerahkan','To hand over'],['Giliran','Turn / shift'],['Ditindaklanjuti','To be followed up'],['Tanda terima','Receipt / acknowledgement'],['Salinan','Copy']],
  [['What is still pending?','Someone must sign the receipt.','The package has still to arrive.','Someone must find tomorrow’s courier.'],['Who can sign if the courier comes early?','The morning attendant.','Only the person leaving today.','A participant from the morning meeting.'],['Where should the copy go?','In the front drawer.','Back with the courier.','Inside the package.'],['Which phrase marks an unfinished action?','Belum ditandatangani.','Sudah diterima.','Akan kembali.']],
  'Give a one-minute handover for a fictional shift. Include one completed task, one pending task, one external dependency, and a fallback with a named owner.'),
  lesson('b1-04-03', 'Making feedback specific', 'Turn broad feedback into a clear revision by asking for an example.', [
    ['Laporannya sudah rapi, tetapi bagian hasilnya perlu dibuat lebih jelas.', 'The report is tidy, but the results section needs to be clearer.'],
    ['Maksudnya, saya perlu menambah angka atau memperjelas penjelasannya?', 'Do you mean I need to add figures or make the explanation clearer?'],
    ['Coba jelaskan dulu perubahan yang paling penting. Misalnya, jumlah keluhan turun setelah jadwal diubah.', 'Try explaining the most important change first. For example, the number of complaints went down after the schedule was changed.'],
    ['Berarti saya mulai dengan perubahan utama, baru menaruh rinciannya di bawah?', 'So I should start with the main change and only then put the details below?'],
    ['Betul. Angkanya sudah cukup. Yang perlu diperbaiki adalah urutannya.', 'Exactly. The figures are enough. What needs revision is the order.'],
  ], [
    ['Clarify the requested change', 'Maksudnya …? invites explanation. Say your interpretation back using berarti …? so the other person can confirm it.'],
    ['Focus a correction', 'Yang perlu diperbaiki adalah urutannya isolates the part to revise. Baru then marks the next action after the main point.'],
  ], [['Hasil','Result'],['Keluhan','Complaint'],['Perubahan utama','Main change'],['Rincian','Details'],['Urutan','Order / sequence']],
  [['What did the initial feedback leave unclear?','What kind of change would make the results clearer.','Whether the report had been received.','When the new schedule begins.'],['What example illustrates a result?','Complaints decreased after a schedule change.','The schedule changed after the staff left.','Staff received more complaints after a meeting.'],['What is the agreed revision?','Put the most important change before the details.','Add more figures to every paragraph.','Replace the results with the old schedule.'],['Which phrase is used to check an interpretation?','Berarti saya mulai …?','Angkanya sudah cukup.','Coba jelaskan dulu.']],
  'Ask for clarification on the feedback “make the instructions clearer.” Offer two interpretations, request an example, and say back the agreed change in a full sentence.'),
  lesson('b1-04-04', 'After the meeting', 'Write a concise confirmation that names a decision, responsibilities, and a deadline.', [
    ['Sebelum kita tutup, apa keputusan tentang jadwal pelatihan?', 'Before we close, what did we decide about the training schedule?'],
    ['Kita sepakat memindahkannya ke hari Kamis agar tim pagi bisa ikut.', 'We agreed to move it to Thursday so the morning team can join.'],
    ['Saya akan memperbarui undangan. Siapa yang memastikan ruangannya tersedia?', 'I’ll update the invitation. Who will make sure the room is available?'],
    ['Saya yang akan mengecek. Mohon tunggu konfirmasi saya sebelum pukul tiga.', 'I’ll be the one to check. Please wait for my confirmation, which I’ll send before three.'],
    ['Baik. Undangan baru saya kirim setelah ada konfirmasi dari Anda.', 'All right. I will send the updated invitation once you confirm.'],
  ], [
    ['Record the decision and its purpose', 'Kita sepakat plus a verb states the agreement. Agar explains its purpose and is common in written summaries.'],
    ['Focus the responsible person', 'Saya yang akan mengecek singles out the owner. Setelah ada konfirmasi sets a dependency for sending the invitation.'],
  ], [['Sepakat','To agree'],['Pelatihan','Training'],['Memperbarui','To update'],['Memastikan','To make sure'],['Konfirmasi','Confirmation']],
  [['Why was the training moved to Thursday?','So the morning team can join.','So the invitation can be cancelled.','So the room can be painted.'],['Who checks room availability?','The person who promises confirmation before three.','The morning team.','The person who updates the invitation.'],['When will the updated invitation be sent?','After room confirmation.','Before checking room availability.','Only after Thursday’s training.'],['Which phrase singles out a person as responsible?','Saya yang akan mengecek.','Apa keputusannya?','Mohon tunggu konfirmasi.']],
  'Write a four-line meeting follow-up. Record the decision and its reason, assign two actions, and include a deadline and a dependency.'),
  // Unit 5 — Study and Learning
  lesson('b1-05-01', 'Remembering without rereading', 'Explain what helps you learn and why you changed your routine.', [
    ['Aku dulu membaca catatan berkali-kali, tetapi cepat lupa begitu bukunya ditutup.', 'I used to read my notes repeatedly but would quickly forget when the book was closed.'],
    ['Apa yang kamu lakukan sekarang supaya lebih ingat?', 'What do you do now so you remember more?'],
    ['Aku mencoba menjelaskan pokok bahasannya dengan kata-kataku sendiri, lalu memeriksa bagian yang terlewat.', 'I try to explain the main topic in my own words, then check what I left out.'],
    ['Berarti kamu menguji ingatan sebelum membuka catatan lagi?', 'So you test your memory before opening your notes again?'],
    ['Iya. Cara itu membantuku tahu bagian mana yang perlu kuulang.', 'Yes. It helps me see which parts I need to review.'],
  ], [
    ['Explain purpose and sequence', 'Supaya introduces the aim. Lalu introduces the next action. Sebelum explains which step must happen first.'],
    ['Locate a gap in understanding', 'Bagian mana yang perlu kuulang means which part I need to repeat. Ku- before a verb refers to the speaker in this construction.'],
  ], [['Berkali-kali','Repeatedly'],['Pokok bahasan','Main topic'],['Terlewat','Missed / left out'],['Menguji ingatan','To test recall'],['Mengulang','To review / repeat']],
  [['What failed to help the speaker remember?','Rereading the notes over and over.','Putting information in their own words.','Testing recall before checking.'],['What does the learner do first now?','Explains the topic from memory.','Opens the notes to find missing parts.','Copies the most difficult passages.'],['Which word introduces a purpose?','Supaya','Begitu','Sebelum'],['What does the new routine reveal?','Which parts need more review.','Who wrote the original notes.','How many pages the textbook has.']],
  'Describe an old and a new study method. Explain the reason for changing and give three steps another learner could follow.'),
  lesson('b1-05-02', 'What counts as a source?', 'Ask an instructor to resolve ambiguity and confirm the assignment requirements.', [
    ['Bu, saya ingin memastikan petunjuk tugasnya. Apakah sumbernya harus berupa buku atau artikel juga boleh?', 'Ma’am, I’d like to make sure I understand the assignment. Do the sources have to be books, or are articles allowed too?'],
    ['Artikel boleh, asalkan penulis dan tanggal terbitnya jelas.', 'Articles are allowed as long as the author and publication date are clear.'],
    ['Kalau saya memakai satu buku dan satu artikel, apakah itu sudah memenuhi syarat?', 'If I use one book and one article, does that meet the requirement?'],
    ['Sudah. Cantumkan keduanya di daftar pustaka dan jelaskan perannya di tulisan Anda.', 'It does. List both in the bibliography and explain how you used them in your paper.'],
    ['Baik, jadi saya perlu mencatat sumber dan menjelaskan informasi mana yang berasal dari masing-masing sumber.', 'Understood. So I need to list my sources and explain which information comes from each one.'],
  ], [
    ['Ask about alternatives', 'Apakah … atau …? presents two possibilities. Bu is a respectful form of address for the instructor in this exchange.'],
    ['Requirements and confirmation', 'Asalkan sets a condition. Memenuhi syarat asks about compliance. Jadi lets the learner restate the instruction.'],
  ], [['Petunjuk','Instructions'],['Tanggal terbit','Publication date'],['Memenuhi syarat','To meet a requirement'],['Cantumkan','Include / list'],['Daftar pustaka','Bibliography']],
  [['When is an article acceptable?','When the author and publication date are clear.','Only if the article comes from the teacher.','When it has no listed author.'],['Does one book plus one article satisfy the requirement?','Yes, both should be listed and explained.','No, only two books count.','No, sources must all have the same format.'],['Which sentence respectfully asks about alternatives?','Bu, apakah artikel juga boleh?','Bu, artikel pasti dilarang.','Bu, artikel itu tidak perlu dicantumkan.'],['What must the student explain in the paper?','How each source was used.','Why the lecturer chose the assignment.','How the bibliography was printed.']],
  'Write a short message to an instructor about unclear project instructions. Ask one two-option question, check a possible interpretation, and close politely.'),
  lesson('b1-05-03', 'Comparing two explanations', 'Compare two sources and explain which one is more useful for a specific purpose.', [
    ['Menurut modul, contoh pertama dipakai untuk menjelaskan aturan umum.', 'According to the module, the first example is used to explain the general rule.'],
    ['Di video, pembuatnya justru memakai contoh sehari-hari. Mana yang lebih membantumu?', 'In the video, the creator uses an everyday example instead. Which helps you more?'],
    ['Untuk memahami ide awal, video lebih mudah diikuti daripada modul.', 'For grasping the initial idea, the video is easier to follow than the module.'],
    ['Apakah modulnya masih berguna?', 'Is the module still useful?'],
    ['Iya. Modul menjelaskan pengecualian yang tidak dibahas di video. Aku akan memakai keduanya.', 'Yes. The module explains exceptions that the video doesn’t cover. I’ll use both.'],
  ], [
    ['Keep the source visible', 'Menurut modul identifies the source of a claim. Di video locates a second explanation; justru highlights the difference.'],
    ['Compare for a purpose', 'Lebih mudah diikuti daripada … compares ease of following. Untuk memahami ide awal keeps the comparison tied to a purpose.'],
  ], [['Aturan umum','General rule'],['Sehari-hari','Everyday'],['Diikuti','To be followed'],['Pengecualian','Exception'],['Dibahas','To be discussed']],
  [['Why is the video useful first?','Its everyday example is easier to follow.','It explains all the exceptions.','It contains more technical terms than the module.'],['What does the module add?','Exceptions absent from the video.','A new video with the same example.','An exam schedule.'],['Which phrase gives the source of a claim?','Menurut modul','Daripada modul','Sesudah modul'],['What is the learner’s decision?','Use both for different purposes.','Discard the module entirely.','Only use the module for the initial idea.']],
  'Compare two fictional resources for learning a skill. Attribute one detail to each source, explain which you would use first, and identify a gap the other source fills.'),
  lesson('b1-05-04', 'Teach it back', 'Explain a repeatable process and check that your listener understood it.', [
    ['Bisa jelaskan caramu membuat rangkuman pendek? Aku sering menyalin terlalu banyak.', 'Could you explain how you make a short summary? I often copy too much.'],
    ['Pertama-tama, baca satu bagian sampai selesai. Setelah itu, cari gagasan yang menghubungkan contoh-contohnya.', 'First, finish reading a section. Then find the idea connecting its examples.'],
    ['Jadi aku pilih semua contoh yang sulit dipahami?', 'So I pick all the examples that are hard to understand?'],
    ['Pilih satu contoh saja untuk mendukung gagasannya. Terakhir, baca rangkumanmu tanpa melihat teks awal.', 'Choose just one example to support the idea. Finally, read your summary without looking at the original text.'],
    ['Baik. Kalau rangkumannya belum jelas, aku tulis ulang kalimat utamanya.', 'Okay. If the summary still isn’t clear, I’ll rewrite the main sentence.'],
  ], [
    ['Structure an explanation', 'Pertama-tama, setelah itu, and terakhir mark a process in order. Untuk mendukung states the purpose of the example.'],
    ['Repair a misunderstanding', 'Saja narrows the choice in satu contoh saja. The learner uses jadi …? to test an interpretation before acting.'],
  ], [['Rangkuman','Summary'],['Menyalin','To copy'],['Gagasan','Idea'],['Mendukung','To support'],['Tulis ulang','Rewrite']],
  [['What comes before identifying the connecting idea?','Finishing a section.','Rewriting the main sentence.','Choosing all difficult examples.'],['How many examples should the summary use here?','One that supports the idea.','Every example in the original.','Only examples that are confusing.'],['What is the final check?','Read the summary without looking at the original.','Copy the whole section.','Delete the main idea.'],['Why does the learner say Jadi …?','To check an interpretation.','To mark the original writer.','To announce that the task is finished.']],
  'Teach someone a three-step study skill. Include the purpose of one step, ask them to paraphrase the steps, and correct one plausible misunderstanding.'),
  // Unit 6 — News and Information
  lesson('b1-06-01', 'The library announcement', 'Identify the main point of an announcement and pick out actionable details.', [
    ['Di pengumuman tadi, perpustakaan dilaporkan tutup dua hari karena perbaikan atap.', 'In the announcement just now, the library was reported closed for two days for roof repairs.'],
    ['Apakah orang masih bisa mengembalikan buku?', 'Can people still return books?'],
    ['Bisa. Kotak pengembalian di pintu samping tetap dapat digunakan.', 'Yes. The return box by the side door can still be used.'],
    ['Jadi yang berhenti sementara hanya layanan di dalam gedung?', 'So only the services inside the building are temporarily suspended?'],
    ['Benar. Menurut pengumuman itu, ruang baca dibuka kembali pada hari Jumat.', 'That’s right. According to the announcement, the reading room reopens on Friday.'],
  ], [
    ['Distinguish a main point from an exception', 'Tutup dua hari is the main change. Tetap identifies what continues during the closure. Hanya narrows the scope.'],
    ['Neutral reporting', 'Dilaporkan and menurut pengumuman identify information as reported rather than personally observed.'],
  ], [['Pengumuman','Announcement'],['Perbaikan atap','Roof repair'],['Kotak pengembalian','Return box'],['Sementara','Temporarily'],['Dibuka kembali','Reopened']],
  [['What is the main announcement?','The library building closes for two days for repairs.','All borrowed books must be returned immediately.','The return box is moving to another library.'],['What service continues during the closure?','Returning books via the side-door box.','Using the indoor reading room.','Borrowing books at the indoor desk.'],['When does the reading room reopen?','Friday.','Two days after Friday.','The reopening date was not given.'],['Which phrase attributes the date to a source?','Menurut pengumuman itu','Di pintu samping','Hanya layanan di dalam']],
  'Give a three-sentence summary of a fictional pool closure. State the change, explain one service that still operates, and include a time detail with attribution.'),
  lesson('b1-06-02', 'A claim that needs checking', 'Separate a circulating claim from a confirmed fact and report uncertainty.', [
    ['Ada kabar bahwa pasar malam dipindahkan ke lapangan sekolah. Kamu sudah lihat pengumumannya?', 'There is a report that the night market is moving to the school field. Have you seen the announcement?'],
    ['Aku baru melihat pesan yang diteruskan. Lokasi barunya belum dikonfirmasi oleh panitia.', 'I’ve only seen a forwarded message. The new location hasn’t been confirmed by the organisers.'],
    ['Yang sudah diumumkan baru perubahan tanggal, ya?', 'So only the date change has been announced so far, right?'],
    ['Iya. Kalau ingin memberi kabar ke grup, sebutkan tanggalnya dan bilang bahwa lokasinya masih menunggu kepastian.', 'Yes. If you want to update the group, give the date and say the location still needs confirmation.'],
    ['Setuju. Akan kutambahkan tautan ke pengumuman panitia supaya semua orang bisa membacanya.', 'Agreed. I’ll add the link to the organisers’ announcement so everyone can read it.'],
  ], [
    ['A claim and its status', 'Ada kabar bahwa introduces a claim. Belum dikonfirmasi marks it as unconfirmed. Yang sudah diumumkan singles out the confirmed item.'],
    ['State what the group can verify', 'Sebutkan tanggalnya is an instruction to name the date. Tambahkan tautan ke … points readers to the original source.'],
  ], [['Diteruskan','Forwarded'],['Dikonfirmasi','Confirmed'],['Perubahan tanggal','Date change'],['Menunggu kepastian','Awaiting confirmation'],['Tautan','Link']],
  [['What is confirmed?','The date has changed.','The school field is the new venue.','The market has been cancelled.'],['What is the source of the location claim?','A forwarded message.','A direct statement from the organisers.','The official announcement about the date.'],['What should the group be told about the venue?','It is still awaiting confirmation.','It is guaranteed to be the school field.','The original venue is definitely still in use.'],['Why add the link?','So readers can check the organisers’ announcement.','So the group can book school rooms.','So readers can repost the claim as confirmed.']],
  'Write a group update about a fictional event with one confirmed fact and one circulating claim. Label each status and identify a source readers can check.'),
  lesson('b1-06-03', 'From the original plan to the update', 'Relay an updated schedule with a clear distinction between the original and revised plan.', [
    ['Semula pameran dijadwalkan buka pukul sembilan, tetapi pengelola baru saja mengubah jadwalnya.', 'The exhibition was originally scheduled to open at nine, but the organisers have just changed its schedule.'],
    ['Apa pembukaannya digeser ke siang hari?', 'Was the opening pushed back to midday?'],
    ['Iya, ke pukul dua belas karena persiapan belum selesai. Pameran tetap buka hingga pukul enam sore.', 'Yes, to noon because preparations aren’t finished. The exhibition will still remain open until six in the evening.'],
    ['Bagaimana dengan tiket yang sudah dibeli?', 'What about tickets that have already been bought?'],
    ['Tiketnya tetap berlaku. Kita cukup memberi tahu teman-teman tentang jam buka yang baru.', 'The tickets are still valid. We just need to tell our friends about the new opening time.'],
  ], [
    ['Before and after an update', 'Semula marks the original plan. Digeser ke gives the replacement time. Baru saja means something happened very recently.'],
    ['Protect unchanged details in a summary', 'Tetap marks a detail that still holds. Hingga gives the end point of the opening period here.'],
  ], [['Semula','Originally'],['Digeser','Moved / rescheduled'],['Persiapan','Preparation'],['Hingga','Until / up to'],['Berlaku','To be valid / apply']],
  [['What is the revised opening time?','Noon.','Nine in the morning.','Six in the evening.'],['Why did the opening move?','Preparations are unfinished.','Tickets are no longer valid.','The closing time was moved forward.'],['Which two details still hold?','Closing at six and the validity of existing tickets.','Opening at nine and closing at noon.','An earlier opening and a new ticket requirement.'],['Which word introduces the old plan?','Semula','Hingga','Tetap']],
  'Write a short update for friends who already have tickets. Give the revised time first, mention what changed and why, then state two details that still apply.'),
  lesson('b1-06-04', 'Putting two accounts together', 'Summarise where two short reports agree and explain the difference in scope.', [
    ['Radio menyebut jalan depan taman ditutup pada hari Minggu. Di laporan warga, penutupannya disebut hanya sampai tengah hari.', 'The radio says the road in front of the park will be closed on Sunday. A resident’s report says it is only until midday.'],
    ['Berarti keduanya sepakat soal harinya, sedangkan jam bukanya hanya disebut di laporan warga?', 'So both agree on the day, while the reopening time is only given in the resident’s report?'],
    ['Betul. Laporan warga juga menyebut pejalan kaki tetap boleh lewat.', 'Right. The resident’s report also says pedestrians can still pass.'],
    ['Kita bisa merangkum keduanya, tetapi sebaiknya jangan menulis jamnya seolah-olah sudah dikonfirmasi petugas.', 'We can summarise both, but we shouldn’t write the time as if staff had already confirmed it.'],
    ['Setuju. Aku akan menuliskan sumber tiap rincian supaya pembaca bisa membedakannya.', 'Agreed. I’ll give the source of each detail so readers can tell them apart.'],
  ], [
    ['Compare scope with sedangkan', 'Sedangkan links two parallel points and shows the difference between them. Keduanya refers to the two reports.'],
    ['Avoid overstating evidence', 'Seolah-olah describes an impression that may be inaccurate. Attribute details that only one source provides.'],
  ], [['Penutupan','Closure'],['Tengah hari','Midday'],['Pejalan kaki','Pedestrian'],['Sedangkan','Whereas / while'],['Seolah-olah','As if']],
  [['What do the sources agree on?','The closure is on Sunday.','The road opens precisely at noon.','Pedestrians definitely cannot pass.'],['Which source provides the end time?','The resident’s report.','Both sources independently.','The radio only.'],['Which connector marks the difference in what the reports cover?','Sedangkan','Asalkan','Supaya'],['What should a careful summary do with the reopening time?','Attribute it to the resident’s report.','Present it as officially confirmed.','Attribute it only to the radio.']],
  'Combine two fictional notices about a road closure. Report one shared fact, one detail unique to a source, and one remaining uncertainty in four connected sentences.'),
  // Unit 7 — Culture and Traditions
  lesson('b1-07-01', 'At a host’s doorstep', 'Ask about a household custom and respond to the host without making assumptions.', [
    ['Terima kasih sudah mengundang saya, Bu. Apakah sepatu saya sebaiknya dilepas di sini?', 'Thank you for inviting me, Ma’am. Should I take my shoes off here?'],
    ['Iya, biasanya kami melepas sepatu sebelum masuk. Silakan taruh di rak dekat pintu.', 'Yes, we usually take off our shoes before entering. Please put them on the rack by the door.'],
    ['Saya lihat ada sandal. Apakah tamu boleh memakainya?', 'I see some slippers. May guests wear them?'],
    ['Yang di rak bawah memang disediakan untuk tamu. Pilih saja yang nyaman.', 'The ones on the bottom rack are provided for guests. Just choose a comfortable pair.'],
    ['Baik. Di rumah teman saya aturannya agak berbeda, jadi saya lebih baik bertanya dulu.', 'All right. The rules at my friend’s house are a bit different, so I thought I’d better ask first.'],
  ], [
    ['Ask instead of assuming', 'Apakah … sebaiknya …? asks what the host recommends. Biasanya describes a habit in this household; kami refers to the host’s household here.'],
    ['Offer permission naturally', 'Silakan introduces an invitation or permission. In a more casual exchange Boleh pakai sandal ini? also works.'],
  ], [['Melepas sepatu','To take off shoes'],['Rak bawah','Lower rack'],['Sandal','Slippers / sandals'],['Disediakan','To be provided'],['Aturan','Rule / customary arrangement']],
  [['What should the visitor do before entering?','Take off their shoes.','Put their shoes on the lower guest rack only.','Wear their shoes into the sitting room.'],['Which slippers are for guests?','The ones on the lower rack.','All footwear near the door.','Only ones brought from home.'],['What does biasanya establish?','What the host household generally does.','A rule for every home in Indonesia.','An order for one guest only.'],['Why did the visitor ask first?','Their friend’s household does things differently.','They had been told guests cannot use slippers.','They thought the rack was outside another house.']],
  'Role-play arriving at a home. Ask what the host prefers, confirm where to put your things, and thank them. Explain one possible difference between households.'),
  lesson('b1-07-02', 'An invitation with room to decide', 'Interpret a courteous invitation and confirm the host’s practical expectations.', [
    ['Kami makan bersama besok sore. Kalau sempat, silakan mampir setelah pukul empat.', 'We’re having a meal together tomorrow afternoon. If you have time, please drop by after four.'],
    ['Terima kasih. Apakah saya perlu membawa makanan untuk dibagi?', 'Thank you. Do I need to bring food to share?'],
    ['Tidak perlu. Kalau ingin membawa sesuatu, buah saja sudah cukup.', 'There’s no need. If you’d like to bring something, fruit is plenty.'],
    ['Saya mungkin baru sampai pukul lima. Apakah masih dipersilakan datang?', 'I might only get there at five. Would I still be welcome to come?'],
    ['Tentu. Kabari saja kalau rencananya berubah supaya kami bisa menyiapkan tempat duduk.', 'Of course. Just let us know if your plans change so we can make sure there’s room for you.'],
  ], [
    ['Read the soft invitation', 'Kalau sempat makes the invitation flexible. Silakan mampir is a friendly invitation. Dipersilakan is a more formal way to ask or state whether someone is welcome.'],
    ['Read optional suggestions', 'Tidak perlu removes an obligation. Kalau ingin … suggests an optional action. Saja sudah cukup limits what would be sufficient.'],
  ], [['Mampir','To drop by'],['Dibagi','To be shared'],['Tidak perlu','There is no need'],['Dipersilakan','To be invited / welcome'],['Kabari','Let someone know']],
  [['Is bringing food required?','No. Fruit is an option if the guest wants to bring something.','Yes. Everyone must bring a full meal.','Yes. The host has specifically requested fruit.'],['Can the guest arrive at five?','Yes, and should let the host know if plans change.','No, the door closes at four.','Only if they bring a seat.'],['Which phrase makes the invitation flexible?','Kalau sempat','Sudah cukup','Pukul lima'],['Why does the host ask for an update?','To prepare seating.','To move the start time to five.','To decide what fruit to buy.']],
  'Write a warm invitation and a short reply. Make one detail optional, ask about arrival time, and close with a clear agreement about when to let the host know.'),
  lesson('b1-07-03', 'Working together before the event', 'Explain why a community tradition continues and how people can take part.', [
    ['Di lingkungan kami, warga biasa bergotong royong sebelum pesta kampung.', 'In our neighbourhood, residents usually work together before the community celebration.'],
    ['Apa semua orang mengerjakan hal yang sama?', 'Does everyone do the same task?'],
    ['Tidak. Ada yang membersihkan jalan dan ada yang menyiapkan kursi agar tamu bisa duduk dengan nyaman.', 'No. Some clean the street and others set up chairs so guests can sit comfortably.'],
    ['Saya baru pindah ke sini. Bagaimana cara ikut membantu?', 'I’ve just moved here. How can I get involved?'],
    ['Datang saja ke pos warga. Nanti kita cari tugas yang sesuai dengan waktu luangmu.', 'Just come to the neighbourhood post. We’ll find a task that fits your available time.'],
  ], [
    ['Distribute roles', 'Ada yang X dan ada yang Y describes different groups without naming each person. Agar introduces the purpose of preparing the chairs.'],
    ['Describe a custom’s scope', 'Di lingkungan kami anchors the description locally. Bergotong royong means working together for a shared need.'],
  ], [['Bergotong royong','To work together for a shared need'],['Pesta kampung','Neighbourhood celebration'],['Membersihkan','To clean'],['Pos warga','Neighbourhood post'],['Waktu luang','Free time']],
  [['Why are some people preparing chairs?','So guests can sit comfortably.','So residents can mark the roads closed.','So the new resident can bring them home.'],['What should the new resident do first?','Go to the neighbourhood post.','Choose a full shift alone.','Organise the celebration immediately.'],['Which construction describes different roles?','Ada yang … dan ada yang …','Belum … dan akan …','Semula … hingga …'],['What does di lingkungan kami tell you?','The speaker is describing their own neighbourhood.','The practice is identical in every community.','The event requires visitors to assign tasks.']],
  'Explain a shared tradition from a place you know or imagine. Mention who takes part, two roles, their purpose, and how a newcomer could join.'),
  lesson('b1-07-04', 'One event, different customs', 'Compare local customs cautiously and ask what applies in a particular setting.', [
    ['Di keluargaku, kami biasanya membawa makanan saat berkunjung pada hari raya.', 'In my family, we usually bring food when visiting on a holiday.'],
    ['Menarik. Di beberapa tempat yang pernah kukunjungi, tuan rumah justru meminta tamu datang tanpa membawa apa-apa.', 'Interesting. In some places I’ve visited, the hosts actually ask guests to come empty-handed.'],
    ['Jadi kebiasaannya tergantung keluarga dan tempatnya?', 'So the custom depends on the family and place?'],
    ['Iya. Kalau undangannya belum jelas, cukup tanya apakah ada yang bisa dibawa.', 'Yes. If the invitation isn’t clear, just ask whether there’s anything you can bring.'],
    ['Baik. Aku akan menyebut contoh dari keluargaku ketika bercerita, supaya orang tidak mengira semuanya sama.', 'Good. I’ll give my family’s example when I talk about it, so people don’t think everyone does it the same way.'],
  ], [
    ['Qualify a comparison', 'Di beberapa tempat and di keluargaku limit claims to the places or people mentioned. Tergantung identifies what may affect a practice.'],
    ['Offer help without assuming obligation', 'Apakah ada yang bisa saya bawa? sounds courteous when asking a host. The shorter apa yang bisa kubawa? suits familiar company.'],
  ], [['Hari raya','Public or religious holiday'],['Tuan rumah','Host'],['Tanpa membawa apa-apa','Without bringing anything'],['Tergantung','To depend on'],['Mengira','To suppose / assume']],
  [['How does the first speaker’s family usually visit on a holiday?','They bring food.','They ask guests to bring nothing.','They only visit after the holiday.'],['What accounts for the difference in expectations?','Customs can vary by family and place.','The type of visit is legally fixed.','The host has cancelled the first custom.'],['Which phrase limits a claim to some places?','Di beberapa tempat','Di semua tempat','Di mana pun'],['What should a guest do when expectations are unclear?','Ask the host whether they can bring anything.','Assume bringing food is compulsory.','Avoid replying to the invitation.']],
  'Compare two different ways of hosting a visit. Give each example a clear scope. End with a polite question you could ask the host in a real invitation.'),
  // Unit 8 — Giving Advice
  lesson('b1-08-01', 'A gentle suggestion', 'Give a suggestion that acknowledges someone’s problem and leaves them a choice.', [
    ['Aku ingin presentasi tanpa membaca layar, tetapi sering lupa kalimat berikutnya.', 'I want to present without reading from the screen, but I often forget the next sentence.'],
    ['Sebaiknya kamu siapkan tiga kata kunci untuk tiap bagian. Itu bisa membantu saat kamu kehilangan alur.', 'You might want to prepare three keywords for each section. They can help when you lose your train of thought.'],
    ['Apa tidak lebih baik kalau aku menghafal semuanya?', 'Wouldn’t it be better if I memorised everything?'],
    ['Kalau menghafal membuatmu tegang, mungkin coba latihan dengan kata kunci dulu. Kamu bisa lihat mana yang terasa lebih nyaman.', 'If memorising makes you tense, maybe try practising with keywords first. You can see which feels more comfortable.'],
    ['Baik, aku coba untuk satu bagian dulu sebelum mengubah semuanya.', 'Okay, I’ll try it for one section before changing everything.'],
  ], [
    ['Advice at different strengths', 'Sebaiknya suggests a good course of action. Mungkin coba is softer and suitable between peers. Harus would express a requirement.'],
    ['Tie advice to a specific condition', 'Kalau menghafal membuatmu tegang gives the condition for the suggestion. Dulu in coba dulu proposes a first experiment.'],
  ], [['Kata kunci','Keyword'],['Kehilangan alur','To lose one’s train of thought'],['Menghafal','To memorise'],['Tegang','Tense'],['Terasa','To feel / seem']],
  [['What difficulty does the first speaker describe?','They forget the next sentence during presentations.','They lack a screen for the presentation.','They have no time to choose a topic.'],['Why are keywords suggested?','They can guide the speaker back to the outline.','They require memorising every sentence.','They make the presentation longer.'],['Which phrase offers the softest suggestion?','Mungkin coba latihan dulu.','Kamu harus latihan sekarang.','Latihan ini wajib.'],['What will the speaker try first?','Using keywords for one section.','Changing every section at once.','Reading from the screen throughout.']],
  'Respond to a friend who is nervous about explaining a project. Acknowledge the problem, offer one gentle suggestion with a reason, and suggest a small first experiment.'),
  lesson('b1-08-02', 'Two options, two trade-offs', 'Give conditional advice based on somebody’s time and budget.', [
    ['Aku ingin ikut kelas keramik, tetapi jadwal kerjaku berubah-ubah.', 'I’d like to take a pottery class, but my work schedule keeps changing.'],
    ['Kalau kamu perlu jadwal yang luwes, lokakarya satu kali lebih mudah diatur.', 'If you need a flexible schedule, a one-off workshop is easier to arrange.'],
    ['Betul, tetapi biaya per pertemuannya lebih tinggi daripada kelas bulanan.', 'True, but the cost per session is higher than for the monthly class.'],
    ['Kalau anggaranmu lebih penting, coba tanya apakah kelas bulanan memberi pilihan untuk mengganti jadwal.', 'If the budget matters more, try asking whether the monthly class lets you reschedule.'],
    ['Itu masuk akal. Aku akan bertanya sebelum mendaftar.', 'That makes sense. I’ll ask before registering.'],
  ], [
    ['Give options using conditions', 'Kalau X, coba Y links a suggestion to a priority. Repeat the structure with a different condition to present a second option.'],
    ['Compare the same measure', 'Biaya per pertemuan compares cost per session. Keep the unit explicit so price comparisons are meaningful.'],
  ], [['Keramik','Ceramics / pottery'],['Luwes','Flexible'],['Lokakarya','Workshop'],['Anggaran','Budget'],['Mendaftar','To register']],
  [['Why is the one-off workshop attractive?','It is easier to fit into changing shifts.','Its cost per session is lower.','It requires enrolling for a month.'],['What is its disadvantage?','It costs more per session.','It has a fixed weekly commitment.','It includes no practice time.'],['What should the learner check before registering?','Whether the monthly class allows rescheduling.','Whether the one-off workshop is secretly monthly.','Whether their work schedule can be cancelled.'],['Which phrase compares cost on a shared basis?','Biaya per pertemuan','Kelas bulanan','Jadwal kerja']],
  'Give advice to someone choosing between two lessons or clubs. Use two kalau clauses for different priorities, explain one trade-off for each, and name a detail to verify before committing.'),
  lesson('b1-08-03', 'Thanks, but I need a different plan', 'Decline a suggestion tactfully and give a reason without dismissing the adviser.', [
    ['Kalau tugas kelompoknya membingungkan, kamu bisa bicara langsung dengan semua anggota malam ini.', 'If the group assignment is confusing, you could talk directly to all members tonight.'],
    ['Terima kasih, idenya bagus. Walaupun begitu, malam ini aku perlu waktu untuk membaca ulang petunjuknya.', 'Thanks, that’s a good idea. Even so, tonight I need time to reread the instructions.'],
    ['Kalau begitu, bagaimana kalau kita susun pertanyaannya dulu?', 'In that case, how about we put the questions together first?'],
    ['Boleh. Aku akan kirim draf besok. Aku lebih nyaman membahasnya setelah tahu bagian mana yang belum jelas.', 'Sure. I’ll send a draft tomorrow. I’m more comfortable discussing it after I know which parts are unclear.'],
    ['Oke, aku tunggu drafnya. Setelah itu kita pilih waktu untuk berdiskusi.', 'Okay, I’ll wait for the draft. After that, we’ll choose a time to talk.'],
  ], [
    ['Acknowledge and set a limit', 'Thanks plus an acknowledgment keeps the response respectful. Walaupun begitu links your reason to the previous suggestion before offering a different plan.'],
    ['Describe a personal preference', 'Aku lebih nyaman … gives a preference without blaming others. In a formal exchange, saya lebih nyaman is available.'],
  ], [['Membingungkan','Confusing'],['Walaupun begitu','Even so'],['Membaca ulang','To reread'],['Susun','Put together / organise'],['Draf','Draft']],
  [['Why does the learner decline the meeting tonight?','They want to reread the instructions first.','They will refuse to help with the assignment.','They have already sent the final draft.'],['What alternative do they agree on?','Draft questions before setting a discussion time.','Hold the meeting tonight anyway.','Submit the assignment immediately.'],['Which expression acknowledges a point before expressing a different need?','Walaupun begitu','Pada akhirnya','Untuk sementara'],['When will they choose a time for discussion?','After receiving the draft.','Before anyone reads the instructions.','Before tomorrow’s draft is sent.']],
  'Decline a proposed meeting in a message to a peer. Thank them, state your constraint, offer an alternative, and confirm what you will do before meeting.'),
  lesson('b1-08-04', 'Agreeing on a follow-up', 'Negotiate a small change and propose how to evaluate it later.', [
    ['Aku sering lupa menyiram tanaman kelas ketika pulang terburu-buru.', 'I often forget to water the classroom plants when I leave in a hurry.'],
    ['Bagaimana kalau kita pasang pengingat di dekat pintu?', 'How about putting a reminder by the door?'],
    ['Bisa. Namun, pengingat itu tidak membantu kalau hari itu aku tidak masuk.', 'That could work. But the reminder won’t help if I’m absent that day.'],
    ['Kalau begitu kita buat daftar giliran, dan siapa yang berhalangan bisa bertukar jadwal.', 'In that case let’s make a rota, and anyone who can’t make it can swap shifts.'],
    ['Setuju. Kita coba selama seminggu, lalu lihat apakah ada giliran yang masih terlewat.', 'Agreed. Let’s try it for a week, then see if any shifts are still being missed.'],
  ], [
    ['Build a shared proposal', 'Bagaimana kalau kita …? invites a joint decision. Siapa yang berhalangan means anyone who is unable to make it in this context.'],
    ['Define a trial and follow-up', 'Selama seminggu sets the length of the experiment. Lihat apakah … identifies the evidence to check before deciding whether it works.'],
  ], [['Terburu-buru','In a hurry'],['Pengingat','Reminder'],['Daftar giliran','Rota / duty list'],['Berhalangan','Unable to attend'],['Bertukar jadwal','To swap shifts']],
  [['What limitation does the first suggestion have?','A sign cannot help someone who is absent.','The classroom has no plants.','No one can read a notice by the door.'],['What alternative do they agree on?','A duty rota with swaps when needed.','A new plant for everyone.','A reminder sent once at the end of the week.'],['What measure will they check?','Whether any shifts are missed.','How large the plants grow in a day.','Whether each person painted the sign.'],['Which phrase sets the trial length?','Selama seminggu','Di dekat pintu','Kalau hari itu']],
  'Give and refine advice for a shared responsibility. Describe one limitation, agree on a change you can try for a week, and say exactly what you will check afterward.'),
  // Unit 9 — Digital Life
  lesson('b1-09-01', 'The file will not upload', 'Diagnose a file-sharing problem by asking targeted questions and reporting results.', [
    ['Berkas tugasnya gagal diunggah. Halamannya berhenti pada bagian pengiriman.', 'The assignment file failed to upload. The page got stuck on the submission step.'],
    ['Apakah muncul pesan kesalahan atau halamannya hanya berhenti memuat?', 'Was there an error message, or did the page just stop loading?'],
    ['Ada pesan bahwa ukuran berkas melebihi batas. Berkas lain yang lebih kecil berhasil dikirim.', 'There was a message saying the file exceeded the size limit. A smaller file went through.'],
    ['Kalau begitu, coba perkecil ukuran berkasnya. Setelah diunggah ulang, pastikan statusnya berubah menjadi terkirim.', 'In that case, try reducing the file size. After uploading again, make sure the status changes to sent.'],
    ['Sudah berhasil. Sekarang ada tanda bahwa tugasnya diterima.', 'It worked. There is now a sign that the assignment was received.'],
  ], [
    ['Separate symptom and evidence', 'Pesan bahwa … reports the content of an error. A comparison with a smaller file gives supporting evidence.'],
    ['Give and verify a step', 'Perkecil is a direct instruction. Setelah diunggah ulang names the condition for checking. Pastikan asks someone to verify the result.'],
  ], [['Diunggah','Uploaded'],['Pesan kesalahan','Error message'],['Melebihi batas','To exceed the limit'],['Perkecil','Reduce / make smaller'],['Terkirim','Sent successfully']],
  [['What evidence identifies the problem?','The message says the file exceeds the size limit.','The system says the deadline has passed.','The smaller file failed for the same reason.'],['What action does the helper suggest?','Reduce the file size and upload again.','Open a new assignment.','Rename the class.'],['What must be verified after retrying?','That the status becomes sent.','That the old size limit changes.','That there is a second error.'],['Which word asks the user to verify the result?','Pastikan','Melebihi','Memuat']],
  'Role-play remote troubleshooting. Describe a symptom, ask two diagnostic questions, recommend one action based on the answers, and confirm what success looks like.'),
  lesson('b1-09-02', 'That message sounded abrupt', 'Clarify an ambiguous message and soften a request for a different audience.', [
    ['Pesan “kirim sekarang” kedengarannya agak mendesak. Ada masalah?', 'The message “send it now” sounded rather urgent. Is there a problem?'],
    ['Maaf, maksudku kalau berkasnya sudah siap, boleh langsung dikirim. Tidak ada tenggat baru.', 'Sorry, I meant that if the file was ready, you could send it right away. There’s no new deadline.'],
    ['Kalau begitu, aku kirim setelah mengecek isinya malam ini.', 'In that case, I’ll send it after checking it tonight.'],
    ['Baik. Untuk pesan ke peserta, lebih jelas kalau kutulis “Silakan kirim jika berkas sudah siap.”', 'Okay. In a message to participants, it would be clearer if I wrote “Please send it once your file is ready.”'],
    ['Iya, kalimat itu menyebut syaratnya dan nadanya lebih ramah.', 'Yes, that sentence states the condition and sounds friendlier.'],
  ], [
    ['Perception versus intention', 'Kedengarannya describes how wording came across. Maksudku explains the intended meaning. Use maksud saya in more formal exchanges.'],
    ['Make timing explicit', 'Silakan kirim jika … invites action only when the condition holds. This wording gives readers a clear trigger for sending.'],
  ], [['Kedengarannya','It sounds / comes across'],['Mendesak','Urgent'],['Tenggat','Deadline'],['Isinya','Its contents'],['Nada','Tone']],
  [['What did the first person infer?','The request might be urgent.','The file had already been sent.','The sender wanted a new file format.'],['What did the sender intend?','Send it when it is ready.','Stop checking and send immediately.','Send at a new fixed deadline.'],['What makes the revised wording clearer?','It states the condition for sending.','It creates urgency without a reason.','It removes the audience from the message.'],['Which expression politely clarifies intent in a formal message?','Maksud saya …','Mendesak sekali …','Kirim sekarang …']],
  'Rewrite a terse request in two versions, one for a friend and one for a mixed group. State when the action is needed and leave room for clarification.'),
  lesson('b1-09-03', 'Deciding what belongs in the chat', 'Propose group-chat expectations and define an exception for urgent updates.', [
    ['Grup kelas ramai sampai tengah malam. Informasi penting jadi sulit ditemukan.', 'The class chat stays busy until midnight. Important information gets hard to find.'],
    ['Bagaimana kalau informasi penting disematkan dan obrolan biasa dipindahkan ke grup lain?', 'How about pinning important information and moving casual chat to a different group?'],
    ['Boleh. Untuk malam hari, sebaiknya kita kirim pesan hanya jika ada perubahan yang mendesak.', 'Sure. At night we should send messages only if there is an urgent change.'],
    ['Misalnya perubahan ruang untuk kelas pagi. Kalau pertanyaannya bisa menunggu, kirim besok saja.', 'For instance a room change for an early class. If the question can wait, just send it tomorrow.'],
    ['Setuju. Aku tuliskan kesepakatannya dan minta anggota memberi tanggapan.', 'Agreed. I’ll write up the agreement and ask members to respond.'],
  ], [
    ['Set a condition narrowly', 'Hanya jika introduces a necessary condition. Kalau … bisa menunggu sets the default for routine messages.'],
    ['Neutral group rules', 'Disematkan and dipindahkan keep the focus on information and conversation types. Misalnya illustrates the rule with a concrete case.'],
  ], [['Disematkan','Pinned (in a chat)'],['Obrolan biasa','Casual conversation'],['Hanya jika','Only if'],['Kesepakatan','Agreement'],['Tanggapan','Response / feedback']],
  [['What is difficult in the existing group?','Finding important information.','Joining the morning class.','Writing casual messages.'],['What is the proposed treatment of important information?','Pin it.','Move it to the casual chat group.','Wait until the next class to share it.'],['Which nighttime message fits the exception?','An urgent room change for tomorrow morning.','A routine question about next month.','An interesting photo to share.'],['What will be requested from members?','Their responses to the proposed agreement.','A deposit for the new group.','A new classroom reservation.']],
  'Write group-chat guidelines with two defaults and one urgent exception. Give an example that fits the exception and a courteous way to invite feedback.'),
  lesson('b1-09-04', 'Before forwarding the notice', 'Explain how you check a forwarded message and decide what can be shared.', [
    ['Aku dapat gambar pengumuman bahwa pendaftaran lomba ditutup hari ini. Boleh langsung kusebar?', 'I got an image of a notice saying contest registration closes today. Can I share it straight away?'],
    ['Sebelum meneruskan, cek tanggal dan akun yang pertama kali mengunggahnya.', 'Before forwarding it, check the date and the account that first posted it.'],
    ['Ternyata gambarnya dari tahun lalu. Akun resmi baru saja mengunggah jadwal tahun ini.', 'The image turns out to be from last year. The official account has just posted this year’s schedule.'],
    ['Bagus. Kalau mau memberi kabar, kirim tautan resmi dan sebutkan tanggal penutupan yang tertulis di sana.', 'Good. If you want to let people know, send the official link and give the closing date shown there.'],
    ['Aku juga akan menjelaskan bahwa gambar lama itu tidak berlaku untuk lomba tahun ini.', 'I’ll also explain that the old image does not apply to this year’s contest.'],
  ], [
    ['Order a verification step', 'Sebelum meneruskan puts the check first. Pertama kali refers to the original posting, and baru saja identifies a recent action.'],
    ['State what the evidence warrants', 'Tertulis di sana attributes the date to the official page. Tidak berlaku untuk tahun ini limits the correction to the current event.'],
  ], [['Meneruskan','To forward'],['Mengunggah','To upload / post'],['Akun resmi','Official account'],['Tanggal penutupan','Closing date'],['Tertulis','Written / stated']],
  [['What showed that the first image was outdated?','Its date is from last year.','It had been posted by the official account today.','It uses an older colour scheme only.'],['What should be shared instead?','The current official link and its closing date.','Only the older screenshot.','A guessed date without the link.'],['Which phrase puts verification before sharing?','Sebelum meneruskan, cek …','Baru saja mengunggah …','Kirim tautan resmi …'],['How will the speaker correct the old notice?','Say the image does not apply this year.','Say the contest will never be held again.','Say the current schedule is unconfirmed.']],
  'Write a message correcting an outdated event screenshot. Explain the check you made, identify the current source, and state which detail should replace the outdated one.'),
  // Unit 10 — Community
  lesson('b1-10-01', 'Joining the reading corner', 'Volunteer for a local initiative and negotiate a role that fits your availability.', [
    ['Kami sedang mencari warga yang bersedia menjaga pojok baca pada akhir pekan.', 'We are looking for residents willing to staff the reading corner on weekends.'],
    ['Saya tertarik, tetapi hanya bisa datang setiap dua minggu. Apakah itu cukup membantu?', 'I’m interested, but I can only come every two weeks. Would that still be helpful?'],
    ['Tentu. Kalau tidak sedang bertugas, Anda juga bisa membantu memilah sumbangan buku dari rumah.', 'Of course. When you’re off duty, you can also help sort donated books from home.'],
    ['Saya lebih siap menjaga pojok baca daripada memilah buku. Tugasnya meliputi apa saja?', 'I’m better prepared to staff the reading corner than sort books. What does the job involve?'],
    ['Mencatat peminjaman, merapikan rak, dan menyerahkan kunci ke orang yang bertugas berikutnya.', 'Recording loans, tidying the shelves, and passing the key to the next volunteer on duty.'],
  ], [
    ['Offer a limited commitment', 'Bersedia plus an action describes willingness. Hanya bisa limits availability. Setiap dua minggu makes the frequency explicit.'],
    ['Clarify a role', 'Tugasnya meliputi apa saja? requests the scope of a role. A list of meN- verbs works well for describing duties.'],
  ], [['Bersedia','Willing'],['Pojok baca','Reading corner'],['Memilah','To sort / separate'],['Sumbangan','Donation'],['Peminjaman','Borrowing / loans']],
  [['How often can the resident volunteer on site?','Every two weeks.','Every weekend.','Twice a week.'],['What other option is offered?','Sorting book donations from home.','Buying a new bookcase.','Closing the reading corner early.'],['Which role does the resident prefer?','Staffing the reading corner.','Sorting books at home.','Collecting money for donations.'],['What happens to the key?','It is passed to the next volunteer on duty.','It stays with each volunteer for two weeks.','It is mailed to the next borrower.']],
  'Send a volunteer coordinator a short message. State your availability and preferred role, propose one alternative and ask for two practical details.'),
  lesson('b1-10-02', 'Raising a shared concern', 'Describe a local concern through its effects and propose a practical adjustment.', [
    ['Pak, akhir-akhir ini tong sampah di dekat gang sering penuh sebelum hari pengangkutan.', 'Sir, lately the bin near the alley often fills up before collection day.'],
    ['Apa dampaknya bagi warga yang tinggal di dekat situ?', 'How does it affect the residents who live nearby?'],
    ['Saat hujan, sampah yang meluap terbawa air ke saluran. Kami khawatir salurannya tersumbat.', 'When it rains, overflowing rubbish washes into the drain. We’re worried the drain will get blocked.'],
    ['Apa usul Ibu supaya masalah ini berkurang?', 'What do you suggest to reduce the problem?'],
    ['Bisakah kita menambah satu tong sementara dan mengecek hasilnya setelah dua kali pengangkutan?', 'Could we add one temporary bin and check the results after two collections?'],
  ], [
    ['Explain effects without blaming', 'Saat hujan gives the condition under which the impact occurs. Terbawa and tersumbat describe what happens to the rubbish and drain.'],
    ['A courteous proposal', 'Bisakah kita …? asks the group to consider a shared action. Pak and Ibu address others respectfully.'],
  ], [['Tong sampah','Rubbish bin'],['Pengangkutan','Collection / removal'],['Meluap','To overflow'],['Saluran','Drain / channel'],['Tersumbat','Blocked']],
  [['When does the bin commonly fill up?','Before collection day.','Only after collection day.','Only after the second temporary bin arrives.'],['What happens when it rains?','Some overflowing rubbish washes into the drain.','The drain carries clean water into the bin.','The temporary bin disappears.'],['What change is proposed?','Add a temporary bin.','Remove all nearby bins.','Wait for residents to move.'],['When would they evaluate the change?','After two collections.','Before adding the bin.','At the end of the year.']],
  'Write a respectful message about one shared space. Describe an observation, explain its effect, and propose a trial with a clear follow-up.'),
  lesson('b1-10-03', 'Who will do what?', 'Allocate roles fairly, identify a dependency, and check that each person is available.', [
    ['Untuk kerja bakti, siapa yang bisa membawa alat dan siapa yang mencatat kehadiran?', 'For our community clean-up, who can bring the tools and who can take attendance?'],
    ['Saya bisa membawa sapu. Untuk pembagian alat, siapa yang datang paling awal?', 'I can bring brooms. For handing out tools, who will arrive first?'],
    ['Dina datang lebih awal dan bisa menyiapkan meja, tetapi ia pulang sebelum kegiatan selesai.', 'Dina is arriving early and can set up the table, but she’s leaving before the activity ends.'],
    ['Kalau begitu, saya ambil alih pencatatan setelah Dina pulang agar daftar hadirnya tetap lengkap.', 'Then I’ll take over attendance after Dina leaves so the attendance list stays complete.'],
    ['Baik. Kita beri tahu Dina sebelum acara supaya ia tahu kapan harus menyerahkan daftarnya.', 'All right. We’ll tell Dina before the event so she knows when to hand over the list.'],
  ], [
    ['Find a responsible person', 'Siapa yang …? asks who performs an action. Aku yang … or saya yang … can clarify responsibility in the reply.'],
    ['Manage a transition', 'Ambil alih means take over. Setelah supplies the handover trigger, and agar explains the purpose of continuing the task.'],
  ], [['Kerja bakti','Communal voluntary work'],['Kehadiran','Attendance'],['Pembagian alat','Distribution of tools'],['Ambil alih','Take over'],['Daftar hadir','Attendance list']],
  [['What equipment does the volunteer offer?','Brooms.','A replacement table.','A list of spare keys.'],['What affects Dina’s role?','She arrives early but leaves before the end.','She cannot arrive until the activity is over.','She is available only the next day.'],['Who will take over attendance once Dina leaves?','The volunteer who offers to bring brooms.','Dina after returning home.','The last participant to arrive.'],['Why contact Dina before the event?','So she knows when to hand over the list.','So she can cancel the event.','So she can bring all the tools herself.']],
  'Make a short work allocation for a volunteer event. Assign three roles, explain one scheduling constraint, and state when and to whom a duty is handed over.'),
  lesson('b1-10-04', 'What did we achieve?', 'Report participation, a limitation, and one follow-up from a community activity.', [
    ['Sebanyak dua puluh warga ikut membersihkan taman kemarin.', 'Twenty residents took part in cleaning the park yesterday.'],
    ['Apakah seluruh bagian taman sudah dibersihkan?', 'Have all parts of the park been cleaned?'],
    ['Sebagian besar sudah. Kami belum sempat membersihkan jalur belakang karena hujan turun.', 'Most of it has. We didn’t get to clean the back path because it started to rain.'],
    ['Kalau begitu, tulis hasilnya dengan jelas dan jadwalkan bagian yang tersisa.', 'In that case, report the result clearly and schedule the remaining section.'],
    ['Baik. Saya akan menyebutkan bagian yang selesai dan mengusulkan hari Sabtu untuk jalur belakang.', 'All right. I’ll mention the parts that are done and suggest Saturday for the back path.'],
  ], [
    ['Report counts and scope', 'Sebanyak introduces a total. Sebagian besar says most of the whole. Seluruh means the entire thing and would overstate these results.'],
    ['Distinguish result and next step', 'Belum sempat describes an unfinished action. Mengusulkan a day marks it as a proposal rather than a confirmed date.'],
  ], [['Sebanyak','A total of'],['Sebagian besar','Most / the majority'],['Jalur belakang','Back path'],['Tersisa','Remaining'],['Mengusulkan','To propose']],
  [['How many people participated?','Twenty.','Twelve.','The number was not stated.'],['Why is there unfinished work?','Rain interrupted the clean-up.','The volunteers lacked a meeting room.','Nobody brought the attendance list.'],['Which description correctly states the result?','Most of the park was cleaned.','The whole park was cleaned.','Only the back path was cleaned.'],['What is the status of Saturday?','It will be proposed for the remaining work.','It was when the work already took place.','It is confirmed by all twenty volunteers.']],
  'Write a short community activity report. Include one count, the completed scope, an unfinished part with its reason, and a next step whose status is clear.'),
  // Unit 11 — Agreeing and Disagreeing
  lesson('b1-11-01', 'I agree with part of that', 'Separate the part of a proposal you support from the part that needs discussion.', [
    ['Menurutku, pasar kecil kita perlu buka lebih lama setiap hari.', 'I think our small market should stay open longer every day.'],
    ['Aku setuju bahwa jam buka bisa diperpanjang. Namun, belum tentu perlu setiap hari.', 'I agree opening hours could be extended. But it may not need to happen every day.'],
    ['Bagian mana yang menurutmu paling masuk akal?', 'Which part do you think makes the most sense?'],
    ['Coba mulai pada akhir pekan, saat lebih banyak warga bisa datang setelah bekerja.', 'Try starting on weekends, when more residents can come after work.'],
    ['Baik. Kita bisa menguji jadwal akhir pekan sebelum memutuskan untuk hari lain.', 'All right. We can test the weekend schedule before deciding about other days.'],
  ], [
    ['Partial agreement', 'Setuju bahwa completes the part you agree with. Namun leads into a reservation. Belum tentu softens a judgment about whether something is necessary.'],
    ['Move from opinion to trial', 'Coba mulai introduces a limited trial. Sebelum memutuskan states which decision will wait for evidence.'],
  ], [['Diperpanjang','To be extended'],['Belum tentu','Not necessarily'],['Masuk akal','To make sense'],['Akhir pekan','Weekend'],['Menguji','To test']],
  [['Which part of the proposal does the second speaker support?','Extending the opening hours.','Extending the hours every day immediately.','Keeping existing hours unchanged.'],['What is the reservation?','An extension may not be needed every day.','Residents cannot come at weekends.','The market should close before work ends.'],['Which phrase softens the reservation?','Belum tentu','Jelas harus','Pasti perlu'],['What do they agree to test first?','Weekend hours.','An extension on every weekday.','Shorter weekday hours.']],
  'Respond to a proposal to extend the hours of a shared service. State the part you support, qualify one part, and offer a limited trial with a reason.'),
  lesson('b1-11-02', 'A respectful objection', 'Disagree on practical grounds and propose an alternative that keeps the shared goal.', [
    ['Saya usul rapat warga dipindah ke malam hari agar lebih banyak yang hadir.', 'I propose moving the residents’ meeting to the evening so more people can attend.'],
    ['Saya memahami tujuannya, tetapi kurang setuju kalau semua rapat harus malam. Sebagian warga bekerja pada jam itu.', 'I understand the aim, but I’m not quite in favour of making every meeting an evening meeting. Some residents work at that time.'],
    ['Kalau menurut Ibu, pilihan yang lebih adil seperti apa?', 'What do you think would be a fairer option, Ma’am?'],
    ['Kita bisa menggilir waktunya. Dengan begitu, kelompok yang berbeda mendapat kesempatan hadir.', 'We could rotate the times. That way, different groups get a chance to attend.'],
    ['Usul itu layak dicoba. Kita bahas dua pilihan waktu sebelum menetapkan jadwal.', 'That’s worth trying. Let’s discuss two time slots before setting the schedule.'],
  ], [
    ['Polite disagreement', 'Saya memahami tujuannya acknowledges the goal. Kurang setuju softens disagreement and can be followed by the precise point you object to.'],
    ['Connect the alternative to its benefit', 'Dengan begitu links the alternative to the result. Layak dicoba says a suggestion is worth a trial.'],
  ], [['Kurang setuju','To disagree somewhat'],['Adil','Fair'],['Menggilir','To rotate / alternate'],['Kesempatan','Opportunity'],['Menetapkan','To set / decide']],
  [['Why does the second speaker object?','Some residents work during evenings.','The goal is to reduce attendance.','Evening meetings were already cancelled.'],['What would a rotating schedule achieve?','Different groups could attend.','Every resident would work the same shift.','All future meetings would happen at night.'],['Which phrase acknowledges the goal before disagreeing?','Saya memahami tujuannya.','Semua rapat harus malam.','Kita menetapkan jadwalnya sekarang.'],['What will they do before setting the schedule?','Discuss two possible times.','Switch all meetings to the evening.','Cancel the next meeting.']],
  'Give a courteous objection to an all-evening or all-morning schedule. Acknowledge the goal, explain who could be affected, and connect an alternative with its benefit.'),
  lesson('b1-11-03', 'Comparing two good options', 'Explain trade-offs by weighing two options against the same criteria.', [
    ['Di satu sisi, aula dekat stasiun lebih mudah dijangkau peserta.', 'On one hand, the hall near the station is easier for participants to reach.'],
    ['Di sisi lain, sewanya lebih tinggi, dan kita harus memesan lebih awal.', 'On the other hand, the rent is higher and we have to book earlier.'],
    ['Aula sekolah lebih murah, tetapi jaraknya agak jauh dari angkutan umum.', 'The school hall is cheaper, but it is rather far from public transport.'],
    ['Kalau akses menjadi pertimbangan utama, saya cenderung memilih aula dekat stasiun.', 'If access is the main consideration, I’m inclined to choose the hall near the station.'],
    ['Masuk akal. Kita cek selisih biayanya sebelum membuat keputusan akhir.', 'That makes sense. Let’s check the difference in cost before making the final decision.'],
  ], [
    ['Balance two sides explicitly', 'Di satu sisi and di sisi lain are paired signposts for different considerations. Compare the same criteria, here access and cost.'],
    ['Express a provisional preference', 'Cenderung memilih is less final than memilih without qualification. Kalau X menjadi pertimbangan utama ties the preference to a criterion.'],
  ], [['Aula','Hall'],['Dijangkau','To be reached'],['Pertimbangan utama','Main consideration'],['Cenderung','To be inclined'],['Selisih biaya','Difference in cost']],
  [['What is the station hall’s advantage?','It is easier for participants to reach.','It is cheaper to rent.','It needs no advance booking.'],['What is the school hall’s disadvantage?','It is farther from public transport.','It costs more than the station hall.','Its exact price is already known to be identical.'],['Which phrase makes a choice provisional?','Saya cenderung memilih …','Keputusan ini sudah final.','Saya pasti memilih …'],['What evidence do they still need?','The difference in cost.','The event’s original title.','The station’s train numbers.']],
  'Compare two venues on two shared criteria. Use both sides of the comparison, state a provisional preference, and say what information could change your choice.'),
  lesson('b1-11-04', 'Half the room for each need', 'Propose a compromise, state its boundary, and confirm remaining reservations.', [
    ['Sebagian anggota ingin ruang yang tenang, sementara yang lain perlu berdiskusi.', 'Some members want a quiet space, whereas others need to discuss things.'],
    ['Bagaimana kalau kita sisakan bagian belakang untuk membaca dan memakai bagian depan untuk diskusi?', 'How about reserving the back for reading and using the front for discussion?'],
    ['Saya bisa menerima usul itu, asalkan suara dari depan tidak mengganggu pembaca.', 'I can accept that proposal provided the sound from the front doesn’t disturb readers.'],
    ['Baik. Kalau masih terdengar dari belakang, kita batasi diskusi pada jam tertentu.', 'All right. If it can still be heard at the back, we’ll limit discussions to certain hours.'],
    ['Jadi pembagian ruang dicoba dulu, dan aturan jam ditinjau kalau masih ada keluhan.', 'So we’ll try dividing the room first, and review time rules if there are still complaints.'],
  ], [
    ['Represent both needs', 'Sementara pairs different groups or needs. Sisakan X untuk Y reserves a portion for one purpose.'],
    ['Conditional agreement and fallback', 'Saya bisa menerima … asalkan … states conditional acceptance. Kalau … kita … sets the fallback if the condition is not met.'],
  ], [['Sisakan','Leave / reserve a portion'],['Mengganggu','To disturb'],['Batasi','Limit'],['Ditinjau','To be reviewed'],['Keluhan','Complaint']],
  [['Which arrangement is being tried?','Reading in the back and discussion in the front.','Discussion in the back and no reading.','Alternating every chair between both activities.'],['What is the condition for accepting it?','Talk from the front should not disturb readers.','Participants must leave by noon.','Only one member may enter the room.'],['What is the fallback?','Limit discussions to certain hours.','Cancel all reading sessions.','Move the quiet area permanently without checking.'],['Which expression introduces a condition for acceptance?','Asalkan','Sementara','Jadi']],
  'Negotiate a compromise for two groups sharing a room. State both needs, propose a trial, give one condition for accepting it, and agree on a fallback.'),
  // Unit 12 — B1 Review
  lesson('b1-12-01', 'Retelling the trip', 'Combine a time sequence, attributed information, and a personal reaction.', [
    ['Waktu kami tiba di rumah singgah, hujan sedang turun deras dan pintunya masih terkunci.', 'When we reached the guesthouse, it was raining heavily and the door was still locked.'],
    ['Kalian kira tempatnya sudah tutup?', 'Did you think the place had already closed?'],
    ['Iya. Ternyata menurut penjaga, kuncinya belum dibawa kembali oleh tamu sebelumnya.', 'Yes. It turned out, according to the caretaker, that the previous guest hadn’t brought the key back yet.'],
    ['Lalu kalian menunggu di luar selama hujan?', 'So you waited outside in the rain?'],
    ['Tidak lama. Penjaga mengajak kami berteduh. Bagiku, sambutannya membuat awal perjalanan itu tetap menyenangkan.', 'Not for long. The caretaker invited us to shelter. To me, that welcome made the start of the trip pleasant after all.'],
  ], [
    ['Track different perspectives', 'Waktu … sedang … establishes the setting. Kami kira reports an assumption, and menurut penjaga marks where the correction came from.'],
    ['Close with a reaction', 'Bagiku marks the narrator’s evaluation. Tetap connects the positive outcome to the earlier setback.'],
  ], [['Rumah singgah','Guesthouse / temporary lodging'],['Deras','Heavy / strong (rain or flow)'],['Terkunci','Locked'],['Sebelumnya','Previous / before'],['Sambutan','Welcome / reception']],
  [['What was happening on arrival?','It was raining and the door was locked.','The guests had already collected the key.','The rain had ended and the door was open.'],['According to the caretaker, why was the key unavailable?','A previous guest had not brought it back.','The guesthouse had permanently closed.','The current travellers had lost it.'],['What helped change the narrator’s reaction?','The caretaker offered shelter.','The previous guest cancelled a booking.','The travellers immediately went elsewhere.'],['Which expression labels a personal evaluation?','Bagiku','Menurut penjaga','Waktu kami tiba']],
  'Tell a ninety-second story about an arrival that went differently than expected. Set the scene, report someone else’s explanation, order the events and close with your own reaction.'),
  lesson('b1-12-02', 'Fixing a booking mix-up', 'Resolve an unexpected service problem and confirm the revised written arrangement.', [
    ['Permisi, di bukti pemesanan tertulis dua kursi, tetapi yang tercatat di loket hanya satu.', 'Excuse me, my booking confirmation shows two seats, but only one is on record at the counter.'],
    ['Boleh saya lihat nomor pesanannya? Saya akan mencocokkan catatannya.', 'May I see the booking number? I’ll check it against our records.'],
    ['Ini nomornya. Kalau kursi kedua tidak tersedia, apakah kami bisa dipindahkan ke jadwal berikutnya?', 'Here is the number. If the second seat isn’t available, can we be moved to the next departure?'],
    ['Bisa. Jadwal berikutnya berangkat satu jam lagi, dan ada dua kursi bersebelahan.', 'Yes. The next departure is in one hour, and there are two seats together.'],
    ['Baik, kami ambil jadwal itu. Mohon kirim bukti pemesanan yang baru agar saya bisa memeriksa kedua kursinya.', 'All right, we’ll take that departure. Please send the revised confirmation so I can check both seats.'],
  ], [
    ['Show the mismatch precisely', 'Tertulis gives what the written proof says. Yang tercatat di loket brings in the second record and contrasts it with tetapi.'],
    ['Ask for a conditional remedy', 'Kalau … apakah kami bisa dipindahkan …? links the desired remedy to an identified problem. Mohon kirim is a polite request for a written confirmation.'],
  ], [['Bukti pemesanan','Booking confirmation'],['Loket','Ticket counter'],['Mencocokkan','To compare for a match'],['Jadwal berikutnya','Next scheduled departure'],['Bersebelahan','Side by side']],
  [['What inconsistency needs to be resolved?','Two seats appear on the confirmation but only one at the counter.','One seat appears on the confirmation but two at the counter.','Two confirmations show the same pair of seats.'],['What document detail is used first to investigate?','The booking number.','The name of the next stop.','The cost of the earlier departure.'],['What does the next departure offer?','Two seats together in one hour.','Two seats together tomorrow morning.','One seat immediately.'],['What should the revised proof let the customer check?','Both seats.','Only the spelling of the staff member’s name.','The age of the vehicle.']],
  'Role-play a booking correction. Show the mismatch, request a remedy with a fallback, accept or decline the revised details, and ask for written confirmation.'),
  lesson('b1-12-03', 'A notice for people who missed it', 'Relay a notice with its new information, source, and remaining uncertainty.', [
    ['Menurut pengumuman pengelola, pintu utama gedung akan ditutup besok karena ada perbaikan tangga.', 'According to management’s notice, the main entrance will close tomorrow because the stairs are being repaired.'],
    ['Orang di grup bilang semua kegiatan dibatalkan. Apakah itu sudah dipastikan?', 'People in the group say all activities are cancelled. Has that been confirmed?'],
    ['Belum ada pengumuman tentang pembatalan. Yang disebutkan hanya bahwa pengunjung harus masuk lewat pintu samping.', 'There has been no announcement about cancellations. The notice only says visitors must use the side entrance.'],
    ['Kita perlu memberi tahu peserta tentang pintu samping, sambil menunggu kabar soal jadwal kegiatan.', 'We should tell participants about the side entrance while we wait for news about the activity schedule.'],
    ['Aku akan kirim ringkasannya dengan tautan pengumuman, supaya mereka bisa membaca sumbernya juga.', 'I’ll send the summary with a link to the notice so they can read the source too.'],
  ], [
    ['Distinguish notice and rumour', 'Menurut pengumuman and orang di grup bilang identify different sources. Belum ada pengumuman about a change leaves its status open.'],
    ['Give a practical next action', 'Yang disebutkan hanya narrows the confirmed scope. Sambil menunggu lets you relay confirmed guidance while another detail is pending.'],
  ], [['Pengelola','Management / operator'],['Pintu utama','Main entrance'],['Pembatalan','Cancellation'],['Pengunjung','Visitor'],['Sambil menunggu','While waiting']],
  [['What is confirmed by management?','The main entrance will close for repairs.','Every activity will be cancelled.','The side entrance will close first.'],['What should visitors do?','Use the side entrance.','Wait at the main entrance until all activities are cancelled.','Go home because the whole building is closed.'],['What information remains uncertain?','Whether the activity schedule will change.','Which entrance has stairs under repair.','Whether there is an official notice.'],['What will accompany the summary?','A link to the official notice.','Only the circulating cancellation message.','A list of unrelated building managers.']],
  'Write a five-sentence English-to-Indonesian mediation message for a friend who missed a fictional venue notice. Give the confirmed change and source, a next action, and one uncertainty.'),
  lesson('b1-12-04', 'Putting a community decision in writing', 'Defend a practical decision, recognise a concern, and record a fallback.', [
    ['Kita sepakat mencoba kegiatan di taman karena tempatnya terbuka untuk lebih banyak warga.', 'We agreed to try holding the activity in the park because the space is accessible to more residents.'],
    ['Saya setuju dengan tujuannya. Namun, kalau hujan deras, peserta perlu tempat berteduh.', 'I agree with the goal. However, if it rains heavily, participants need shelter.'],
    ['Bagaimana kalau paviliun menjadi tempat cadangan, asalkan kapasitasnya mencukupi?', 'How about using the pavilion as a backup, provided it has enough capacity?'],
    ['Saya akan mengecek kapasitasnya hari ini. Kalau kurang, kita bagi kegiatan menjadi dua sesi.', 'I’ll check its capacity today. If it’s too small, we’ll split the activity into two sessions.'],
    ['Baik, saya tulis alasan memilih taman, syarat cadangannya, dan siapa yang akan memberi kabar.', 'All right, I’ll write down why we chose the park, the condition for the backup, and who will send the update.'],
  ], [
    ['Sustain an opinion', 'Karena links the decision to a reason. Setuju dengan tujuannya acknowledges the shared aim before namun introduces a concern.'],
    ['Capture a conditional commitment', 'Asalkan makes the backup conditional. A useful written decision names who checks the condition, when, and what happens if it is not met.'],
  ], [['Tempat berteduh','Shelter'],['Paviliun','Pavilion'],['Kapasitas','Capacity'],['Mencukupi','To be sufficient'],['Sesi','Session']],
  [['Why is the park the first choice?','More residents can access it.','It is the only covered space.','It fits exactly two sessions.'],['What is the condition for using the pavilion?','It must have sufficient capacity.','The park must be permanently closed.','All participants must arrive in one session.'],['What will they do if capacity is too low?','Split the activity into two sessions.','Cancel without contacting participants.','Use the pavilion for all participants at once.'],['Which items belong in the agreed follow-up?','The reason, the backup condition, and the person who will update others.','Only the name of the park.','Only a complaint about the weather.']],
  'Write a one-hundred-word decision note for a community event. Give a reason, acknowledge an objection, state a conditional compromise and name the person responsible for communicating the final plan.'),
];
