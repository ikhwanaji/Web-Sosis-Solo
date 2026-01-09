// src/components/Footer.tsx

'use client'; // Tambahkan ini agar smooth scroll berfungsi jika pake onClick custom (opsional), tapi href cukup

export default function Footer() {
  // Fungsi simple untuk scroll ke menu
  const scrollToMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    const menuSection = document.getElementById('menu-section');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Kolom 1: Brand */}
          <div>
            <h3 className="text-2xl font-extrabold text-gray-900 mb-4">
              Sosis Solo<span className="text-[#D4AF37]">.</span>
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">Menghadirkan cita rasa tradisional Solo langsung ke meja makan Anda. Dibuat dengan cinta dan bahan berkualitas.</p>
          </div>

          {/* Kolom 2: Menu (SUDAH DIPERBAIKI) */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Menu Favorit</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                {/* Link ini sekarang akan scroll ke bagian produk */}
                <button onClick={scrollToMenu} className="hover:text-[#D4AF37] text-left transition-colors">
                  Sosis Solo Ayam
                </button>
              </li>
              <li>
                <button onClick={scrollToMenu} className="hover:text-[#D4AF37] text-left transition-colors">
                  Frozen Pack (Isi 10)
                </button>
              </li>
              {/* Link 'Cara Penyajian' saya hapus karena kontennya belum ada */}
            </ul>
          </div>

          {/* Kolom 3: Kontak (Pastikan data ini benar nanti) */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Pemesanan</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="flex items-center gap-2">
                <span>📍</span> Bekasi, Jawa Barat
              </li>
              <li className="flex items-center gap-2">
                <a href="https://wa.me/6289601963811" target="_blank" className="hover:text-green-600 transition-colors">
                  <span>📱</span> WhatsApp Admin
                </a>    
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">© 2026 Sosis Solo Warisan Ibu.</p>
        </div>
      </div>
    </footer>
  );
}
