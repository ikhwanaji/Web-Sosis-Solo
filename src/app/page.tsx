import HeroSection from '@/components/HeroSection';
import ProductCard from '@/components/ProductCard';
import CartDrawer from '@/components/CartDrawer';
import CartTrigger from '@/components/CartTrigger';
import Footer from '@/components/Footer'; 
import Script from 'next/script';
import { Product } from '@/types';
import ReviewsSection from '@/components/ReviewsSection';

// Mock Data (Gunakan data terbaru Anda)
const products: Product[] = [
  {
    id: '1',
    name: 'Sosis Solo Ayam',
    description: 'Alternatif isian ayam cincang yang lebih ringan.',
    price: 3000,
    tag: 'Original',
    image: '/images/sosis-ayam.png',
  },
  {
    id: '2',
    name: 'Frozen Pack (Isi 10)',
    description: 'Siap goreng kapan saja, cocok untuk stok di rumah.',
    price: 35000,
    tag: 'Best Seller',
    image: '/images/sosis-frozen.png',
  },
];

export default function Home() {
  return (
    // UBAH BACKGROUND DISINI: Kita pakai gradient warm cream
    <main className="min-h-screen bg-linear-to-b from-[#FFFDF5] to-[#FAF9F6] pb-0">
      <Script src="https://app.sandbox.midtrans.com/snap/snap.js" data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY} strategy="lazyOnload" />

      <HeroSection />

      {/* PERBAIKAN FUNGSI BUTTON */}
      {/* Tambahkan id="menu-section" agar tombol di Hero bisa scroll ke sini */}
      <div id="menu-section" className="px-6 py-20 bg-white rounded-t-[3rem] shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.05)] relative z-20">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-[#E11D48] font-bold text-sm tracking-wider uppercase">Pilihan Menu</span>
              <h2 className="text-4xl font-extrabold text-gray-900 mt-2">Favorit Keluarga</h2>
            </div>
            <p className="text-gray-500 mt-4 md:mt-0 max-w-xs text-sm md:text-right">Dibuat fresh setiap hari dengan bahan pilihan tanpa pengawet.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>

      <ReviewsSection />

      <CartDrawer />
      <CartTrigger />

      {/* Tambahkan Footer */}
      <Footer />
    </main>
  );
}
