'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

// Data Dummy Review (Bisa diganti data asli nanti)
const reviews = [
  {
    id: 1,
    name: 'Bunda Rina',
    role: 'Ibu Rumah Tangga',
    comment: 'Anak-anak susah makan, tapi pas dikasih Sosis Solo ini langsung lahap! Kulitnya lembut banget, dagingnya gak pelit.',
    rating: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rina&backgroundColor=c0aede',
  },
  {
    id: 2,
    name: 'Mas Dimas',
    role: 'Mahasiswa',
    comment: 'Sering beli buat stok di kosan. Tinggal goreng bentar, rasanya udah kayak masakan rumah. Mantap!',
    rating: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dimas&backgroundColor=b6e3f4',
  },
  {
    id: 3,
    name: 'Bu Sri W.',
    role: 'Catering Owner',
    comment: 'Rasanya otentik Solo banget. Bumbunya pas, manis gurihnya dapet. Cocok buat isian snack box.',
    rating: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sri&backgroundColor=ffdfbf',
  },
  {
    id: 4,
    name: 'Kak Sarah',
    role: 'Foodie',
    comment: 'Isian ayamnya full parah! Gak kayak sosis solo lain yang isinya angin doang. Worth it banget harganya.',
    rating: 4,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah&backgroundColor=ffdfbf',
  },
  {
    id: 5,
    name: 'Pak Eko',
    role: 'Wiraswasta',
    comment: 'Pengiriman cepet, packing frozen-nya aman banget sampe Bekasi masih beku. Bakal langganan terus.',
    rating: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Eko&backgroundColor=d1d4f9',
  },
];

export default function ReviewsSection() {
  return (
    <section className="py-20 bg-[#FFFDF5] relative overflow-hidden">
      {/* Header Section */}
      <div className="text-center mb-12 px-6">
        <span className="text-[#E11D48] font-bold text-xs tracking-widest uppercase mb-2 block">Kata Mereka</span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
          Apa Kata <span className="text-[#D4AF37]">Pelanggan?</span>
        </h2>
        <p className="text-gray-500 mt-3 max-w-md mx-auto text-sm">Ribuan Sosis Solo telah terjual dan dinikmati oleh keluarga Indonesia.</p>
      </div>

      {/* Infinite Marquee Container */}
      <div className="relative w-full flex overflow-hidden mask-gradient">
        {/* Layer Gradasi Pudar Kiri & Kanan (Agar terlihat seamless) */}
        <div className="absolute inset-y-0 left-0 w-10 md:w-32 bg-linear-to-r from-[#FFFDF5] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-10 md:w-32 bg-linear-to-l from-[#FFFDF5] to-transparent z-10 pointer-events-none" />

        {/* Moving Track (Diduplikasi agar looping sempurna) */}
        <div className="flex animate-marquee hover:[animation-play-state:paused]">
          {/* Render list 2 kali untuk efek infinite loop */}
          {[...reviews, ...reviews].map((review, index) => (
            <ReviewCard key={`${review.id}-${index}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Component Kartu Review Kecil
function ReviewCard({ review }: { review: any }) {
  return (
    <div className="w-75 md:w-100 shrink-0 mx-4 p-6 bg-white rounded-3xl border border-orange-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-4 mb-4">
        {/* Avatar */}
        <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 border-2 border-white shadow-md">
          <img src={review.avatar} alt={review.name} className="w-full h-full object-cover" />
        </div>

        {/* Nama & Role */}
        <div>
          <h4 className="font-bold text-gray-900 text-sm">{review.name}</h4>
          <p className="text-xs text-gray-400">{review.role}</p>
        </div>

        {/* Stars (Pojok Kanan) */}
        <div className="ml-auto flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className={`w-4 h-4 ${i < review.rating ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-200'}`} viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          ))}
        </div>
      </div>

      {/* Komentar */}
      <p className="text-gray-600 text-sm leading-relaxed italic">"{review.comment}"</p>
    </div>
  );
}
