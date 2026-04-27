import { motion } from 'framer-motion';
import './Terms.css';

export default function Terms() {
  return (
    <div className="terms-page">
      {/* Page Header */}
      <motion.section
        className="page-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container">
          <h1>Syarat & Ketentuan</h1>
          <p>Kebijakan dan peraturan penggunaan website kami</p>
        </div>
      </motion.section>

      {/* Terms Content */}
      <section className="section">
        <div className="container terms-container">
          <motion.div
            className="terms-content"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <section className="terms-section">
              <h2>1. Kebijakan Privasi</h2>
              <p>
                RS Sehat Sentosa menghargai privasi pengunjung kami. Informasi pribadi yang Anda berikan
                hanya akan digunakan untuk keperluan kesehatan dan komunikasi terkait layanan kami.
                Kami tidak akan membagikan data Anda kepada pihak ketiga tanpa izin dari Anda.
              </p>
            </section>

            <section className="terms-section">
              <h2>2. Penggunaan Data Pribadi</h2>
              <p>
                Data yang Anda masukkan melalui formulir pendaftaran akan disimpan dengan aman dan
                hanya diakses oleh staf medis yang berwenang. Data tersebut digunakan untuk:
              </p>
              <ul>
                <li>Membuat rekam medis pasien</li>
                <li>Menginformasikan jadwal kunjungan</li>
                <li>Mengirimkan hasil pemeriksaan</li>
                <li>Komunikasi terkait layanan kesehatan</li>
              </ul>
            </section>

            <section className="terms-section">
              <h2>3. Ketentuan Penggunaan Website</h2>
              <p>Dengan mengakses website kami, Anda menyetujui untuk:</p>
              <ul>
                <li>Tidak menggunakan konten website untuk tujuan komersial tanpa izin</li>
                <li>Tidak melakukan akses tidak sah ke sistem kami</li>
                <li>Tidak mengunggah konten yang mengandung virus atau berbahaya</li>
                <li>Menghormati hak kekayaan intelektual kami</li>
              </ul>
            </section>

            <section className="terms-section">
              <h2>4. Limitasi Tanggung Jawab</h2>
              <p>
                RS Sehat Sentosa berusaha untuk memberikan informasi yang akurat di website ini.
                Namun, kami tidak bertanggung jawab atas:
              </p>
              <ul>
                <li>Kesalahan atau ketidakakuratan informasi</li>
                <li>Gangguan atau kerusakan layanan website</li>
                <li>Kerugian data atau kehilangan informasi</li>
                <li>Penggunaan konten website yang tidak sesuai dengan tujuannya</li>
              </ul>
            </section>

            <section className="terms-section">
              <h2>5. Hak Kekayaan Intelektual</h2>
              <p>
                Semua konten di website ini, termasuk teks, gambar, logo, dan desain, adalah
                kekayaan intelektual RS Sehat Sentosa. Anda tidak diizinkan untuk menduplikasi,
                memodifikasi, atau mendistribusikan ulang konten tersebut tanpa izin tertulis dari kami.
              </p>
            </section>

            <section className="terms-section">
              <h2>6. Link Eksternal</h2>
              <p>
                Website kami mungkin berisi link ke website pihak ketiga. RS Sehat Sentosa tidak
                bertanggung jawab atas konten, akurasi, atau praktik privasi website eksternal tersebut.
              </p>
            </section>

            <section className="terms-section">
              <h2>7. Perubahan Syarat dan Ketentuan</h2>
              <p>
                RS Sehat Sentosa berhak untuk mengubah syarat dan ketentuan ini kapan saja.
                Perubahan akan berlaku segera setelah dipublikasikan di website. Penggunaan website
                Anda setelah perubahan berarti Anda menerima syarat dan ketentuan yang telah diubah.
              </p>
            </section>

            <section className="terms-section">
              <h2>8. Hukum yang Berlaku</h2>
              <p>
                Syarat dan ketentuan ini berlaku sesuai dengan hukum Negara Indonesia.
                Setiap perselisihan akan diselesaikan melalui pengadilan yang berwenang di Indonesia.
              </p>
            </section>

            <section className="terms-section">
              <h2>9. Kontak Kami</h2>
              <p>
                Jika Anda memiliki pertanyaan tentang syarat dan ketentuan ini, silakan hubungi kami:
              </p>
              <ul>
                <li>Email: info@rssehatsentosa.co.id</li>
                <li>Telepon: (021) 555-0100</li>
                <li>Alamat: Jl. Kesehatan No. 123, Jakarta Selatan</li>
              </ul>
            </section>

            <div className="terms-footer">
              <p><strong>Terakhir diperbarui: 15 Desember 2024</strong></p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
