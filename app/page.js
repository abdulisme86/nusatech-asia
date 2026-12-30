import Link from "next/link";

const groups = [
  {
    name: "AI & Autonomous Systems",
    desc: "Agen dan sistem yang mengambil keputusan dan menjalankan tugas sendiri, bukan sekadar menjawab pertanyaan."
  },
  {
    name: "Digital Products & SaaS",
    desc: "Produk digital berlangganan yang dipakai setiap hari oleh tim operasional, sales, dan keuangan."
  },
  {
    name: "Data & Intelligence",
    desc: "Data perusahaan yang berserakan dirapikan menjadi satu sumber kebenaran yang bisa diajak bicara."
  },
  {
    name: "Cybersecurity & Infrastructure",
    desc: "Fondasi teknis yang aman dan stabil, supaya sistem lain di atasnya bisa tumbuh tanpa was-was."
  },
  {
    name: "Digital Commerce & Platforms",
    desc: "Platform transaksi dan marketplace yang menghubungkan bisnis langsung dengan pelanggannya."
  }
];

const pillars = [
  "Artificial Intelligence",
  "Intelligent Automation",
  "Cloud Technology",
  "Software Engineering",
  "Data Intelligence",
  "System Integration"
];

const process = [
  { n: "01", title: "Dengarkan", body: "Kami pelajari proses bisnis Anda apa adanya, termasuk bagian yang selama ini dikerjakan manual." },
  { n: "02", title: "Rancang", body: "Arsitektur solusi dan rencana kerja disepakati dulu, sebelum satu baris kode pun ditulis." },
  { n: "03", title: "Bangun", body: "Dikerjakan bertahap dengan demo berkala, supaya Anda melihat progres yang nyata." },
  { n: "04", title: "Jalankan", body: "Sistem diserahkan dengan pemantauan aktif, bukan sekadar dilempar dan ditinggal." }
];

export default function Home() {
  return (
    <>
      <section style={{ paddingTop: 72 }}>
        <div
          className="wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: 48,
            alignItems: "center"
          }}
        >
          <div>
            <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)", maxWidth: "14ch" }}>
              Satu perusahaan, lima kekuatan, satu platform yang menjalankannya.
            </h1>
            <p style={{ marginTop: 24, color: "var(--ink-muted)", fontSize: "1.1rem", maxWidth: "48ch" }}>
              NusaTech membangun teknologi AI-native untuk bisnis di Indonesia dan
              Asia Tenggara — dari sistem otonom, produk digital, data, keamanan
              siber, hingga platform komersial, semuanya berjalan di atas satu
              platform inti bernama PALAPA.
            </p>
            <div style={{ display: "flex", gap: 14, marginTop: 36 }}>
              <Link href="/contact" className="btn btn-primary">
                Diskusikan Kebutuhan Anda
              </Link>
              <Link href="/services" className="btn btn-ghost">
                Lihat Lima Kelompok Bisnis
              </Link>
            </div>
          </div>

          <ArchipelagoArt />
        </div>
      </section>

      <section style={{ background: "var(--surface)" }}>
        <div className="wrap">
          <span className="eyebrow">Lima kelompok bisnis</span>
          <h2 style={{ marginTop: 10, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", maxWidth: "26ch" }}>
            Teknologi yang kami bangun dibagi berdasarkan masalah yang diselesaikan.
          </h2>

          <div
            style={{
              marginTop: 48,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: 1,
              background: "var(--line)",
              border: "1px solid var(--line)"
            }}
          >
            {groups.map((g) => (
              <div key={g.name} style={{ background: "var(--surface)", padding: "32px 28px" }}>
                <h3 style={{ fontSize: "1.1rem" }}>{g.name}</h3>
                <p style={{ marginTop: 10, color: "var(--ink-muted)", fontSize: "0.95rem" }}>{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div
          className="wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "0.9fr 1.1fr",
            gap: 48,
            alignItems: "start"
          }}
        >
          <div>
            <span className="eyebrow">Produk unggulan</span>
            <h2 style={{ marginTop: 10, fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>
              NUSA Business Copilot
            </h2>
            <p style={{ marginTop: 16, color: "var(--accent-soft)", fontWeight: 600 }}>
              Beyond Technology, Toward Excellence.
            </p>
            <p style={{ marginTop: 16, color: "var(--ink-muted)" }}>
              Mitra kerja digital yang membaca kondisi bisnis Anda, lalu
              mengintegrasikan sistem yang terpisah, mengotomatiskan pekerjaan
              rutin, dan terus berkembang mengikuti cara tim Anda bekerja —
              integrate, automate, innovate.
            </p>
            <Link href="/contact" className="btn btn-ghost" style={{ marginTop: 28 }}>
              Jadwalkan Demo
            </Link>
          </div>

          <ul
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14
            }}
          >
            {pillars.map((p) => (
              <li
                key={p}
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--line)",
                  borderRadius: 4,
                  padding: "18px 20px",
                  fontSize: "0.95rem"
                }}
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section style={{ background: "var(--surface)" }}>
        <div className="wrap">
          <span className="eyebrow">Cara kami bekerja</span>
          <h2 style={{ marginTop: 10, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", maxWidth: "26ch" }}>
            Empat tahap, satu kontak proyek, tanpa kejutan di tengah jalan.
          </h2>

          <div
            style={{
              marginTop: 48,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 32
            }}
          >
            {process.map((s) => (
              <div key={s.n}>
                <span style={{ color: "var(--accent)", fontFamily: "var(--font-display)", fontSize: "1.3rem" }}>
                  {s.n}
                </span>
                <h3 style={{ marginTop: 10, fontSize: "1.05rem" }}>{s.title}</h3>
                <p style={{ marginTop: 8, color: "var(--ink-muted)", fontSize: "0.92rem" }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div
          className="wrap"
          style={{
            border: "1px solid var(--line)",
            borderRadius: 6,
            padding: "56px 40px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 24
          }}
        >
          <div>
            <h2 style={{ fontSize: "1.6rem", maxWidth: "20ch" }}>
              Mari bicarakan bagian mana dari bisnis Anda yang siap berjalan sendiri.
            </h2>
          </div>
          <Link href="/contact" className="btn btn-primary">
            Mulai Diskusi
          </Link>
        </div>
      </section>
    </>
  );
}

function ArchipelagoArt() {
  const nodes = [
    [40, 60], [110, 40], [180, 75], [240, 50], [300, 90],
    [70, 130], [150, 150], [220, 140], [280, 170],
    [100, 220], [190, 230], [260, 240]
  ];
  const lines = [
    [0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [5, 6], [6, 2],
    [6, 7], [7, 3], [7, 8], [4, 8], [5, 9], [9, 6],
    [6, 10], [10, 7], [7, 11], [10, 11]
  ];
  return (
    <svg
      viewBox="0 0 340 280"
      role="img"
      aria-label="Visualisasi jaringan simpul yang membentuk pola kepulauan"
      style={{ width: "100%", height: "auto" }}
    >
      {lines.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="var(--line)"
          strokeWidth="1"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i % 3 === 0 ? 6 : 3.5}
          fill={i % 3 === 0 ? "var(--accent)" : "var(--accent-soft)"}
          opacity={i % 3 === 0 ? 1 : 0.7}
        />
      ))}
    </svg>
  );
}
