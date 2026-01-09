'use client';
import { motion } from 'framer-motion';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { formatRupiah } from '@/lib/utils';
import Image from 'next/image';
import { shopConfig } from '@/lib/shopConfig'; // Pastikan file ini ada

export default function ProductCard({ product }: { product: Product }) {
  const addToCart = useCartStore((state) => state.addToCart);

  // Ambil status toko dari Config
  const isShopOpen = shopConfig.isOpen;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative flex flex-col h-full group"
    >
      {/* IMAGE CONTAINER */}
      <div className="relative h-56 w-full bg-orange-50 overflow-hidden">
        <Image src={product.image} alt={product.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />

        {/* Badge Tag (Original / Best Seller) */}
        <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-[#D4AF37] text-xs font-extrabold px-3 py-1.5 rounded-full shadow-sm border border-orange-50 z-10">{product.tag}</span>

        {/* Overlay jika Toko Tutup */}
        {!isShopOpen && (
          <div className="absolute inset-0 bg-black/40 z-20 flex items-center justify-center backdrop-blur-[2px]">
            <span className="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest transform -rotate-6 shadow-lg border-2 border-white">Tutup / Habis</span>
          </div>
        )}
      </div>

      {/* CONTENT INFO */}
      <div className="p-5 flex flex-col grow">
        <div className="grow">
          <h3 className="font-bold text-xl text-gray-900 leading-tight mb-2">{product.name}</h3>

          <p className="text-[10px] md:text-xs text-orange-600 font-bold mb-2 flex items-center gap-1 bg-orange-50 w-fit px-2 py-1 rounded-md">
            <span>⚡</span> Produksi Terbatas (±{shopConfig.dailyQuota}/hari)
          </p>

          <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">{product.description}</p>
        </div>

        {/* ACTION AREA - Mobile Optimized */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Harga</span>
            <span className="text-[#E11D48] font-extrabold text-xl">{formatRupiah(product.price)}</span>
          </div>

          {/* Tombol Add to Cart (Disabled jika toko tutup) */}
          <motion.button
            disabled={!isShopOpen}
            whileTap={isShopOpen ? { scale: 0.95 } : {}}
            onClick={() => isShopOpen && addToCart(product)}
            className={`${
              isShopOpen ? 'bg-gray-900 text-white shadow-lg shadow-gray-200 active:bg-black hover:bg-gray-800' : 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
            } px-6 py-3 rounded-2xl text-sm font-bold transition-all flex items-center gap-2`}
          >
            {isShopOpen ? (
              <>
                <span className="text-lg leading-none mb-0.5">+</span> Pesan
              </>
            ) : (
              'Habis'
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
