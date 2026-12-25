import type { Locale } from '@/lib/i18n';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteDictionary {
  meta: {
    homeTitle: string;
    homeDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    productsTitle: string;
    productsDescription: string;
    pricesTitle: string;
    pricesDescription: string;
    agricultureTitle: string;
    agricultureDescription: string;
    articlesTitle: string;
    articlesDescription: string;
    contactTitle: string;
    contactDescription: string;
    ogAlt: string;
  };
  nav: {
    home: string;
    about: string;
    products: string;
    prices: string;
    agriculture: string;
    articles: string;
    contact: string;
    orderCta: string;
    brandHomeAria: string;
    mainNavAria: string;
    mobileNavAria: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  breadcrumbs: {
    home: string;
    about: string;
    products: string;
    prices: string;
    agriculture: string;
    articles: string;
    contact: string;
  };
  whatsapp: {
    defaultInquiry: string;
    priceInquiry: string;
    floatingLabel: string;
    floatingAria: string;
  };
  home: {
    eyebrow: string;
    h1: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    heroImageAlt: string;
    scopeLine: string;
    focusEyebrow: string;
    focusTitle: string;
    focusDesc: string;
    focusLinkProducts: string;
    focusLinkPrices: string;
    focusImageAlt: string;
    focusItems: { label: string; value: string }[];
    gatewayEyebrow: string;
    gatewayTitle: string;
    gatewaySubtitle: string;
    gatewayCards: {
      pageKey: 'about' | 'products' | 'prices' | 'agriculture' | 'articles' | 'contact';
      title: string;
      desc: string;
      cta: string;
    }[];
    malangEyebrow: string;
    malangTitle: string;
    malangDesc: string;
    malangKotaLabel: string;
    malangKabLabel: string;
    malangCta: string;
  };
  products: {
    eyebrow: string;
    h1: string;
    lead: string;
    productName: string;
    categoryLabel: string;
    description: string;
    weightLabel: string;
    weightNote: string;
    estimateLabel: string;
    perKgUnit: string;
    packageEstimatePrefix: string;
    disclaimer: string;
    askPriceBtn: string;
    seePricePageBtn: string;
    qtyLabel: string;
    regionLabel: string;
    regionCity: string;
    regionRegency: string;
    notesTitle: string;
    notesItems: string[];
    faqTitle: string;
    faqItems: FaqItem[];
  };
  prices: {
    eyebrow: string;
    h1: string;
    lead: string;
    cardLabel: string;
    updatedLabel: string;
    estimateBadge: string;
    perKgLabel: string;
    calcTitle: string;
    calcSubtitle: string;
    weightSelectLabel: string;
    customWeightLabel: string;
    resultLabel: string;
    askLatestBtn: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    factorsTitle: string;
    factorsIntro: string;
    factors: { title: string; desc: string }[];
    relatedLinksTitle: string;
    faqTitle: string;
    faqItems: FaqItem[];
  };
  about: {
    eyebrow: string;
    h1: string;
    lead: string;
    sections: { title: string; body: string }[];
    principlesTitle: string;
    principles: { title: string; desc: string }[];
    imageAlt: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaBtn: string;
    ctaPrices: string;
  };
  agriculture: {
    eyebrow: string;
    h1: string;
    lead: string;
    sections: {
      id: string;
      eyebrow: string;
      title: string;
      paragraphs: string[];
      imageBase: string;
      imageAlt: string;
    }[];
    qualityTitle: string;
    qualityIntro: string;
    qualityChecklist: { title: string; desc: string }[];
    ctaTitle: string;
    ctaDesc: string;
    ctaProducts: string;
    ctaArticles: string;
  };
  articles: {
    eyebrow: string;
    h1: string;
    lead: string;
    readMore: string;
    publishedLabel: string;
    updatedLabel: string;
    backToAll: string;
    relatedTitle: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaBtn: string;
    minReadSuffix: string;
  };
  contact: {
    eyebrow: string;
    h1: string;
    lead: string;
    waLabel: string;
    waNumberNote: string;
    areaLabel: string;
    areaValue: string;
    areaNote: string;
    noEmailNote: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    regionLabel: string;
    weightLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    directWaBtn: string;
    mapTitle: string;
    mapOpenBtn: string;
  };
  footer: {
    summary: string;
    pagesTitle: string;
    infoTitle: string;
    contactTitle: string;
    askWaBtn: string;
    servesLabel: string;
    rightsText: string;
    malangOnlyFooter: string;
    disclaimerShort: string;
  };
  backToTopAria: string;
}

const idDictionary: SiteDictionary = {
  meta: {
    homeTitle: 'Toko Beras Murah di Malang | TaniBeras',
    homeDescription:
      'Cari beras medium berkualitas dengan harga bersaing di Malang. TaniBeras melayani pemesanan beras untuk Kota Malang dan Kabupaten Malang melalui WhatsApp.',
    aboutTitle: 'Tentang TaniBeras | Penyedia Beras di Malang',
    aboutDescription:
      'Mengenal TaniBeras sebagai penyedia Beras Medium untuk wilayah Kota Malang dan Kabupaten Malang dengan pemesanan langsung melalui WhatsApp.',
    productsTitle: 'Jual Beras Medium Malang | TaniBeras',
    productsDescription:
      'TaniBeras menyediakan beras medium untuk kebutuhan rumah tangga di wilayah Malang. Cek estimasi harga dan pesan langsung melalui WhatsApp.',
    pricesTitle: 'Harga Beras Medium Hari Ini di Malang | TaniBeras',
    pricesDescription:
      'Cari informasi estimasi harga beras medium di Malang. Hubungi TaniBeras melalui WhatsApp untuk mendapatkan harga terbaru dan informasi stok.',
    agricultureTitle: 'Informasi Pertanian dan Beras Indonesia | TaniBeras',
    agricultureDescription:
      'Panduan edukasi pertanian padi, proses panen, pengolahan gabah, pengenalan beras medium, dan cara penyimpanan beras untuk rumah tangga Indonesia.',
    articlesTitle: 'Artikel Seputar Beras Medium & Tips Dapur | TaniBeras',
    articlesDescription:
      'Kumpulan artikel edukasi cara memilih beras medium, estimasi harga beras di Malang, tips menyimpan beras agar tidak berkutu, dan panduan beli beras rumah tangga.',
    contactTitle: 'Kontak TaniBeras | Pemesanan Beras Wilayah Malang',
    contactDescription:
      'Hubungi TaniBeras melalui WhatsApp 085190861712 untuk informasi harga terbaru, stok Beras Medium, dan pengiriman khusus Kota Malang serta Kabupaten Malang.',
    ogAlt: 'TaniBeras.com - Toko Beras Murah dan Beras Medium di Malang',
  },
  nav: {
    home: 'Beranda',
    about: 'Tentang Kami',
    products: 'Produk',
    prices: 'Harga Beras',
    agriculture: 'Pertanian',
    articles: 'Artikel',
    contact: 'Kontak',
    orderCta: 'Pesan Sekarang',
    brandHomeAria: 'TaniBeras Beranda',
    mainNavAria: 'Navigasi Utama',
    mobileNavAria: 'Navigasi Mobile',
    openMenuAria: 'Buka menu navigasi',
    closeMenuAria: 'Tutup menu navigasi',
  },
  breadcrumbs: {
    home: 'Beranda',
    about: 'Tentang Kami',
    products: 'Produk',
    prices: 'Harga Beras',
    agriculture: 'Pertanian',
    articles: 'Artikel',
    contact: 'Kontak',
  },
  whatsapp: {
    defaultInquiry:
      'Halo TaniBeras, saya ingin bertanya mengenai ketersediaan dan harga Beras Medium untuk wilayah Malang.\nMohon informasi harga terbaru dan biaya pengiriman.',
    priceInquiry:
      'Halo TaniBeras, saya ingin menanyakan harga terbaru Beras Medium hari ini dan ketersediaan stok untuk wilayah Malang.',
    floatingLabel: 'Tanya WhatsApp',
    floatingAria: 'Hubungi TaniBeras melalui WhatsApp',
  },
  home: {
    eyebrow: 'Beras Medium · Kota & Kabupaten Malang',
    h1: 'Toko Beras Murah dan Berkualitas di Malang',
    subheadline:
      'Memenuhi kebutuhan beras keluarga dengan pilihan beras medium berkualitas, harga kompetitif, dan pemesanan mudah melalui WhatsApp.',
    primaryCta: 'Lihat Produk',
    secondaryCta: 'Tanya Harga',
    heroImageAlt: 'Hamparan sawah terasering hijau dan menguning di Jawa Timur saat matahari terbit',
    scopeLine: 'Khusus Beras Medium · Layanan Kota Malang & Kabupaten Malang · Pemesanan via WhatsApp tanpa login',
    focusEyebrow: 'Fokus Produk Tunggal',
    focusTitle: 'Satu Pilihan Fokus: Beras Medium untuk Kebutuhan Harian',
    focusDesc:
      'TaniBeras memfokuskan penyediaan pada satu jenis produk utama, yaitu Beras Medium, agar informasi stok, komunikasi harga, dan pemesanan via WhatsApp tetap jelas bagi masyarakat Malang.',
    focusLinkProducts: 'Detail Beras Medium',
    focusLinkPrices: 'Cek Estimasi Harga',
    focusImageAlt: 'Beras medium dalam mangkuk keramik dengan sendok kayu di atas meja terang',
    focusItems: [
      { label: 'Produk', value: 'Beras Medium' },
      { label: 'Wilayah Layanan', value: 'Kota & Kabupaten Malang' },
      { label: 'Cara Pesan', value: 'Langsung via WhatsApp' },
      { label: 'Login / Checkout', value: 'Tidak Diperlukan' },
    ],
    gatewayEyebrow: 'Jelajahi Website',
    gatewayTitle: 'Informasi Lengkap di Setiap Halaman',
    gatewaySubtitle:
      'Pilih halaman di bawah ini untuk melihat detail Beras Medium, estimasi harga, edukasi pertanian, artikel, hingga kontak pemesanan wilayah Malang.',
    gatewayCards: [
      {
        pageKey: 'products',
        title: 'Produk Beras Medium',
        desc: 'Informasi lengkap produk Beras Medium, pilihan berat kemasan referensi, dan tombol tanya stok.',
        cta: 'Buka Halaman Produk',
      },
      {
        pageKey: 'prices',
        title: 'Harga Beras Malang',
        desc: 'Estimasi harga per kilogram, kalkulasi kemasan, tanggal pembaruan, serta disclaimer harga pasar.',
        cta: 'Lihat Estimasi Harga',
      },
      {
        pageKey: 'about',
        title: 'Tentang TaniBeras',
        desc: 'Mengenal fokus bisnis, komitmen pelayanan, dan cakupan wilayah operasional di Malang.',
        cta: 'Kenali TaniBeras',
      },
      {
        pageKey: 'agriculture',
        title: 'Pertanian & Beras',
        desc: 'Pengetahuan seputar budidaya padi, panen, pengolahan gabah, dan penyimpanan beras di rumah.',
        cta: 'Baca Edukasi Pertanian',
      },
      {
        pageKey: 'articles',
        title: 'Artikel & Panduan',
        desc: 'Tips memilih beras medium, memahami faktor harga beras di Malang, dan mencegah kutu beras.',
        cta: 'Baca Semua Artikel',
      },
      {
        pageKey: 'contact',
        title: 'Kontak Wilayah Malang',
        desc: 'Pemesanan langsung melalui WhatsApp resmi 085190861712 tanpa perlu membuat akun.',
        cta: 'Hubungi via WhatsApp',
      },
    ],
    malangEyebrow: 'Area Layanan Lokal',
    malangTitle: 'Melayani Kota Malang dan Kabupaten Malang',
    malangDesc:
      'TaniBeras melayani pemesanan Beras Medium khusus untuk masyarakat Kota Malang dan Kabupaten Malang. Konfirmasi jadwal serta biaya pengiriman langsung bersama admin melalui WhatsApp.',
    malangKotaLabel: 'Kota Malang',
    malangKabLabel: 'Kabupaten Malang',
    malangCta: 'Tanya Pengiriman Malang',
  },
  products: {
    eyebrow: 'Produk Utama TaniBeras',
    h1: 'Jual Beras Medium di Malang',
    lead: 'TaniBeras melayani kebutuhan beras medium untuk masyarakat Kota Malang dan Kabupaten Malang. Dapatkan informasi harga beras, ketersediaan produk, dan pemesanan langsung melalui WhatsApp.',
    productName: 'Beras Medium',
    categoryLabel: 'Beras Medium',
    description:
      'Pilihan beras harian untuk kebutuhan rumah tangga maupun usaha makan skala kecil di wilayah Malang. Karena TaniBeras hanya menyediakan satu jenis produk utama yaitu Beras Medium, informasi ketersediaan dan estimasi harga dapat dikonfirmasi secara langsung melalui WhatsApp sebelum pemesanan.',
    weightLabel: 'Pilihan Berat Kemasan (sesuai ketersediaan stok)',
    weightNote: 'Ketersediaan ukuran kemasan dikonfirmasi ulang saat menghubungi WhatsApp.',
    estimateLabel: 'Estimasi Harga Pasar',
    perKgUnit: '/ kg',
    packageEstimatePrefix: 'Estimasi untuk',
    disclaimer:
      'Harga yang ditampilkan merupakan estimasi dan dapat berubah mengikuti kondisi pasar, ketersediaan stok, dan biaya distribusi. Hubungi WhatsApp untuk memperoleh harga jual terbaru.',
    askPriceBtn: 'Tanya Harga via WhatsApp',
    seePricePageBtn: 'Lihat Halaman Harga Beras',
    qtyLabel: 'Jumlah Karung',
    regionLabel: 'Wilayah Pengiriman',
    regionCity: 'Kota Malang',
    regionRegency: 'Kabupaten Malang',
    notesTitle: 'Hal yang Dapat Dikonfirmasi Sebelum Memesan',
    notesItems: [
      'Harga terbaru Beras Medium sesuai tanggal pemesanan.',
      'Ketersediaan stok dan pilihan berat kemasan yang sedang tersedia.',
      'Kecamatan tujuan di Kota Malang atau Kabupaten Malang.',
      'Jadwal serta biaya pengiriman ke alamat tujuan.',
    ],
    faqTitle: 'Pertanyaan Umum Seputar Beras Medium di Malang',
    faqItems: [
      {
        question: 'Apakah TaniBeras menjual jenis beras selain Beras Medium?',
        answer:
          'Tidak. Saat ini TaniBeras hanya berfokus menyediakan satu jenis produk utama, yaitu Beras Medium, untuk melayani wilayah Kota Malang dan Kabupaten Malang.',
      },
      {
        question: 'Apakah harga yang tampil di halaman produk adalah harga resmi?',
        answer:
          'Bukan. Angka yang ditampilkan merupakan estimasi referensi pasar dan dapat berubah mengikuti kondisi stok serta pasar. Harga terbaru selalu dikonfirmasi melalui WhatsApp.',
      },
      {
        question: 'Bagaimana cara memesan Beras Medium di TaniBeras?',
        answer:
          'Klik tombol Tanya Harga via WhatsApp, sebutkan jumlah atau berat yang dibutuhkan serta wilayah Anda di Kota atau Kabupaten Malang. Pemesanan tidak memerlukan login atau registrasi.',
      },
      {
        question: 'Apakah TaniBeras melayani pengiriman ke luar Malang?',
        answer:
          'Untuk sementara, layanan TaniBeras hanya tersedia bagi pelanggan di wilayah Kota Malang dan Kabupaten Malang.',
      },
    ],
  },
  prices: {
    eyebrow: 'Referensi Harga Malang',
    h1: 'Informasi Harga Beras Medium di Malang',
    lead: 'Gunakan halaman ini sebagai referensi estimasi awal harga Beras Medium di wilayah Malang. Karena harga beras bersifat dinamis, pastikan selalu mengonfirmasi harga terbaru melalui WhatsApp sebelum membeli.',
    cardLabel: 'Beras Medium · Estimasi Referensi',
    updatedLabel: 'Tanggal pembaruan konfigurasi',
    estimateBadge: 'Estimasi Pasar (Bukan Harga Jual Resmi)',
    perKgLabel: 'Estimasi per Kilogram',
    calcTitle: 'Kalkulator Estimasi Kemasan',
    calcSubtitle:
      'Hitung perkiraan biaya berdasarkan berat kemasan yang ingin Anda tanyakan melalui WhatsApp.',
    weightSelectLabel: 'Pilih berat kemasan',
    customWeightLabel: 'Atau masukkan berat lain (kg)',
    resultLabel: 'Perkiraan Total Estimasi',
    askLatestBtn: 'Tanya Harga Terbaru via WhatsApp',
    disclaimerTitle: 'Catatan Penting & Disclaimer Harga',
    disclaimerBody:
      'Harga yang ditampilkan merupakan estimasi dan dapat berubah mengikuti kondisi pasar, ketersediaan stok, dan biaya distribusi.',
    factorsTitle: 'Faktor yang Memengaruhi Harga Beras di Malang',
    factorsIntro:
      'Harga beras medium di tingkat rumah tangga tidak selalu tetap sepanjang tahun. Beberapa faktor umum yang memengaruhi perubahan harga meliputi:',
    factors: [
      {
        title: 'Musim Panen dan Pasokan Gabah',
        desc: 'Saat masa panen raya, pasokan gabah meningkat sehingga harga cenderung lebih stabil. Di luar musim panen, harga bisa ikut naik.',
      },
      {
        title: 'Ketersediaan Stok di Pasar',
        desc: 'Perimbangan antara permintaan rumah tangga dan ketersediaan stok distributor menentukan pergerakan harga harian maupun mingguan.',
      },
      {
        title: 'Biaya Pengeringan dan Distribusi',
        desc: 'Proses pascapanen, pengemasan, serta biaya angkut menuju Kota Malang dan Kabupaten Malang turut memengaruhi harga akhir.',
      },
      {
        title: 'Cuaca dan Kondisi Lapangan',
        desc: 'Curah hujan tinggi dapat memperlambat proses panen dan pengeringan gabah sehingga berpengaruh pada biaya pengolahan.',
      },
    ],
    relatedLinksTitle: 'Informasi Terkait',
    faqTitle: 'Pertanyaan Seputar Harga Beras Medium Malang',
    faqItems: [
      {
        question: 'Seberapa sering harga beras medium bisa berubah?',
        answer:
          'Harga beras dapat berubah mengikuti perkembangan pasar, musim panen, dan ketersediaan stok. Karena itu selalu konfirmasi harga hari ini langsung melalui WhatsApp.',
      },
      {
        question: 'Apakah kalkulator kemasan sudah termasuk ongkos kirim?',
        answer:
          'Belum. Angka kalkulator hanya perkiraan nilai beras berdasarkan estimasi per kilogram. Biaya pengiriman di Kota Malang atau Kabupaten Malang dikonfirmasi melalui WhatsApp.',
      },
    ],
  },
  about: {
    eyebrow: 'Profil TaniBeras',
    h1: 'Mengenal TaniBeras',
    lead: 'TaniBeras hadir sebagai penyedia informasi dan layanan pemesanan Beras Medium untuk masyarakat Kota Malang dan Kabupaten Malang melalui komunikasi WhatsApp yang praktis dan langsung.',
    sections: [
      {
        title: 'Fokus pada Satu Produk: Beras Medium',
        body: 'Alih-alih menampilkan terlalu banyak kategori yang membingungkan, TaniBeras memilih fokus pada satu produk utama yaitu Beras Medium. Pendekatan ini membantu menjaga kejelasan informasi produk, memudahkan perbandingan estimasi harga, dan menyederhanakan proses pemesanan bagi keluarga maupun pembeli rutin di Malang.',
      },
      {
        title: 'Melayani Wilayah Kota Malang dan Kabupaten Malang',
        body: 'Cakupan layanan TaniBeras difokuskan khusus untuk wilayah Kota Malang dan Kabupaten Malang. Pembatasan wilayah ini bertujuan agar informasi ketersediaan serta koordinasi pengiriman dapat dikomunikasikan secara lebih jelas kepada setiap pembeli.',
      },
      {
        title: 'Pemesanan Langsung Tanpa Login',
        body: 'Seluruh proses tanya harga, pengecekan stok, dan pemesanan dilakukan langsung melalui WhatsApp resmi 085190861712. Anda tidak perlu membuat akun, masuk ke sistem checkout online, atau mengisi formulir registrasi yang panjang.',
      },
    ],
    principlesTitle: 'Komitmen Pelayanan TaniBeras',
    principles: [
      {
        title: 'Informasi Harga yang Jujur',
        desc: 'Estimasi yang ditampilkan selalu diberi keterangan sebagai estimasi pasar, bukan harga jual resmi, sehingga tidak menyesatkan calon pembeli.',
      },
      {
        title: 'Komunikasi Langsung',
        desc: 'Tanya jawab mengenai stok, berat kemasan yang tersedia, serta detail pengantaran dijawab langsung melalui WhatsApp.',
      },
      {
        title: 'Edukasi yang Bermanfaat',
        desc: 'Website ini dilengkapi informasi pertanian, pengolahan gabah, dan artikel penyimpanan beras agar pembeli lebih memahami produk yang dikonsumsi.',
      },
    ],
    imageAlt: 'Beras medium bersih yang ditakar di atas meja kayu bersama tangkai padi',
    ctaTitle: 'Ingin Menanyakan Stok atau Harga Beras Medium?',
    ctaDesc:
      'Hubungi admin TaniBeras melalui WhatsApp untuk mendapatkan informasi terbaru sesuai lokasi Anda di Kota Malang atau Kabupaten Malang.',
    ctaBtn: 'Hubungi via WhatsApp',
    ctaPrices: 'Lihat Estimasi Harga',
  },
  agriculture: {
    eyebrow: 'Edukasi Pertanian Indonesia',
    h1: 'Mengenal Pertanian dan Beras Indonesia',
    lead: 'Memahami perjalanan beras dari sawah hingga ke meja makan membantu keluarga memilih, menyimpan, dan memanfaatkan beras medium secara lebih bijak.',
    sections: [
      {
        id: 'budidaya-padi',
        eyebrow: 'Tahap 01',
        title: 'Proses Pertanian Padi di Sawah',
        paragraphs: [
          'Beras yang dikonsumsi sehari-hari berasal dari tanaman padi (Oryza sativa) yang ditanam pada lahan sawah berpengairan maupun tadah hujan. Di wilayah dataran tinggi dan lembah Indonesia termasuk Jawa Timur, siklus budidaya dimulai dari pengolahan tanah, penyemaian benih, hingga penanaman bibit muda.',
          'Selama masa pertumbuhan, pengaturan air, nutrisi tanah, dan pengendalian hama menjadi penentu utama kesehatan malai padi. Perubahan cuaca seperti curah hujan yang terlalu tinggi atau kemarau panjang sangat memengaruhi waktu tanam maupun hasil panen.',
        ],
        imageBase: '/images/pertanian-padi-indonesia',
        imageAlt: 'Persawahan terasering Indonesia saat pagi hari dengan latar pegunungan',
      },
      {
        id: 'proses-panen',
        eyebrow: 'Tahap 02',
        title: 'Mengenal Waktu dan Proses Panen Padi',
        paragraphs: [
          'Padi umumnya dipanen ketika sebagian besar bulir pada malai telah menguning merata. Waktu panen yang tepat penting karena memengaruhi tingkat kepatahan butir saat proses penggilingan.',
          'Setelah dipotong, gabah dipisahkan dari tangkainya (perontokan). Gabah basah hasil panen harus segera ditangani agar tidak lembap terlalu lama dan tetap terjaga kondisinya.',
        ],
        imageBase: '/images/proses-panen-padi',
        imageAlt: 'Malai padi menguning berembun di sawah Indonesia pada pagi hari',
      },
      {
        id: 'pengolahan-gabah',
        eyebrow: 'Tahap 03',
        title: 'Pengeringan dan Pengolahan Gabah Menjadi Beras',
        paragraphs: [
          'Gabah yang baru dipanen dikeringkan terlebih dahulu, baik dengan penjemuran sinar matahari maupun mesin pengering, hingga mencapai kondisi yang cukup kering untuk digiling. Pengeringan yang baik membantu mencegah beras mudah hancur dan mengurangi risiko bau apek.',
          'Setelah kering, gabah masuk ke proses pengupasan sekam (pecah kulit) dan penyosohan (pemisahan lapisan bekatul sesuai tingkat giling). Tahap akhir ini menghasilkan beras siap masak dengan karakteristik butir yang sesuai jenis pengolahannya.',
        ],
        imageBase: '/images/pengolahan-gabah-beras',
        imageAlt: 'Penjemuran gabah dan beras di atas anyaman bambu di halaman pedesaan Indonesia',
      },
      {
        id: 'mengenal-beras-medium',
        eyebrow: 'Tahap 04',
        title: 'Mengenal Beras Medium untuk Konsumsi Harian',
        paragraphs: [
          'Beras medium merupakan kelompok beras yang paling umum dipilih rumah tangga di Indonesia karena keseimbangan antara harga dan fungsi untuk konsumsi harian. Berbeda dari beras kelas khusus, beras medium dapat memiliki sedikit variasi ukuran butir atau tingkat kepatahan ringan yang tetap layak dan wajar untuk masakan sehari-hari.',
          'Saat memilih beras medium, perhatikan kesegaran aroma alami, kebersihan dari kerikil atau sekam berlebih, serta kondisi kemasan yang kering dan rapat.',
        ],
        imageBase: '/images/beras-medium-malang',
        imageAlt: 'Bulir beras medium bersih dalam mangkuk keramik dengan sendok kayu',
      },
      {
        id: 'penyimpanan-beras',
        eyebrow: 'Tahap 05',
        title: 'Informasi Penyimpanan Beras di Rumah',
        paragraphs: [
          'Penyimpanan yang tepat menjaga beras tetap bersih dan mengurangi risiko kemunculan kutu atau jamur. Gunakan wadah tertutup rapat dari kaca, keramik, atau plastik food-grade yang diletakkan di tempat kering, sejuk, dan tidak terkena sinar matahari langsung.',
          'Hindari meletakkan karung beras langsung menempel pada lantai lembap. Gunakan alas kayu atau rak penyimpanan serta terapkan sistem pakai stok lama lebih dulu agar beras selalu segar saat dimasak.',
        ],
        imageBase: '/images/penyimpanan-beras-rumah',
        imageAlt: 'Toples kaca dan keramik kedap udara berisi beras medium di dapur rumah',
      },
    ],
    qualityTitle: 'Panduan Edukasi Mengecek Kualitas Beras',
    qualityIntro:
      'Berikut beberapa hal praktis yang dapat Anda periksa saat menilai beras medium untuk kebutuhan rumah tangga:',
    qualityChecklist: [
      {
        title: 'Aroma Alami',
        desc: 'Beras yang baik memiliki aroma segar ringan khas padi, tidak berbau apek atau menyengat.',
      },
      {
        title: 'Kebersihan Fisik',
        desc: 'Periksa agar bebas dari kotoran asing, sisa sekam berlebih, gumpalan, atau tanda serangan kutu.',
      },
      {
        title: 'Kondisi Kering & Tidak Lembap',
        desc: 'Butir beras terasa kering saat digenggam dan tidak meninggalkan rasa lembap atau serbuk menggumpal di tangan.',
      },
      {
        title: 'Kemasan Rapat & Terjaga',
        desc: 'Pastikan karung atau wadah tidak sobek dan tidak menyimpan sisa kelembapan dari lingkungan luar.',
      },
    ],
    ctaTitle: 'Pelajari Lebih Lanjut Seputar Beras Medium',
    ctaDesc:
      'Jelajahi informasi produk Beras Medium untuk wilayah Malang atau baca artikel panduan dapur kami.',
    ctaProducts: 'Lihat Produk Beras Medium',
    ctaArticles: 'Baca Artikel Edukasi',
  },
  articles: {
    eyebrow: 'Artikel & Panduan',
    h1: 'Artikel Seputar Beras Medium & Wilayah Malang',
    lead: 'Baca panduan praktis mengenai cara memilih beras medium, memahami estimasi harga beras di Malang, serta tips penyimpanan untuk kebutuhan rumah tangga.',
    readMore: 'Baca Selengkapnya',
    publishedLabel: 'Dipublikasikan',
    updatedLabel: 'Diperbarui',
    backToAll: 'Kembali ke Semua Artikel',
    relatedTitle: 'Artikel Lainnya',
    ctaTitle: 'Butuh Informasi Stok atau Harga Beras Medium?',
    ctaDesc:
      'Tanyakan langsung kepada admin TaniBeras melalui WhatsApp untuk wilayah Kota Malang dan Kabupaten Malang.',
    ctaBtn: 'Tanya Harga via WhatsApp',
    minReadSuffix: 'menit baca',
  },
  contact: {
    eyebrow: 'Kontak & Pemesanan',
    h1: 'Hubungi TaniBeras',
    lead: 'Seluruh pertanyaan stok, harga terbaru Beras Medium, dan pemesanan wilayah Malang dilayani langsung melalui WhatsApp resmi tanpa perlu membuat akun.',
    waLabel: 'WhatsApp Resmi',
    waNumberNote: 'Klik untuk membuka percakapan langsung dengan admin TaniBeras.',
    areaLabel: 'Wilayah Pelayanan',
    areaValue: 'Kota Malang dan Kabupaten Malang',
    areaNote: 'Layanan pengiriman hanya tersedia di wilayah Malang. Belum melayani luar Malang.',
    noEmailNote:
      'TaniBeras tidak menggunakan alamat email untuk pemesanan. Seluruh komunikasi dilakukan melalui WhatsApp resmi 085190861712.',
    formTitle: 'Buat Pesan Cepat WhatsApp',
    formSubtitle:
      'Pilih detail di bawah ini lalu kirim langsung ke WhatsApp resmi TaniBeras (opsional, tanpa login).',
    nameLabel: 'Nama Anda (opsional)',
    namePlaceholder: 'Contoh: Budi Santoso',
    regionLabel: 'Wilayah Malang',
    weightLabel: 'Perkiraan Berat Kemasan',
    notesLabel: 'Catatan / Kecamatan (opsional)',
    notesPlaceholder: 'Contoh: Lowokwaru, ingin tanya stok minggu ini',
    submitBtn: 'Kirim Pesan ke WhatsApp',
    directWaBtn: 'Chat WhatsApp Langsung',
    mapTitle: 'Area Layanan Kota Malang & Kabupaten Malang',
    mapOpenBtn: 'Buka Peta Malang',
  },
  footer: {
    summary:
      'Penyedia Beras Medium untuk kebutuhan rumah tangga di Kota Malang dan Kabupaten Malang. Seluruh pemesanan dilakukan langsung melalui WhatsApp tanpa login.',
    pagesTitle: 'Navigasi Halaman',
    infoTitle: 'Informasi',
    contactTitle: 'Kontak WhatsApp',
    askWaBtn: 'Tanya via WhatsApp',
    servesLabel: 'Melayani:',
    rightsText: 'Seluruh hak cipta dilindungi.',
    malangOnlyFooter: 'Layanan khusus Kota Malang & Kabupaten Malang',
    disclaimerShort: 'Harga yang ditampilkan di website adalah estimasi referensi.',
  },
  backToTopAria: 'Kembali ke atas halaman',
};

const enDictionary: SiteDictionary = {
  meta: {
    homeTitle: 'Medium Rice Store in Malang | TaniBeras',
    homeDescription:
      'Looking for quality medium rice at competitive prices in Malang, Indonesia? TaniBeras serves Malang City and Malang Regency with direct WhatsApp ordering.',
    aboutTitle: 'About TaniBeras | Medium Rice Supplier in Malang',
    aboutDescription:
      'Learn about TaniBeras, our focus on medium rice for Malang City and Malang Regency, and our simple direct WhatsApp ordering process.',
    productsTitle: 'Medium Rice for Sale in Malang | TaniBeras',
    productsDescription:
      'TaniBeras focuses on medium rice for everyday household needs in Malang. Check estimated prices and ask availability directly via WhatsApp.',
    pricesTitle: 'Medium Rice Prices in Malang | TaniBeras',
    pricesDescription:
      'View estimated medium rice prices in Malang, Indonesia. Contact TaniBeras via WhatsApp for the latest pricing and stock availability.',
    agricultureTitle: 'Indonesian Rice & Agriculture Guide | TaniBeras',
    agricultureDescription:
      'Educational overview of Indonesian rice farming, harvesting, grain processing, medium rice basics, and practical home rice storage tips.',
    articlesTitle: 'Medium Rice Articles & Buying Guides | TaniBeras',
    articlesDescription:
      'Read practical guides on choosing medium rice, understanding rice prices in Malang, storing rice safely at home, and household buying tips.',
    contactTitle: 'Contact TaniBeras | WhatsApp Rice Ordering in Malang',
    contactDescription:
      'Contact TaniBeras on WhatsApp 085190861712 for latest medium rice pricing, stock checks, and delivery across Malang City and Malang Regency.',
    ogAlt: 'TaniBeras.com - Medium Rice Supplier in Malang, Indonesia',
  },
  nav: {
    home: 'Home',
    about: 'About Us',
    products: 'Products',
    prices: 'Rice Prices',
    agriculture: 'Agriculture',
    articles: 'Articles',
    contact: 'Contact',
    orderCta: 'Order Now',
    brandHomeAria: 'TaniBeras Home',
    mainNavAria: 'Main Navigation',
    mobileNavAria: 'Mobile Navigation',
    openMenuAria: 'Open navigation menu',
    closeMenuAria: 'Close navigation menu',
  },
  breadcrumbs: {
    home: 'Home',
    about: 'About Us',
    products: 'Products',
    prices: 'Rice Prices',
    agriculture: 'Agriculture',
    articles: 'Articles',
    contact: 'Contact',
  },
  whatsapp: {
    defaultInquiry:
      'Hello TaniBeras, I would like to ask about the availability and price of Medium Rice for the Malang area.\nPlease share the latest price and delivery cost.',
    priceInquiry:
      'Hello TaniBeras, I would like to check today’s latest Medium Rice price and stock availability for the Malang area.',
    floatingLabel: 'WhatsApp Us',
    floatingAria: 'Contact TaniBeras on WhatsApp',
  },
  home: {
    eyebrow: 'Medium Rice · Malang City & Regency',
    h1: 'Quality Medium Rice Store in Malang',
    subheadline:
      'Meeting everyday household rice needs with reliable medium rice, competitive pricing, and simple ordering directly through WhatsApp.',
    primaryCta: 'View Product',
    secondaryCta: 'Ask Price',
    heroImageAlt: 'Green and golden terraced rice paddy fields in East Java Indonesia at sunrise',
    scopeLine: 'Medium Rice Only · Serving Malang City & Malang Regency · Order via WhatsApp without login',
    focusEyebrow: 'Single Product Focus',
    focusTitle: 'One Clear Focus: Medium Rice for Everyday Meals',
    focusDesc:
      'TaniBeras focuses solely on one core product—Medium Rice—so stock updates, price references, and WhatsApp inquiries remain simple and transparent for Malang households.',
    focusLinkProducts: 'Medium Rice Details',
    focusLinkPrices: 'Check Price Estimates',
    focusImageAlt: 'Clean raw medium rice heaped in a ceramic bowl beside a wooden scoop',
    focusItems: [
      { label: 'Product', value: 'Medium Rice' },
      { label: 'Service Area', value: 'Malang City & Regency' },
      { label: 'Ordering', value: 'Direct via WhatsApp' },
      { label: 'Login Required', value: 'No Account Needed' },
    ],
    gatewayEyebrow: 'Explore Pages',
    gatewayTitle: 'Dedicated Pages for Every Question',
    gatewaySubtitle:
      'Browse dedicated pages below for product details, price estimates, Indonesian rice education, articles, and Malang contact info.',
    gatewayCards: [
      {
        pageKey: 'products',
        title: 'Medium Rice Product',
        desc: 'Complete details about Medium Rice, reference pack weights, and direct stock inquiry.',
        cta: 'Open Product Page',
      },
      {
        pageKey: 'prices',
        title: 'Rice Prices in Malang',
        desc: 'Estimated per-kilogram pricing, pack weight calculator, update date, and clear disclaimer.',
        cta: 'View Price Estimates',
      },
      {
        pageKey: 'about',
        title: 'About TaniBeras',
        desc: 'Learn about our business focus, service principles, and Malang-only delivery coverage.',
        cta: 'Meet TaniBeras',
      },
      {
        pageKey: 'agriculture',
        title: 'Agriculture & Rice',
        desc: 'Educational guide on rice farming, harvesting, grain drying, and proper home storage.',
        cta: 'Read Agriculture Guide',
      },
      {
        pageKey: 'articles',
        title: 'Articles & Guides',
        desc: 'Tips for choosing medium rice, understanding Malang price factors, and keeping rice fresh.',
        cta: 'Browse Articles',
      },
      {
        pageKey: 'contact',
        title: 'Contact Malang Service',
        desc: 'Message our official WhatsApp 085190861712 directly with no login or online checkout.',
        cta: 'Contact on WhatsApp',
      },
    ],
    malangEyebrow: 'Local Service Area',
    malangTitle: 'Serving Malang City and Malang Regency',
    malangDesc:
      'We currently provide Medium Rice delivery exclusively within Malang City and Malang Regency. Confirm delivery schedules and costs directly on WhatsApp.',
    malangKotaLabel: 'Malang City',
    malangKabLabel: 'Malang Regency',
    malangCta: 'Ask About Malang Delivery',
  },
  products: {
    eyebrow: 'TaniBeras Core Product',
    h1: 'Medium Rice for Sale in Malang',
    lead: 'TaniBeras supplies medium rice for households in Malang City and Malang Regency. Check estimated pricing, confirm stock availability, and order directly via WhatsApp.',
    productName: 'Medium Rice',
    categoryLabel: 'Medium Rice',
    description:
      'An everyday rice choice suited for household cooking across the Malang area. Because TaniBeras focuses exclusively on Medium Rice, stock status and current prices can be confirmed directly through WhatsApp before ordering.',
    weightLabel: 'Reference Package Weights (subject to stock)',
    weightNote: 'Actual pack size availability is confirmed when you message us on WhatsApp.',
    estimateLabel: 'Estimated Market Reference',
    perKgUnit: '/ kg',
    packageEstimatePrefix: 'Estimate for',
    disclaimer:
      'Displayed prices are estimates and may change depending on market conditions, stock availability, and distribution costs. Please confirm current pricing via WhatsApp.',
    askPriceBtn: 'Ask Price via WhatsApp',
    seePricePageBtn: 'Open Rice Prices Page',
    qtyLabel: 'Number of Bags',
    regionLabel: 'Delivery Area',
    regionCity: 'Malang City',
    regionRegency: 'Malang Regency',
    notesTitle: 'What to Confirm Before Ordering',
    notesItems: [
      'Latest Medium Rice price on the day you order.',
      'Current stock and available package weights.',
      'Your district in Malang City or Malang Regency.',
      'Estimated delivery schedule and shipping fee.',
    ],
    faqTitle: 'Common Questions About Medium Rice in Malang',
    faqItems: [
      {
        question: 'Does TaniBeras sell other rice types besides Medium Rice?',
        answer:
          'No. TaniBeras currently focuses exclusively on one core product—Medium Rice—for customers in Malang City and Malang Regency.',
      },
      {
        question: 'Is the displayed price an official fixed selling price?',
        answer:
          'No. It is a market reference estimate and may change based on stock and market conditions. Always confirm the latest price via WhatsApp.',
      },
      {
        question: 'How do I place an order?',
        answer:
          'Tap Ask Price via WhatsApp, share your preferred quantity or weight and your Malang location. No login or account registration is required.',
      },
      {
        question: 'Do you deliver outside Malang?',
        answer:
          'Not currently. Service is available exclusively within Malang City and Malang Regency.',
      },
    ],
  },
  prices: {
    eyebrow: 'Malang Price Reference',
    h1: 'Medium Rice Price Information in Malang',
    lead: 'Use this page as an initial reference estimate for medium rice in Malang. Because rice prices fluctuate, please confirm the latest rate on WhatsApp before purchasing.',
    cardLabel: 'Medium Rice · Reference Estimate',
    updatedLabel: 'Configuration updated date',
    estimateBadge: 'Market Estimate (Not an Official Fixed Price)',
    perKgLabel: 'Estimate per Kilogram',
    calcTitle: 'Package Estimate Calculator',
    calcSubtitle:
      'Calculate a rough estimate for the pack weight you want to ask about on WhatsApp.',
    weightSelectLabel: 'Choose package weight',
    customWeightLabel: 'Or enter another weight (kg)',
    resultLabel: 'Estimated Total',
    askLatestBtn: 'Ask Latest Price via WhatsApp',
    disclaimerTitle: 'Important Price Disclaimer',
    disclaimerBody:
      'Displayed prices are estimates and may change depending on market conditions, stock availability, and distribution costs.',
    factorsTitle: 'Factors Affecting Rice Prices in Malang',
    factorsIntro:
      'Household medium rice prices change throughout the year. Common factors influencing local price movement include:',
    factors: [
      {
        title: 'Harvest Cycles and Paddy Supply',
        desc: 'During main harvest periods supply increases and prices tend to stabilize. Between harvests prices can move upward.',
      },
      {
        title: 'Local Market Stock Availability',
        desc: 'The balance between household demand and distributor stock shapes daily and weekly rice pricing.',
      },
      {
        title: 'Drying and Distribution Costs',
        desc: 'Post-harvest drying, packaging, and transport costs into Malang City and Malang Regency contribute to final pricing.',
      },
      {
        title: 'Weather Conditions',
        desc: 'Heavy rainfall can slow harvesting and grain drying, increasing handling effort and cost.',
      },
    ],
    relatedLinksTitle: 'Related Pages',
    faqTitle: 'Questions About Medium Rice Pricing',
    faqItems: [
      {
        question: 'How often can medium rice prices change?',
        answer:
          'Prices can shift with market demand, harvest seasons, and stock availability. Always confirm today’s price on WhatsApp.',
      },
      {
        question: 'Does the calculator include delivery fees?',
        answer:
          'No. The calculator only estimates rice value based on the per-kilogram reference figure. Delivery fees within Malang are confirmed via WhatsApp.',
      },
    ],
  },
  about: {
    eyebrow: 'About TaniBeras',
    h1: 'Getting to Know TaniBeras',
    lead: 'TaniBeras provides Medium Rice information and direct WhatsApp ordering for households across Malang City and Malang Regency.',
    sections: [
      {
        title: 'Focused on One Product: Medium Rice',
        body: 'Rather than cluttering the catalog with many categories, TaniBeras concentrates on one core product—Medium Rice. This keeps product information, price references, and stock inquiries clear for every customer in Malang.',
      },
      {
        title: 'Dedicated to Malang City and Malang Regency',
        body: 'Our service scope is focused strictly on Malang City and Malang Regency so availability checks and delivery coordination stay straightforward and clear.',
      },
      {
        title: 'Simple WhatsApp Ordering Without Login',
        body: 'All price inquiries, stock checks, and orders happen directly through WhatsApp at 085190861712. No account sign-up or online checkout is required.',
      },
    ],
    principlesTitle: 'Our Service Commitments',
    principles: [
      {
        title: 'Transparent Price Labeling',
        desc: 'Estimated prices are always clearly marked as market references rather than fixed official prices.',
      },
      {
        title: 'Direct Communication',
        desc: 'Questions about stock, available pack sizes, and Malang delivery details are handled directly on WhatsApp.',
      },
      {
        title: 'Useful Educational Content',
        desc: 'We publish clear guides on Indonesian rice farming, post-harvest handling, and home rice storage.',
      },
    ],
    imageAlt: 'Medium rice beside a wooden scoop and golden rice stalks on an oak table',
    ctaTitle: 'Have Questions About Medium Rice Stock or Pricing?',
    ctaDesc:
      'Message TaniBeras on WhatsApp for the latest details covering Malang City and Malang Regency.',
    ctaBtn: 'Contact on WhatsApp',
    ctaPrices: 'View Price Estimates',
  },
  agriculture: {
    eyebrow: 'Indonesian Agriculture Guide',
    h1: 'Understanding Indonesian Rice & Agriculture',
    lead: 'Learning how rice moves from paddy fields to your kitchen helps households choose, store, and use medium rice more effectively.',
    sections: [
      {
        id: 'rice-farming',
        eyebrow: 'Stage 01',
        title: 'How Paddy Rice Is Grown in Indonesia',
        paragraphs: [
          'Everyday rice comes from paddy plants (Oryza sativa) cultivated across irrigated terraces and lowland fields. Across Indonesia, including East Java, farming begins with soil preparation, seedling nurseries, and careful transplanting.',
          'Water management, soil nutrients, and weather patterns strongly shape grain development and harvest timing.',
        ],
        imageBase: '/images/pertanian-padi-indonesia',
        imageAlt: 'Terraced Indonesian rice paddies at sunrise with mountain backdrop',
      },
      {
        id: 'harvesting',
        eyebrow: 'Stage 02',
        title: 'Harvest Timing and Field Handling',
        paragraphs: [
          'Paddy is typically harvested once most grains on each panicle ripen evenly. Proper harvest timing reduces grain breakage later during milling.',
          'After reaping, unhusked paddy is threshed from stalks and handled promptly to avoid excess moisture.',
        ],
        imageBase: '/images/proses-panen-padi',
        imageAlt: 'Ripe golden-green rice panicles with morning dew in Indonesia',
      },
      {
        id: 'grain-processing',
        eyebrow: 'Stage 03',
        title: 'Drying and Processing Paddy into Rice',
        paragraphs: [
          'Freshly harvested paddy must be dried under sunlight or mechanical dryers before milling. Proper drying protects grain integrity and helps prevent musty odors.',
          'Once dried, husks are removed and bran layers are polished according to the desired milling grade, producing rice ready for home cooking.',
        ],
        imageBase: '/images/pengolahan-gabah-beras',
        imageAlt: 'Harvested paddy and white rice drying on woven bamboo mats',
      },
      {
        id: 'understanding-medium-rice',
        eyebrow: 'Stage 04',
        title: 'Understanding Medium Rice for Daily Cooking',
        paragraphs: [
          'Medium rice is widely chosen for everyday Indonesian household meals because it balances affordability and practicality. Minor grain size variation or light breakage is normal for this grade.',
          'When evaluating medium rice, look for a clean natural scent, minimal debris or excess husk, and dry intact packaging.',
        ],
        imageBase: '/images/beras-medium-malang',
        imageAlt: 'Clean raw medium rice grains in a ceramic stoneware bowl',
      },
      {
        id: 'home-storage',
        eyebrow: 'Stage 05',
        title: 'Storing Rice Safely at Home',
        paragraphs: [
          'Airtight containers made of glass, ceramic, or food-grade plastic keep rice dry and help deter pests and moisture buildup. Store containers away from direct sunlight and floor dampness.',
          'Using older rice before opening new stock keeps your pantry fresh throughout the month.',
        ],
        imageBase: '/images/penyimpanan-beras-rumah',
        imageAlt: 'Airtight glass jars and ceramic canister storing medium rice on a kitchen counter',
      },
    ],
    qualityTitle: 'Practical Rice Quality Checklist',
    qualityIntro:
      'Use these straightforward checks when evaluating medium rice for household use:',
    qualityChecklist: [
      {
        title: 'Natural Fresh Scent',
        desc: 'Good rice carries a light, clean grain aroma without any musty or sharp odor.',
      },
      {
        title: 'Visual Cleanliness',
        desc: 'Check that grains are free from foreign debris, heavy husk residue, clumps, or visible insects.',
      },
      {
        title: 'Dry Texture',
        desc: 'Grains should feel dry in hand without leaving damp powder or sticky residue.',
      },
      {
        title: 'Intact Packaging',
        desc: 'Ensure bags or containers remain sealed and dry during storage.',
      },
    ],
    ctaTitle: 'Explore More About Medium Rice',
    ctaDesc:
      'Visit our Medium Rice product page for Malang ordering or browse our educational articles.',
    ctaProducts: 'View Medium Rice Product',
    ctaArticles: 'Read Buying Guides',
  },
  articles: {
    eyebrow: 'Articles & Guides',
    h1: 'Medium Rice Guides & Malang Insights',
    lead: 'Practical articles covering how to choose medium rice, understand Malang pricing factors, and store rice cleanly at home.',
    readMore: 'Read Article',
    publishedLabel: 'Published',
    updatedLabel: 'Updated',
    backToAll: 'Back to All Articles',
    relatedTitle: 'More Articles',
    ctaTitle: 'Need Latest Medium Rice Pricing or Stock?',
    ctaDesc:
      'Message TaniBeras directly on WhatsApp for inquiries across Malang City and Malang Regency.',
    ctaBtn: 'Ask Price via WhatsApp',
    minReadSuffix: 'min read',
  },
  contact: {
    eyebrow: 'Contact & Orders',
    h1: 'Contact TaniBeras',
    lead: 'All stock checks, latest Medium Rice price inquiries, and Malang orders are handled directly via WhatsApp without login.',
    waLabel: 'Official WhatsApp',
    waNumberNote: 'Tap to start a direct chat with TaniBeras.',
    areaLabel: 'Service Area',
    areaValue: 'Malang City and Malang Regency',
    areaNote: 'Delivery is available exclusively within the Malang area.',
    noEmailNote:
      'TaniBeras does not use email for ordering. All inquiries are handled directly via WhatsApp 085190861712.',
    formTitle: 'Quick WhatsApp Inquiry Builder',
    formSubtitle:
      'Optionally fill in the details below to pre-fill your WhatsApp message (no account needed).',
    nameLabel: 'Your Name (optional)',
    namePlaceholder: 'Example: Andi Wijaya',
    regionLabel: 'Malang Area',
    weightLabel: 'Reference Pack Weight',
    notesLabel: 'Notes / District (optional)',
    notesPlaceholder: 'Example: Lowokwaru, checking availability this week',
    submitBtn: 'Send Message on WhatsApp',
    directWaBtn: 'Chat on WhatsApp Directly',
    mapTitle: 'Malang City & Malang Regency Service Area',
    mapOpenBtn: 'Open Malang Map',
  },
  footer: {
    summary:
      'Medium Rice supplier serving households across Malang City and Malang Regency. Order directly through WhatsApp with no login.',
    pagesTitle: 'Pages',
    infoTitle: 'Information',
    contactTitle: 'WhatsApp Contact',
    askWaBtn: 'Ask via WhatsApp',
    servesLabel: 'Serving:',
    rightsText: 'All rights reserved.',
    malangOnlyFooter: 'Exclusive to Malang City & Malang Regency',
    disclaimerShort: 'Displayed prices are market reference estimates.',
  },
  backToTopAria: 'Back to top',
};

export function getDictionary(locale: Locale): SiteDictionary {
  return locale === 'en' ? enDictionary : idDictionary;
}
