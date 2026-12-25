/**
 * Konfigurasi Pusat TaniBeras.com
 * ---------------------------------------------------------------------------
 * Seluruh informasi nomor WhatsApp, wilayah layanan, estimasi harga Beras Medium,
 * tanggal pembaruan harga, dan berat kemasan yang tersedia dikelola di file ini.
 *
 * Catatan penting:
 * - TaniBeras hanya menjual satu jenis produk: Beras Medium.
 * - Ubah `priceUpdatedAt` setiap kali Anda memperbarui `pricePerKg`.
 * - Gunakan `priceType: 'market_estimate'` selama harga masih berupa estimasi.
 *   Ubah ke `'confirmed_selling_price'` hanya jika harga sudah merupakan harga jual resmi.
 */

/** @typedef {'market_estimate' | 'confirmed_selling_price'} PriceType */

/**
 * @typedef {Object} BusinessProductConfig
 * @property {string} id
 * @property {string} slug
 * @property {string} name
 * @property {string} category
 * @property {number} pricePerKg
 * @property {PriceType} priceType
 * @property {string} priceUpdatedAt
 * @property {string} description
 * @property {string} imageBase
 * @property {string} image
 * @property {string} imageAlt
 * @property {string} packagingImageBase
 * @property {string} packagingImage
 * @property {string} packagingImageAlt
 */

export const businessConfig = {
  businessName: 'TaniBeras',
  domain: 'taniberas.com',
  tagline: 'Beras Medium untuk Wilayah Malang',

  whatsapp: {
    localNumber: '085190861712',
    internationalNumber: '6285190861712',
    displayNumber: '0851-9086-1712',
    baseUrl: 'https://wa.me/6285190861712',
    adminGreetingMessage:
      'Halo TaniBeras, saya ingin bertanya mengenai ketersediaan dan harga Beras Medium untuk wilayah Malang.\nMohon informasi harga terbaru dan biaya pengiriman.',
    orderButtonGreeting:
      'Halo TaniBeras, saya ingin bertanya mengenai ketersediaan dan harga Beras Medium untuk wilayah Malang.\nMohon informasi harga terbaru dan biaya pengiriman.',
  },

  serviceArea: {
    city: 'Kota Malang',
    regency: 'Kabupaten Malang',
    province: 'Jawa Timur',
    country: 'Indonesia',
    shortLocation: 'Malang, Jawa Timur, Indonesia',
    coverageAreas: ['Kota Malang', 'Kabupaten Malang'],
    malangDistrictHighlights: {
      kotaMalang: ['Klojen', 'Blimbing', 'Lowokwaru', 'Sukun', 'Kedungkandang'],
      kabupatenMalang: [
        'Kepanjen',
        'Singosari',
        'Lawang',
        'Karangploso',
        'Dau',
        'Pakis',
        'Bululawang',
      ],
    },
    deliveryNotice:
      'TaniBeras melayani pemesanan dan pengiriman khusus wilayah Kota Malang dan Kabupaten Malang. Layanan belum tersedia di luar wilayah Malang.',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Kota+Malang,+Jawa+Timur,+Indonesia&z=11&output=embed',
    mapsViewUrl:
      'https://www.google.com/maps/search/?api=1&query=Malang,+Jawa+Timur,+Indonesia',
  },

  /**
   * Pilihan berat kemasan referensi (kg). Konfirmasi ketersediaan stok melalui WhatsApp.
   */
  packagingWeightsKg: [5, 10],

  priceUpdatedAt: '2026-12-25',

  priceDisclaimer:
    'Harga yang ditampilkan merupakan estimasi dan dapat berubah mengikuti kondisi pasar, ketersediaan stok, dan biaya distribusi.',

  priceTypeLabels: {
    market_estimate: 'Estimasi Harga Pasar',
    confirmed_selling_price: 'Harga Jual Resmi',
  },

  whatsappMessageTemplate: {
    intro:
      'Halo TaniBeras, saya ingin bertanya mengenai ketersediaan dan harga Beras Medium untuk wilayah Malang.',
    closing: 'Mohon informasi harga terbaru dan biaya pengiriman.',
  },

  /** @type {BusinessProductConfig[]} */
  products: [
    {
      id: 'tb-beras-medium',
      slug: 'beras-medium',
      name: 'Beras Medium',
      category: 'Beras Medium',
      // Nilai referensi estimasi dari konfigurasi awal — sesuaikan dengan harga aktual sebelum publikasi.
      pricePerKg: 16500,
      priceType: 'market_estimate',
      priceUpdatedAt: '2026-12-25',
      description:
        'TaniBeras melayani kebutuhan beras medium untuk masyarakat Kota Malang dan Kabupaten Malang. Dapatkan informasi harga beras, ketersediaan stok, dan pemesanan langsung melalui WhatsApp.',
      imageBase: '/images/beras-medium-malang',
      image: '/images/beras-medium-malang.webp',
      imageAlt: 'Beras medium dalam mangkuk keramik dengan sendok kayu di atas meja batu terang',
      packagingImageBase: '/images/harga-beras-medium-malang',
      packagingImage: '/images/harga-beras-medium-malang.webp',
      packagingImageAlt: 'Karung kecil berisi beras medium dengan takaran kayu dan tangkai padi',
    },
  ],
};

export default businessConfig;
