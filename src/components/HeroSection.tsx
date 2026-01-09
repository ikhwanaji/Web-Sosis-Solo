'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { shopConfig } from '@/lib/shopConfig'; // Pastikan file ini sudah dibuat

export default function HeroSection() {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu-section');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Cek Status Toko
  const isOpen = shopConfig.isOpen;

  return (
    // FIX 1: Hapus 'overflow-hidden' dari sini agar Badge yang menonjol (-bottom-6) TIDAK terpotong
    <section className="relative w-full min-h-[95vh] flex flex-col md:flex-row items-center justify-center px-6 pt-10 md:pt-0">
      {/* FIX 2: WRAPPER BACKGROUND KHUSUS
          Kita pindahkan 'overflow-hidden' ke sini.
          Background blobs tetap rapi, tapi elemen Hero bebas overlap. */}
      <div className="absolute inset-0 overflow-hidden -z-30 pointer-events-none">
        {/* Layer 1: Base Cream */}
        <div className="absolute inset-0 bg-[#FFFDF5]" />

        {/* Layer 2: Warm Glow */}
        <div className="absolute top-[-10%] left-[-10%] w-125 h-125 bg-[#FFE4B5]/30 rounded-full blur-[120px]" />

        {/* Layer 3: Soft Peach */}
        <div className="absolute bottom-[10%] right-[-5%] w-125 h-125 bg-[#FFDAB9]/20 rounded-full blur-[100px]" />

        {/* Layer 4: Pattern Dot */}
        <div className="absolute inset-0 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] bg-size-[24px_24px] opacity-10" />
      </div>

      {/* CONTENT LEFT: Teks & Status Toko */}
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="flex-1 max-w-xl z-10 text-center md:text-left mt-16 md:mt-0">
        {/* BADGE STATUS TOKO (DINAMIS) */}
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 mb-6 backdrop-blur-sm border rounded-full shadow-sm ${isOpen ? 'bg-white/80 border-green-200' : 'bg-red-50/90 border-red-200'}`}>
          <span className={`w-2 h-2 rounded-full animate-pulse ${isOpen ? 'bg-green-500' : 'bg-red-500'}`} />
          <span className={`text-[10px] md:text-xs font-bold tracking-wide uppercase ${isOpen ? 'text-green-700' : 'text-red-700'}`}>{isOpen ? `Open Order (Kuota ±${shopConfig.dailyQuota} Pcs)` : 'Maaf, Toko Sedang Tutup / Penuh'}</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-[1.1] mb-6">
          Sosis Solo <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-[#D4AF37] to-orange-600">Mama Shiva.</span>
        </h1>

        <p className="text-gray-600 text-lg mb-8 leading-relaxed max-w-md mx-auto md:mx-0">
          Nikmati kelembutan kulit krep dan gurihnya isian daging asli.
          <span className="hidden md:inline"> Dibuat fresh setiap pagi, tanpa pengawet berlebih.</span>
        </p>

        {/* TOMBOL PESAN (DINAMIS) */}
        <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
          {isOpen ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToMenu}
              className="bg-[#1a1a1a] text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-orange-500/10 hover:bg-black transition-all"
            >
              Pesan Sekarang
            </motion.button>
          ) : (
            <button disabled className="bg-gray-200 text-gray-400 px-8 py-4 rounded-full font-bold text-lg cursor-not-allowed border border-gray-300">
              Tutup Sementara
            </button>
          )}
        </div>
      </motion.div>

      {/* CONTENT RIGHT: Gambar Produk */}
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="flex-1 flex justify-center items-center relative mt-12 md:mt-0">
        {/* FIX 3: Gunakan ukuran Desktop Manual (500px) agar pasti muncul dan tidak hilang */}
        <div className="relative w-[320px] h-80 md:w-125 md:h-125">
          {/* Efek Piring Bersinar */}
          <div className="absolute inset-10 bg-linear-to-tr from-orange-200 to-yellow-100 rounded-full blur-2xl opacity-60 animate-pulse"></div>

          <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }} className="relative w-full h-full">
            {/* GAMBAR UTAMA */}
            <Image src="/images/sosis-ayam.png" alt="Sosis Solo Enak" fill className="object-cover rounded-[3rem] shadow-2xl border-8 border-white transform rotate-[-5deg]" priority />

            {/* Sticker Halal/Chef (Pojok Kanan Atas) */}
            <div className="absolute -top-4 -right-4 bg-white p-3 rounded-full shadow-lg border border-orange-100 z-20">
              <span className="text-2xl">👩‍🍳</span>
            </div>

            {/* FIX 4: Badge Terjual (Pojok Kiri Bawah) 
                Sekarang tidak akan terpotong karena overflow section sudah dimatikan */}
            <div className="absolute -bottom-6 -left-4 bg-white p-4 rounded-2xl shadow-xl border border-orange-100 flex items-center gap-3 z-50 animate-bounce md:animate-none">
              <div className="bg-orange-100 p-2 rounded-full">
                <span className="text-lg">🔥</span>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase">Terjual</p>
                <p className="text-sm font-bold text-gray-900">±50 pcs /Hari</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
