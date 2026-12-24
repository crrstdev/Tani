import type { Locale } from '@/lib/i18n';

export interface ArticleSection {
  heading: string;
  subheading?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BilingualArticleLocaleContent {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  category: string;
  dateLabel: string;
  readTime: string;
  excerpt: string;
  imageAlt: string;
  sections: ArticleSection[];
}

export interface BlogArticleRecord {
  id: string;
  image: string;
  publishedAt: string;
  updatedAt: string;
  idContent: BilingualArticleLocaleContent;
  enContent: BilingualArticleLocaleContent;
}

export const BLOG_ARTICLES: BlogArticleRecord[] = [
  {
    id: 'art-1',
    image: '/images/rice-bowls.jpg',
    publishedAt: '2026-11-12',
    updatedAt: '2026-12-18',
    idContent: {
      slug: 'tips-memilih-beras-berkualitas-untuk-keluarga',
      metaTitle: 'Tips Memilih Beras Berkualitas untuk Keluarga | TaniBeras',
      metaDescription:
        'Panduan praktis mengenali ciri beras berkualitas, bebas pemutih, beraroma segar alami, dan berbutir utuh untuk kebutuhan makan harian keluarga di Malang.',
      title: 'Tips Memilih Beras Berkualitas untuk Keluarga',
      category: 'Panduan Konsumen',
      dateLabel: '12 November 2026',
      readTime: '5 menit baca',
      excerpt:
        'Kenali ciri fisik bulir beras yang bersih tanpa pemutih, aroma segar alami, kadar air ideal, dan tekstur nasi sesuai selera keluarga.',
      imageAlt: 'Pilihan bulir beras putih bersih dan alami dalam mangkuk keramik untuk keluarga',
      sections: [
        {
          heading: 'Mengapa Memilih Beras Berkualitas Itu Penting?',
          paragraphs: [
            'Beras adalah bahan pangan utama di hampir setiap meja makan keluarga Indonesia. Kualitas beras yang Anda pilih memengaruhi rasa nasi, daya tahan nasi setelah matang, hingga keamanan konsumsi jangka panjang bagi seluruh anggota keluarga.',
            'Di wilayah Malang Raya, pilihan toko beras dan supplier beras sangat beragam. Memahami ciri fisik beras yang baik membantu Anda mendapatkan beras berkualitas Malang dengan harga yang sepadan.',
          ],
        },
        {
          heading: 'Ciri Fisik Beras Bersih dan Bebas Pemutih',
          subheading: 'Perhatikan Warna, Aroma, dan Tekstur Permukaan',
          paragraphs: [
            'Banyak konsumen mengira beras paling putih seperti kapur adalah beras terbaik. Padahal, beras alami tanpa bahan pemutih umumnya berwarna putih sedikit bening atau kekuningan lembut.',
          ],
          bullets: [
            'Aroma segar alami: wangi khas padi baru, tidak apek, tengik, atau berbau bahan kimia tajam.',
            'Permukaan tidak licin: saat digenggam, butir beras tidak terasa berminyak atau meninggalkan serbuk putih pekat di telapak tangan.',
            'Tingkat keutuhan butir tinggi: persentase menir (beras patah) rendah membuat nasi matang merata dan tidak mudah lembek.',
            'Bebas kotoran dan gabah: beras hasil sortasi rapi minim kerikil, sekam, maupun butir hitam.',
          ],
        },
        {
          heading: 'Menyesuaikan Tekstur Nasi dengan Kebiasaan Keluarga',
          paragraphs: [
            'Jika keluarga menyukai nasi lembut dan agak lengket untuk lauk rumahan, varian Beras Super I dan Super II menjadi pilihan nyaman. Untuk konsumsi harian yang lebih hemat atau menu seperti nasi goreng, Beras Medium I dan Medium II memberikan tekstur seimbang.',
            'Sebelum membeli dalam jumlah besar, Anda selalu dapat melihat katalog beras TaniBeras dan menanyakan rekomendasi tekstur sesuai kebutuhan keluarga melalui WhatsApp.',
          ],
        },
      ],
    },
    enContent: {
      slug: 'tips-choosing-quality-rice-for-family',
      metaTitle: 'Tips for Choosing Quality Rice for Your Family | TaniBeras',
      metaDescription:
        'A practical guide to identifying clean, bleach-free rice with fresh natural aroma, ideal moisture, and the right cooked texture for families in Malang.',
      title: 'Tips for Choosing Quality Rice for Your Family',
      category: 'Buyer Guide',
      dateLabel: 'November 12, 2026',
      readTime: '5 min read',
      excerpt:
        'Learn how to spot clean bleach-free grains, fresh paddy aroma, ideal moisture levels, and the right rice texture for daily family meals.',
      imageAlt: 'Clean natural white rice grains displayed in ceramic bowls for family meals',
      sections: [
        {
          heading: 'Why Rice Quality Matters for Daily Meals',
          paragraphs: [
            'Rice sits at the center of almost every Indonesian family meal. Selecting clean, well-milled grains directly affects taste, fluffiness, how long cooked rice stays fresh, and overall peace of mind.',
            'Whether you shop for a household kitchen or small eatery in Malang, knowing a few simple grain checks helps you compare value beyond price alone.',
          ],
        },
        {
          heading: 'Visual Signs of Clean, Bleach-Free Rice',
          subheading: 'Check Color, Aroma, and Surface Feel',
          paragraphs: [
            'Chalky bright white grains are not automatically higher quality. Naturally milled rice typically looks slightly translucent or softly ivory without artificial sheen.',
          ],
          bullets: [
            'Fresh natural aroma: subtle scent of clean paddy without musty, sour, or harsh chemical odors.',
            'Dry, non-greasy surface: grains should not feel oily or coat your palm with heavy white powder.',
            'Low broken-grain ratio: whole kernels cook evenly and keep a pleasant bite without turning mushy.',
            'Clean sorting: minimal husks, dust, pebbles, or discolored kernels.',
          ],
        },
        {
          heading: 'Matching Rice Texture to Your Cooking Style',
          paragraphs: [
            'For soft, fluffy rice paired with home-style dishes, Super I and Super II grades are great everyday picks. For balanced daily value or stir-fried dishes, Medium I and Medium II work reliably.',
            'You can compare our Medium and Super catalog anytime and ask for texture advice via WhatsApp before ordering for Malang delivery.',
          ],
        },
      ],
    },
  },
  {
    id: 'art-2',
    image: '/images/rice-milling.jpg',
    publishedAt: '2026-10-28',
    updatedAt: '2026-12-18',
    idContent: {
      slug: 'mengenal-jenis-beras-premium-dan-medium',
      metaTitle: 'Mengenal Jenis Beras Premium dan Medium | TaniBeras Malang',
      metaDescription:
        'Ketahui perbedaan utama beras premium (super) dan beras medium dari segi keutuhan butir, derajat sosoh, tekstur nasi, dan kegunaannya untuk rumah tangga maupun usaha.',
      title: 'Mengenal Jenis Beras Premium dan Medium',
      category: 'Edukasi Pangan',
      dateLabel: '28 Oktober 2026',
      readTime: '4 menit baca',
      excerpt:
        'Perbandingan lengkap antara beras kualitas medium dan super/premium agar Anda tidak salah pilih untuk kebutuhan harian maupun usaha kuliner.',
      imageAlt: 'Beras putih bersih hasil penggilingan modern yang menunjukkan kualitas butir utuh',
      sections: [
        {
          heading: 'Apa Perbedaan Utama Beras Premium dan Medium?',
          paragraphs: [
            'Istilah beras medium dan beras premium (sering juga dikelompokkan sebagai kualitas super di pasar lokal) mengacu pada standar fisik seperti persentase butir patah, derajat sosoh, kadar air, dan kebersihan butir.',
            'Kedua jenis ini sama-sama aman dan bergizi untuk dikonsumsi. Perbedaannya lebih banyak terlihat pada tampilan visual bulir beras dan kelembutan nasi setelah dimasak.',
          ],
        },
        {
          heading: 'Karakteristik Beras Medium',
          subheading: 'Pilihan Ekonomis untuk Konsumsi Harian',
          paragraphs: [
            'Beras medium seperti Beras Medium II dan Medium I memiliki tingkat keutuhan butir baik dengan harga lebih ekonomis. Tekstur nasinya seimbang, pulen sedang, dan tidak cepat basi ketika disimpan di penghangat nasi.',
          ],
          bullets: [
            'Cocok untuk anggaran belanja bulanan keluarga.',
            'Ideal bagi warung makan, rumah makan rumahan, maupun usaha kuliner harian di Malang.',
            'Tersedia dalam kemasan praktis 5 kg dan 10 kg.',
          ],
        },
        {
          heading: 'Karakteristik Beras Super / Premium',
          paragraphs: [
            'Beras Super II dan Super I melewati tahap sortasi lebih ketat sehingga butir kepala utuhnya lebih dominan, tampilan lebih bening seragam, serta aroma alami lebih terasa.',
            'Jenis ini sangat pas untuk santapan keluarga yang mengutamakan nasi ekstra pulen, layanan katering, maupun restoran. Cek langsung perbandingan estimasi harga kedua kategori di halaman katalog TaniBeras.',
          ],
        },
      ],
    },
    enContent: {
      slug: 'understanding-premium-and-medium-rice',
      metaTitle: 'Understanding Premium and Medium Rice Grades | TaniBeras',
      metaDescription:
        'Compare premium (super) and medium rice by whole-grain ratio, polishing level, cooked texture, and best everyday use for homes and food businesses in Malang.',
      title: 'Understanding Premium and Medium Rice Grades',
      category: 'Rice Education',
      dateLabel: 'October 28, 2026',
      readTime: '4 min read',
      excerpt:
        'A clear breakdown of medium vs super/premium rice so you can pick the right grade for family dinners, catering, or daily food stalls.',
      imageAlt: 'Clean modern milled white rice illustrating whole grain quality',
      sections: [
        {
          heading: 'What Separates Premium and Medium Rice?',
          paragraphs: [
            'Medium and premium (often called super grade in local markets) refer to physical grading traits such as whole-kernel percentage, degree of milling, moisture level, and grain cleanliness.',
            'Both grades are nutritious and suitable for daily meals. The biggest differences show up in grain uniformity and cooked softness.',
          ],
        },
        {
          heading: 'Medium Rice Characteristics',
          subheading: 'Balanced Daily Value',
          paragraphs: [
            'Medium II and Medium I rice balance grain quality with competitive pricing. They cook into evenly textured, moderately fluffy rice that holds up well throughout the day.',
          ],
          bullets: [
            'Smart fit for steady monthly household grocery budgets.',
            'Popular for local eateries, boarding house kitchens, and everyday meals in Malang.',
            'Available in convenient 5 Kg and 10 Kg sealed bags.',
          ],
        },
        {
          heading: 'Super / Premium Rice Characteristics',
          paragraphs: [
            'Super II and Super I undergo tighter color and size sorting, producing higher whole-grain consistency, clean translucence, and softer, naturally aromatic cooked rice.',
            'Ideal for families who love extra-fluffy rice, catering trays, and restaurants. Compare both categories in our rice catalog anytime.',
          ],
        },
      ],
    },
  },
  {
    id: 'art-3',
    image: '/images/rice-packaging.jpg',
    publishedAt: '2026-10-15',
    updatedAt: '2026-12-18',
    idContent: {
      slug: 'tips-membeli-beras-murah-di-malang',
      metaTitle: 'Tips Membeli Beras Murah di Malang yang Tetap Berkualitas',
      metaDescription:
        'Strategi hemat membeli beras murah di Kota Malang dan Kabupaten Malang tanpa mengorbankan kebersihan, keutuhan butir, dan kejujuran timbangan.',
      title: 'Tips Membeli Beras Murah di Malang',
      category: 'Info Lokal Malang',
      dateLabel: '15 Oktober 2026',
      readTime: '4 menit baca',
      excerpt:
        'Cara cerdas mendapatkan beras harga bersaing di Kota maupun Kabupaten Malang tanpa terjebak beras apek atau timbangan kurang.',
      imageAlt: 'Kemasan beras 5 kg dan 10 kg siap kirim untuk pembeli di Kota dan Kabupaten Malang',
      sections: [
        {
          heading: 'Berburu Beras Murah Bukan Berarti Mengorbankan Kualitas',
          paragraphs: [
            'Saat mencari informasi jual beras murah di Malang, harga terendah per kilogram sering menarik perhatian. Namun, beras yang terlalu banyak menir, terlalu lembap, atau berbau apek justru membuat boros karena nasi cepat basi.',
            'Kuncinya adalah membandingkan harga dengan mutu giling, kebersihan butir, serta kejelasan layanan pengiriman di wilayah Kota Malang maupun Kabupaten Malang.',
          ],
        },
        {
          heading: 'Langkah Hemat Membeli Beras di Area Malang',
          subheading: 'Perhatikan Berat Bersih dan Biaya Pengantaran',
          paragraphs: [
            'Memperhitungkan total biaya hingga sampai di depan pintu rumah sering kali lebih akurat daripada sekadar melihat harga etalase.',
          ],
          bullets: [
            'Bandingkan estimasi harga per kg untuk kemasan 5 kg dan 10 kg.',
            'Pilih toko beras online Malang yang transparan memberi tahu bahwa harga bersifat estimasi pasar dan dapat dikonfirmasi sebelum transaksi.',
            'Tanyakan jadwal pengantaran dan ongkos kirim ke kecamatan Anda di Kota Malang atau Kabupaten Malang.',
            'Sesuaikan grade beras: gunakan Beras Medium untuk konsumsi rutin atau menu gorengan, dan Beras Super untuk hidangan utama spesial.',
          ],
        },
        {
          heading: 'Pesan Praktis via WhatsApp',
          paragraphs: [
            'Di TaniBeras.com, Anda bisa menghitung estimasi harga kemasan 5 kg atau 10 kg terlebih dahulu lalu langsung menanyakan harga harian terbaru melalui WhatsApp resmi 0851-9086-1712.',
          ],
        },
      ],
    },
    enContent: {
      slug: 'tips-buying-affordable-rice-in-malang',
      metaTitle: 'Tips for Buying Affordable Quality Rice in Malang | TaniBeras',
      metaDescription:
        'Smart strategies to buy competitively priced rice across Malang City and Malang Regency without compromising grain cleanliness or accurate bag weight.',
      title: 'Tips for Buying Affordable Rice in Malang',
      category: 'Malang Local Guide',
      dateLabel: 'October 15, 2026',
      readTime: '4 min read',
      excerpt:
        'Practical ways to find competitive rice prices in Malang City and Malang Regency while ensuring clean grains and fair bag weights.',
      imageAlt: 'Sealed 5 kg and 10 kg rice bags ready for buyers in Malang City and Regency',
      sections: [
        {
          heading: 'Affordable Does Not Mean Lower Standards',
          paragraphs: [
            'When searching for affordable rice in Malang, the lowest sticker price per kg can be tempting. However, overly broken, damp, or stale rice often costs more over time because cooked rice spoils quickly.',
            'The smartest approach balances price per kg with clean milling, dry grain storage, and clear delivery service across Malang City and Malang Regency.',
          ],
        },
        {
          heading: 'Smart Buying Habits in Malang',
          subheading: 'Check Net Weight and Final Delivered Cost',
          paragraphs: [
            'Comparing the full delivered price for your household helps avoid hidden costs from extra market trips.',
          ],
          bullets: [
            'Compare per-kg estimates across both 5 Kg and 10 Kg bag options.',
            'Choose suppliers who state clearly when prices are market reference estimates and confirm live rates before purchase.',
            'Ask about delivery fees to your specific district in Malang City or Malang Regency.',
            'Match rice grade to menu: Medium grades for budget daily meals, Super grades when softer fluffy texture matters most.',
          ],
        },
        {
          heading: 'Confirm Live Rates via WhatsApp',
          paragraphs: [
            'On TaniBeras.com, you can estimate 5 Kg or 10 Kg totals right in the catalog and verify daily pricing and stock directly on WhatsApp at 0851-9086-1712.',
          ],
        },
      ],
    },
  },
  {
    id: 'art-4',
    image: '/images/harvest-modern.jpg',
    publishedAt: '2026-10-02',
    updatedAt: '2026-12-18',
    idContent: {
      slug: 'cara-menyimpan-beras-agar-tidak-mudah-berkutu',
      metaTitle: 'Cara Menyimpan Beras agar Tidak Mudah Berkutu | TaniBeras',
      metaDescription:
        'Panduan menyimpan beras kemasan 5 kg dan 10 kg di rumah agar tetap kering, wangi alami, bebas bau apek, dan tidak mudah berkutu dengan bahan alami dapur.',
      title: 'Cara Menyimpan Beras agar Tidak Mudah Berkutu',
      category: 'Tips Dapur',
      dateLabel: '02 Oktober 2026',
      readTime: '3 menit baca',
      excerpt:
        'Langkah sederhana memilih wadah kedap udara, mengatur posisi simpan yang kering, dan tips alami mencegah kutu beras di rumah.',
      imageAlt: 'Proses panen padi modern menghasilkan gabah berkualitas yang siap disimpan aman',
      sections: [
        {
          heading: 'Penyebab Utama Beras Berbau Apek dan Berkutu',
          paragraphs: [
            'Beras kering sebenarnya dapat bertahan cukup lama jika disimpan dengan benar. Masalah kutu beras dan bau apek biasanya muncul akibat ruangan dapur yang lembap, suhu hangat di dekat kompor, atau wadah penyimpanan yang tidak tertutup rapat.',
            'Sisa beras lama yang tercampur langsung dengan beras baru tanpa membersihkan wadah terlebih dahulu juga mempercepat munculnya hama.',
          ],
        },
        {
          heading: 'Cara Penyimpanan yang Tepat di Rumah',
          subheading: 'Gunakan Wadah Kedap Udara dan Kering',
          paragraphs: [
            'Setelah kemasan beras 5 kg atau 10 kg dibuka, pindahkan isi beras ke tempat penyimpanan yang bersih dan kering.',
          ],
          bullets: [
            'Pilih wadah bertutup rapat (food-grade kedap udara) untuk menahan kelembapan udara.',
            'Letakkan wadah di rak kering yang sejuk, jauh dari kompor, bak cuci piring, dan paparan sinar matahari langsung.',
            'Hindari menaruh karung beras menempel langsung di atas lantai keramik yang dingin dan lembap.',
            'Habiskan stok lama terlebih dahulu dan bersihkan wadah sebelum menuang beras baru.',
          ],
        },
        {
          heading: 'Bahan Alami Pencegah Kutu Beras',
          paragraphs: [
            'Untuk perlindungan tambahan tanpa bahan kimia, selipkan beberapa lembar daun salam kering, cabai merah kering, atau siung bawang putih utuh (tidak dikupas) di dalam wadah penyimpanan. Aromanya membantu menjauhkan kutu beras tanpa mengubah rasa nasi.',
          ],
        },
      ],
    },
    enContent: {
      slug: 'how-to-store-rice-prevent-weevils',
      metaTitle: 'How to Store Rice Properly to Prevent Weevils | TaniBeras',
      metaDescription:
        'Practical household tips for storing 5 kg and 10 kg rice bags to keep grains dry, fresh-smelling, mold-free, and protected from rice weevils naturally.',
      title: 'How to Store Rice to Keep Weevils Away',
      category: 'Kitchen Tips',
      dateLabel: 'October 2, 2026',
      readTime: '3 min read',
      excerpt:
        'Simple habits for airtight containers, dry pantry placement, and natural pantry remedies that keep your rice fresh longer.',
      imageAlt: 'Modern rice harvesting ensuring clean dry paddy ready for safe storage',
      sections: [
        {
          heading: 'Why Rice Gets Musty or Attracts Weevils',
          paragraphs: [
            'Dry milled rice has a long natural shelf life when stored carefully. Musty smells and rice weevils usually come from humid corners, warmth near cooking stoves, or open bags exposed to moisture.',
            'Pouring fresh rice straight on top of old grains without wiping down the container also makes pests more likely to appear.',
          ],
        },
        {
          heading: 'Best Storage Practices at Home',
          subheading: 'Keep It Airtight, Cool, and Off the Floor',
          paragraphs: [
            'Once you open a 5 Kg or 10 Kg bag, transfer the grains into a clean, dry food-grade container with a tight lid.',
          ],
          bullets: [
            'Use an airtight lid to block kitchen humidity and insects.',
            'Place the container away from stove heat, sinks, and direct sunlight.',
            'Avoid resting open rice sacks directly on cool tiled floors where condensation forms.',
            'Rotate stock (first in, first out) and wipe the bin dry before refilling.',
          ],
        },
        {
          heading: 'Natural Weevil Deterrents from Your Pantry',
          paragraphs: [
            'For chemical-free protection, tuck a few dried bay leaves, dried red chilies, or unpeeled garlic cloves inside the rice bin. Their scent naturally discourages weevils without affecting cooked rice flavor.',
          ],
        },
      ],
    },
  },
  {
    id: 'art-5',
    image: '/images/farmer-field.jpg',
    publishedAt: '2026-09-19',
    updatedAt: '2026-12-18',
    idContent: {
      slug: 'panduan-membeli-beras-5-kg-dan-10-kg',
      metaTitle: 'Panduan Membeli Beras 5 Kg dan 10 Kg di Malang | TaniBeras',
      metaDescription:
        'Bingung memilih kemasan beras 5 kg atau 10 kg? Simak panduan menghitung kebutuhan beras bulanan keluarga, anak kos, dan warung makan di Malang.',
      title: 'Panduan Membeli Beras 5 Kg dan 10 Kg',
      category: 'Panduan Belanja',
      dateLabel: '19 September 2026',
      readTime: '4 menit baca',
      excerpt:
        'Cara tepat menentukan ukuran kemasan 5 kg atau 10 kg berdasarkan jumlah anggota rumah tangga, ruang simpan, dan frekuensi memasak.',
      imageAlt: 'Petani mitra memeriksa kualitas panen padi untuk pengemasan beras 5 kg dan 10 kg',
      sections: [
        {
          heading: 'Menghitung Kebutuhan Beras Bulanan Secara Praktis',
          paragraphs: [
            'Rata-rata satu orang dewasa membutuhkan sekitar 300 hingga 400 gram beras per hari jika makan nasi secara rutin. Dengan estimasi sederhana ini, Anda dapat memilih kemasan yang pas tanpa takut kehabisan atau menyimpan terlalu lama.',
          ],
          bullets: [
            '1 orang (anak kos / lajang): kemasan 5 kg umumnya cukup untuk sekitar 2–3 minggu.',
            'Keluarga kecil (2–3 orang): 1 kemasan 10 kg atau 2 kemasan 5 kg mencukupi sekitar 2–3 minggu.',
            'Keluarga menengah (4–5 orang): rata-rata memerlukan 15–20 kg per bulan.',
            'Warung makan / katering: kombinasi beberapa karung 10 kg memudahkan rotasi stok harian.',
          ],
        },
        {
          heading: 'Kapan Sebaiknya Memilih Kemasan 5 Kg?',
          subheading: 'Fleksibel dan Mudah Disimpan',
          paragraphs: [
            'Kemasan 5 kg sangat praktis bagi Anda yang memiliki ruang dapur terbatas, baru pertama kali mencoba varian kualitas tertentu, atau ingin menjaga beras tetap cepat habis sehingga selalu segar.',
          ],
        },
        {
          heading: 'Kapan Kemasan 10 Kg Lebih Efisien?',
          paragraphs: [
            'Kemasan 10 kg ideal bagi keluarga aktif maupun usaha kuliner kecil di Malang yang memasak setiap hari dan sudah memiliki wadah simpan kedap udara memadai. Gunakan kalkulator kemasan di katalog TaniBeras untuk melihat perbandingan estimasi harganya.',
          ],
        },
      ],
    },
    enContent: {
      slug: 'guide-buying-5kg-and-10kg-rice-bags',
      metaTitle: 'Guide to Buying 5 Kg vs 10 Kg Rice Bags in Malang | TaniBeras',
      metaDescription:
        'Not sure whether to buy 5 kg or 10 kg rice bags? Estimate monthly rice needs for students, families, and small eateries in Malang with this guide.',
      title: 'Guide to Buying 5 Kg and 10 Kg Rice Bags',
      category: 'Shopping Guide',
      dateLabel: 'September 19, 2026',
      readTime: '4 min read',
      excerpt:
        'How to choose between 5 Kg and 10 Kg rice bags based on household size, pantry space, and cooking frequency.',
      imageAlt: 'Partner farmer checking paddy quality destined for 5 kg and 10 kg rice bags',
      sections: [
        {
          heading: 'Estimating Monthly Rice Needs',
          paragraphs: [
            'As a simple rule of thumb, one adult typically consumes around 300 to 400 grams of uncooked rice per day when eating rice-based meals regularly. This makes bag sizing straightforward.',
          ],
          bullets: [
            '1 person (student / solo): a 5 Kg bag usually lasts 2 to 3 weeks.',
            'Small family (2–3 people): one 10 Kg bag or two 5 Kg bags cover roughly 2 to 3 weeks.',
            'Medium family (4–5 people): typically 15–20 Kg per month.',
            'Small eateries / catering: multiple 10 Kg bags simplify daily stock rotation.',
          ],
        },
        {
          heading: 'When Is a 5 Kg Bag Better?',
          subheading: 'Compact & Easy to Keep Fresh',
          paragraphs: [
            'A 5 Kg bag is great if you have limited kitchen shelf space, want to test a new rice grade first, or prefer smaller bags that stay fresh from first scoop to last.',
          ],
        },
        {
          heading: 'When Does a 10 Kg Bag Make Sense?',
          paragraphs: [
            'A 10 Kg bag works best for active families and local eateries in Malang that cook daily and already keep an airtight storage bin. Use our catalog toggle to preview estimated prices for both sizes instantly.',
          ],
        },
      ],
    },
  },
  {
    id: 'art-6',
    image: '/images/hero-paddy.jpg',
    publishedAt: '2026-09-05',
    updatedAt: '2026-12-18',
    idContent: {
      slug: 'mengenal-harga-beras-di-wilayah-malang',
      metaTitle: 'Mengenal Harga Beras di Wilayah Malang & Faktor Penentunya',
      metaDescription:
        'Pahami faktor yang memengaruhi naik turunnya harga beras di Kota Malang dan Kabupaten Malang serta cara mengecek harga referensi harian secara bijak.',
      title: 'Mengenal Harga Beras di Wilayah Malang',
      category: 'Info Harga Malang',
      dateLabel: '05 September 2026',
      readTime: '5 menit baca',
      excerpt:
        'Mengapa harga beras dapat berubah mengikuti musim panen, kualitas giling, dan biaya distribusi di Kota serta Kabupaten Malang?',
      imageAlt: 'Hamparan sawah hijau subur yang menjadi bagian dari rantai pasok beras wilayah Malang',
      sections: [
        {
          heading: 'Mengapa Harga Beras Bersifat Dinamis?',
          paragraphs: [
            'Di pasar Kota Malang maupun Kabupaten Malang, harga beras dapat berubah dari waktu ke waktu. Hal ini wajar karena beras merupakan komoditas pangan yang mengikuti siklus panen pertanian serta permintaan musiman.',
            'Oleh karena itu, harga yang tercantum di TaniBeras.com selalu diberi label jelas sebagai Estimasi Harga Pasar agar konsumen memahami bahwa angka tersebut merupakan referensi, bukan harga tetap permanen.',
          ],
        },
        {
          heading: 'Faktor Utama yang Memengaruhi Harga Beras Malang',
          subheading: 'Dari Panen Raya hingga Kualitas Pascapanen',
          paragraphs: [
            'Beberapa faktor utama yang menentukan kisaran harga per kilogram antara lain:',
          ],
          bullets: [
            'Musim panen: saat panen raya, pasokan gabah melimpah sehingga harga cenderung lebih stabil dan bersaing.',
            'Kualitas giling & varietas: tingkat keutuhan butir (Medium II, Medium I, Super II, Super I) memengaruhi hasil sortasi dan harga.',
            'Kadar air & penyimpanan: pengeringan tepat menjaga daya tahan beras dan membutuhkan biaya pengolahan terukur.',
            'Distribusi lokal: jarak dan volume pengiriman di wilayah Kota Malang maupun Kabupaten Malang turut diperhitungkan saat konfirmasi pesanan.',
          ],
        },
        {
          heading: 'Cara Mengecek Harga Terbaru Hari Ini',
          paragraphs: [
            'Untuk mendapatkan kepastian harga jual harian, ketersediaan stok, dan biaya kirim sesuai kecamatan Anda di Malang Raya, silakan gunakan tombol Tanya Harga via WhatsApp di katalog TaniBeras atau hubungi langsung 0851-9086-1712.',
          ],
        },
      ],
    },
    enContent: {
      slug: 'understanding-rice-prices-in-malang',
      metaTitle: 'Understanding Rice Prices in Malang & Key Factors | TaniBeras',
      metaDescription:
        'Learn what drives rice price fluctuations in Malang City and Malang Regency and how to check transparent daily market estimates before ordering.',
      title: 'Understanding Rice Prices in the Malang Area',
      category: 'Malang Market Info',
      dateLabel: 'September 5, 2026',
      readTime: '5 min read',
      excerpt:
        'Why rice prices move with harvest seasons, milling grade, and local delivery logistics across Malang City and Malang Regency.',
      imageAlt: 'Green Indonesian paddy fields forming part of the rice supply chain for Malang',
      sections: [
        {
          heading: 'Why Are Rice Prices Dynamic?',
          paragraphs: [
            'Across Malang City and Malang Regency, retail rice prices naturally shift over time. As an agricultural staple, rice responds to harvest cycles, weather, and seasonal demand.',
            'That is why prices shown on TaniBeras.com are clearly labeled as Market Price Estimates—giving you a helpful reference before confirming live rates.',
          ],
        },
        {
          heading: 'Main Factors Behind Malang Rice Pricing',
          subheading: 'From Harvest Seasons to Milling Quality',
          paragraphs: [
            'Several key elements shape the per-kilogram estimate for each rice grade:',
          ],
          bullets: [
            'Harvest cycles: peak harvest periods expand paddy supply and generally keep prices more competitive.',
            'Grain grade & variety: whole-grain sorting levels (Medium II, Medium I, Super II, Super I) influence yield and cost.',
            'Drying & handling: proper moisture reduction under 14% protects shelf life and requires careful post-harvest processing.',
            'Local delivery: distance and order volume inside Malang City or Malang Regency are confirmed during WhatsApp inquiry.',
          ],
        },
        {
          heading: 'How to Check Today’s Confirmed Rate',
          paragraphs: [
            'To verify daily pricing, stock levels, and delivery cost to your district in Malang, click Ask for Price via WhatsApp inside the catalog or message 0851-9086-1712 directly.',
          ],
        },
      ],
    },
  },
];

export function getArticlesForLocale(locale: Locale) {
  return BLOG_ARTICLES.map((record) => ({
    id: record.id,
    image: record.image,
    publishedAt: record.publishedAt,
    updatedAt: record.updatedAt,
    alternateSlug:
      locale === 'id' ? record.enContent.slug : record.idContent.slug,
    ...(locale === 'id' ? record.idContent : record.enContent),
  }));
}

export function getArticleBySlug(locale: Locale, slug: string) {
  const record = BLOG_ARTICLES.find((item) =>
    locale === 'id'
      ? item.idContent.slug === slug
      : item.enContent.slug === slug
  );
  if (!record) return null;

  return {
    id: record.id,
    image: record.image,
    publishedAt: record.publishedAt,
    updatedAt: record.updatedAt,
    idSlug: record.idContent.slug,
    enSlug: record.enContent.slug,
    ...(locale === 'id' ? record.idContent : record.enContent),
  };
}
