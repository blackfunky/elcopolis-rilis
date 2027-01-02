// Written by tools/website-data.js. Do not change it by hand.
const APK_SIZE = 81061252;
const RELEASES = [
 {
  "version": "1.13",
  "date": "2027-01-02",
  "notes": [
   "Delapan karakter berpenampilan baru, di gambar dan di bidak 3D. The Backpacker sekarang perempuan, The Explorer laki-laki.",
   "Foto profil bisa diganti: unggah foto sendiri, atau pilih gambar karakter atau kartu skill. Foto sendiri terlihat oleh semua pemain.",
   "Foto yang tidak pantas bisa dilaporkan lewat profil pemainnya. Foto pemain lain juga bisa disembunyikan di Pengaturan.",
   "Petak yang dimiliki berwarna sesuai warna pemiliknya, jadi terlihat dari jauh milik siapa.",
   "Saat memilih kartu, terlihat siapa yang sedang memilih, jenis kartunya, urutannya, dan sisa waktunya. Isi kartu tetap rahasia.",
   "Setiap pindah giliran muncul tulisan giliran siapa, dan tulisan Giliran Anda! yang lebih besar.",
   "Profil mengikuti rank Anda: persentase menang, posisi akhir, cara menang, skill tersering, dan lawan tersering.",
   "Riwayat bisa disaring per mode dan dibuka di tempat. Ketuk pemain untuk profilnya, atau kartu untuk isinya.",
   "Tombol Main lagi setelah pertandingan dari room: semua kembali ke room yang sama dengan sekali ketuk.",
   "Boxing Glove, kartu event, Magnetic Core, dan Black Hole melewati aset Anda yang sedang dikuasai lawan untuk sementara.",
   "Giliran berakhir sendiri kalau sudah tidak ada yang bisa dilakukan."
  ]
 },
 {
  "version": "1.12",
  "date": "2026-12-31",
  "notes": [
   "Memilih petak sekarang lewat kartu: terlihat sewanya, sisa uang Anda, dan akibatnya. Salah ketuk tinggal tekan Pilih lain.",
   "Kartu itu muncul untuk Traveling, Black Hole, Blizzard, Earthquake, Flood, Stock Market, Shield Generator, dan pilihan petak lainnya.",
   "Menjual aset untuk membayar utang bisa dengan mengetuk papan. Kartunya menunjukkan apakah utang sudah lunas dan berapa sisa uangnya.",
   "Pembaruan game menunjukkan langkahnya: mengunduh, menyiapkan, lalu memasang.",
   "Tombol Perbarui selalu terlihat, tidak lagi tersembunyi di bawah catatan yang panjang."
  ]
 },
 {
  "version": "1.11",
  "date": "2026-12-31",
  "notes": [
   "Ajakan teman muncul sebagai pop-up di semua halaman, juga di menu utama dan di dalam room.",
   "Teman yang sudah punya room sendiri bisa diajak, dan pindah ke room Anda dengan sekali ketuk.",
   "Tombol + Teman di kursi room, untuk berteman dengan orang yang baru bergabung. Permintaan teman juga muncul sebagai pop-up.",
   "Piggy Bank bertanya sendiri lewat kartu di awal giliran: simpan, ambil, atau biarkan. Kalau dibiarkan, ditanya lagi 3 giliran kemudian.",
   "Construction Helmet langsung menjadi pilihan di kartu petak: saat mau membangun Landmark, dan tepat setelah membeli rumah.",
   "Kartu pop-up saat Anda diserang: terlihat siapa penyerangnya, apa yang terancam, dan kartu apa yang bisa menahannya.",
   "Kartu pop-up untuk Slick Touch lengkap dengan harganya, untuk Devil's Contract, dan untuk semua skill yang bisa dipakai saat mendarat.",
   "Under Construction dipasang langsung di papan: ketuk petaknya, geser kalau perlu, lalu pasang.",
   "Petak untuk Shield Generator dan aset taruhan Devil's Contract bisa dipilih dengan mengetuk papan.",
   "Magnetic Core hanya ditawarkan kalau ada lawan dalam jarak 3 petak, jadi tidak terpakai percuma.",
   "Daftar teman menunjukkan siapa yang sedang di room atau mencari lawan. Tulisan Diundang hanya muncul kalau ajakannya sampai.",
   "Petunjuk latihan pindah ke samping papan, jadi tidak menutupi petak di baris bawah."
  ]
 },
 {
  "version": "1.10",
  "date": "2026-12-30",
  "notes": [
   "Kartu petak: ketuk petak mana pun, atau saat mau membeli, untuk melihat harga rumah, harga landmark, dan sewa dengan semua pengalinya.",
   "Tagihan sewa: terlihat dari mana jumlahnya, misalnya sewa awal, Landmark ×4, dan kelompok lengkap ×2.",
   "Petunjuk di kartu beli kalau petak itu melengkapi kelompok Anda, atau kalau lawan sangat membutuhkannya.",
   "Kabar di pinggir layar saat ada yang membayar sewa kepada Anda.",
   "Ringkasan di akhir pertandingan: sewa terbesar, petak paling untung, dan siapa yang paling banyak membayar.",
   "Kamera Tetap: mengikuti pelancong tanpa berputar, untuk yang pusing dengan kamera Ikuti.",
   "Petak yang sudah dimiliki menampilkan sewanya di papan, bukan lagi harga belinya.",
   "Layar HP tidak lagi terkunci sendiri selama game terbuka, juga saat menunggu teman di room.",
   "Kalimat di ketujuh latihan ditulis ulang supaya lebih jelas: apa yang terjadi, kenapa, dan tombol mana yang diketuk.",
   "Kamera Ikuti kembali ke pemainnya dulu sebelum dadu dilempar, juga setelah skill mengenai petak yang jauh."
  ]
 }
];
const SKILLS = [
 [
  "A01",
  "Charming Parfume",
  "Sebelum melempar dadu",
  "Sepanjang giliran ini, tiap lawan yang Anda lewati kehilangan 15% uang tunainya, dan uang itu masuk ke Anda. Satu lawan hanya kena sekali.",
  "Lawannya harus dilewati, bukan disinggahi. Uang di Piggy Bank aman.",
  "2 giliran"
 ],
 [
  "A02",
  "Slick Touch",
  "Di aset lawan, setelah sewanya dibayar",
  "Beli paksa aset itu seharga dua kali nilainya. Landmark, sisa unit transportasi, dan pertumbuhan bisnis ikut pindah ke Anda.",
  "Uangnya harus sudah ada di tangan. Anda tidak boleh menjual aset untuk membiayainya.",
  "7 giliran"
 ],
 [
  "A03",
  "Magnetic Core",
  "Saat mendarat di aset yang sudah Anda miliki, kalau ada lawan di dekatnya",
  "Semua lawan dalam jarak 3 petak ke depan dan ke belakang tertarik ke petak Anda, lalu berurusan dengan sewanya.",
  "Hanya Angel Wings dan Personal Shield yang bisa menahan tarikannya.",
  "3 giliran"
 ],
 [
  "A04",
  "Sniper Umbrella",
  "Saat lawan memakai Defense terhadap Anda",
  "Defense itu langsung batal, dan jedanya tetap berjalan. Shield Generator juga bisa digagalkan saat sedang dipasang.",
  "Tidak bisa membatalkan perisai yang sudah berdiri atau mencampuri urusan dua pemain lain.",
  "5 giliran"
 ],
 [
  "A05",
  "Justice For Sale",
  "Sebelum melempar, setelah 15 giliran Anda",
  "Bayar $600 untuk memenjarakan satu lawan. Sejak itu tiap tahanan membayar denda 20% uang tunainya, dan separuhnya untuk Anda.",
  "Masa tahanan memanjang jadi paling lama 6 giliran. Anda juga kena denda kalau masuk penjara.",
  "Sekali tiap pertandingan"
 ],
 [
  "A06",
  "Black Hole Generator",
  "Saat mendarat di aset yang sudah Anda miliki",
  "White Hole terbuka di petak Anda, dan Black Hole di petak pilihan Anda. Siapa pun yang mendarat tepat di Black Hole langsung pindah ke petak Anda.",
  "Paling banyak 2 pasang sekaligus, masing-masing sekali pakai. Anda sendiri juga bisa tersedot.",
  "3 giliran"
 ],
 [
  "A07",
  "Boxing Glove",
  "Sebelum melempar dadu",
  "Sepanjang giliran ini, lawan yang Anda lewati terlempar ke aset Anda yang terdekat, lalu berurusan dengan sewanya. Satu lawan hanya kena sekali.",
  "Butuh minimal satu aset milik sendiri sebagai tujuan.",
  "4 giliran"
 ],
 [
  "A08",
  "Under Construction",
  "Sebelum melempar dadu",
  "Pasang pagar di antara dua petak. Pemain berikutnya yang berjalan ke sana berhenti tepat sebelum pagar, dan petak itulah yang berlaku.",
  "Pagar hilang setelah ditabrak. Anda sendiri juga ikut terhenti.",
  "5 giliran"
 ],
 [
  "A09",
  "Earthquake",
  "Sebelum melempar dadu",
  "Rusak satu aset lawan: Landmark turun jadi rumah, rumah lepas dari pemiliknya, dan transportasi kehilangan 1 unit. Sewa petaknya tinggal setengah selama 3 giliran Anda.",
  "Pemiliknya menerima ganti rugi 25% dari bank.",
  "5 giliran"
 ],
 [
  "A10",
  "Flood",
  "Sebelum melempar dadu",
  "Banjiri aset lawan, sehingga pendaratan berikutnya di sana bebas sewa. Kalau aset Anda paling sedikit, banjirnya melebar ke satu negara, dan sejak giliran ke-20 ke satu sisi papan.",
  "Aset Anda di daerah banjir jadi dataran tinggi dengan sewa ×8 selama 5 giliran.",
  "7 giliran"
 ],
 [
  "A11",
  "Blizzard",
  "Sebelum melempar dadu",
  "Bekukan tiga petak mana saja selama 3 giliran Anda. Pemain yang mendarat di atasnya terpeleset ke petak berikutnya.",
  "Tiap petak beku hanya bekerja sekali. Melewatinya saja tidak apa-apa.",
  "6 giliran"
 ],
 [
  "A12",
  "Devil's Contract",
  "Saat satu petak dengan lawan",
  "Tantang lawan itu adu koin. Yang lebih dulu menang 3 kali jadi pemenang. Taruhannya pilihan Anda: uang, aset, jual paksa, atau kutukan aset.",
  "Lawan tidak bisa menolak, kecuali dengan Angel Wings.",
  "15 giliran, paling banyak 2 kali"
 ],
 [
  "D01",
  "Black Card",
  "Saat harus membayar sewa",
  "Sewa di pendaratan ini bebas 100%, baik di properti, transportasi, maupun bisnis.",
  "Tidak berlaku untuk pajak, penjara, atau uang yang dicuri.",
  "4 giliran"
 ],
 [
  "D02",
  "Noble Ring",
  "Saat harus membayar sewa",
  "Bayar setengahnya saja. Setelah itu sewa petak tersebut tetap setengah selama 2 giliran Anda, untuk siapa pun yang singgah.",
  "Potongannya tetap ada walaupun petak itu berganti pemilik.",
  "2 giliran"
 ],
 [
  "D03",
  "Angel Wings",
  "Saat sesuatu yang buruk akan menimpa Anda",
  "Batalkan satu kejadian apa pun: bayaran, serangan ke aset, atau perpindahan paksa, termasuk yang tidak bisa ditahan Defense lain.",
  "Tidak menghapus efek yang sudah telanjur terpasang.",
  "5 giliran"
 ],
 [
  "D04",
  "Omikuji Kichi",
  "Saat harus membayar sewa",
  "Lempar dua dadu. Ganjil: bayar 1,5 kali sewa. Genap: bebas sewa. Dadu kembar: bebas sewa, dan aset itu Anda kuasai 3 giliran.",
  "Peluangnya kira-kira 50% ganjil, 33% genap, dan 17% kembar.",
  "4 giliran"
 ],
 [
  "D05",
  "Shield Generator",
  "Sebelum melempar dadu",
  "Pilih satu: lindungi diri dari satu perpindahan paksa, atau lindungi satu aset Anda dari satu serangan. Berlaku 3 giliran Anda.",
  "Perisai pecah setelah menahan sekali. Personal Shield bisa menahan Magnetic Core dan Boxing Glove.",
  "5 giliran"
 ],
 [
  "D06",
  "Da Vinci's Paint Brush",
  "Saat harus membayar sewa",
  "Bebas sewa, dan aset itu langsung Anda kuasai selama 3 giliran tanpa melempar dadu. Sewanya masuk ke Anda.",
  "Aset yang dikuasai sementara tidak dihitung untuk menang, dan tidak bisa Anda bangun atau jual.",
  "6 giliran"
 ],
 [
  "D07",
  "Witch's Broom",
  "Saat mendarat di aset yang sudah Anda miliki",
  "Bersihkan Flood, potongan Noble Ring, dan potongan sewa Earthquake dari petak itu. Setelah itu Anda boleh terbang ke petak mana saja.",
  "Boleh dipakai walaupun tidak ada yang perlu dibersihkan.",
  "5 giliran"
 ],
 [
  "D08",
  "King Arthur's Sword",
  "Saat aset Anda diserang",
  "Tangkis serangannya dan pantulkan ke petak sebelah: dadu ganjil ke petak berikutnya, genap ke petak sebelumnya. Pedang ini makin kuat tiap kali menangkis.",
  "Tangkisan ke-4 membalas aset penyerang di sisi papan itu. Tangkisan ke-7 menghancurkannya.",
  "4 giliran"
 ],
 [
  "G01",
  "Broken Navigator",
  "Sebelum melempar dadu",
  "Semua langkah Anda di giliran ini mundur, termasuk langkah dari dadu kembar dan Extra Shot.",
  "Melewati START sambil mundur tetap memberi hadiah.",
  "2 giliran"
 ],
 [
  "G02",
  "Extra Shot",
  "Di akhir giliran",
  "Lempar dua dadu, lalu pilih salah satu angkanya sebagai langkah tambahan.",
  "Dadu kembar di sini tidak memberi lemparan lagi.",
  "2 giliran"
 ],
 [
  "G03",
  "Golden Crown",
  "Otomatis sejak awal",
  "Hadiah uang dari START jadi dua kali lipat, dan hadiah uang dari kartu Kesempatan dan Dana Umum jadi tiga kali lipat.",
  "Tidak menggandakan kartu skill yang diberikan START.",
  "Selalu aktif"
 ],
 [
  "G04",
  "Old Treasure Map",
  "Otomatis saat Anda masuk penjara",
  "Bank memberi Anda $1.000, apa pun alasan Anda dipenjara.",
  "Hadiah ini tidak dilipatgandakan oleh Golden Crown.",
  "3 giliran"
 ],
 [
  "G05",
  "Cursed Speach",
  "Menggantikan lemparan dadu",
  "Sebut angka 2 sampai 12 dan berjalan sejauh itu. Setelah itu dua dadu dilempar. Kalau jumlahnya sama dengan sebutan Anda, kartu ini langsung siap lagi.",
  "Angka 7 paling sering keluar dari dua dadu.",
  "7 giliran kalau meleset"
 ],
 [
  "G06",
  "Traveller Ticket",
  "Saat mendarat tepat di START",
  "Pilih petak mana saja, lalu berjalan ke sana.",
  "Ini tetap berjalan, bukan pindah langsung, jadi pagar Under Construction bisa menghentikan Anda.",
  "2 giliran"
 ],
 [
  "G07",
  "Construction Helmet",
  "Di rumah sendiri, atau tepat setelah membelinya",
  "Rumah itu langsung berubah jadi Landmark, gratis.",
  "Hanya untuk rumah, bukan transportasi atau bisnis.",
  "4 giliran"
 ],
 [
  "G08",
  "Cleptomaniac",
  "Di petak Kesempatan atau Dana Umum",
  "Lempar dua dadu untuk mengambil lebih banyak kartu. Genap: 2 kartu. Ganjil: ambil 3, pilih 2. Kembar: ambil 5, pilih 3.",
  "Dari dadu kembar, dua kartu sisanya boleh Anda berikan ke lawan.",
  "3 giliran"
 ],
 [
  "G09",
  "Future Sight",
  "Menggantikan lemparan dadu",
  "Lihat tujuh hasil lemparan sekaligus, lalu pilih satu sebagai lemparan Anda.",
  "Saat dipenjara, pilih dadu kembar untuk langsung bebas.",
  "5 giliran"
 ],
 [
  "G10",
  "Piggy Bank",
  "Sebelum melempar dadu",
  "Simpan uang di celengan yang tumbuh 10% tiap giliran Anda. Tiap 3 giliran Anda ditanya: simpan, ambil, atau biarkan.",
  "Aman dari Charming Parfume, denda penjara, dan Devil's Contract, tetapi hangus kalau Anda bangkrut.",
  "Terbuka tiap 3 giliran"
 ]
];
const TILES = [
 [
  "START",
  0,
  "Titik awal. Lewati untuk menerima hadiah."
 ],
 [
  "Piramida Giza",
  1,
  "Rumah $75, Landmark $250, sewa dasar $85."
 ],
 [
  "Mesir",
  1,
  "Rumah $95, Landmark $300, sewa dasar $105."
 ],
 [
  "Pajak",
  0,
  "Bayar pajak $400."
 ],
 [
  "Festival Matahari Abu Simbel",
  1,
  "Rumah $50, Landmark $200, sewa dasar $55."
 ],
 [
  "Bandara Kairo",
  "t",
  "Kuasai unitnya dan pungut sewa."
 ],
 [
  "Festival Budaya Dieng",
  2,
  "Rumah $115, Landmark $350, sewa dasar $125."
 ],
 [
  "Raja Ampat",
  2,
  "Rumah $140, Landmark $400, sewa dasar $155."
 ],
 [
  "Kartu Kesempatan",
  0,
  "Ambil satu kartu Kesempatan."
 ],
 [
  "Indonesia",
  2,
  "Rumah $165, Landmark $450, sewa dasar $180."
 ],
 [
  "Stock Market",
  0,
  "Bayar $50 untuk melipatgandakan sewa satu properti Anda."
 ],
 [
  "Australia",
  3,
  "Rumah $230, Landmark $600, sewa dasar $255."
 ],
 [
  "Kantor Imigrasi",
  "b",
  "Tumbuh setiap kali dikunjungi."
 ],
 [
  "Vivid Sydney",
  3,
  "Rumah $185, Landmark $500, sewa dasar $205."
 ],
 [
  "Great Barrier Reef",
  3,
  "Rumah $210, Landmark $550, sewa dasar $230."
 ],
 [
  "Pelabuhan Sydney",
  "t",
  "Kuasai unitnya dan pungut sewa."
 ],
 [
  "Día de Muertos",
  4,
  "Rumah $255, Landmark $650, sewa dasar $280."
 ],
 [
  "Dana Umum",
  0,
  "Ambil satu kartu Dana Umum."
 ],
 [
  "Meksiko",
  4,
  "Rumah $300, Landmark $750, sewa dasar $330."
 ],
 [
  "Chichén Itzá",
  4,
  "Rumah $275, Landmark $700, sewa dasar $305."
 ],
 [
  "Traveling",
  0,
  "Pilih petak tujuan mana saja, gratis."
 ],
 [
  "Christ the Redeemer",
  5,
  "Rumah $345, Landmark $875, sewa dasar $380."
 ],
 [
  "Kartu Kesempatan",
  0,
  "Ambil satu kartu Kesempatan."
 ],
 [
  "Karnaval Rio",
  5,
  "Rumah $320, Landmark $800, sewa dasar $350."
 ],
 [
  "Brasil",
  5,
  "Rumah $365, Landmark $950, sewa dasar $400."
 ],
 [
  "Terminal Novo Rio",
  "t",
  "Kuasai unitnya dan pungut sewa."
 ],
 [
  "Karnaval Venesia",
  6,
  "Rumah $390, Landmark $1.000, sewa dasar $430."
 ],
 [
  "Kantor Bea Cukai",
  "b",
  "Tumbuh setiap kali dikunjungi."
 ],
 [
  "Colosseum",
  6,
  "Rumah $410, Landmark $1.075, sewa dasar $450."
 ],
 [
  "Italia",
  6,
  "Rumah $435, Landmark $1.150, sewa dasar $480."
 ],
 [
  "Penjara",
  0,
  "Anda ditahan paling lama 3 giliran, atau sampai dadunya kembar."
 ],
 [
  "India",
  7,
  "Rumah $500, Landmark $1.400, sewa dasar $550."
 ],
 [
  "Dana Umum",
  0,
  "Ambil satu kartu Dana Umum."
 ],
 [
  "Hawa Mahal",
  7,
  "Rumah $480, Landmark $1.300, sewa dasar $530."
 ],
 [
  "Festival Holi",
  7,
  "Rumah $455, Landmark $1.200, sewa dasar $500."
 ],
 [
  "Stasiun Tokyo",
  "t",
  "Kuasai unitnya dan pungut sewa."
 ],
 [
  "Kastil Osaka",
  8,
  "Rumah $545, Landmark $1.550, sewa dasar $600."
 ],
 [
  "Nebuta Matsuri",
  8,
  "Rumah $525, Landmark $1.450, sewa dasar $580."
 ],
 [
  "Pajak",
  0,
  "Bayar pajak $400."
 ],
 [
  "Jepang",
  8,
  "Rumah $590, Landmark $1.700, sewa dasar $650."
 ]
];
