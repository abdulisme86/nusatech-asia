export const metadata = { title: "Layanan — NusaTech" };

const groups = [
  {
    name: "AI & Autonomous Systems",
    body:
      "Agen AI dan sistem otomatis yang tidak hanya menjawab, tapi mengambil keputusan dan menjalankan tugas atas nama tim Anda — dari triase permintaan masuk sampai eksekusi pekerjaan rutin."
  },
  {
    name: "Digital Products & SaaS",
    body:
      "Produk digital berlangganan yang dipakai setiap hari oleh tim operasional, sales, dan keuangan, termasuk NUSA Business Copilot, mitra kerja digital andalan NusaTech."
  },
  {
    name: "Data & Intelligence",
    body:
      "Data yang tadinya tersebar di banyak sistem dirapikan menjadi satu sumber kebenaran, lalu disajikan dalam bentuk yang bisa langsung ditanyai dan diajak diskusi."
  },
  {
    name: "Cybersecurity & Infrastructure",
    body:
      "Fondasi teknis yang aman, stabil, dan dipantau, supaya setiap sistem lain yang dibangun di atasnya bisa tumbuh tanpa mengorbankan keamanan."
  },
  {
    name: "Digital Commerce & Platforms",
    body:
      "Platform transaksi dan marketplace yang menghubungkan bisnis langsung dengan pelanggannya, lengkap dengan pembayaran dan manajemen operasional di satu tempat."
  }
];

export default function Services() {
  return (
    <section style={{ paddingTop: 72 }}>
      <div className="wrap">
        <span className="eyebrow">Layanan</span>
        <h1 style={{ marginTop: 10, fontSize: "clamp(2rem, 4vw, 2.8rem)", maxWidth: "22ch" }}>
          Lima kelompok bisnis, satu platform inti: PALAPA.
        </h1>
        <p style={{ marginTop: 20, color: "var(--ink-muted)", maxWidth: "56ch" }}>
          Setiap kelompok bisnis berdiri sendiri, tapi dibangun di atas platform
          teknologi yang sama, sehingga sistem yang berbeda tetap bisa saling
          berbicara.
        </p>

        <div style={{ marginTop: 56, display: "grid", gap: 1, background: "var(--line)", border: "1px solid var(--line)" }}>
          {groups.map((g) => (
            <div
              key={g.name}
              style={{
                background: "var(--bg)",
                padding: "36px 32px",
                display: "grid",
                gridTemplateColumns: "1fr 1.6fr",
                gap: 24
              }}
            >
              <h2 style={{ fontSize: "1.2rem" }}>{g.name}</h2>
              <p style={{ color: "var(--ink-muted)" }}>{g.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
