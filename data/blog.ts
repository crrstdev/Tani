import type { Locale } from '@/lib/i18n';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  subheadings?: {
    title: string;
    paragraphs: string[];
  }[];
  bullets?: string[];
}

export interface LocalizedArticleContent {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  imageAlt: string;
  category: string;
  sections: ArticleSection[];
}

export interface BlogArticle {
  id: string;
  imageBase: string;
  publishedAt: string;
  updatedAt?: string;
  readMinutes: number;
  idContent: LocalizedArticleContent;
  enContent: LocalizedArticleContent;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'cara-memilih-beras-medium',
    imageBase: '/images/beras-medium-malang',
    publishedAt: '2026-12-19',
    updatedAt: '2026-12-25',
    readMinutes: 4,
    idContent: {
      slug: 'cara-memilih-beras-medium-berkualitas',
      title: 'Cara Memilih Beras Medium Berkualitas untuk Kebutuhan Harian',
      metaTitle: 'Cara Memilih Beras Medium Berkualitas | TaniBeras',
      metaDescription:
        'Panduan praktis memilih beras medium yang bersih, kering, dan segar untuk konsumsi keluarga di Malang tanpa salah pilih.',
      excerpt:
        'Ketahui tanda sederhana beras medium yang bersih, kering, dan layak untuk kebutuhan masak rumah tangga sehari-hari.',
      imageAlt: 'Beras medium bersih dalam mangkuk keramik untuk panduan memilih kualitas beras',
      category: 'Panduan Memilih Beras',
      sections: [
        {
          heading: 'Kenali Ciri Fisik Beras Medium yang Baik',
          paragraphs: [
            'Beras medium adalah pilihan yang paling umum digunakan rumah tangga di Indonesia karena harganya lebih terjangkau dibandingkan beras kelas khusus namun tetap cocok untuk masakan harian.',
            'Dalam kelas medium, sedikit variasi ukuran butir atau butir patah ringan adalah hal yang wajar. Yang paling penting adalah kebersihan, kesegaran aroma, dan kondisi beras yang tetap kering.',
          ],
          bullets: [
            'Aroma segar ringan khas padi, tidak berbau apek, tengik, atau menyengat.',
            'Bebas dari kerikil, sisa sekam berlebih, serbuk putih yang terlalu pekat, maupun kutu.',
            'Butir terasa kering saat digenggam dan tidak meninggalkan rasa lembap di tangan.',
            'Kemasan karung atau kantong masih utuh, tidak sobek, dan disimpan di tempat kering.',
          ],
        },
        {
          heading: 'Langkah Pemeriksaan Sebelum Membeli',
          paragraphs: [
            'Saat membeli beras di toko beras Malang maupun memesan lewat WhatsApp, Anda dapat memastikan beberapa hal penting sebelum beras diantar ke rumah.',
          ],
          subheadings: [
            {
              title: '1. Periksa Kebersihan dan Kesegaran Stok',
              paragraphs: [
                'Tanyakan apakah stok beras yang tersedia merupakan stok kering yang baru dan disimpan jauh dari kelembapan. Beras yang disimpan terlalu lama di area lembap berisiko menimbulkan bau apek.',
              ],
            },
            {
              title: '2. Sesuaikan Takaran dengan Konsumsi Keluarga',
              paragraphs: [
                'Untuk keluarga kecil, membeli dalam kemasan yang cukup untuk dua hingga empat minggu membantu menjaga aroma nasi tetap segar dan memudahkan penyimpanan di dapur.',
              ],
            },
          ],
        },
        {
          heading: 'Cara Mendapatkan Informasi Beras Medium di Malang',
          paragraphs: [
            'TaniBeras berfokus menyediakan Beras Medium untuk wilayah Kota Malang dan Kabupaten Malang. Anda dapat mengecek estimasi harga di halaman Harga Beras lalu mengonfirmasi ketersediaan stok terbaru secara langsung melalui WhatsApp.',
          ],
        },
      ],
    },
    enContent: {
      slug: 'how-to-choose-quality-medium-rice',
      title: 'How to Choose Quality Medium Rice for Everyday Meals',
      metaTitle: 'How to Choose Quality Medium Rice | TaniBeras',
      metaDescription:
        'A practical checklist for picking clean, dry, fresh medium rice for everyday household cooking in Malang, Indonesia.',
      excerpt:
        'Learn simple physical checks to evaluate clean, dry medium rice suitable for daily family meals.',
      imageAlt: 'Clean raw medium rice grains in a ceramic bowl showing grain texture',
      category: 'Buying Guide',
      sections: [
        {
          heading: 'What to Look for in Everyday Medium Rice',
          paragraphs: [
            'Medium rice is the most widely used choice for daily Indonesian cooking because it balances value and practicality.',
            'Light variation in grain size or minor breakage is normal for medium grade rice. Focus instead on natural aroma, cleanliness, and dryness.',
          ],
          bullets: [
            'A light, fresh natural grain scent with no musty or sharp odor.',
            'Free from small stones, heavy husk residue, clumps, or visible insects.',
            'Dry texture in hand without dampness or heavy sticky powder.',
            'Clean, intact packaging kept away from moisture.',
          ],
        },
        {
          heading: 'Practical Steps Before You Order',
          paragraphs: [
            'Before purchasing from a local rice store in Malang or ordering via WhatsApp, confirm two straightforward points.',
          ],
          subheadings: [
            {
              title: '1. Confirm Dry, Fresh Storage',
              paragraphs: [
                'Ask whether stock has been stored properly in a dry space. Excessive humidity can quickly shorten shelf life.',
              ],
            },
            {
              title: '2. Match Pack Size to Your Household',
              paragraphs: [
                'Buying what your household finishes in two to four weeks helps maintain fresh cooking aroma and simplifies pantry storage.',
              ],
            },
          ],
        },
        {
          heading: 'Checking Medium Rice Availability in Malang',
          paragraphs: [
            'TaniBeras focuses solely on Medium Rice for Malang City and Malang Regency. View reference figures on our Rice Prices page and confirm current availability via WhatsApp.',
          ],
        },
      ],
    },
  },
  {
    id: 'harga-beras-medium-malang',
    imageBase: '/images/harga-beras-medium-malang',
    publishedAt: '2026-12-19',
    updatedAt: '2026-12-25',
    readMinutes: 4,
    idContent: {
      slug: 'harga-beras-medium-di-malang',
      title: 'Harga Beras Medium di Malang: Cara Membaca Estimasi Pasar',
      metaTitle: 'Harga Beras Medium di Malang: Panduan Estimasi | TaniBeras',
      metaDescription:
        'Pelajari cara memahami estimasi harga beras medium per kg maupun kemasan di Kota dan Kabupaten Malang sebelum memesan.',
      excerpt:
        'Memahami perbedaan antara estimasi harga pasar dan harga jual terbaru saat mencari beras medium di wilayah Malang.',
      imageAlt: 'Karung kecil beras medium dengan sendok takar kayu untuk referensi harga di Malang',
      category: 'Harga Beras',
      sections: [
        {
          heading: 'Mengapa Website Menampilkan Estimasi Harga',
          paragraphs: [
            'Harga beras di tingkat lokal tidak selalu tetap. Fluktuasi pasokan gabah, kondisi musim panen, dan biaya distribusi membuat harga dapat berubah sewaktu-waktu.',
            'Oleh karena itu, estimasi harga beras medium di TaniBeras hanya digunakan sebagai referensi awal bagi masyarakat Kota Malang dan Kabupaten Malang — bukan harga jual resmi yang mengikat.',
          ],
        },
        {
          heading: 'Cara Menghitung Perkiraan Belanja Beras Rumah Tangga',
          paragraphs: [
            'Untuk memperkirakan kebutuhan belanja beras bulanan, kalikan estimasi harga per kilogram dengan jumlah kilogram yang biasanya dikonsumsi keluarga Anda.',
          ],
          subheadings: [
            {
              title: 'Gunakan Estimasi Sebagai Patokan Awal',
              paragraphs: [
                'Jika kebutuhan rumah tangga Anda adalah 10 kg per minggu, angka estimasi membantu menyusun anggaran kasar sebelum mengonfirmasi harga harian yang berlaku.',
              ],
            },
            {
              title: 'Perhitungkan Biaya Pengiriman',
              paragraphs: [
                'Untuk pemesanan antar di wilayah Kota Malang maupun Kabupaten Malang, pastikan Anda menanyakan apakah total biaya sudah termasuk ongkos kirim ke kecamatan tujuan.',
              ],
            },
          ],
        },
        {
          heading: 'Cek Estimasi dan Harga Terbaru',
          paragraphs: [
            'Anda dapat menggunakan kalkulator estimasi kemasan di halaman Harga Beras, lalu menghubungi WhatsApp resmi TaniBeras untuk menanyakan harga terbaru Beras Medium hari ini.',
          ],
        },
      ],
    },
    enContent: {
      slug: 'medium-rice-prices-in-malang',
      title: 'Medium Rice Prices in Malang: Reading Market Estimates',
      metaTitle: 'Medium Rice Prices in Malang Guide | TaniBeras',
      metaDescription:
        'Understand the difference between market reference estimates and confirmed daily prices when buying medium rice in Malang.',
      excerpt:
        'How to use per-kilogram estimates to budget household rice spending before confirming the latest price in Malang.',
      imageAlt: 'Small woven bag of medium rice with wooden scoop representing Malang price reference',
      category: 'Rice Prices',
      sections: [
        {
          heading: 'Why Online Figures Are Shown as Estimates',
          paragraphs: [
            'Local rice prices shift with harvest supply, drying costs, and distribution expenses across East Java.',
            'Because of these natural movements, prices listed on TaniBeras serve strictly as initial reference estimates rather than fixed official selling prices.',
          ],
        },
        {
          heading: 'Budgeting Household Rice Needs',
          paragraphs: [
            'Multiply the per-kilogram reference figure by your household’s typical weekly or monthly consumption to plan an approximate food budget.',
          ],
          subheadings: [
            {
              title: 'Confirm Delivery Fees Separately',
              paragraphs: [
                'When ordering delivery within Malang City or Malang Regency, always confirm shipping costs for your specific district via WhatsApp.',
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: 'tips-menyimpan-beras',
    imageBase: '/images/penyimpanan-beras-rumah',
    publishedAt: '2026-12-19',
    updatedAt: '2026-12-25',
    readMinutes: 5,
    idContent: {
      slug: 'tips-menyimpan-beras-agar-tidak-berkutu',
      title: 'Tips Menyimpan Beras Agar Tidak Berkutu dan Tetap Segar',
      metaTitle: 'Tips Menyimpan Beras Agar Tidak Berkutu | TaniBeras',
      metaDescription:
        'Cara praktis menyimpan beras medium di rumah agar tetap kering, bebas bau apek, dan mengurangi risiko kutu beras.',
      excerpt:
        'Langkah sederhana memilih wadah, mengatur suhu ruang, dan merawat stok beras medium di dapur rumah.',
      imageAlt: 'Toples kaca dan keramik kedap udara berisi beras medium di meja dapur',
      category: 'Tips Dapur',
      sections: [
        {
          heading: 'Gunakan Wadah Kedap Udara dan Kering',
          paragraphs: [
            'Kelembapan adalah pemicu utama munculnya bau apek dan pertumbuhan kutu beras. Memindahkan beras dari karung yang sudah terbuka ke wadah tertutup rapat membantu menjaga kualitas butir lebih lama.',
          ],
          bullets: [
            'Pilih wadah kaca, keramik, atau plastik food-grade dengan tutup rapat.',
            'Pastikan wadah benar-benar kering setelah dicuci sebelum diisi beras baru.',
            'Simpan di tempat sejuk dan teduh, jauh dari kompor, wastafel, dan sinar matahari langsung.',
          ],
        },
        {
          heading: 'Hindari Meletakkan Karung Langsung di Lantai',
          paragraphs: [
            'Jika menyimpan stok cadangan di dalam karung, gunakan alas kayu atau rak penyimpanan agar udara di bawah karung tetap mengalir dan tidak menyerap dingin maupun lembap dari lantai.',
          ],
        },
        {
          heading: 'Terapkan Kebiasaan Pakai Stok Lama Lebih Dulu',
          paragraphs: [
            'Jangan mencampur beras baru dengan sisa beras lama di dasar wadah. Habiskan stok lama terlebih dahulu, bersihkan wadah dari remah halus, lalu isi kembali dengan beras baru agar kualitas tetap terjaga.',
          ],
        },
      ],
    },
    enContent: {
      slug: 'how-to-store-rice-keep-it-fresh',
      title: 'How to Store Rice Safely and Prevent Weevils at Home',
      metaTitle: 'Tips for Storing Rice Without Weevils | TaniBeras',
      metaDescription:
        'Simple household storage habits to keep medium rice dry, fresh, and less prone to moisture or pests.',
      excerpt:
        'Practical tips on airtight containers, pantry placement, and rotating home rice stock.',
      imageAlt: 'Airtight glass and ceramic jars filled with raw medium rice in a home kitchen',
      category: 'Kitchen Tips',
      sections: [
        {
          heading: 'Switch to Dry, Airtight Containers',
          paragraphs: [
            'Humidity is the main driver behind musty smells and rice weevils. Moving opened rice into airtight glass, ceramic, or food-grade plastic jars helps preserve freshness.',
          ],
          bullets: [
            'Dry containers thoroughly after washing before refilling.',
            'Keep jars away from stoves, sinks, and direct sunlight.',
            'Avoid scooping rice with wet hands or damp measuring cups.',
          ],
        },
        {
          heading: 'Keep Sacks Elevated Off Damp Floors',
          paragraphs: [
            'If storing unopened bags, place them on a wooden pallet or shelf so air circulates underneath and floor moisture cannot soak through.',
          ],
        },
        {
          heading: 'Rotate Older Stock First',
          paragraphs: [
            'Finish older rice completely before pouring in fresh stock. Wipe out dust and crumbs between refills so every batch stays clean.',
          ],
        },
      ],
    },
  },
  {
    id: 'perbedaan-beras-medium-premium',
    imageBase: '/images/pengolahan-gabah-beras',
    publishedAt: '2026-12-19',
    updatedAt: '2026-12-25',
    readMinutes: 4,
    idContent: {
      slug: 'mengenal-perbedaan-beras-medium-dan-premium',
      title: 'Mengenal Perbedaan Beras Medium dan Premium Secara Umum',
      metaTitle: 'Perbedaan Beras Medium dan Premium | TaniBeras',
      metaDescription:
        'Penjelasan edukatif perbedaan beras medium dan premium dari sisi tingkat butir utuh, fungsi harian, dan pertimbangan harga.',
      excerpt:
        'Artikel edukasi mengenai perbedaan umum karakteristik beras medium dan premium untuk membantu keputusan belanja rumah tangga.',
      imageAlt: 'Pengolahan dan penjemuran gabah menjadi beras di atas anyaman bambu',
      category: 'Edukasi Beras',
      sections: [
        {
          heading: 'Perbandingan Karakteristik Umum',
          paragraphs: [
            'Di pasaran Indonesia, pengelompokan beras secara umum dibedakan berdasarkan tingkat keutuhan butir, derajat sosoh, dan tampilan fisik hasil penggilingan.',
            'Beras medium umumnya memiliki toleransi butir patah yang lebih besar dibandingkan beras premium, namun harganya cenderung lebih bersahabat untuk konsumsi harian keluarga.',
          ],
          subheadings: [
            {
              title: 'Beras Medium',
              paragraphs: [
                'Sering dipilih untuk kebutuhan makan sehari-hari karena ekonomis, mudah diolah menjadi berbagai masakan Indonesia, dan tersedia luas di pasar maupun toko beras lokal Malang.',
              ],
            },
            {
              title: 'Beras Premium (Referensi Edukasi)',
              paragraphs: [
                'Memiliki tingkat butir kepala utuh lebih tinggi dan sortasi warna lebih seragam sehingga harganya biasanya berada di atas beras medium. Sebagai informasi, TaniBeras saat ini tidak menjual beras premium dan hanya berfokus menyediakan Beras Medium.',
              ],
            },
          ],
        },
        {
          heading: 'Kapan Beras Medium Lebih Cocok Dipilih?',
          paragraphs: [
            'Untuk mayoritas keluarga yang memasak nasi setiap hari, beras medium menawarkan keseimbangan praktis antara anggaran belanja bulanan dan kualitas sajian harian.',
          ],
        },
      ],
    },
    enContent: {
      slug: 'understanding-medium-vs-premium-rice',
      title: 'Understanding the General Difference Between Medium and Premium Rice',
      metaTitle: 'Medium vs Premium Rice Explained | TaniBeras',
      metaDescription:
        'An educational overview comparing medium and premium rice grades in Indonesia by grain integrity, daily use, and budget.',
      excerpt:
        'Learn how rice grades differ in general—and note that TaniBeras currently focuses exclusively on Medium Rice.',
      imageAlt: 'Traditional post-harvest paddy and white rice drying mats in Indonesia',
      category: 'Rice Education',
      sections: [
        {
          heading: 'General Grade Differences',
          paragraphs: [
            'In Indonesia, rice grades are commonly distinguished by whole-grain ratio, milling degree, and visual uniformity.',
            'Medium rice allows slightly higher broken-grain tolerance than premium rice, keeping prices more practical for daily household cooking.',
          ],
          subheadings: [
            {
              title: 'Medium Rice',
              paragraphs: [
                'Widely chosen for everyday family meals thanks to balanced cost and dependable cooking versatility across Malang households.',
              ],
            },
            {
              title: 'Premium Rice (Educational Context)',
              paragraphs: [
                'Typically undergoes tighter sorting for higher whole-kernel percentages at a higher price point. Please note TaniBeras does not sell premium rice and focuses exclusively on Medium Rice.',
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: 'tips-membeli-beras-rumah-tangga',
    imageBase: '/images/toko-beras-malang',
    publishedAt: '2026-12-19',
    updatedAt: '2026-12-25',
    readMinutes: 4,
    idContent: {
      slug: 'tips-membeli-beras-untuk-kebutuhan-rumah-tangga',
      title: 'Tips Membeli Beras untuk Kebutuhan Rumah Tangga di Malang',
      metaTitle: 'Tips Membeli Beras Rumah Tangga Malang | TaniBeras',
      metaDescription:
        'Panduan memperkirakan kebutuhan kg per bulan, memilih kemasan praktis, dan tips aman memesan beras via WhatsApp di Malang.',
      excerpt:
        'Cara sederhana mengatur pembelian beras rutin agar hemat, segar, dan sesuai ruang simpan dapur keluarga.',
      imageAlt: 'Beras medium segar dalam mangkuk keramik untuk perencanaan kebutuhan rumah tangga',
      category: 'Panduan Rumah Tangga',
      sections: [
        {
          heading: 'Hitung Kebutuhan Konsumsi Bulanan',
          paragraphs: [
            'Setiap rumah tangga memiliki jumlah anggota dan frekuensi makan yang berbeda. Mencatat berapa minggu satu kemasan 5 kg atau 10 kg habis membantu Anda menentukan jadwal belanja beras yang lebih tepat.',
          ],
        },
        {
          heading: 'Bandingkan Harga per Kilogram, Bukan Hanya Harga Karung',
          paragraphs: [
            'Saat membandingkan toko beras murah di Malang, selalu hitung harga per kilogram agar perbandingan antar ukuran kemasan tetap adil. Jangan lupa perhitungkan juga biaya pengantaran bila menggunakan layanan kirim.',
          ],
        },
        {
          heading: 'Pastikan Komunikasi Jelas Sebelum Pengiriman',
          paragraphs: [
            'Saat memesan beras via WhatsApp, sebutkan kecamatan Anda di Kota Malang atau Kabupaten Malang, ukuran kemasan yang diinginkan, dan konfirmasi ulang total biaya sebelum pengantaran dilakukan.',
          ],
        },
      ],
    },
    enContent: {
      slug: 'tips-for-buying-household-rice-malang',
      title: 'Tips for Buying Household Rice in Malang',
      metaTitle: 'Household Rice Buying Tips in Malang | TaniBeras',
      metaDescription:
        'How to estimate monthly rice needs, compare per-kg value fairly, and order smoothly via WhatsApp in Malang.',
      excerpt:
        'Simple habits for managing family rice purchases so your kitchen stays stocked without overbuying.',
      imageAlt: 'Ceramic bowl of clean medium rice prepared for household pantry planning',
      category: 'Household Guide',
      sections: [
        {
          heading: 'Track Your Monthly Consumption',
          paragraphs: [
            'Noting how long a 5 kg or 10 kg bag lasts helps prevent both sudden shortages and stale overstock sitting in warm cabinets.',
          ],
        },
        {
          heading: 'Compare Price per Kilogram',
          paragraphs: [
            'Always divide package totals by weight when comparing local rice stores in Malang, and include delivery fees in your final comparison.',
          ],
        },
        {
          heading: 'Confirm Details Clearly on WhatsApp',
          paragraphs: [
            'Share your district within Malang City or Malang Regency, preferred pack weight, and confirm the current total price before delivery.',
          ],
        },
      ],
    },
  },
  {
    id: 'faktor-harga-beras-malang',
    imageBase: '/images/proses-panen-padi',
    publishedAt: '2026-12-19',
    updatedAt: '2026-12-25',
    readMinutes: 5,
    idContent: {
      slug: 'faktor-yang-memengaruhi-harga-beras-di-malang',
      title: 'Faktor yang Memengaruhi Harga Beras di Malang Sepanjang Tahun',
      metaTitle: 'Faktor Harga Beras di Malang | TaniBeras',
      metaDescription:
        'Kenali penyebab naik turunnya harga beras medium di Malang mulai dari musim panen, cuaca, biaya pengeringan, hingga distribusi.',
      excerpt:
        'Penjelasan ringkas mengenai faktor pertanian dan rantai pasok yang memengaruhi pergerakan harga beras di wilayah Malang.',
      imageAlt: 'Malai padi menguning di sawah Indonesia sebagai penentu pasokan dan harga beras',
      category: 'Pertanian & Pasar',
      sections: [
        {
          heading: 'Siklus Panen Raya dan Paceklik',
          paragraphs: [
            'Pasokan beras sangat bergantung pada siklus tanam padi. Saat panen raya berlangsung di sentra produksi Jawa Timur, ketersediaan gabah meningkat dan harga cenderung lebih landai. Sebaliknya, pada jeda antar panen harga dapat ikut terdorong naik.',
          ],
        },
        {
          heading: 'Faktor Cuaca dan Proses Pengeringan',
          paragraphs: [
            'Curah hujan tinggi memengaruhi jadwal panen serta menyulitkan penjemuran gabah secara alami. Penggunaan pengering tambahan memerlukan biaya energi ekstra yang pada akhirnya ikut memengaruhi harga beras siap jual.',
          ],
        },
        {
          heading: 'Biaya Pengolahan, Kemasan, dan Pengangkutan',
          paragraphs: [
            'Perjalanan gabah dari sawah ke penggilingan lalu didistribusikan ke Kota Malang dan Kabupaten Malang melibatkan biaya tenaga kerja, kemasan, dan bahan bakar. Semua komponen ini menentukan harga aktual di tingkat pembeli.',
          ],
        },
        {
          heading: 'Cara Bijak Menyikapi Perubahan Harga',
          paragraphs: [
            'Pantau estimasi referensi secara berkala dan selalu konfirmasi harga terbaru sebelum membeli dalam jumlah besar melalui WhatsApp TaniBeras.',
          ],
        },
      ],
    },
    enContent: {
      slug: 'factors-affecting-rice-prices-in-malang',
      title: 'Factors That Affect Rice Prices in Malang Throughout the Year',
      metaTitle: 'What Affects Rice Prices in Malang | TaniBeras',
      metaDescription:
        'Explore the agricultural and supply factors behind medium rice price changes in Malang, from harvest cycles to drying and transport.',
      excerpt:
        'A plain-language look at why rice pricing shifts across harvest seasons and local distribution conditions.',
      imageAlt: 'Golden-green ripening rice panicles in morning light inside an Indonesian field',
      category: 'Agriculture & Market',
      sections: [
        {
          heading: 'Harvest Peaks and Off-Peak Periods',
          paragraphs: [
            'When main harvests arrive across East Java, paddy supply rises and prices generally ease. Between harvest cycles tighter supply pushes market prices higher.',
          ],
        },
        {
          heading: 'Weather and Post-Harvest Drying',
          paragraphs: [
            'Heavy rainfall delays harvesting and sun drying, increasing reliance on mechanical dryers and raising processing costs.',
          ],
        },
        {
          heading: 'Milling, Packaging, and Distribution',
          paragraphs: [
            'Moving paddy through milling facilities and delivering rice into Malang City and Malang Regency involves labor, packaging, and fuel expenses that influence final pricing.',
          ],
        },
      ],
    },
  },
];

export function getArticleBySlug(
  slug: string,
  locale: Locale
): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) =>
    locale === 'id'
      ? article.idContent.slug === slug
      : article.enContent.slug === slug
  );
}
