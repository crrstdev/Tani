import Link from 'next/link';
import { TaniBerasLogo } from '@/components/TaniBerasLogo';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F6F5EF] px-4 text-center">
      <TaniBerasLogo variant="dark" className="mb-6" />
      <p className="text-xs font-mono font-semibold text-[#4D8B43] tracking-widest uppercase">
        404
      </p>
      <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#173D2B]">
        Halaman Tidak Ditemukan / Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#171D18]/70 leading-relaxed">
        Maaf, halaman yang Anda cari tidak tersedia di TaniBeras.com. Silakan
        kembali ke beranda Bahasa Indonesia atau English.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/id"
          className="px-6 py-3 rounded-full bg-[#4D8B43] text-white text-sm font-semibold hover:bg-[#3f7537] transition-colors"
        >
          🇮🇩 Beranda (ID)
        </Link>
        <Link
          href="/en"
          className="px-6 py-3 rounded-full bg-white border border-[#173D2B]/20 text-[#173D2B] text-sm font-semibold hover:bg-[#EAE8DF] transition-colors"
        >
          🇬🇧 Home (EN)
        </Link>
      </div>
    </div>
  );
}
