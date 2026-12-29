// Written by tools/website-data.js. Do not change it by hand.
const APK_SIZE = 72838324;
const RELEASES = [
 {
  "version": "1.9.1",
  "date": "2026-12-29",
  "notes": [
   "Dadu tidak lagi mendarat di luar papan saat kamera masih berputar ke sisi lain."
  ]
 },
 {
  "version": "1.9",
  "date": "2026-12-29",
  "notes": [
   "Adegan sendiri untuk ke-30 skill: ombak Flood, badai Blizzard, bangunan runtuh karena Earthquake, sayap Angel Wings, dan lainnya.",
   "Kamera ikut saat skill dipakai: ke pemakainya, ke sasarannya, dan ke pemain yang menangkis. Geser layar kalau ingin melihat sendiri.",
   "Seluruh papan terlihat saat Anda memilih petak sasaran.",
   "Kamera Papan dan Ikuti sekarang lurus, jadi nama dan harga petak di sisi pemain lebih mudah dibaca.",
   "Bendera pemilik lebih kecil dan tidak lagi menutupi harga petak."
  ]
 },
 {
  "version": "1.8",
  "date": "2026-12-29",
  "notes": [
   "Room Casual dan Ranked: main bersama teman dan tetap dapat XP atau RP. Kursi kosong diisi pemain dari antrean.",
   "Penonton di room Private: sampai 4 teman bisa menonton, termasuk host. Kartu rahasia pemain tetap tersembunyi.",
   "Kotak chat di halaman room: pesan terbaru selalu terlihat, ketuk untuk menulis.",
   "Pilihan di halaman room diringkas supaya muat dalam satu layar."
  ]
 },
 {
  "version": "1.7",
  "date": "2026-12-29",
  "notes": [
   "Voice di semua mode online: private room, Casual, dan Ranked. Mikrofon tetap mati sampai Anda menyalakannya.",
   "Tanda mikrofon di panel pemain: abu-abu berarti menyala, hijau berarti sedang bicara, headphone berarti hanya mendengar.",
   "Voice tersambung lagi sendiri setelah layar HP terkunci."
  ]
 }
];
const SKILLS = [
 [
  "A01",
  "Charming Parfume",
  "Sebelum melempar: ambil 15% uang tiap lawan yang dilewati giliran ini."
 ],
 [
  "A02",
  "Slick Touch",
  "Di aset lawan setelah sewa: beli paksa seharga 2× nilainya."
 ],
 [
  "A03",
  "Magnetic Core",
  "Saat tiba di aset milik sendiri (bukan yang baru dibeli): tarik semua lawan dalam jarak 3 petak ke sini."
 ],
 [
  "A04",
  "Sniper Umbrella",
  "Batalkan Defense lawan dalam urusan dengan Anda, atau Shield Generator saat sedang dipasang."
 ],
 [
  "A05",
  "Justice For Sale",
  "Setelah 15 giliran, $600, sekali saja: penjarakan satu lawan. Semua tahanan membayar denda, separuhnya untuk Anda."
 ],
 [
  "A06",
  "Black Hole Generator",
  "Saat tiba di aset milik sendiri (bukan yang baru dibeli): pasang lubang hitam di petak lain yang memindahkan pemain ke sini."
 ],
 [
  "A07",
  "Boxing Glove",
  "Sebelum melempar: lawan yang dilewati terlempar ke aset Anda yang terdekat."
 ],
 [
  "A08",
  "Under Construction",
  "Sebelum melempar: pasang penghalang di antara dua petak."
 ],
 [
  "A09",
  "Earthquake",
  "Sebelum melempar: rusak satu aset lawan. Sewanya setengah selama 3 giliran."
 ],
 [
  "A10",
  "Flood",
  "Sebelum melempar: banjiri aset lawan sehingga satu sewa berikutnya gratis. Lebih luas bila aset Anda paling sedikit; aset Anda di sana menjadi dataran tinggi dengan sewa ×8."
 ],
 [
  "A11",
  "Blizzard",
  "Sebelum melempar: bekukan tiga petak. Pemain yang mendarat akan terpeleset."
 ],
 [
  "A12",
  "Devil's Contract",
  "Saat satu petak dengan lawan: tantang dia adu koin: uang, aset, jual paksa, atau kutukan aset. Maksimal 2 kali."
 ],
 [
  "D01",
  "Black Card",
  "Saat kena sewa: bebas 100%."
 ],
 [
  "D02",
  "Noble Ring",
  "Saat kena sewa: bayar setengah. Sewa petak itu tetap setengah selama 2 giliran."
 ],
 [
  "D03",
  "Angel Wings",
  "Batalkan satu kejadian buruk apa pun: bayaran, serangan, atau perpindahan paksa."
 ],
 [
  "D04",
  "Omikuji Kichi",
  "Saat kena sewa: ganjil bayar 1,5×, genap bebas, double bebas dan kuasai aset 3 giliran."
 ],
 [
  "D05",
  "Shield Generator",
  "Sebelum melempar: lindungi diri dari satu perpindahan paksa, atau satu aset dari satu serangan. 3 giliran."
 ],
 [
  "D06",
  "Da Vinci's Paint Brush",
  "Saat kena sewa: bebas dan kuasai aset itu 3 giliran."
 ],
 [
  "D07",
  "Witch's Broom",
  "Saat tiba di aset milik sendiri (bukan yang baru dibeli): bersihkan debuff sewa, lalu boleh berpindah ke petak mana saja."
 ],
 [
  "D08",
  "King Arthur's Sword",
  "Saat aset diserang: tangkis ke tetangga. Tangkisan ke-4 membalas satu sisi, ke-7 menghancurkannya."
 ],
 [
  "G01",
  "Broken Navigator",
  "Sebelum melempar: semua langkah giliran ini mundur. START tetap memberi hadiah."
 ],
 [
  "G02",
  "Extra Shot",
  "Akhir giliran: lempar dua dadu, pilih satu sebagai langkah tambahan."
 ],
 [
  "G03",
  "Golden Crown",
  "Otomatis: hadiah START ×2 dan hadiah uang event ×3."
 ],
 [
  "G04",
  "Old Treasure Map",
  "Otomatis saat masuk penjara: terima $1.000."
 ],
 [
  "G05",
  "Cursed Speach",
  "Ganti lemparan: pilih 2-12 langkah. Tebakan tepat berarti tanpa cooldown."
 ],
 [
  "G06",
  "Traveller Ticket",
  "Mendarat tepat di START: berjalan ke petak mana saja."
 ],
 [
  "G07",
  "Construction Helmet",
  "Di rumah sendiri atau setelah membeli: jadikan Landmark gratis."
 ],
 [
  "G08",
  "Cleptomaniac",
  "Di petak event: lempar dua dadu untuk mengambil 2, 3, atau 5 kartu. Double: sisanya boleh diberikan ke lawan."
 ],
 [
  "G09",
  "Future Sight",
  "Ganti lemparan: pilih satu dari tujuh hasil dadu."
 ],
 [
  "G10",
  "Piggy Bank",
  "Simpan uang, tumbuh 10% per giliran. Terbuka tiap 3 giliran. Hangus jika bangkrut."
 ]
];
const GROUPS = [0,1,1,0,1,"t",2,2,0,2,0,3,"b",3,3,"t",4,0,4,4,0,5,0,5,5,"t",6,"b",6,6,0,7,0,7,7,"t",8,8,0,8];
