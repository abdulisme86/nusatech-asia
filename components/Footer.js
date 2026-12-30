import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ borderTop: "1px solid var(--line)", padding: "56px 0 28px" }}>
      <div
        className="wrap"
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
          gap: 32
        }}
      >
        <div>
          <span className="logo-badge lg">
            <Image src="/logo.jpg" alt="NusaTech" width={160} height={46} style={{ height: 46, width: "auto" }} />
          </span>
          <p style={{ marginTop: 16, color: "var(--ink-muted)", fontSize: "0.92rem" }}>
            Satu perusahaan, lima kelompok bisnis, satu platform inti: PALAPA.
            Teknologi AI-native untuk bisnis di Indonesia dan Asia Tenggara.
          </p>
        </div>

        <div>
          <h4 style={{ fontSize: "0.95rem", marginBottom: 14 }}>Perusahaan</h4>
          <ul style={{ display: "grid", gap: 10 }}>
            <li><Link href="/about" style={{ color: "var(--ink-muted)", fontSize: "0.92rem" }}>Tentang Kami</Link></li>
            <li><Link href="/services" style={{ color: "var(--ink-muted)", fontSize: "0.92rem" }}>Layanan</Link></li>
            <li><Link href="/contact" style={{ color: "var(--ink-muted)", fontSize: "0.92rem" }}>Kontak</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={{ fontSize: "0.95rem", marginBottom: 14 }}>Kelompok Bisnis</h4>
          <ul style={{ display: "grid", gap: 10 }}>
            <li style={{ color: "var(--ink-muted)", fontSize: "0.92rem" }}>AI & Autonomous Systems</li>
            <li style={{ color: "var(--ink-muted)", fontSize: "0.92rem" }}>Digital Products & SaaS</li>
            <li style={{ color: "var(--ink-muted)", fontSize: "0.92rem" }}>Data & Intelligence</li>
          </ul>
        </div>

        <div>
          <h4 style={{ fontSize: "0.95rem", marginBottom: 14 }}>Kontak</h4>
          <ul style={{ display: "grid", gap: 10 }}>
            <li style={{ color: "var(--ink-muted)", fontSize: "0.92rem" }}>admin@nusatech.asia</li>
            <li style={{ color: "var(--ink-muted)", fontSize: "0.92rem" }}>Indonesia</li>
          </ul>
        </div>
      </div>

      <div
        className="wrap"
        style={{
          marginTop: 40,
          paddingTop: 24,
          borderTop: "1px solid var(--line)",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12
        }}
      >
        <span style={{ color: "var(--ink-muted)", fontSize: "0.85rem" }}>
          © {year} PT. Palapa Nusatech Asia. Seluruh hak cipta dilindungi.
        </span>
        <span style={{ color: "var(--ink-muted)", fontSize: "0.85rem" }}>nusatech.asia</span>
      </div>
    </footer>
  );
}
