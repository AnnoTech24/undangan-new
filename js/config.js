/* ═══════════════════════════════════════════════════════════════
   KONFIGURASI DATA UNDANGAN PERNIKAHAN
   ═══════════════════════════════════════════════════════════════
   
   📌  FILE INI ADALAH SATU-SATUNYA FILE YANG PERLU DIEDIT
       UNTUK MENGUBAH SELURUH ISI UNDANGAN.
   
   Cukup ubah nilai-nilai di bawah ini sesuai kebutuhan Anda,
   lalu simpan dan refresh halaman.
   ═══════════════════════════════════════════════════════════════ */

const weddingData = {

  // ─── META & COVER ─────────────────────────────────────────
  meta: {
    title: "Pernikahan Ahmad & Siti",
    description: "Kami mengundang Anda untuk berbagi kebahagiaan di hari pernikahan kami.",
    ogImage: "assets/images/og-preview.jpg",
  },

  cover: {
    // Background foto utama di halaman cover
    backgroundImage: "assets/images/cover-bg.jpg",
    // Nama panggilan yang tampil di cover
    groomNickname: "Ahmad",
    brideNickname: "Siti",
    // Label di atas nama tamu
    label: "Kepada Yth.",
    // Teks tombol buka
    buttonText: "Buka Undangan",
  },

  // ─── OPENING & KUTIPAN ────────────────────────────────────
  opening: {
    heroImage: "assets/images/hero-banner.jpg",
    // Salam pembuka
    greeting: "Bismillahirrahmanirrahim",
    // Kutipan / Ayat Suci
    quoteText:
      "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu istri-istri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
    quoteSource: "QS. Ar-Rum: 21",
    // Kalimat pembuka
    introText:
      "Assalamu'alaikum Warahmatullahi Wabarakatuh. Dengan memohon rahmat dan ridho Allah Subhanahu Wa Ta'ala, kami bermaksud menyelenggarakan acara pernikahan kami:",
  },

  // ─── PROFIL MEMPELAI ──────────────────────────────────────
  couple: {
    groom: {
      fullName: "Ahmad Firmansyah, S.Kom.",
      photo: "assets/images/groom.jpg",
      fatherName: "Bapak H. Muhammad Yusuf",
      motherName: "Ibu Hj. Aisyah",
      childOrder: "Putra pertama dari",
      // Opsional: link media sosial
      instagram: "https://instagram.com/ahmad",
    },
    bride: {
      fullName: "Siti Nurhaliza, S.Pd.",
      photo: "assets/images/bride.jpg",
      fatherName: "Bapak H. Abdul Rahman",
      motherName: "Ibu Hj. Fatimah",
      childOrder: "Putri kedua dari",
      instagram: "https://instagram.com/siti",
    },
    // Simbol di antara kedua profil
    separator: "&",
  },

  // ─── ACARA / EVENT ────────────────────────────────────────
  events: {
    akad: {
      title: "Akad Nikah",
      date: "Minggu, 17 Mei 2026",
      time: "08:00 – 10:00 WIB",
      venue: "Masjid Agung Al-Azhar",
      address: "Jl. Sisingamangaraja, Kebayoran Baru, Jakarta Selatan",
      mapUrl: "https://maps.google.com/?q=Masjid+Agung+Al-Azhar+Jakarta",
    },
    resepsi: {
      title: "Resepsi",
      date: "Minggu, 17 Mei 2026",
      time: "11:00 – 14:00 WIB",
      venue: "Grand Ballroom Hotel Mulia",
      address: "Jl. Asia Afrika, Senayan, Jakarta Selatan",
      mapUrl: "https://maps.google.com/?q=Hotel+Mulia+Senayan+Jakarta",
    },
    // Tanggal countdown (format: "Month DD, YYYY HH:mm:ss")
    countdownDate: "May 17, 2026 08:00:00",
  },

  // ─── KISAH CINTA ──────────────────────────────────────────
  loveStory: [
    {
      year: "2019",
      title: "Pertama Bertemu",
      image: "assets/images/story-1.jpg",
      description:
        "Pertemuan pertama kami terjadi di sebuah acara kampus yang sederhana. Saat itu, tatapan mata kami bertemu di tengah keramaian, dan ada sesuatu yang berbeda—sebuah perasaan hangat yang sulit dijelaskan dengan kata-kata. Kami mulai saling menyapa, bertukar cerita, dan menemukan bahwa kami memiliki banyak kesamaan yang tak terduga.",
    },
    {
      year: "2020",
      title: "Mulai Dekat",
      image: "assets/images/story-2.jpg",
      description:
        "Setelah pertemuan pertama itu, komunikasi kami terus terjalin tanpa henti. Dari obrolan singkat yang menjadi percakapan panjang hingga larut malam, dari sekadar teman menjadi sahabat yang saling menguatkan. Di tahun yang penuh tantangan ini, kehadiran satu sama lain menjadi cahaya yang menerangi hari-hari kami.",
    },
    {
      year: "2023",
      title: "Menjalin Hubungan",
      image: "assets/images/story-3.jpg",
      description:
        "Setelah mengenal satu sama lain selama bertahun-tahun, kami akhirnya memutuskan untuk meresmikan perasaan ini ke dalam sebuah hubungan. Setiap langkah yang kami tempuh bersama semakin memperkuat keyakinan bahwa kami memang ditakdirkan untuk bersama. Bersama, kami belajar arti kesabaran, pengertian, dan cinta yang tulus.",
    },
    {
      year: "2026",
      title: "Menuju Pelaminan",
      image: "assets/images/story-4.jpg",
      description:
        "Dengan penuh rasa syukur dan kebahagiaan, kami memutuskan untuk melangkah ke jenjang yang lebih sakral. Pernikahan ini bukan hanya tentang menyatukan dua hati, tetapi juga tentang mengikat janji di hadapan Tuhan dan keluarga untuk saling mencintai, menghormati, dan mendampingi hingga akhir hayat.",
    },
  ],

  // ─── GALERI ───────────────────────────────────────────────
  gallery: {
    title: "Momen Berharga Kami",
    subtitle: "Kumpulan kenangan indah yang kami abadikan bersama",
    images: [
      { src: "assets/images/gallery-1.jpg", alt: "Foto Pre-wedding 1" },
      { src: "assets/images/gallery-2.jpg", alt: "Foto Pre-wedding 2" },
      { src: "assets/images/gallery-3.jpg", alt: "Foto Pre-wedding 3" },
      { src: "assets/images/gallery-4.jpg", alt: "Foto Pre-wedding 4" },
      { src: "assets/images/gallery-5.jpg", alt: "Foto Pre-wedding 5" },
      { src: "assets/images/gallery-6.jpg", alt: "Foto Pre-wedding 6" },
    ],
  },

  // ─── BUKU TAMU / RSVP ────────────────────────────────────
  guestBook: {
    title: "Buku Tamu & Ucapan",
    subtitle: "Kirimkan doa & ucapan terbaik Anda untuk kedua mempelai",
    // URL endpoint Google Apps Script
    apiUrl: "PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE",
    // Placeholder teks
    namePlaceholder: "Nama Anda",
    messagePlaceholder: "Tulis ucapan & doa Anda di sini...",
    submitText: "Kirim Ucapan",
    emptyText: "Belum ada ucapan. Jadilah yang pertama! 💌",
    errorText: "Gagal memuat ucapan.",
    notConfiguredText: "Sistem ucapan belum dikonfigurasi.",
  },

  // ─── FOOTER ───────────────────────────────────────────────
  footer: {
    thankYouText: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa dan restu.",
    closingText: "Atas kehadiran dan doa restunya, kami mengucapkan terima kasih.",
    // Wassalam
    salam: "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
  },

  // ─── MUSIK LATAR ──────────────────────────────────────────
  music: {
    src: "assets/audio/bgm.mp3",
  },
};
