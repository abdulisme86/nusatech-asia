export const metadata = { title: "Tentang Kami — NusaTech" };

export default function About() {
  return (
    <section style={{ paddingTop: 72 }}>
      <div className="wrap" style={{ maxWidth: 760 }}>
        <span className="eyebrow">Tentang kami</span>
        <h1 style={{ marginTop: 10, fontSize: "clamp(2rem, 4vw, 2.8rem)" }}>
          Dibangun di Indonesia, untuk bisnis yang ingin berjalan sendiri.
        </h1>
        <p style={{ marginTop: 24, color: "var(--ink-muted)" }}>
          Nusatech adalah nama komersial dari PT. Palapa Nusatech Asia, perusahaan
          teknologi yang membangun produk sendiri dan merancang pendapatan yang
          berulang, bukan sekadar mengerjakan proyek sekali jadi.
        </p>
        <p style={{ marginTop: 18, color: "var(--ink-muted)" }}>
          Kami percaya operasional bisnis seharusnya semakin otonom seiring waktu.
          Karena itu seluruh produk kami — dari sistem AI, produk digital, data,
          keamanan siber, hingga platform komersial — dibangun di atas satu
          platform teknologi inti yang sama, PALAPA, dengan tanda tangan
          &ldquo;Powered by Palapa&rdquo; di setiap produk yang kami rilis.
        </p>
        <p style={{ marginTop: 18, color: "var(--ink-muted)" }}>
          Pendekatan ini membuat setiap kelompok bisnis bisa tumbuh sendiri-sendiri,
          sambil tetap berbagi fondasi teknis, standar keamanan, dan arah jangka
          panjang yang sama.
        </p>
      </div>
    </section>
  );
}
