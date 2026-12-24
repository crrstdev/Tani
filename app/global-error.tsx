'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="id">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f8faf8',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          color: '#171d18',
          padding: '16px',
        }}
      >
        <main
          style={{
            maxWidth: '420px',
            width: '100%',
            textAlign: 'center',
            backgroundColor: '#ffffff',
            border: '1px solid #e3eae4',
            borderRadius: '16px',
            padding: '32px',
          }}
        >
          <p
            style={{
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#2f6f3e',
              margin: '0 0 12px',
            }}
          >
            TaniBeras.com
          </p>
          <h1
            style={{
              fontSize: '22px',
              fontWeight: 700,
              margin: '0 0 12px',
            }}
          >
            Terjadi Kendala Sementara
          </h1>
          <p
            style={{
              fontSize: '14px',
              color: '#4e5d52',
              lineHeight: 1.6,
              margin: '0 0 8px',
            }}
          >
            Silakan muat ulang halaman atau kembali ke beranda TaniBeras.
          </p>
          <p
            style={{
              fontSize: '12px',
              color: '#6a7a6e',
              lineHeight: 1.6,
              margin: '0 0 24px',
            }}
          >
            Please retry or return to the TaniBeras homepage.
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              justifyContent: 'center',
            }}
          >
            <button
              type="button"
              onClick={() => reset()}
              style={{
                borderRadius: '12px',
                backgroundColor: '#1f5c34',
                color: '#ffffff',
                border: 'none',
                padding: '10px 20px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Coba Lagi
            </button>
            <a
              href="/id"
              style={{
                borderRadius: '12px',
                border: '1px solid #cfd9d1',
                color: '#171d18',
                textDecoration: 'none',
                padding: '10px 20px',
                fontSize: '14px',
                fontWeight: 600,
              }}
            >
              Beranda
            </a>
            <a
              href="/en"
              style={{
                borderRadius: '12px',
                border: '1px solid #cfd9d1',
                color: '#171d18',
                textDecoration: 'none',
                padding: '10px 20px',
                fontSize: '14px',
                fontWeight: 600,
              }}
            >
              Home (EN)
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
