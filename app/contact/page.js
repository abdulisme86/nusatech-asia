export const metadata = { title: "Kontak — NusaTech" };

export default function Contact() {
  return (
    <section style={{ paddingTop: 72 }}>
      <div className="wrap" style={{ maxWidth: 640 }}>
        <span className="eyebrow">Kontak</span>
        <h1 style={{ marginTop: 10, fontSize: "clamp(2rem, 4vw, 2.6rem)" }}>
          Ceritakan bagian mana dari bisnis Anda yang ingin dibuat berjalan sendiri.
        </h1>
        <p style={{ marginTop: 20, color: "var(--ink-muted)" }}>
          Kirim email langsung, atau sertakan detail singkat soal kebutuhan Anda
          supaya diskusi pertama kita lebih terarah.
        </p>

        <div
          style={{
            marginTop: 40,
            border: "1px solid var(--line)",
            borderRadius: 6,
            padding: 32,
            background: "var(--surface)"
          }}
        >
          <h2 style={{ fontSize: "1.1rem" }}>Email</h2>
          <p style={{ marginTop: 8 }}>
            <a href="mailto:hello@nusatech.asia" style={{ color: "var(--accent-soft)" }}>
              hello@nusatech.asia
            </a>
          </p>

          <h2 style={{ fontSize: "1.1rem", marginTop: 28 }}>Yang membantu kami membalas lebih cepat</h2>
          <ul style={{ marginTop: 12, display: "grid", gap: 8, color: "var(--ink-muted)", fontSize: "0.95rem" }}>
            <li>— Nama perusahaan dan bidang usaha</li>
            <li>— Kelompok bisnis yang relevan (AI, produk digital, data, keamanan, atau platform komersial)</li>
            <li>— Gambaran singkat masalah yang ingin diselesaikan</li>
          </ul>
        </div>

        <p style={{ marginTop: 28, color: "var(--ink-muted)", fontSize: "0.88rem" }}>
          Catatan teknis: halaman ini static export, jadi formulir kontak perlu
          dihubungkan ke layanan pengirim form (mis. Cloudflare Pages Functions,
          Formspree, atau Web3Forms) bila Anda ingin form terisi langsung masuk ke
          email tanpa membuka aplikasi mail.
        </p>
      </div>
    </section>
  );
}
