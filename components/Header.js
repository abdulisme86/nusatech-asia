import Link from "next/link";
import Image from "next/image";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/services", label: "Layanan" },
  { href: "/about", label: "Tentang Kami" },
  { href: "/contact", label: "Kontak" }
];

export default function Header() {
  return (
    <header
      style={{
        borderBottom: "1px solid var(--line)",
        position: "sticky",
        top: 0,
        background: "rgba(11,20,40,0.9)",
        backdropFilter: "blur(6px)",
        zIndex: 10
      }}
    >
      <div
        className="wrap"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 76
        }}
      >
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="logo-badge">
            <Image src="/logo.jpg" alt="nusatech-asia" width={120} height={34} style={{ height: 34, width: "auto" }} />
          </span>
          <span style={{ fontSize: "0.72rem", color: "var(--ink-muted)", lineHeight: 1.2 }}>
            Powered by
            <br />
            Palapa
          </span>
        </Link>

        <nav>
          <ul style={{ display: "flex", gap: 28 }}>
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} style={{ fontSize: "0.95rem", color: "var(--ink)" }}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link href="/contact" className="btn btn-primary" style={{ fontSize: "0.85rem", padding: "10px 18px" }}>
          Diskusi Kebutuhan Anda
        </Link>
      </div>
    </header>
  );
}
