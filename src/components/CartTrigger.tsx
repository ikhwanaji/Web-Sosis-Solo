// src/components/CartTrigger.tsx
'use client'; // Wajib di paling atas

import { useCartStore } from "@/store/cartStore";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function CartTrigger() {
  const { totalItems, toggleDrawer } = useCartStore();
  
  // Hydration fix: Pastikan komponen ini hanya render setelah mount di client
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const count = totalItems();
  if (count === 0) return null;

  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => toggleDrawer(true)}
      className="fixed bottom-6 right-6 bg-gray-900 text-white p-4 rounded-full shadow-2xl z-30 flex items-center justify-center cursor-pointer hover:bg-black transition-colors"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
      <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-white">
        {count}
      </span>
    </motion.button>
  );
}