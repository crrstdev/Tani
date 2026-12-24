import type { Locale } from '@/lib/i18n';
import type { RiceProduct } from './products';

export interface TranslatedProduct {
  id: string;
  name: string;
  qualityLabel: string;
  categoryLabel: string;
  variety: string;
  textureNote: string;
  description: string;
  imageAlt: string;
}

export interface SiteDictionary {
  meta: {
    homeTitle: string;
    homeDescription: string;
    productsTitle: string;
    productsDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    contactTitle: string;
    contactDescription: string;
    articlesTitle: string;
    articlesDescription: string;
    ogAlt: string;
  };
  whatsapp: {
    adminGreeting: string;
    orderGreeting: string;
  };
  nav: {
    home: string;
    about: string;
    products: string;
    farming: string;
    articles: string;
    contact: string;
    searchAria: string;
    orderCta: string;
    openMenuAria: string;
    closeMenuAria: string;
    brandHomeAria: string;
    mainNavAria: string;
    mobileNavAria: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    h1: string;
    subheadline: string;
    exploreCta: string;
    contactCta: string;
    qualityBadge: string;
    partnerSummary: string;
    harvestSummary: string;
    storyBtnAria: string;
    storyCaption: string;
    qualityCardTitle: string;
    qualityCardDesc: string;
    qualityCardFooter: string;
    orderShortCta: string;
    ecosystemLabel: string;
    ecosystemNote: string;
    storyModalCloseAria: string;
    storyModalEyebrow: string;
    storyModalTitle: string;
    storyModalBody: string;
    storyModalClose: string;
    storyModalCta: string;
    heroImageAlt: string;
    farmerImageAlt: string;
  };
  partners: { id: string; name: string; role: string }[];
  gallery: {
    eyebrow: string;
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    items: {
      id: string;
      title: string;
      description: string;
      image: string;
      imageAlt: string;
    }[];
  };
  impact: {
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    footnote: string;
    metrics: {
      id: string;
      target: number;
      suffix: string;
      label: string;
      detail: string;
    }[];
  };
  catalog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchAria: string;
    clearSearchAria: string;
    sortAria: string;
    sortDefault: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    filterAll: string;
    filterMedium: string;
    filterSuper: string;
    filterTablistAria: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetBtn: string;
    perKgUnit: string;
    marketEstimateLabel: string;
    confirmedPriceLabel: string;
    marketRefSuffix: string;
    selectPackaging: string;
    packageCalcLabel: string;
    perBagUnit: string;
    quantityLabel: string;
    decreaseQtyAria: string;
    increaseQtyAria: string;
    askWaBtn: string;
    contactAdminBtn: string;
    customizeAria: string;
    customizeTitle: string;
    priceDisclaimer: string;
    deliveryNotice: string;
    viewAllPageLink: string;
  };
  products: Record<string, TranslatedProduct>;
  whyChoose: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      id: string;
      number: string;
      title: string;
      description: string;
      iconName: 'shield-check' | 'sprout' | 'factory' | 'truck';
    }[];
  };
  farming: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tablistAria: string;
    stagePrefix: string;
    stageOf: string;
    prevBtn: string;
    nextBtn: string;
    stages: {
      step: number;
      title: string;
      shortLabel: string;
      summary: string;
      checkpoint: string;
      image: string;
      imageAlt: string;
      iconName: 'shovel' | 'sprout' | 'droplets' | 'wheat' | 'cog' | 'package' | 'truck';
    }[];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    paragraphs: string[];
    highlights: string[];
    principleLabel: string;
    principleBody: string;
    consultCta: string;
    viewProductsCta: string;
    farmerAlt: string;
    millingAlt: string;
  };
  localSeo: {
    eyebrow: string;
    title: string;
    description: string;
    deliveryOnlyTag: string;
    cards: {
      id: string;
      title: string;
      description: string;
      linkLabel: string;
      linkType: 'products' | 'articles' | 'whatsapp';
    }[];
  };
  articles: {
    eyebrow: string;
    title: string;
    subtitle: string;
    readMore: string;
    viewAllArticles: string;
    backToList: string;
    backToArticlesList: string;
    relatedProductsTitle: string;
    relatedProductsDesc: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaBtn: string;
    otherArticlesTitle: string;
    breadcrumbHome: string;
    breadcrumbArticles: string;
  };
  servingMalang: {
    badgeLabel: string;
    title: string;
    subtitle: string;
    kotaMalangTitle: string;
    kabupatenMalangTitle: string;
    andSurrounding: string;
    deliveryNotice: string;
    askWaBtn: string;
    contactAdminBtn: string;
    checkFormBtn: string;
    mapHeaderTitle: string;
    mapHeaderNote: string;
    mapIframeTitle: string;
    mapsExternalLabel: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      id: string;
      question: string;
      answer: string;
    }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    askWaBtn: string;
    contactAdminBtn: string;
    waOfficialLabel: string;
    waOfficialDesc: string;
    serviceAreaLabel: string;
    serviceAreaDesc: string;
    hoursLabel: string;
    hoursValue: string;
    openQuickForm: string;
  };
  footer: {
    summary: string;
    askWaBtn: string;
    navTitle: string;
    areaMalangLink: string;
    categoriesTitle: string;
    contactTitle: string;
    servesLabel: string;
    rightsText: string;
    malangOnlyFooter: string;
    pagesTitle: string;
    aboutLink: string;
    productsLink: string;
    articlesLink: string;
    contactLink: string;
  };
  orderModal: {
    eyebrow: string;
    title: string;
    closeAria: string;
    productLabel: string;
    packagingLabel: string;
    quantityLabel: string;
    decreaseAria: string;
    increaseAria: string;
    regionLabel: string;
    regionKota: string;
    regionKabupaten: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    summaryTitle: string;
    productRow: string;
    perKgRow: string;
    packageRow: string;
    qtyRow: string;
    bagsWord: string;
    bagWord: string;
    totalRow: string;
    previewLabel: string;
    copyBtn: string;
    copiedBtn: string;
    submitBtn: string;
    directAdminBtn: string;
    readyTitle: string;
    openWaLink: string;
  };
  searchModal: {
    dialogAria: string;
    srLabel: string;
    placeholder: string;
    closeAria: string;
    productsHeading: string;
    productsEmpty: string;
    askPriceShort: string;
    articlesHeading: string;
    articlesEmpty: string;
  };
  floating: {
    askPriceLabel: string;
    askPriceAria: string;
    waAria: string;
    backToTopAria: string;
    backToTopTitle: string;
  };
  breadcrumbs: {
    home: string;
    products: string;
    about: string;
    contact: string;
    articles: string;
  };
}

export const TRANSLATIONS: Record<Locale, SiteDictionary> = {
  id: {
    meta: {
      homeTitle: 'TaniBeras - Toko Beras Murah & Berkualitas di Malang',
      homeDescription:
        'Cari beras berkualitas dengan harga bersaing di Malang? TaniBeras melayani pemesanan beras premium dan medium untuk wilayah Kota Malang dan Kabupaten Malang. Tanya harga langsung via WhatsApp.',
      productsTitle: 'Katalog Beras Premium & Medium Malang (5 Kg & 10 Kg)',
      productsDescription:
        'Jelajahi pilihan Beras Medium II, Medium I, Super II, dan Super I berkualitas di Malang. Cek estimasi harga pasar per kg, 5 kg, dan 10 kg lalu pesan via WhatsApp.',
      aboutTitle: 'Tentang TaniBeras - Supplier Beras Pilihan Wilayah Malang',
      aboutDescription:
        'Kenali komitmen TaniBeras dalam menghubungkan petani padi pilihan dengan kebutuhan beras berkualitas untuk masyarakat Kota Malang dan Kabupaten Malang.',
      contactTitle: 'Kontak & Area Pengiriman Beras Malang | WhatsApp Resmi',
      contactDescription:
        'Hubungi WhatsApp resmi TaniBeras 0851-9086-1712 untuk tanya harga beras Malang terbaru, stok harian, dan pengiriman khusus Kota serta Kabupaten Malang.',
      articlesTitle: 'Artikel & Panduan Seputar Beras Berkualitas Malang',
      articlesDescription:
        'Baca panduan memilih beras berkualitas, jenis beras premium dan medium, tips menyimpan beras bebas kutu, serta info harga beras di wilayah Malang.',
      ogAlt: 'TaniBeras.com - Toko beras berkualitas khusus wilayah Kota dan Kabupaten Malang',
    },
    whatsapp: {
      adminGreeting:
        'Halo Admin TaniBeras, saya ingin berkonsultasi mengenai ketersediaan beras dan pengiriman untuk wilayah Malang.',
      orderGreeting:
        'Halo TaniBeras, saya ingin menanyakan harga terbaru, stok beras, dan informasi pengiriman untuk wilayah Malang.',
    },
    nav: {
      home: 'Beranda',
      about: 'Tentang Kami',
      products: 'Produk',
      farming: 'Pertanian',
      articles: 'Artikel',
      contact: 'Kontak',
      searchAria: 'Cari produk dan artikel',
      orderCta: 'Pesan Sekarang',
      openMenuAria: 'Buka menu navigasi',
      closeMenuAria: 'Tutup menu navigasi',
      brandHomeAria: 'Beranda TaniBeras',
      mainNavAria: 'Navigasi utama',
      mobileNavAria: 'Navigasi seluler',
      languageLabel: 'Pilih bahasa',
    },
    hero: {
      eyebrow: 'Toko & Supplier Beras Khusus Wilayah Malang Raya',
      h1: 'Jual Beras Berkualitas untuk Keluarga Indonesia',
      subheadline:
        'Menghadirkan pilihan beras Medium dan Super berkualitas dengan harga bersaing untuk rumah tangga, warung makan, dan pelaku usaha di Kota Malang & Kabupaten Malang.',
      exploreCta: 'Jelajahi Produk',
      contactCta: 'Hubungi Kami',
      qualityBadge: 'Kadar Air Terjaga < 14%',
      partnerSummary: 'Kemitraan Petani Lokal',
      harvestSummary: 'Layanan Khusus Wilayah Malang',
      storyBtnAria: 'Lihat cerita kualitas panen petani mitra',
      storyCaption: 'Cerita Panen Petani Mitra',
      qualityCardTitle: 'Standar Beras Pilihan',
      qualityCardDesc:
        'Gabah disortir ketat dengan kadar air terjaga < 14%, tanpa pemutih, menghasilkan nasi pulen alami dan bersih.',
      qualityCardFooter: 'Mutu Terjaga · Siap Kirim',
      orderShortCta: 'Pesan',
      ecosystemLabel: 'Jaringan Ekosistem Agrikultur Terintegrasi',
      ecosystemNote: 'Melayani Kota Malang & Kabupaten Malang',
      storyModalCloseAria: 'Tutup cerita lapangan',
      storyModalEyebrow: 'Kemitraan Lapangan · TaniBeras',
      storyModalTitle: 'Dari Lahan Petani Mitra ke Dapur Keluarga',
      storyModalBody:
        'Setiap musim tanam, tim pendamping lapangan TaniBeras bekerja sama dengan kelompok tani mulai dari pemilihan benih berkualitas, pengairan teratur, hingga panen serentak. Gabah segera diproses di fasilitas penggilingan modern sehingga kesegaran dan aroma beras tetap terjaga saat tiba di rumah Anda di Malang.',
      storyModalClose: 'Tutup',
      storyModalCta: 'Pesan Beras Sekarang',
      heroImageAlt: 'Pemandangan udara hamparan persawahan hijau Indonesia pemasok beras Malang',
      farmerImageAlt: 'Petani mitra TaniBeras memeriksa mutu bulir padi di sawah',
    },
    partners: [
      { id: 'p1', name: 'Mitra Petani Nusantara', role: 'Mitra Petani' },
      { id: 'p2', name: 'Kelompok Tani Subur Makmur', role: 'Kelompok Tani' },
      { id: 'p3', name: 'Sentra Distributor Pangan', role: 'Distributor' },
      { id: 'p4', name: 'Agro Sarana Mandiri', role: 'Supplier Pertanian' },
      { id: 'p5', name: 'Jaringan Distribusi Lestari', role: 'Mitra Distribusi' },
      { id: 'p6', name: 'Koperasi Lumbung Padi', role: 'Kelompok Tani' },
    ],
    gallery: {
      eyebrow: 'Galeri Pertanian & Pascapanen',
      titleMain: 'Keindahan dan Ketelitian Pertanian Berkelanjutan',
      titleAccent: 'dari Hasil Panen Nyata Indonesia',
      subtitle:
        'Melihat perjalanan hasil pertanian berkualitas dari proses penanaman di hamparan sawah hingga menjadi beras pilihan siap masak untuk masyarakat Malang.',
      items: [
        {
          id: 'gal-1',
          title: 'Hamparan Sawah Hijau dari Udara',
          description:
            'Lahan terasering subur dengan tata air terpadu yang menjaga kesuburan tanah sepanjang musim tanam.',
          image: '/images/hero-paddy.jpg',
          imageAlt: 'Pemandangan udara hamparan persawahan hijau yang luas di Indonesia saat pagi hari',
        },
        {
          id: 'gal-2',
          title: 'Petani Merawat & Menanam Padi',
          description:
            'Pendampingan agronomi langsung di lapangan bersama petani mitra untuk memastikan pertumbuhan bibit optimal.',
          image: '/images/farmer-field.jpg',
          imageAlt: 'Petani mitra sedang memeriksa pertumbuhan tanaman padi di sawah',
        },
        {
          id: 'gal-3',
          title: 'Proses Panen Tepat Waktu',
          description:
            'Pemanenan serentak saat bulir menguning sempurna menggunakan mesin panen terukur agar susut hasil minimal.',
          image: '/images/harvest-modern.jpg',
          imageAlt: 'Mesin pemanen padi modern beroperasi di hamparan sawah menguning',
        },
        {
          id: 'gal-4',
          title: 'Teknologi Pengolahan Gabah',
          description:
            'Pengeringan dan penggilingan modern menjaga kadar air ideal serta keutuhan setiap butir beras.',
          image: '/images/rice-milling.jpg',
          imageAlt: 'Proses penggilingan gabah menjadi beras putih bersih menggunakan mesin modern',
        },
        {
          id: 'gal-5',
          title: 'Ragam Varietas Beras Pilihan',
          description:
            'Pilihan beras putih pulen kualitas medium hingga super yang bersih alami dari sentra panen.',
          image: '/images/rice-bowls.jpg',
          imageAlt: 'Ragam varietas beras pilihan Indonesia tersaji rapi dalam mangkuk keramik',
        },
        {
          id: 'gal-6',
          title: 'Hasil Beras Siap Dikemas',
          description:
            'Pengemasan higienis kemasan 5 Kg dan 10 Kg yang mempertahankan aroma alami dan kebersihan hingga meja makan.',
          image: '/images/rice-packaging.jpg',
          imageAlt: 'Kemasan beras 5 kg dan 10 kg TaniBeras siap distribusi ke rumah tangga Malang',
        },
      ],
    },
    impact: {
      titleMain: 'Komitmen Kami',
      titleAccent: 'dalam Layanan & Kemitraan',
      subtitle:
        'TaniBeras berfokus menjaga kualitas beras, transparansi harga estimasi, serta ketepatan layanan pengiriman khusus wilayah Kota dan Kabupaten Malang.',
      footnote:
        '*Angka di atas merupakan data ilustratif kapasitas kemitraan dan dapat disesuaikan dengan laporan operasional aktual TaniBeras.com.',
      metrics: [
        {
          id: 'farmers',
          target: 8,
          suffix: 'K+',
          label: 'Petani Terhubung',
          detail: 'Target & kapasitas kemitraan petani binaan',
        },
        {
          id: 'production',
          target: 3,
          suffix: 'M+',
          label: 'Hasil Produksi (Kg)',
          detail: 'Proyeksi volume gabah & beras terkelola',
        },
        {
          id: 'regions',
          target: 7,
          suffix: '+',
          label: 'Sentra Mitra Panen',
          detail: 'Pasokan gabah terpilih untuk distribusi Malang',
        },
        {
          id: 'customers',
          target: 5,
          suffix: 'K+',
          label: 'Kapasitas Layanan',
          detail: 'Keluarga, restoran, & mitra usaha Malang',
        },
      ],
    },
    catalog: {
      eyebrow: 'Katalog Beras Pilihan · Wilayah Malang',
      title: 'Pilihan Beras Premium & Medium Terbaik',
      subtitle:
        'Pilih kualitas beras dan ukuran kemasan 5 Kg atau 10 Kg untuk melihat estimasi harga per karung secara otomatis lalu tanya stok dan harga terbaru via WhatsApp.',
      searchPlaceholder: 'Cari kualitas beras...',
      searchAria: 'Cari produk beras',
      clearSearchAria: 'Hapus pencarian katalog',
      sortAria: 'Urutkan harga produk',
      sortDefault: 'Urutan Rekomendasi',
      sortPriceAsc: 'Harga/Kg: Terendah',
      sortPriceDesc: 'Harga/Kg: Tertinggi',
      filterAll: 'Semua',
      filterMedium: 'Beras Medium',
      filterSuper: 'Beras Super',
      filterTablistAria: 'Filter kategori beras',
      emptyTitle: 'Produk tidak ditemukan',
      emptySubtitle:
        'Tidak ada varian beras yang cocok dengan kata kunci atau kategori yang dipilih.',
      resetBtn: 'Reset Filter Katalog',
      perKgUnit: '/kg',
      marketEstimateLabel: 'Estimasi Harga Pasar',
      confirmedPriceLabel: 'Harga Produk',
      marketRefSuffix: ' · Referensi Pasar Malang',
      selectPackaging: 'Pilih Kemasan',
      packageCalcLabel: 'Estimasi Kemasan',
      perBagUnit: '/karung',
      quantityLabel: 'Jumlah:',
      decreaseQtyAria: 'Kurangi jumlah karung',
      increaseQtyAria: 'Tambah jumlah karung',
      askWaBtn: 'Tanya Harga via WhatsApp',
      contactAdminBtn: 'Hubungi Admin',
      customizeAria: 'Sesuaikan detail pengiriman',
      customizeTitle: 'Isi rincian pengiriman wilayah Malang',
      priceDisclaimer:
        'Harga merupakan estimasi berdasarkan referensi pasar wilayah Malang dan dapat berubah mengikuti stok serta kondisi pasar.',
      deliveryNotice:
        'Kami melayani pemesanan dan pengiriman khusus wilayah Malang. Untuk sementara, layanan belum tersedia di luar wilayah Malang.',
      viewAllPageLink: 'Lihat Halaman Katalog Lengkap',
    },
    products: {
      'tb-medium-2': {
        id: 'tb-medium-2',
        name: 'Beras Medium II',
        qualityLabel: 'Kualitas Medium II',
        categoryLabel: 'Beras Medium',
        variety: 'Setra Ramos · Giling Bersih',
        textureNote: 'Tekstur seimbang untuk konsumsi harian keluarga & usaha kuliner',
        description:
          'Pilihan beras murah Malang berkualitas untuk konsumsi harian yang bersih tanpa bahan pemutih dengan tekstur nasi seimbang dan tidak mudah basi. Cocok untuk rumah tangga maupun warung makan.',
        imageAlt: 'Kemasan Beras Medium II 5 kg dan 10 kg TaniBeras Malang dengan bulir bersih alami',
      },
      'tb-medium-1': {
        id: 'tb-medium-1',
        name: 'Beras Medium I',
        qualityLabel: 'Kualitas Medium I',
        categoryLabel: 'Beras Medium',
        variety: 'Ciherang Pilihan · Sortasi Rapi',
        textureNote: 'Lebih pulen, butir utuh terjaga, kadar air terkontrol',
        description:
          'Varian beras medium Malang unggulan dengan tingkat keutuhan butir lebih baik dan warna putih alami. Menghasilkan nasi pulen sedang yang cocok untuk berbagai hidangan keluarga.',
        imageAlt: 'Bulir Beras Medium I hasil penggilingan modern TaniBeras Malang',
      },
      'tb-super-2': {
        id: 'tb-super-2',
        name: 'Beras Super II',
        qualityLabel: 'Kualitas Super II',
        categoryLabel: 'Beras Super',
        variety: 'Padi Pilihan · Sosoh Tinggi',
        textureNote: 'Butir bening seragam, pulen lembut, aroma alami segar',
        description:
          'Beras kelas super dengan tingkat kepatahan minimal dan proses penyosohan higienis. Menghasilkan nasi yang lembut, wangi alami, serta cocok untuk rumah tangga dan katering Malang.',
        imageAlt: 'Sajian Beras Super II TaniBeras Malang berkualitas tinggi dalam mangkuk keramik',
      },
      'tb-super-1': {
        id: 'tb-super-1',
        name: 'Beras Super I',
        qualityLabel: 'Kualitas Super I',
        categoryLabel: 'Beras Super',
        variety: 'Grade Utama · Pulen Harum',
        textureNote: 'Butir panjang kepala utuh, sangat pulen, tanpa pemutih',
        description:
          'Kualitas terbaik dalam koleksi beras premium Malang TaniBeras dari panen pilihan dengan sortasi warna presisi. Memberikan rasa nasi yang pulen, gurih alami, dan bersih di meja makan.',
        imageAlt: 'Panen padi pilihan untuk menghasilkan Beras Super I premium TaniBeras Malang',
      },
    },
    whyChoose: {
      eyebrow: 'Komitmen Mutu TaniBeras',
      title: 'Mengapa Memilih TaniBeras?',
      subtitle:
        'Setiap butir beras melewati pengawasan mutu terpadu mulai dari pemilihan gabah di lahan petani mitra hingga pengemasan higienis siap kirim ke wilayah Malang.',
      items: [
        {
          id: 'wc-1',
          number: '01',
          title: 'Seleksi Kualitas Ketat',
          description:
            'Produk dipilih dengan memperhatikan standar mutu gabah, kadar air terjaga di bawah 14%, serta keutuhan bulir di setiap tahap panen.',
          iconName: 'shield-check',
        },
        {
          id: 'wc-2',
          number: '02',
          title: 'Langsung dari Petani',
          description:
            'Mendukung hubungan kemitraan langsung dengan petani lokal dan kelompok tani tanpa rantai perantara yang panjang.',
          iconName: 'sprout',
        },
        {
          id: 'wc-3',
          number: '03',
          title: 'Pengolahan Higienis',
          description:
            'Proses pengeringan, penggilingan, penyortiran warna, dan pengemasan higienis tanpa bahan pemutih maupun pengawet.',
          iconName: 'factory',
        },
        {
          id: 'wc-4',
          number: '04',
          title: 'Distribusi Area Malang',
          description:
            'Sistem pemesanan langsung via WhatsApp yang mengutamakan pelayanan responsif dan kejelasan informasi harga untuk area Malang.',
          iconName: 'truck',
        },
      ],
    },
    farming: {
      eyebrow: 'Perjalanan Produksi Beras',
      title: 'Ketelusuran Penuh dari Sawah ke Meja Makan',
      subtitle:
        'Klik setiap tahapan di bawah untuk melihat bagaimana kami menjaga kesegaran, kebersihan, dan keaslian beras di sepanjang rantai produksi.',
      tablistAria: 'Tahapan proses pertanian beras',
      stagePrefix: 'Tahap',
      stageOf: 'dari',
      prevBtn: 'Sebelumnya',
      nextBtn: 'Berikutnya',
      stages: [
        {
          step: 1,
          title: 'Persiapan Lahan',
          shortLabel: 'Persiapan Lahan',
          summary:
            'Pengolahan tanah menggunakan pupuk organik dasar, penyeimbangan pH tanah, serta pembersihan saluran irigasi agar akar padi tumbuh kuat.',
          checkpoint: 'Uji kesuburan tanah & tata air irigasi primer',
          image: '/images/hero-paddy.jpg',
          imageAlt: 'Lahan sawah terasering yang telah diolah siap untuk penanaman padi',
          iconName: 'shovel',
        },
        {
          step: 2,
          title: 'Penanaman Padi',
          shortLabel: 'Penanaman',
          summary:
            'Bibit varietas unggul bersertifikat ditanam dengan jarak tanam teratur (sistem jajar legowo) untuk memaksimalkan paparan sinar matahari.',
          checkpoint: 'Seleksi benih unggul & tanam serempak',
          image: '/images/farmer-field.jpg',
          imageAlt: 'Petani menanam dan merawat bibit padi muda di sawah hijau',
          iconName: 'sprout',
        },
        {
          step: 3,
          title: 'Perawatan Tanaman',
          shortLabel: 'Perawatan',
          summary:
            'Pemantauan hama terpadu, pengaturan debit air berkala, serta pemupukan berimbang ramah lingkungan hingga fase pengisian bulir.',
          checkpoint: 'Pengendalian hama terpadu & nutrisi berimbang',
          image: '/images/farmer-field.jpg',
          imageAlt: 'Petani memeriksa bulir padi pada fase pertumbuhan aktif',
          iconName: 'droplets',
        },
        {
          step: 4,
          title: 'Proses Panen',
          shortLabel: 'Panen',
          summary:
            'Pemanenan dilakukan saat tingkat kematangan gabah mencapai 90–95% kuning bernas menggunakan combine harvester untuk menjaga mutu gabah.',
          checkpoint: 'Panen tepat umur & minim kehilangan hasil',
          image: '/images/harvest-modern.jpg',
          imageAlt: 'Mesin pemanen modern memanen padi kuning siap olah',
          iconName: 'wheat',
        },
        {
          step: 5,
          title: 'Pengolahan Gabah',
          shortLabel: 'Pengolahan',
          summary:
            'Gabah kering panen diturunkan kadar airnya hingga di bawah 14%, lalu digiling dan disortir secara presisi untuk memisahkan menir dan kotoran.',
          checkpoint: 'Kadar air < 14% & sortasi butir bersih',
          image: '/images/rice-milling.jpg',
          imageAlt: 'Beras putih hasil gilingan mengalir bersih dari mesin penggilingan',
          iconName: 'cog',
        },
        {
          step: 6,
          title: 'Pengemasan Beras',
          shortLabel: 'Pengemasan',
          summary:
            'Beras pilihan ditimbang akurat dalam kemasan praktis 5 Kg dan 10 Kg menggunakan material rapat udara untuk menjaga kesegaran hingga ke dapur Anda.',
          checkpoint: 'Timbang presisi 5 Kg & 10 Kg · segel higienis',
          image: '/images/rice-packaging.jpg',
          imageAlt: 'Kemasan beras TaniBeras siap kirim dengan segel kualitas',
          iconName: 'package',
        },
        {
          step: 7,
          title: 'Distribusi ke Konsumen Malang',
          shortLabel: 'Distribusi',
          summary:
            'Produk disalurkan langsung ke dapur keluarga, restoran, dan mitra usaha di Kota Malang dan Kabupaten Malang dengan koordinasi cepat melalui WhatsApp.',
          checkpoint: 'Pengiriman khusus Malang & konfirmasi langsung',
          image: '/images/rice-bowls.jpg',
          imageAlt: 'Beras siap masak tersaji bersih di meja keluarga',
          iconName: 'truck',
        },
      ],
    },
    about: {
      eyebrow: 'Tentang TaniBeras',
      title: 'Tumbuh Bersama untuk Masa Depan Pangan yang Lebih Baik',
      lead: 'TaniBeras hadir sebagai jembatan langsung antara dedikasi petani padi Indonesia dengan kebutuhan pangan berkualitas di setiap meja makan wilayah Malang.',
      paragraphs: [
        'Selama bertahun-tahun, petani sering menghadapi rantai pasok yang panjang sementara konsumen kesulitan memastikan asal dan kesegaran beras yang mereka beli. TaniBeras membangun kemitraan terpadu mulai dari pendampingan budidaya, penyerapan hasil panen secara adil, hingga pengolahan pascapanen berstandar tinggi.',
        'Setiap karung beras yang dikirim membawa komitmen kebersihan tanpa bahan pemutih maupun pengawet, serta kemudahan pemesanan praktis melalui WhatsApp bagi masyarakat Kota Malang dan Kabupaten Malang.',
      ],
      highlights: [
        'Kemitraan adil dan transparan bersama kelompok tani lokal',
        'Standar pascapanen terjaga dari pengeringan hingga pengemasan',
        'Layanan pemesanan langsung via WhatsApp khusus wilayah Malang',
      ],
      principleLabel: 'Prinsip Kemitraan',
      principleBody:
        'Menjaga harga panen adil bagi petani sekaligus mutu terjamin bagi konsumen.',
      consultCta: 'Konsultasi Kebutuhan Beras',
      viewProductsCta: 'Lihat Koleksi Produk',
      farmerAlt: 'Petani mitra TaniBeras di hamparan sawah hijau subur',
      millingAlt: 'Pengolahan gabah modern menjadi beras bersih berkualitas',
    },
    localSeo: {
      eyebrow: 'Layanan Lokal · Malang Raya',
      title: 'Jual Beras Murah dan Berkualitas di Malang',
      description:
        'TaniBeras hadir untuk memenuhi kebutuhan beras masyarakat Malang dengan pilihan beras berkualitas dan pemesanan praktis melalui WhatsApp. Kami melayani pemesanan dan pengiriman khusus wilayah Kota Malang dan Kabupaten Malang.',
      deliveryOnlyTag: 'Khusus Kota & Kabupaten Malang',
      cards: [
        {
          id: 'toko-beras-malang',
          title: 'Toko Beras Malang Online',
          description:
            'Pesan beras tanpa repot datang ke pasar. Cek daftar varian, hitung estimasi harga per 5 kg atau 10 kg secara transparan, lalu konfirmasi ketersediaan stok langsung bersama admin via WhatsApp.',
          linkLabel: 'Buka Katalog Beras',
          linkType: 'products',
        },
        {
          id: 'beras-murah-kota-malang',
          title: 'Beras Murah Kota Malang',
          description:
            'Melayani kebutuhan rumah tangga, kos, warung makan, dan katering di Klojen, Blimbing, Lowokwaru, Sukun, serta Kedungkandang dengan harga bersaing mengikuti referensi pasar Malang.',
          linkLabel: 'Tanya Harga Kota Malang',
          linkType: 'whatsapp',
        },
        {
          id: 'supplier-beras-kabupaten-malang',
          title: 'Supplier Beras Kabupaten Malang',
          description:
            'Siap membantu pasokan beras rutin maupun pesanan eceran untuk wilayah Kepanjen, Singosari, Lawang, Karangploso, Dau, Pakis, Bululawang, dan sekitarnya.',
          linkLabel: 'Konsultasi Pasokan',
          linkType: 'whatsapp',
        },
        {
          id: 'pilihan-premium-medium',
          title: 'Pilihan Beras Premium dan Medium',
          description:
            'Tersedia Beras Medium II dan Medium I untuk konsumsi harian ekonomis, serta Beras Super II dan Super I untuk tekstur nasi lebih pulen, bersih, dan wangi alami tanpa pemutih.',
          linkLabel: 'Baca Panduan Memilih Beras',
          linkType: 'articles',
        },
      ],
    },
    articles: {
      eyebrow: 'Wawasan Pertanian & Pangan',
      title: 'Berita & Artikel Pilihan',
      subtitle:
        'Panduan memilih beras berkualitas, mengenal jenis beras premium dan medium, tips menyimpan beras, hingga informasi harga beras di wilayah Malang.',
      readMore: 'Baca Selengkapnya',
      viewAllArticles: 'Lihat Semua Artikel',
      backToList: 'Kembali ke Daftar Artikel',
      backToArticlesList: 'Semua Artikel',
      relatedProductsTitle: 'Cari Beras Berkualitas di Wilayah Malang?',
      relatedProductsDesc:
        'Bandingkan pilihan Beras Medium II, Medium I, Super II, dan Super I dalam kemasan 5 Kg atau 10 Kg.',
      ctaTitle: 'Tanya Harga & Stok Beras Hari Ini',
      ctaDesc:
        'Kami melayani pengiriman khusus wilayah Kota Malang dan Kabupaten Malang.',
      ctaBtn: 'Tanya Harga via WhatsApp',
      otherArticlesTitle: 'Artikel Lainnya',
      breadcrumbHome: 'Beranda',
      breadcrumbArticles: 'Artikel',
    },
    servingMalang: {
      badgeLabel: 'Malang Area Only',
      title: 'Melayani Wilayah Malang',
      subtitle:
        'TaniBeras hadir sebagai supplier beras berkualitas bagi masyarakat Malang. Kami berfokus memberikan pelayanan pemesanan dan distribusi di wilayah Kota Malang dan Kabupaten Malang.',
      kotaMalangTitle: 'Kota Malang',
      kabupatenMalangTitle: 'Kabupaten Malang',
      andSurrounding: '& sekitarnya.',
      deliveryNotice:
        'Kami melayani pengiriman khusus wilayah Malang.',
      askWaBtn: 'Tanya Harga via WhatsApp',
      contactAdminBtn: 'Hubungi Admin',
      checkFormBtn: 'Formulir Cek Harga & Area',
      mapHeaderTitle: 'Cakupan Area Pengiriman: Kota & Kabupaten Malang',
      mapHeaderNote: 'Peta wilayah layanan (bukan alamat kantor fisik)',
      mapIframeTitle: 'Peta Cakupan Area Layanan TaniBeras Wilayah Malang, Jawa Timur',
      mapsExternalLabel: 'Lihat Wilayah Malang di Google Maps',
    },
    faq: {
      eyebrow: 'Pertanyaan Umum · Layanan Beras Malang',
      title: 'Pertanyaan Seputar Harga & Pengiriman Beras Malang',
      subtitle:
        'Informasi lengkap mengenai varian beras Medium & Super, kemasan 5 Kg / 10 Kg, dan cakupan pengiriman Kota maupun Kabupaten Malang.',
      items: [
        {
          id: 'faq-1',
          question: 'Apakah TaniBeras melayani pengiriman beras ke seluruh Kota dan Kabupaten Malang?',
          answer:
            'Ya, TaniBeras melayani pemesanan dan pengiriman khusus wilayah Kota Malang (Klojen, Blimbing, Lowokwaru, Sukun, Kedungkandang) serta Kabupaten Malang (Kepanjen, Singosari, Lawang, Karangploso, Dau, Pakis, Bululawang, dan sekitarnya). Layanan belum tersedia untuk luar wilayah Malang.',
        },
        {
          id: 'faq-2',
          question: 'Pilihan kualitas beras dan ukuran kemasan apa saja yang tersedia?',
          answer:
            'TaniBeras menyediakan empat varian kualitas yaitu Beras Medium II, Beras Medium I, Beras Super II, dan Beras Super I dalam pilihan kemasan higienis 5 Kg dan 10 Kg.',
        },
        {
          id: 'faq-3',
          question: 'Bagaimana sistem harga beras di TaniBeras Malang?',
          answer:
            'Harga yang ditampilkan di website merupakan estimasi referensi pasar wilayah Malang (mulai kisaran Rp16.500/kg hingga Rp17.450/kg). Untuk harga terbaru, ketersediaan stok harian, dan biaya kirim, silakan konfirmasi langsung via WhatsApp resmi 0851-9086-1712.',
        },
        {
          id: 'faq-4',
          question: 'Apakah beras TaniBeras bebas bahan pemutih dan pengawet?',
          answer:
            'Seluruh beras TaniBeras diproses secara modern dari gabah petani mitra dengan kadar air terjaga di bawah 14%, tanpa bahan pemutih, pewangi buatan, maupun pengawet sehingga aman untuk konsumsi harian keluarga maupun usaha kuliner.',
        },
        {
          id: 'faq-5',
          question: 'Bagaimana cara memesan beras dan menanyakan ongkos kirim di Malang?',
          answer:
            'Anda cukup memilih produk serta ukuran kemasan 5 Kg atau 10 Kg pada katalog, lalu menekan tombol Tanya Harga via WhatsApp atau mengisi formulir cepat pengiriman Malang untuk terhubung langsung dengan admin kami.',
        },
      ],
    },
    contact: {
      eyebrow: 'Pemesanan & Konsultasi Harga · Wilayah Malang',
      title: 'Siap Memesan Beras Berkualitas?',
      subtitle:
        'Hubungi admin TaniBeras melalui WhatsApp untuk menanyakan harga terbaru, ketersediaan stok, dan jadwal pengantaran di Kota Malang maupun Kabupaten Malang.',
      askWaBtn: 'Tanya Harga via WhatsApp',
      contactAdminBtn: 'Hubungi Admin',
      waOfficialLabel: 'WhatsApp Resmi TaniBeras',
      waOfficialDesc: 'Saluran resmi informasi harga, stok, & pemesanan.',
      serviceAreaLabel: 'Area Layanan Resmi',
      serviceAreaDesc: 'Mencakup Kota Malang & Kabupaten Malang.',
      hoursLabel: 'Layanan Pemesanan',
      hoursValue: 'Konfirmasi via WhatsApp',
      openQuickForm: 'Buka Formulir Pesanan Cepat',
    },
    footer: {
      summary:
        'Platform toko beras berkualitas untuk memenuhi kebutuhan rumah tangga dan usaha kuliner di Kota Malang dan Kabupaten Malang.',
      askWaBtn: 'Tanya Harga via WhatsApp',
      navTitle: 'Navigasi',
      areaMalangLink: 'Area Malang',
      categoriesTitle: 'Kategori Beras',
      contactTitle: 'Kontak & Area Layanan',
      servesLabel: 'Melayani:',
      rightsText: 'Seluruh hak cipta dilindungi.',
      malangOnlyFooter: 'Melayani Khusus Wilayah Kota & Kabupaten Malang',
      pagesTitle: 'Halaman',
      aboutLink: 'Tentang Kami',
      productsLink: 'Katalog Beras',
      articlesLink: 'Artikel & Blog',
      contactLink: 'Kontak & Area Malang',
    },
    orderModal: {
      eyebrow: 'TaniBeras · Khusus Wilayah Malang',
      title: 'Tanya Harga & Pesan via WhatsApp',
      closeAria: 'Tutup formulir pemesanan',
      productLabel: 'Pilih Produk Beras',
      packagingLabel: 'Pilih Kemasan',
      quantityLabel: 'Jumlah (Karung)',
      decreaseAria: 'Kurangi jumlah',
      increaseAria: 'Tambah jumlah',
      regionLabel: 'Wilayah Pengiriman (Khusus Malang)',
      regionKota: 'Kota Malang',
      regionKabupaten: 'Kabupaten Malang',
      nameLabel: 'Nama Pelanggan',
      namePlaceholder: 'Contoh: Budi Santoso',
      phoneLabel: 'Nomor WhatsApp',
      phonePlaceholder: 'Contoh: 085190861712',
      addressLabel: 'Alamat Pengiriman (Malang)',
      addressPlaceholder: 'Kelurahan, kecamatan, area tujuan di Kota/Kabupaten Malang',
      notesLabel: 'Catatan Tambahan (Opsional)',
      notesPlaceholder: 'Misal: tanya stok pengiriman hari ini',
      summaryTitle: 'Ringkasan Estimasi',
      productRow: 'Produk',
      perKgRow: 'Acuan per Kg',
      packageRow: 'Kemasan',
      qtyRow: 'Jumlah',
      bagWord: 'Karung',
      bagsWord: 'Karung',
      totalRow: 'Estimasi Total',
      previewLabel: 'Pratinjau Pesan WhatsApp',
      copyBtn: 'Salin Pesan',
      copiedBtn: 'Tersalin',
      submitBtn: 'Tanya Harga via WhatsApp',
      directAdminBtn: 'Hubungi Admin Langsung',
      readyTitle: 'Pesan WhatsApp siap dikirim!',
      openWaLink: 'Buka WhatsApp Sekarang',
    },
    searchModal: {
      dialogAria: 'Pencarian cepat produk dan artikel',
      srLabel: 'Cari produk beras dan artikel pertanian',
      placeholder: 'Cari Beras Medium, Beras Super, atau artikel...',
      closeAria: 'Tutup pencarian',
      productsHeading: 'Produk Beras Wilayah Malang',
      productsEmpty: 'Tidak ada produk yang cocok dengan pencarian Anda.',
      askPriceShort: 'Tanya Harga',
      articlesHeading: 'Artikel Pertanian & Panduan Beras',
      articlesEmpty: 'Tidak ada artikel yang cocok.',
    },
    floating: {
      askPriceLabel: 'Tanya Harga',
      askPriceAria: 'Buka kalkulator harga & pesanan Malang',
      waAria: 'Chat langsung melalui WhatsApp TaniBeras 085190861712',
      backToTopAria: 'Kembali ke atas halaman',
      backToTopTitle: 'Kembali ke atas',
    },
    breadcrumbs: {
      home: 'Beranda',
      products: 'Katalog Beras',
      about: 'Tentang Kami',
      contact: 'Kontak',
      articles: 'Artikel',
    },
  },
  en: {
    meta: {
      homeTitle: 'TaniBeras - Quality Rice Supplier in Malang, Indonesia',
      homeDescription:
        'Find quality rice at competitive prices in Malang, Indonesia. Explore premium and medium rice selections and order directly through WhatsApp.',
      productsTitle: 'Premium & Medium Rice Catalog in Malang (5 Kg & 10 Kg)',
      productsDescription:
        'Explore Medium II, Medium I, Super II, and Super I rice selections in Malang. Estimate prices per kg, 5 kg, and 10 kg bags and inquire via WhatsApp.',
      aboutTitle: 'About TaniBeras - Trusted Rice Partner in Malang',
      aboutDescription:
        'Learn how TaniBeras connects local rice farmers with households and food businesses across Malang City and Malang Regency.',
      contactTitle: 'Contact & Malang Rice Delivery Area | Official WhatsApp',
      contactDescription:
        'Reach TaniBeras official WhatsApp at 0851-9086-1712 for latest rice prices, stock updates, and delivery exclusively within Malang City and Malang Regency.',
      articlesTitle: 'Rice Buying Guides & Agriculture Articles | Malang',
      articlesDescription:
        'Practical guides on choosing quality rice, comparing premium vs medium rice, preventing rice weevils, buying 5 kg or 10 kg bags, and rice price trends in Malang.',
      ogAlt: 'TaniBeras.com - Quality rice supplier delivering exclusively across Malang, Indonesia',
    },
    whatsapp: {
      adminGreeting:
        'Hello TaniBeras Admin, I would like to ask about rice availability and delivery within the Malang area.',
      orderGreeting:
        'Hello TaniBeras, I would like to ask about the latest rice prices, stock availability, and delivery within the Malang area.',
    },
    nav: {
      home: 'Home',
      about: 'About Us',
      products: 'Products',
      farming: 'Farming',
      articles: 'Articles',
      contact: 'Contact',
      searchAria: 'Search products and articles',
      orderCta: 'Order Now',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      brandHomeAria: 'TaniBeras Home',
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile navigation',
      languageLabel: 'Select language',
    },
    hero: {
      eyebrow: 'Quality Rice Store & Supplier for Malang Area',
      h1: 'Quality Rice for Every Indonesian Family',
      subheadline:
        'Delivering carefully selected Medium and Super rice at competitive prices for households, eateries, and businesses in Malang City & Malang Regency.',
      exploreCta: 'Explore Products',
      contactCta: 'Contact Us',
      qualityBadge: 'Moisture Level < 14%',
      partnerSummary: 'Local Farmer Partnerships',
      harvestSummary: 'Malang Area Delivery Only',
      storyBtnAria: 'View partner farmer harvest story',
      storyCaption: 'Partner Farmer Harvest Story',
      qualityCardTitle: 'Selected Rice Standard',
      qualityCardDesc:
        'Carefully sorted paddy with moisture kept under 14%, no bleach added, producing naturally fluffy and clean cooked rice.',
      qualityCardFooter: 'Fresh Quality · Ready to Ship',
      orderShortCta: 'Order',
      ecosystemLabel: 'Integrated Agricultural Ecosystem Network',
      ecosystemNote: 'Serving Malang City & Malang Regency',
      storyModalCloseAria: 'Close field story',
      storyModalEyebrow: 'Field Partnership · TaniBeras',
      storyModalTitle: 'From Partner Fields to Your Family Kitchen',
      storyModalBody:
        'Every planting season, our field team works alongside local farming groups from seed selection and balanced irrigation through coordinated harvests. Fresh paddy is milled promptly so natural aroma and grain cleanliness reach your table in Malang.',
      storyModalClose: 'Close',
      storyModalCta: 'Order Rice Now',
      heroImageAlt: 'Aerial view of lush green terraced rice fields in Indonesia',
      farmerImageAlt: 'TaniBeras partner farmer inspecting paddy grain quality in the field',
    },
    partners: [
      { id: 'p1', name: 'Mitra Petani Nusantara', role: 'Farmer Partner' },
      { id: 'p2', name: 'Kelompok Tani Subur Makmur', role: 'Farmer Group' },
      { id: 'p3', name: 'Sentra Distributor Pangan', role: 'Distributor' },
      { id: 'p4', name: 'Agro Sarana Mandiri', role: 'Agri Supplier' },
      { id: 'p5', name: 'Jaringan Distribusi Lestari', role: 'Distribution Partner' },
      { id: 'p6', name: 'Koperasi Lumbung Padi', role: 'Farmer Cooperative' },
    ],
    gallery: {
      eyebrow: 'Agriculture & Post-Harvest Gallery',
      titleMain: 'Showcasing Sustainable Agriculture',
      titleAccent: 'Through Real Indonesian Harvests',
      subtitle:
        'Follow the journey of quality rice from green terraced fields and careful harvesting to hygienically milled grains ready for your table in Malang.',
      items: [
        {
          id: 'gal-1',
          title: 'Aerial View of Green Paddy Fields',
          description:
            'Fertile terraced farmland with integrated irrigation supporting healthy growth throughout the season.',
          image: '/images/hero-paddy.jpg',
          imageAlt: 'Aerial view of vast green terraced rice paddies in Indonesia at sunrise',
        },
        {
          id: 'gal-2',
          title: 'Farmers Tending & Planting Rice',
          description:
            'On-field agronomic guidance with partner farmers to ensure strong seedlings and healthy panicles.',
          image: '/images/farmer-field.jpg',
          imageAlt: 'Partner farmer checking young rice plant growth in the field',
        },
        {
          id: 'gal-3',
          title: 'Timely Modern Harvesting',
          description:
            'Coordinated harvests at peak maturity using measured harvesters to reduce post-harvest grain loss.',
          image: '/images/harvest-modern.jpg',
          imageAlt: 'Modern rice combine harvester operating in golden paddy fields',
        },
        {
          id: 'gal-4',
          title: 'Grain Milling Technology',
          description:
            'Modern drying and milling keep moisture optimal and preserve whole, clean white rice grains.',
          image: '/images/rice-milling.jpg',
          imageAlt: 'Freshly milled clean white rice grains processed with modern equipment',
        },
        {
          id: 'gal-5',
          title: 'Selected Rice Varieties',
          description:
            'Fluffy Medium to Super grade white rice choices sourced from reliable Indonesian harvests.',
          image: '/images/rice-bowls.jpg',
          imageAlt: 'Variety of selected Indonesian rice grains served in ceramic bowls',
        },
        {
          id: 'gal-6',
          title: 'Hygienically Packed & Ready',
          description:
            'Sealed 5 Kg and 10 Kg bags help preserve natural aroma and cleanliness all the way to your kitchen.',
          image: '/images/rice-packaging.jpg',
          imageAlt: 'TaniBeras 5 kg and 10 kg rice bags prepared for Malang delivery',
        },
      ],
    },
    impact: {
      titleMain: 'Our Commitment',
      titleAccent: 'in Service & Partnerships',
      subtitle:
        'TaniBeras focuses on consistent grain quality, transparent market price estimates, and responsive WhatsApp delivery service exclusively across Malang.',
      footnote:
        '*Figures above represent illustrative partnership capacity and can be updated with actual TaniBeras.com operational reports.',
      metrics: [
        {
          id: 'farmers',
          target: 8,
          suffix: 'K+',
          label: 'Connected Farmers',
          detail: 'Target & capacity of partner farmer network',
        },
        {
          id: 'production',
          target: 3,
          suffix: 'M+',
          label: 'Production Volume (Kg)',
          detail: 'Projected managed paddy & rice volume',
        },
        {
          id: 'regions',
          target: 7,
          suffix: '+',
          label: 'Harvest Centers',
          detail: 'Selected grain sourcing for Malang supply',
        },
        {
          id: 'customers',
          target: 5,
          suffix: 'K+',
          label: 'Service Capacity',
          detail: 'Households, eateries & partners in Malang',
        },
      ],
    },
    catalog: {
      eyebrow: 'Selected Rice Catalog · Malang Area',
      title: 'Discover Our Premium & Medium Rice Collection',
      subtitle:
        'Choose your rice grade and 5 Kg or 10 Kg bag size to calculate the estimated price per bag, then check live stock and pricing via WhatsApp.',
      searchPlaceholder: 'Search rice quality...',
      searchAria: 'Search rice products',
      clearSearchAria: 'Clear catalog search',
      sortAria: 'Sort product price',
      sortDefault: 'Recommended Order',
      sortPriceAsc: 'Price/Kg: Lowest',
      sortPriceDesc: 'Price/Kg: Highest',
      filterAll: 'All',
      filterMedium: 'Medium Rice',
      filterSuper: 'Super Rice',
      filterTablistAria: 'Filter rice category',
      emptyTitle: 'No products found',
      emptySubtitle:
        'No rice variants match your current search keyword or category filter.',
      resetBtn: 'Reset Catalog Filter',
      perKgUnit: '/kg',
      marketEstimateLabel: 'Market Price Estimate',
      confirmedPriceLabel: 'Product Price',
      marketRefSuffix: ' · Malang Market Reference',
      selectPackaging: 'Select Bag Size',
      packageCalcLabel: 'Estimated Bag Price',
      perBagUnit: '/bag',
      quantityLabel: 'Quantity:',
      decreaseQtyAria: 'Decrease bag quantity',
      increaseQtyAria: 'Increase bag quantity',
      askWaBtn: 'Ask for Price via WhatsApp',
      contactAdminBtn: 'Contact Admin',
      customizeAria: 'Customize delivery details',
      customizeTitle: 'Enter Malang area delivery details',
      priceDisclaimer:
        'Prices shown are market reference estimates for the Malang area and may vary depending on stock and market conditions.',
      deliveryNotice:
        'We currently provide delivery services exclusively within the Malang area.',
      viewAllPageLink: 'View Full Catalog Page',
    },
    products: {
      'tb-medium-2': {
        id: 'tb-medium-2',
        name: 'Medium II Rice',
        qualityLabel: 'Medium II Grade',
        categoryLabel: 'Medium Rice',
        variety: 'Setra Ramos · Clean Milled',
        textureNote: 'Balanced texture for daily family meals & food stalls',
        description:
          'An affordable daily rice choice in Malang, cleanly milled with no bleach, offering balanced cooked texture that stays fresh. Ideal for households and local eateries.',
        imageAlt: 'TaniBeras Medium II Rice packaging with clean natural white grains in Malang',
      },
      'tb-medium-1': {
        id: 'tb-medium-1',
        name: 'Medium I Rice',
        qualityLabel: 'Medium I Grade',
        categoryLabel: 'Medium Rice',
        variety: 'Selected Ciherang · Sorted',
        textureNote: 'Softer grain, better whole-kernel ratio, controlled moisture',
        description:
          'Upgraded medium-grade rice with higher whole-grain consistency and natural white color. Cooks into pleasantly tender rice suited for everyday Indonesian dishes.',
        imageAlt: 'Modern milled Medium I Rice grains from TaniBeras Malang',
      },
      'tb-super-2': {
        id: 'tb-super-2',
        name: 'Super II Rice',
        qualityLabel: 'Super II Grade',
        categoryLabel: 'Super Rice',
        variety: 'Selected Harvest · High Polish',
        textureNote: 'Translucent uniform grains, soft fluffy bite, fresh aroma',
        description:
          'Super-grade rice with minimal broken grains and hygienic polishing. Produces soft, naturally fragrant rice well suited for families and catering services in Malang.',
        imageAlt: 'High-quality Super II Rice from TaniBeras Malang displayed in ceramic bowls',
      },
      'tb-super-1': {
        id: 'tb-super-1',
        name: 'Super I Rice',
        qualityLabel: 'Super I Grade',
        categoryLabel: 'Super Rice',
        variety: 'Top Grade · Fluffy & Aromatic',
        textureNote: 'Long whole grains, extra fluffy, zero bleach added',
        description:
          'Our finest rice grade from selected harvests with precision color sorting. Delivers naturally savory, fluffy cooked rice with a clean look for every family table.',
        imageAlt: 'Selected paddy harvest used for TaniBeras Super I premium rice in Malang',
      },
    },
    whyChoose: {
      eyebrow: 'TaniBeras Quality Commitment',
      title: 'Why Choose TaniBeras?',
      subtitle:
        'Every grain passes consistent quality checks from partner farmer selection through hygienic packaging ready for delivery across Malang.',
      items: [
        {
          id: 'wc-1',
          number: '01',
          title: 'Quality Selection',
          description:
            'Grains are chosen for clean paddy standards, moisture maintained below 14%, and strong whole-grain integrity.',
          iconName: 'shield-check',
        },
        {
          id: 'wc-2',
          number: '02',
          title: 'Direct from Farmers',
          description:
            'Supporting fair, direct partnerships with local farmers and farming groups with fewer intermediaries.',
          iconName: 'sprout',
        },
        {
          id: 'wc-3',
          number: '03',
          title: 'Hygienic Processing',
          description:
            'Controlled drying, clean milling, color sorting, and sealed packaging without bleach or preservatives.',
          iconName: 'factory',
        },
        {
          id: 'wc-4',
          number: '04',
          title: 'Malang Local Service',
          description:
            'Fast WhatsApp ordering focused on responsive customer support and clear pricing details across Malang.',
          iconName: 'truck',
        },
      ],
    },
    farming: {
      eyebrow: 'Rice Production Journey',
      title: 'Full Traceability from Field to Table',
      subtitle:
        'Select any stage below to see how we protect freshness, hygiene, and natural grain quality across the production chain.',
      tablistAria: 'Rice farming process stages',
      stagePrefix: 'Stage',
      stageOf: 'of',
      prevBtn: 'Previous',
      nextBtn: 'Next',
      stages: [
        {
          step: 1,
          title: 'Land Preparation',
          shortLabel: 'Land Prep',
          summary:
            'Soil preparation using organic base nutrients, pH balancing, and clean irrigation channels so rice roots develop strongly.',
          checkpoint: 'Soil fertility check & primary irrigation prep',
          image: '/images/hero-paddy.jpg',
          imageAlt: 'Prepared terraced rice fields ready for paddy planting',
          iconName: 'shovel',
        },
        {
          step: 2,
          title: 'Rice Planting',
          shortLabel: 'Planting',
          summary:
            'Certified high-yield seedlings are planted with disciplined spacing (jajar legowo) to maximize sunlight and airflow.',
          checkpoint: 'Certified seed selection & coordinated planting',
          image: '/images/farmer-field.jpg',
          imageAlt: 'Farmer planting and caring for young paddy seedlings',
          iconName: 'sprout',
        },
        {
          step: 3,
          title: 'Crop Care',
          shortLabel: 'Crop Care',
          summary:
            'Integrated pest monitoring, scheduled irrigation control, and balanced nutrition through grain-filling stages.',
          checkpoint: 'Integrated pest management & balanced nutrition',
          image: '/images/farmer-field.jpg',
          imageAlt: 'Farmer inspecting developing paddy grains in green field',
          iconName: 'droplets',
        },
        {
          step: 4,
          title: 'Harvesting',
          shortLabel: 'Harvesting',
          summary:
            'Harvesting starts at 90–95% golden maturity using combine harvesters to protect grain integrity and minimize losses.',
          checkpoint: 'Optimal maturity harvest & low grain loss',
          image: '/images/harvest-modern.jpg',
          imageAlt: 'Modern harvester collecting mature golden rice paddy',
          iconName: 'wheat',
        },
        {
          step: 5,
          title: 'Grain Milling',
          shortLabel: 'Milling',
          summary:
            'Fresh paddy is dried below 14% moisture, then milled and precisely sorted to remove broken kernels and impurities.',
          checkpoint: 'Moisture < 14% & clean whole-grain sorting',
          image: '/images/rice-milling.jpg',
          imageAlt: 'Clean white milled rice flowing from modern processing machine',
          iconName: 'cog',
        },
        {
          step: 6,
          title: 'Rice Packaging',
          shortLabel: 'Packaging',
          summary:
            'Selected grains are accurately weighed into convenient 5 Kg and 10 Kg sealed bags to preserve natural freshness.',
          checkpoint: 'Precision 5 Kg & 10 Kg weight · hygienic seal',
          image: '/images/rice-packaging.jpg',
          imageAlt: 'Sealed TaniBeras rice bags ready for dispatch',
          iconName: 'package',
        },
        {
          step: 7,
          title: 'Distribution in Malang',
          shortLabel: 'Distribution',
          summary:
            'Orders are delivered across Malang City and Malang Regency with direct confirmation and updates via WhatsApp.',
          checkpoint: 'Malang-only delivery & direct WhatsApp coordination',
          image: '/images/rice-bowls.jpg',
          imageAlt: 'Clean white rice ready for cooking on a family dining table',
          iconName: 'truck',
        },
      ],
    },
    about: {
      eyebrow: 'About TaniBeras',
      title: 'Growing Together for a Better Food Future',
      lead: 'TaniBeras bridges dedicated Indonesian rice farmers with households and culinary businesses seeking clean, quality rice in Malang.',
      paragraphs: [
        'For years, long supply chains made it difficult for families to know the freshness and quality of the rice they buy while limiting farmer value. TaniBeras builds practical partnerships from field guidance and fair sourcing to modern post-harvest milling.',
        'Every bag represents our commitment to bleach-free, preservative-free grains and simple WhatsApp ordering tailored exclusively for Malang City and Malang Regency.',
      ],
      highlights: [
        'Fair and transparent partnerships with local farmer groups',
        'Consistent post-harvest care from drying to sealed packaging',
        'Direct WhatsApp ordering exclusively for the Malang area',
      ],
      principleLabel: 'Partnership Principle',
      principleBody:
        'Supporting fair value for farmers while delivering reliable grain quality to consumers.',
      consultCta: 'Consult Your Rice Needs',
      viewProductsCta: 'View Rice Collection',
      farmerAlt: 'TaniBeras partner farmer standing in green paddy field',
      millingAlt: 'Modern grain milling into clean white rice',
    },
    localSeo: {
      eyebrow: 'Local Service · Greater Malang',
      title: 'Affordable & Quality Rice in Malang',
      description:
        'TaniBeras serves Malang residents and businesses with reliable Medium and Super rice selections and convenient WhatsApp ordering. We currently provide delivery services exclusively within the Malang area (Malang City and Malang Regency).',
      deliveryOnlyTag: 'Malang City & Regency Only',
      cards: [
        {
          id: 'toko-beras-malang',
          title: 'Online Rice Store in Malang',
          description:
            'Order rice without traveling to crowded markets. Compare grain grades, estimate 5 Kg or 10 Kg bag prices transparently, and confirm live stock directly via WhatsApp.',
          linkLabel: 'Open Rice Catalog',
          linkType: 'products',
        },
        {
          id: 'beras-murah-kota-malang',
          title: 'Affordable Rice in Malang City',
          description:
            'Serving homes, boarding houses, eateries, and caterers across Klojen, Blimbing, Lowokwaru, Sukun, and Kedungkandang at competitive Malang market-reference pricing.',
          linkLabel: 'Ask Malang City Prices',
          linkType: 'whatsapp',
        },
        {
          id: 'supplier-beras-kabupaten-malang',
          title: 'Rice Supplier in Malang Regency',
          description:
            'Supporting household orders and recurring kitchen supply across Kepanjen, Singosari, Lawang, Karangploso, Dau, Pakis, Bululawang, and surrounding districts.',
          linkLabel: 'Consult Supply Needs',
          linkType: 'whatsapp',
        },
        {
          id: 'pilihan-premium-medium',
          title: 'Premium & Medium Rice Selections',
          description:
            'Choose Medium II and Medium I for budget-friendly daily meals, or Super II and Super I for softer, cleaner, naturally aromatic fluffy rice with zero bleach.',
          linkLabel: 'Read Rice Buying Guides',
          linkType: 'articles',
        },
      ],
    },
    articles: {
      eyebrow: 'Agriculture & Food Insights',
      title: 'Featured Guides & Articles',
      subtitle:
        'Practical reading on selecting clean rice, comparing premium vs medium grades, safe storage tips, and understanding rice prices in Malang.',
      readMore: 'Read Full Article',
      viewAllArticles: 'View All Articles',
      backToList: 'Back to Articles List',
      backToArticlesList: 'All Articles',
      relatedProductsTitle: 'Looking for Quality Rice in Malang?',
      relatedProductsDesc:
        'Compare Medium II, Medium I, Super II, and Super I rice in 5 Kg and 10 Kg bags.',
      ctaTitle: 'Ask for Today’s Rice Prices & Stock',
      ctaDesc:
        'We currently provide delivery services exclusively within Malang City and Malang Regency.',
      ctaBtn: 'Ask for Price via WhatsApp',
      otherArticlesTitle: 'More Articles',
      breadcrumbHome: 'Home',
      breadcrumbArticles: 'Articles',
    },
    servingMalang: {
      badgeLabel: 'Malang Area Only',
      title: 'Serving the Malang Area',
      subtitle:
        'TaniBeras supplies quality rice for families and businesses across Malang. We focus our ordering and delivery service exclusively within Malang City and Malang Regency.',
      kotaMalangTitle: 'Malang City',
      kabupatenMalangTitle: 'Malang Regency',
      andSurrounding: '& nearby areas.',
      deliveryNotice:
        'We currently provide delivery services exclusively within the Malang area.',
      askWaBtn: 'Ask for Price via WhatsApp',
      contactAdminBtn: 'Contact Admin',
      checkFormBtn: 'Price & Area Check Form',
      mapHeaderTitle: 'Delivery Coverage: Malang City & Malang Regency',
      mapHeaderNote: 'Service-area map (not a physical walk-in office address)',
      mapIframeTitle: 'TaniBeras Delivery Service Coverage Map in Malang, East Java',
      mapsExternalLabel: 'View Malang Area on Google Maps',
    },
    faq: {
      eyebrow: 'FAQ · Malang Rice Delivery',
      title: 'Questions About Rice Prices & Malang Delivery',
      subtitle:
        'Clear answers about Medium & Super rice grades, 5 Kg / 10 Kg bag sizes, and delivery coverage across Malang City and Malang Regency.',
      items: [
        {
          id: 'faq-1',
          question: 'Does TaniBeras deliver to both Malang City and Malang Regency?',
          answer:
            'Yes. We currently provide delivery services exclusively within Malang City (Klojen, Blimbing, Lowokwaru, Sukun, Kedungkandang) and Malang Regency (Kepanjen, Singosari, Lawang, Karangploso, Dau, Pakis, Bululawang, and surrounding areas).',
        },
        {
          id: 'faq-2',
          question: 'Which rice grades and bag sizes are available?',
          answer:
            'We offer four grades: Medium II, Medium I, Super II, and Super I in hygienic 5 Kg and 10 Kg bags.',
        },
        {
          id: 'faq-3',
          question: 'Are the prices listed on the website final selling prices?',
          answer:
            'Prices displayed are market-reference estimates for the Malang area (around Rp16,500/kg to Rp17,450/kg). Please confirm live prices, stock availability, and delivery cost directly via our official WhatsApp at 0851-9086-1712.',
        },
        {
          id: 'faq-4',
          question: 'Is TaniBeras rice free from bleach and preservatives?',
          answer:
            'Yes. All grains are cleanly milled with moisture kept under 14% and processed without bleach, artificial fragrance, or chemical preservatives.',
        },
        {
          id: 'faq-5',
          question: 'How do I order rice or check delivery fees in Malang?',
          answer:
            'Simply select your rice grade and 5 Kg or 10 Kg bag size in the catalog, then click Ask for Price via WhatsApp or complete the quick Malang delivery form.',
        },
      ],
    },
    contact: {
      eyebrow: 'Ordering & Price Inquiry · Malang Area',
      title: 'Ready to Order Quality Rice?',
      subtitle:
        'Contact TaniBeras admin via WhatsApp to check the latest rice prices, live stock, and delivery schedules across Malang City and Malang Regency.',
      askWaBtn: 'Ask for Price via WhatsApp',
      contactAdminBtn: 'Contact Admin',
      waOfficialLabel: 'Official TaniBeras WhatsApp',
      waOfficialDesc: 'Official channel for pricing, stock, & orders.',
      serviceAreaLabel: 'Official Service Area',
      serviceAreaDesc: 'Covering Malang City & Malang Regency.',
      hoursLabel: 'Order Confirmation',
      hoursValue: 'Confirm via WhatsApp',
      openQuickForm: 'Open Quick Order Form',
    },
    footer: {
      summary:
        'Quality rice store serving households and culinary businesses across Malang City and Malang Regency.',
      askWaBtn: 'Ask for Price via WhatsApp',
      navTitle: 'Navigation',
      areaMalangLink: 'Malang Area',
      categoriesTitle: 'Rice Categories',
      contactTitle: 'Contact & Service Area',
      servesLabel: 'Serving:',
      rightsText: 'All rights reserved.',
      malangOnlyFooter: 'Serving Exclusively Malang City & Malang Regency',
      pagesTitle: 'Pages',
      aboutLink: 'About Us',
      productsLink: 'Rice Catalog',
      articlesLink: 'Articles & Guides',
      contactLink: 'Contact & Malang Area',
    },
    orderModal: {
      eyebrow: 'TaniBeras · Malang Area Only',
      title: 'Ask for Price & Order via WhatsApp',
      closeAria: 'Close order form',
      productLabel: 'Select Rice Product',
      packagingLabel: 'Select Bag Size',
      quantityLabel: 'Quantity (Bags)',
      decreaseAria: 'Decrease quantity',
      increaseAria: 'Increase quantity',
      regionLabel: 'Delivery Area (Malang Only)',
      regionKota: 'Malang City',
      regionKabupaten: 'Malang Regency',
      nameLabel: 'Customer Name',
      namePlaceholder: 'Example: Budi Santoso',
      phoneLabel: 'WhatsApp Number',
      phonePlaceholder: 'Example: 085190861712',
      addressLabel: 'Delivery Address (Malang)',
      addressPlaceholder: 'Sub-district, district, area in Malang City / Regency',
      notesLabel: 'Additional Notes (Optional)',
      notesPlaceholder: 'Example: check today delivery availability',
      summaryTitle: 'Estimate Summary',
      productRow: 'Product',
      perKgRow: 'Ref. per Kg',
      packageRow: 'Bag Size',
      qtyRow: 'Quantity',
      bagWord: 'Bag',
      bagsWord: 'Bags',
      totalRow: 'Estimated Total',
      previewLabel: 'WhatsApp Message Preview',
      copyBtn: 'Copy Message',
      copiedBtn: 'Copied',
      submitBtn: 'Ask for Price via WhatsApp',
      directAdminBtn: 'Contact Admin Directly',
      readyTitle: 'WhatsApp message is ready to send!',
      openWaLink: 'Open WhatsApp Now',
    },
    searchModal: {
      dialogAria: 'Quick search for products and articles',
      srLabel: 'Search rice products and agriculture articles',
      placeholder: 'Search Medium Rice, Super Rice, or articles...',
      closeAria: 'Close search',
      productsHeading: 'Rice Products in Malang',
      productsEmpty: 'No products match your search query.',
      askPriceShort: 'Ask Price',
      articlesHeading: 'Rice Guides & Articles',
      articlesEmpty: 'No matching articles found.',
    },
    floating: {
      askPriceLabel: 'Ask Price',
      askPriceAria: 'Open Malang rice price estimator & order form',
      waAria: 'Chat directly on WhatsApp TaniBeras 085190861712',
      backToTopAria: 'Back to top of page',
      backToTopTitle: 'Back to top',
    },
    breadcrumbs: {
      home: 'Home',
      products: 'Rice Catalog',
      about: 'About Us',
      contact: 'Contact',
      articles: 'Articles',
    },
  },
};

export function getDictionary(locale: Locale): SiteDictionary {
  return TRANSLATIONS[locale];
}

export function getLocalizedProduct(
  product: RiceProduct,
  locale: Locale
): TranslatedProduct {
  const translated = TRANSLATIONS[locale].products[product.id];
  if (translated) return translated;
  return {
    id: product.id,
    name: product.name,
    qualityLabel: product.qualityLabel,
    categoryLabel: product.category,
    variety: product.variety,
    textureNote: product.textureNote,
    description: product.description,
    imageAlt: product.imageAlt,
  };
}
