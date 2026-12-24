'use client';

import Link from 'next/link';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f8faf8] px-4 py-16">
      <div className="max-w-md w-full text-center bg-white border border-[#e3eae4] rounded-2xl p-8 shadow-sm">
        <p className="text-xs font-semibold tracking-widest uppercase text-[#2f6f3e] mb-3">
          TaniBeras.com
        </p>
        <h1 className="text-2xl font-bold text-[#171d18] mb-3">
          Terjadi Kendala Teknis
        </h1>
        <p className="text-sm text-[#4e5d52] leading-relaxed mb-2">
          Halaman gagal dimuat sementara. Silakan coba muat ulang atau kembali ke
          beranda.
        </p>
        <p className="text-xs text-[#6a7a6e] leading-relaxed mb-6">
          A temporary error occurred while loading this page. Please retry or
          return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center rounded-xl bg-[#1f5c34] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#184a29] transition-colors cursor-pointer"
          >
            Coba Lagi
          </button>
          <Link
            href="/id"
            className="inline-flex items-center justify-center rounded-xl border border-[#cfd9d1] px-5 py-2.5 text-sm font-semibold text-[#171d18] hover:bg-[#f2f6f3] transition-colors"
          >
            Beranda (ID)
          </Link>
          <Link
            href="/en"
            className="inline-flex items-center justify-center rounded-xl border border-[#cfd9d1] px-5 py-2.5 text-sm font-semibold text-[#171d18] hover:bg-[#f2f6f3] transition-colors"
          >
            Home (EN)
          </Link>
        </div>
      </div>
    </main>
  );
}
