import heroKingMassageImg from '../assets/images/hero_king_massage_1798029203544.jpg';
import serviceTraditionalImg from '../assets/images/service_traditional_massage_1798029204945.jpg';
import articleHotelImg from '../assets/images/article_jakarta_relaxation_1798029205648.jpg';
import therapist1Img from '../assets/images/therapist_portrait_1_1798029204999.jpg';
import therapist2Img from '../assets/images/therapist_portrait_2_1798029205739.jpg';
import therapist3Img from '../assets/images/therapist_portrait_3_1798029206277.jpg';
import type {
  ArticleItem,
  RegionInfo,
  TherapistItem,
} from '../utils/massage';

export const HERO_IMAGE = heroKingMassageImg;
export const SERVICE_IMAGE = serviceTraditionalImg;
export const ARTICLE_HOTEL_IMAGE = articleHotelImg;

export interface ServicePackage {
  id: string;
  number: string;
  name: string;
  duration: string;
  price: number;
  summary: string;
  highlights: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const REGIONS: RegionInfo[] = [
  {
    slug: 'jakarta-pusat',
    name: 'Jakarta Pusat',
    subdomain: 'jakartapusat.massage.my.id',
    eta: '25 – 35 menit',
    highlight: 'Pusat operasional utama King Massage dengan kesiagaan terapis tercepat 24 jam.',
    districts: [
      'Menteng',
      'Tanah Abang',
      'Gambir',
      'Senen',
      'Kemayoran',
      'Cempaka Putih',
      'Johar Baru',
      'Sawah Besar',
    ],
    landmarks: 'Kawasan Thamrin, Sudirman, Bundaran HI, Cikini, Gondangdia, dan JIExpo Kemayoran.',
    seoDescription:
      'Layanan massage panggilan Jakarta Pusat 24 jam gratis transportasi dari subdomain resmi massage.my.id. Bebas pilih foto terapis untuk hotel, apartemen, dan rumah.',
  },
  {
    slug: 'jakarta-selatan',
    name: 'Jakarta Selatan',
    subdomain: 'jakartaselatan.massage.my.id',
    eta: '30 – 45 menit',
    highlight: 'Pilihan utama tamu eksekutif dan penghuni apartemen di koridor bisnis selatan Jakarta.',
    districts: [
      'Kebayoran Baru',
      'Setiabudi',
      'Mampang Prapatan',
      'Tebet',
      'Cilandak',
      'Pancoran',
      'Pasar Minggu',
      'Kebayoran Lama',
    ],
    landmarks: 'SCBD, Senopati, Kuningan, Mega Kuningan, Kemang, Pondok Indah, dan Blok M.',
    seoDescription:
      'Pijat panggilan Jakarta Selatan 24 jam tanpa biaya transportasi. Terapis profesional siap menuju hotel dan hunian di SCBD, Kemang, Kuningan, dan Senopati.',
  },
  {
    slug: 'jakarta-timur',
    name: 'Jakarta Timur',
    subdomain: 'jakartatimur.massage.my.id',
    eta: '35 – 50 menit',
    highlight: 'Menjangkau area hunian keluarga, perkantoran, dan jalur transit timur secara tepat waktu.',
    districts: [
      'Matraman',
      'Pulo Gadung',
      'Jatinegara',
      'Duren Sawit',
      'Kramat Jati',
      'Makasar',
      'Cakung',
      'Cipayung',
    ],
    landmarks: 'Rawamangun, Cawang, Kalimalang, Pramuka, Halim Perdanakusuma, dan Cipinang.',
    seoDescription:
      'Layanan King Massage Jakarta Timur buka 24 jam gratis ongkos transportasi. Bebas pilih foto terapis untuk pijat tradisional, refleksi, dan aromatherapy.',
  },
  {
    slug: 'jakarta-barat',
    name: 'Jakarta Barat',
    subdomain: 'jakartabarat.massage.my.id',
    eta: '30 – 45 menit',
    highlight: 'Respon cepat bagi tamu hotel bisnis, kawasan kuliner, dan residensi barat Jakarta.',
    districts: [
      'Grogol Petamburan',
      'Kebon Jeruk',
      'Palmerah',
      'Taman Sari',
      'Tambora',
      'Kembangan',
      'Cengkareng',
      'Kalideres',
    ],
    landmarks: 'Puri Indah, Tanjung Duren, Tomang, Slipi, Glodok, dan kawasan Bandara akses tol.',
    seoDescription:
      'Pijat panggilan Jakarta Barat 24 jam gratis transportasi dari jaringan massage.my.id. Tersedia katalog foto terapis terbaru via WhatsApp 088297799597.',
  },
  {
    slug: 'jakarta-utara',
    name: 'Jakarta Utara',
    subdomain: 'jakartautara.massage.my.id',
    eta: '35 – 50 menit',
    highlight: 'Melayani residensi tepi pantai, hotel berbintang, dan kawasan komersial utara Jakarta.',
    districts: [
      'Kelapa Gading',
      'Sunter',
      'Penjaringan',
      'Pademangan',
      'Tanjung Priok',
      'Koja',
      'Cilincing',
    ],
    landmarks: 'Pantai Indah Kapuk (PIK), Pluit, Ancol, Mangga Dua, dan Boulevard Kelapa Gading.',
    seoDescription:
      'King Massage Jakarta Utara 24 jam tanpa biaya transportasi tambahan. Siap panggilan ke Kelapa Gading, Sunter, Pluit, PIK, dan Ancol.',
  },
];

export const SERVICES: ServicePackage[] = [
  {
    id: 'traditional-full-body',
    number: '01.',
    name: 'Traditional Full Body Massage',
    duration: '90 Menit',
    price: 250000,
    summary:
      'Pijatan tradisional khas Nusantara dengan teknik tekanan terukur untuk meredakan pegal otot, melancarkan peredaran darah, dan mengembalikan kualitas tidur.',
    highlights: [
      'Minyak pijat hangat pilihan (herbal / netral)',
      'Gratis transportasi seluruh zona Jakarta',
      'Tersedia opsi perpanjangan 120 menit',
    ],
  },
  {
    id: 'relaxation-reflexology',
    number: '02.',
    name: 'Pijat Relaksasi & Reflexology',
    duration: '90 Menit',
    price: 280000,
    summary:
      'Kombinasi pijat punggung dan bahu dengan fokus titik refleksi telapak kaki untuk mengatasi kelelahan setelah mobilitas tinggi di pusat kota.',
    highlights: [
      'Fokus leher, bahu, punggung bawah, dan kaki',
      'Tekanan dapat disesuaikan (lembut – sedang)',
      'Gratis transportasi 24 jam',
    ],
  },
  {
    id: 'deep-tissue-totok',
    number: '03.',
    name: 'Deep Tissue & Totok Wajah',
    duration: '120 Menit',
    price: 380000,
    summary:
      'Perawatan intensif bagi pekerja kantoran yang mengalami ketegangan bahu kronis, dipadukan totok wajah untuk menyegarkan area pelipis dan kepala.',
    highlights: [
      'Mengurai simpul otot tegang secara bertahap',
      'Totok wajah & pijat kepala anti-stres',
      'Gratis transportasi dan handuk higienis',
    ],
  },
  {
    id: 'aromatherapy-lulur',
    number: '04.',
    name: 'Aromatherapy Spa & Lulur',
    duration: '120 Menit',
    price: 420000,
    summary:
      'Paket relaksasi menyeluruh dengan essential oil botani lembut serta lulur tradisional untuk membersihkan kulit dan memberikan sensasi spa hotel di rumah.',
    highlights: [
      'Pilihan aroma lavender, serai, atau cendana',
      'Lulur lembut tanpa iritasi kulit',
      'Gratis transportasi siang maupun malam',
    ],
  },
];

export const THERAPISTS: TherapistItem[] = [
  {
    id: 'nadia-sari',
    name: 'Nadia Sari',
    experienceYears: 6,
    specialty: 'Traditional Massage & Aromatherapy',
    regions: ['jakarta-pusat', 'jakarta-selatan', 'jakarta-timur'],
    schedule: 'Bertugas 24 Jam (Shift Fleksibel)',
    photo: therapist1Img,
    alt: 'Potret profesional terapis King Massage Jakarta Nadia Sari mengenakan seragam linen hijau sage',
    bio: 'Berpengalaman melayani tamu hotel di Menteng, Thamrin, dan SCBD dengan teknik tekanan halus hingga sedang yang konsisten.',
  },
  {
    id: 'rina-pratiwi',
    name: 'Rina Pratiwi',
    experienceYears: 5,
    specialty: 'Pijat Relaksasi & Reflexology',
    regions: ['jakarta-pusat', 'jakarta-barat', 'jakarta-utara'],
    schedule: 'Bertugas 24 Jam (Shift Fleksibel)',
    photo: therapist2Img,
    alt: 'Potret profesional terapis King Massage Jakarta Rina Pratiwi memegang handuk katun putih bersih',
    bio: 'Dikenal teliti pada titik refleksi kaki, bahu, dan leher. Sering melayani panggilan apartemen di Kemayoran, Grogol, dan Kelapa Gading.',
  },
  {
    id: 'wulan-kartika',
    name: 'Wulan Kartika',
    experienceYears: 7,
    specialty: 'Deep Tissue & Totok Wajah',
    regions: ['jakarta-pusat', 'jakarta-selatan', 'jakarta-barat', 'jakarta-timur', 'jakarta-utara'],
    schedule: 'Bertugas 24 Jam (Shift Fleksibel)',
    photo: therapist3Img,
    alt: 'Potret profesional terapis King Massage Jakarta Wulan Kartika mengenakan seragam linen arang',
    bio: 'Terapis senior dengan penguasaan teknik deep tissue untuk meredakan pegal kronis pekerja kantor serta totok wajah yang menenangkan.',
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'art-1',
    slug: 'massage-panggilan-jakarta-pusat-24-jam-gratis-transportasi',
    title: 'Panduan Lengkap Massage Panggilan Jakarta Pusat 24 Jam Gratis Transportasi',
    category: 'Jakarta Pusat',
    regionSlug: 'jakarta-pusat',
    dateLabel: '19 Desember 2026',
    isoDate: '2026-12-19',
    readMinutes: 6,
    author: 'Doni Manason',
    excerpt:
      'Cara memilih layanan pijat panggilan tepercaya di Menteng, Thamrin, Sudirman, dan Kemayoran tanpa biaya ongkos tambahan serta jaminan bebas pilih foto terapis.',
    keywords: [
      'massage panggilan jakarta pusat',
      'pijat 24 jam jakarta pusat',
      'gratis transportasi',
      'menteng',
      'thamrin',
      'kemayoran',
      'king massage',
    ],
    coverImage: ARTICLE_HOTEL_IMAGE,
    coverAlt: 'Suasana kamar hotel di Jakarta Pusat saat senja dengan perlengkapan spa dari King Massage',
    featured: true,
    sections: [
      {
        id: 'mengapa-jakarta-pusat',
        heading: 'Mengapa Layanan Pijat Panggilan 24 Jam Dibutuhkan di Jakarta Pusat',
        paragraphs: [
          'Jakarta Pusat adalah simpul aktivitas bisnis, perhotelan, dan pemerintahan yang nyaris tidak pernah berhenti berdenyut. Mulai dari kawasan Thamrin, Sudirman, Gambir, hingga JIExpo Kemayoran, jadwal kerja padat sering membuat tubuh kelelahan justru di luar jam operasional spa konvensional.',
          'Melalui jaringan subdomain resmi massage.my.id, King Massage Jakarta Pusat hadir dengan sistem layanan panggilan 24 jam penuh. Anda tidak perlu menembus kemacetan malam atau membayar biaya transportasi tambahan karena seluruh zona layanan utama sudah termasuk dalam satu tarif transparan.',
        ],
      },
      {
        id: 'keunggulan-utama',
        heading: 'Tiga Komitmen Utama King Massage untuk Setiap Pemesanan',
        paragraphs: [
          'Sebelum menentukan layanan pijat panggilan, calon pelanggan umumnya memperhatikan kejelasan biaya, keamanan privasi, serta kenyamanan saat memilih terapis. King Massage merancang tiga standar utama agar setiap pemesanan terasa tenang:',
        ],
        bullets: [
          'Buka 24 Jam Setiap Hari: Siap menerima pemesanan pagi, siang, sore, hingga dini hari untuk rumah, apartemen, dan hotel berbintang.',
          'Gratis Transportasi: Tidak ada ongkos kirim atau biaya jalan tersembunyi untuk area Jakarta Pusat dan jaringan 4 wilayah Jakarta lainnya.',
          'Bebas Pilih Foto Terapis: Anda berhak melihat profil dan katalog foto terapis yang sedang bertugas melalui WhatsApp 0882-9779-9597 sebelum konfirmasi.',
        ],
      },
      {
        id: 'cara-booking-cepat',
        heading: 'Langkah Mudah Pemesanan via WhatsApp 0882-9779-9597',
        paragraphs: [
          'Proses reservasi cukup dilakukan dalam hitungan menit. Kirimkan lokasi hotel atau apartemen, pilih paket pijat yang diinginkan (Traditional, Reflexology, Deep Tissue, atau Aromatherapy), lalu tentukan jadwal kunjungan. Tim admin kami akan langsung mengirimkan daftar foto terapis terdekat beserta estimasi waktu tiba 25 hingga 35 menit.',
          'Setelah terapis tiba dan sesi selesai, pembayaran dilakukan secara aman dan transparan sesuai nominal paket yang telah disepakati di awal tanpa tambahan ongkos transportasi.',
        ],
      },
    ],
  },
  {
    id: 'art-2',
    slug: 'keunggulan-bebas-pilih-foto-terapis-king-massage',
    title: 'Keunggulan Bebas Pilih Foto Terapis Sebelum Pemesanan di King Massage',
    category: 'Tips Pijat',
    regionSlug: 'semua',
    dateLabel: '16 Desember 2026',
    isoDate: '2026-12-16',
    readMinutes: 4,
    author: 'Doni Manason',
    excerpt:
      'Transparansi profil dan pilihan terapis sesuai preferensi teknik pijatan membuat sesi relaksasi di rumah maupun hotel terasa lebih nyaman dan tepat sasaran.',
    keywords: [
      'bebas pilih foto terapis',
      'terapis profesional jakarta',
      'king massage jakarta',
      'pijat panggilan aman',
    ],
    coverImage: SERVICE_IMAGE,
    coverAlt: 'Peralatan pijat tradisional dengan minyak aromatherapy, batu hangat, dan handuk putih bersih',
    featured: true,
    sections: [
      {
        id: 'transparansi-sejak-awal',
        heading: 'Transparansi Profil Membangun Rasa Nyaman',
        paragraphs: [
          'Salah satu alasan banyak pelanggan setia kembali ke King Massage adalah kebebasan memilih terapis sebelum sesi dimulai. Setiap tamu memiliki preferensi berbeda: ada yang menyukai tekanan lembut untuk membantu tidur pulas, ada pula yang membutuhkan teknik deep tissue untuk mengurai otot bahu yang kaku.',
          'Dengan fitur Bebas Pilih Foto di situs dan melalui admin WhatsApp 0882-9779-9597, Anda dapat menyesuaikan pilihan berdasarkan foto asli terapis yang bertugas, lama pengalaman, serta spesialisasi pijat.',
        ],
      },
      {
        id: 'tips-memilih',
        heading: 'Cara Memilih Paket dan Terapis yang Tepat',
        paragraphs: [
          'Sampaikan keluhan utama tubuh Anda saat memesan, misalnya pegal pinggang akibat duduk terlalu lama atau nyeri telapak kaki karena perjalanan dinas. Tim kami akan mencocokkan ketersediaan terapis dengan pengalaman paling relevan di wilayah Anda.',
        ],
        bullets: [
          'Tanyakan spesialisasi tekanan (lembut, sedang, atau kuat).',
          'Pastikan estimasi kedatangan dari titik terdekat agar sesuai jadwal istirahat.',
          'Gunakan fasilitas gratis transportasi agar biaya akhir selalu jelas sejak awal.',
        ],
      },
    ],
  },
  {
    id: 'art-3',
    slug: 'ekspansi-layanan-5-wilayah-jakarta-massage-my-id',
    title: 'Jaringan Subdomain massage.my.id Hadir di Seluruh 5 Wilayah DKI Jakarta',
    category: 'Berita Layanan',
    regionSlug: 'semua',
    dateLabel: '12 Desember 2026',
    isoDate: '2026-12-12',
    readMinutes: 5,
    author: 'Doni Manason',
    excerpt:
      'Kini pelanggan di Jakarta Pusat, Selatan, Timur, Barat, dan Utara dapat mengakses informasi area, tarif terbaru, dan jadwal terapis 24 jam secara cepat.',
    keywords: [
      'massage.my.id',
      'jakarta selatan',
      'jakarta timur',
      'jakarta barat',
      'jakarta utara',
      'jakarta pusat',
    ],
    sections: [
      {
        id: 'struktur-subdomain',
        heading: 'Kemudahan Akses Informasi Berbasis Wilayah',
        paragraphs: [
          'Untuk mempercepat pencarian pelanggan dan memberikan informasi lokal yang akurat di mesin pencari Google, King Massage mengorganisasikan jaringan subdomain regional di bawah domain utama massage.my.id.',
          'Setiap wilayah—mulai dari jakartapusat.massage.my.id hingga jakartautara.massage.my.id—memuat daftar kecamatan aktif, landmark hotel serta apartemen populer, dan estimasi waktu tempuh terapis secara transparan.',
        ],
      },
      {
        id: 'satu-nomor-resmi',
        heading: 'Satu Nomor WhatsApp Resmi untuk Lima Wilayah',
        paragraphs: [
          'Seluruh pemesanan tetap terpusat di nomor resmi 0882-9779-9597 guna menjaga standar kualitas pelayanan, verifikasi terapis, serta kemudahan koordinasi jadwal 24 jam tanpa berpindah kontak.',
        ],
      },
    ],
  },
  {
    id: 'art-4',
    slug: 'pijat-tradisional-vs-deep-tissue-pekerja-sudirman-thamrin',
    title: 'Pijat Tradisional vs Deep Tissue: Mana yang Tepat Setelah Bekerja di Sudirman?',
    category: 'Tips Pijat',
    regionSlug: 'jakarta-pusat',
    dateLabel: '08 Desember 2026',
    isoDate: '2026-12-08',
    readMinutes: 5,
    author: 'Doni Manason',
    excerpt:
      'Mengenal perbedaan teknik, tekanan, dan manfaat pijat tradisional Nusantara dibandingkan deep tissue agar tubuh cepat pulih setelah aktivitas kantor.',
    keywords: [
      'pijat tradisional jakarta',
      'deep tissue massage',
      'pijat sudirman thamrin',
      'relaksasi otot',
    ],
    sections: [
      {
        id: 'perbedaan-teknik',
        heading: 'Memahami Perbedaan Utama Kedua Teknik',
        paragraphs: [
          'Pijat tradisional Nusantara menggunakan sapuan panjang yang ritmis dengan minyak hangat untuk menenangkan sistem saraf dan melancarkan sirkulasi tubuh secara menyeluruh. Teknik ini sangat ideal ketika Anda mengalami kelelahan ringan, sulit tidur, atau membutuhkan istirahat pikiran.',
          'Sementara itu, Deep Tissue berfokus pada lapisan otot yang lebih dalam menggunakan tekanan ibu jari dan lengan bawah secara perlahan. Jenis ini paling efektif bila leher, punggung atas, atau belikat terasa kaku akibat bekerja berjam-jam di depan layar komputer.',
        ],
      },
      {
        id: 'durasi-ideal',
        heading: 'Rekomendasi Durasi Paling Efektif',
        paragraphs: [
          'Untuk sesi pertama di rumah atau hotel, durasi 90 menit sudah cukup untuk pijat tradisional menyeluruh. Jika Anda memilih Deep Tissue yang dikombinasikan dengan totok wajah, durasi 120 menit memberikan waktu pemulihan otot yang jauh lebih maksimal.',
        ],
      },
    ],
  },
  {
    id: 'art-5',
    slug: 'daftar-area-hotel-apartemen-jakarta-pusat-waktu-tiba-tercepat',
    title: 'Daftar Area Hotel & Apartemen Jakarta Pusat dengan Waktu Tiba Tercepat',
    category: 'Panduan Area',
    regionSlug: 'jakarta-pusat',
    dateLabel: '03 Desember 2026',
    isoDate: '2026-12-03',
    readMinutes: 4,
    author: 'Doni Manason',
    excerpt:
      'Rangkuman zona prioritas King Massage di Menteng, Bundaran HI, Senen, Tanah Abang, dan Kemayoran lengkap dengan estimasi kedatangan terapis.',
    keywords: [
      'pijat hotel jakarta pusat',
      'massage apartemen kemayoran',
      'pijat menteng',
      'panduan area jakarta pusat',
    ],
    sections: [
      {
        id: 'zona-prioritas',
        heading: 'Zona Strategis 25 Hingga 35 Menit',
        paragraphs: [
          'Karena titik kesiagaan terapis kami berada di jantung Jakarta Pusat, kunjungan menuju kawasan bisnis Thamrin, Menteng, Cikini, Gondangdia, Tanah Abang, hingga Kemayoran rata-rata tiba dalam 25 hingga 35 menit di luar jam kemacetan puncak.',
          'Seluruh kunjungan tetap mendapatkan gratis biaya transportasi tanpa minimum pemesanan paket khusus.',
        ],
      },
      {
        id: 'etika-kunjungan',
        heading: 'Tips Persiapan Sebelum Terapis Tiba',
        paragraphs: [
          'Pastikan nomor kamar hotel atau akses lobby apartemen sudah diinformasikan kepada admin WhatsApp kami agar proses registrasi tamu di meja resepsionis berjalan lancar dan waktu sesi Anda tetap penuh sesuai durasi.',
        ],
      },
    ],
  },
  {
    id: 'art-6',
    slug: 'jadwal-pijat-rutin-jaga-kebugaran-pekerja-jakarta',
    title: 'Seberapa Sering Pekerja Kantoran Jakarta Sebaiknya Menjadwalkan Pijat Relaksasi?',
    category: 'Tips Pijat',
    regionSlug: 'semua',
    dateLabel: '28 November 2026',
    isoDate: '2026-11-28',
    readMinutes: 4,
    author: 'Doni Manason',
    excerpt:
      'Menjaga kualitas tidur dan fleksibilitas bahu di tengah rutinitas perjalanan komuter Jabodetabek dengan pola pijat relaksasi dua minggu sekali.',
    keywords: [
      'manfaat pijat relaksasi',
      'kebugaran pekerja jakarta',
      'jadwal pijat rutin',
      'doni manason',
    ],
    sections: [
      {
        id: 'frekuensi-ideal',
        heading: 'Rekomendasi Frekuensi Berdasarkan Aktivitas',
        paragraphs: [
          'Bagi pekerja kantoran yang menghabiskan 8 hingga 10 jam sehari dalam posisi duduk atau sering melakukan perjalanan dinas, sesi pijat relaksasi setiap dua minggu sekali membantu mencegah penumpukan ketegangan di bahu dan punggung bawah.',
          'Sementara bagi Anda yang sedang menghadapi tenggat proyek berat atau baru selesai penerbangan jauh menuju Jakarta, sesi singkat 90 menit pada malam hari efektif membantu tubuh kembali masuk ke fase tidur dalam.',
        ],
      },
      {
        id: 'kebiasaan-pendukung',
        heading: 'Langkah Sederhana Setelah Sesi Pijat',
        paragraphs: [
          'Perbanyak konsumsi air putih hangat setelah pijat agar proses pemulihan otot berjalan optimal, hindari langsung mandi air dingin selama 30 menit pertama, dan atur pencahayaan ruangan menjadi redup bila Anda langsung beristirahat.',
        ],
      },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apakah King Massage Jakarta Pusat benar-benar buka 24 jam?',
    answer:
      'Ya. Tim admin dan terapis kami beroperasi 24 jam setiap hari, termasuk akhir pekan dan hari libur nasional, untuk panggilan ke rumah, apartemen, maupun hotel di Jakarta.',
  },
  {
    id: 'faq-2',
    question: 'Apakah ada tambahan biaya transportasi ke hotel atau rumah?',
    answer:
      'Tidak ada. Seluruh harga paket layanan yang tertera sudah mencakup gratis transportasi untuk zona Jakarta Pusat, Jakarta Selatan, Jakarta Timur, Jakarta Barat, dan Jakarta Utara.',
  },
  {
    id: 'faq-3',
    question: 'Bagaimana cara kerja fitur Bebas Pilih Foto terapis?',
    answer:
      'Anda dapat memilih langsung dari daftar terapis unggulan di website ini atau menghubungi WhatsApp 0882-9779-9597 untuk meminta katalog foto lengkap terapis yang sedang bertugas di sekitar lokasi Anda.',
  },
  {
    id: 'faq-4',
    question: 'Wilayah mana saja yang dijangkau oleh jaringan massage.my.id?',
    answer:
      'Kami melayani 5 wilayah utama DKI Jakarta: Jakarta Pusat (Menteng, Thamrin, Kemayoran, Tanah Abang), Jakarta Selatan (SCBD, Kemang, Kuningan), Jakarta Timur (Rawamangun, Jatinegara, Duren Sawit), Jakarta Barat (Grogol, Kebon Jeruk, Puri Indah), dan Jakarta Utara (Kelapa Gading, Sunter, Pluit, PIK).',
  },
  {
    id: 'faq-5',
    question: 'Bagaimana metode pembayaran setelah pemesanan dikonfirmasi?',
    answer:
      'Pembayaran dilakukan secara transparan setelah terapis tiba atau sesi selesai melalui transfer bank, QRIS, maupun tunai sesuai nominal paket tanpa biaya tersembunyi.',
  },
  {
    id: 'faq-6',
    question: 'Siapa penulis artikel berita di Blog King Massage ini?',
    answer:
      'Seluruh artikel panduan relaksasi, berita layanan, dan informasi area Jakarta pada subdomain resmi ini ditulis dan dikurasi oleh Doni Manason untuk membantu pelanggan mendapatkan informasi akurat sebelum memesan.',
  },
];
