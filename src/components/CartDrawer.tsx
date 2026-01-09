'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useCartStore } from '@/store/cartStore';
import { formatRupiah } from '@/lib/utils';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { toast } from 'sonner';

export default function CartDrawer() {
  const { isDrawerOpen, toggleDrawer, items, updateQuantity, totalPrice, clearCart } = useCartStore();

  // State Data Pembeli
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    paymentMethod: 'COD',
  });

  // State Order ID (Baru)
  const [orderId, setOrderId] = useState('');

  // KONFIGURASI ADMIN
  const ADMIN_WA = '6289601963811';
  const BANK_INFO = {
    bank: 'BCA',
    number: '1234567890',
    name: 'Ibu Sosis Solo',
  };

  // Effect: Generate Order ID & Lock Scroll saat drawer dibuka
  useEffect(() => {
    if (isDrawerOpen) {
      // 1. Generate ID Acak (Contoh: SOLO-882)
      const randomId = Math.floor(Math.random() * 900) + 100;
      setOrderId(`SOLO-${randomId}`);

      // 2. Lock Scroll Body
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isDrawerOpen]);

  // Fungsi Copy Text
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Disalin ke clipboard!');
  };

  const handleCheckout = () => {
    // 1. Validasi
    if (!formData.name || !formData.phone || !formData.address) {
      toast.warning('Data Belum Lengkap', {
        description: 'Mohon isi Nama, No. HP, dan Alamat dulu ya kak!',
      });
      return;
    }

    // 2. Susun List Item
    const itemList = items.map((item, index) => `${index + 1}. ${item.name} (${item.quantity}x)`).join('%0a');

    const total = formatRupiah(totalPrice());

    // 3. Logic Pesan WA dengan ORDER ID
    let introMessage = `Halo Kak! 👋 Saya mau pesan dengan *ID: ${orderId}*`;

    if (formData.paymentMethod === 'QRIS') {
      introMessage = `Halo Kak! 👋 Saya *SUDAH BAYAR via QRIS* untuk Pesanan *${orderId}*.`;
    } else if (formData.paymentMethod === 'Transfer Manual') {
      introMessage = `Halo Kak! 👋 Saya *SUDAH TRANSFER ke ${BANK_INFO.bank}* untuk Pesanan *${orderId}* (Bukti terlampir).`;
    }

    // Format Pesan Akhir
    const message =
      `${introMessage}%0a%0a` +
      `*ID PESANAN: ${orderId}*%0a` +
      `--------------------------------%0a` +
      `*DATA PEMBELI:*%0a` +
      `Nama: ${formData.name}%0a` +
      `No HP: ${formData.phone}%0a` +
      `Alamat: ${formData.address}%0a%0a` +
      `*ITEM:*%0a` +
      `${itemList}%0a%0a` +
      `*TOTAL: ${total}*%0a` +
      `Metode: ${formData.paymentMethod}%0a` +
      `--------------------------------%0a` +
      `Mohon diproses ya kak! Terima kasih.`;

    // 4. Buka WhatsApp
    const whatsappUrl = `https://wa.me/${ADMIN_WA}?text=${message}`;
    window.open(whatsappUrl, '_blank');

    // 5. Feedback
    toast.success('Pesanan Dibuat!', {
      description: 'Silakan kirim pesan di WhatsApp untuk konfirmasi.',
      duration: 5000,
    });

    clearCart();
    toggleDrawer(false);
    setFormData({ name: '', phone: '', address: '', paymentMethod: 'COD' });
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => toggleDrawer(false)} className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm" />

          {/* Drawer Container */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-4xl h-[95dvh] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header Handle */}
            <div className="flex justify-center pt-5 pb-3 bg-white cursor-pointer shrink-0 border-b border-gray-50" onClick={() => toggleDrawer(false)}>
              <div className="w-12 h-1.5 bg-gray-200 rounded-full" />
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto bg-white">
              <div className="px-6 pb-6 pt-2">
                {/* HEADER KERANJANG DENGAN ORDER ID */}
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Keranjang</h2>
                  <div className="bg-gray-100 text-gray-500 text-xs font-mono font-bold px-3 py-1 rounded-full border border-gray-200 shadow-sm">ID: {orderId}</div>
                </div>

                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                    <span className="text-4xl mb-2">🛒</span>
                    <p>Keranjang masih kosong nih...</p>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {/* Item List */}
                    <div className="space-y-4">
                      {items.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 p-3 border border-gray-100 rounded-2xl bg-[#FAF9F6]/50">
                          <div className="w-16 h-16 bg-gray-200 rounded-xl overflow-hidden relative shrink-0">
                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-800 text-sm line-clamp-1">{item.name}</h4>
                            <p className="text-[#E11D48] text-sm font-semibold">{formatRupiah(item.price)}</p>
                          </div>
                          <div className="flex items-center gap-3 bg-white px-2 py-1 rounded-lg shadow-sm border border-gray-100">
                            <button onClick={() => updateQuantity(item.id, -1)} className="text-lg font-bold w-6 text-gray-400">
                              -
                            </button>
                            <span className="text-sm font-bold w-4 text-center text-gray-800">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="text-lg font-bold w-6 hover:text-green-500 text-gray-800">
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Form Input */}
                    <div className="pt-6 border-t border-gray-100">
                      <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <span>📦</span> Info Pengiriman
                      </h3>

                      <div className="space-y-4">
                        <div>
                          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">Nama Penerima</label>
                          <input
                            type="text"
                            autoComplete="name"
                            placeholder="Nama Lengkap"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/10 transition-all font-medium"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">WhatsApp</label>
                          <input
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel"
                            placeholder="08xxxxxxxxxx"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/10 transition-all font-medium"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">Alamat Lengkap</label>
                          <textarea
                            placeholder="Jalan, Nomor Rumah, Patokan..."
                            rows={2}
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/10 transition-all resize-none font-medium"
                          />
                        </div>

                        {/* METODE PEMBAYARAN */}
                        <div className="pb-4">
                          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 block">Metode Pembayaran</label>
                          <div className="grid grid-cols-3 gap-2">
                            <button
                              onClick={() => setFormData({ ...formData, paymentMethod: 'COD' })}
                              className={`p-3 rounded-xl border-2 text-[11px] md:text-sm font-bold transition-all flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 ${
                                formData.paymentMethod === 'COD' ? 'border-[#D4AF37] bg-orange-50 text-orange-900' : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200'
                              }`}
                            >
                              <span className="text-base md:text-lg">🏠</span> COD
                            </button>
                            <button
                              onClick={() => setFormData({ ...formData, paymentMethod: 'Transfer Manual' })}
                              className={`p-3 rounded-xl border-2 text-[11px] md:text-sm font-bold transition-all flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 ${
                                formData.paymentMethod === 'Transfer Manual' ? 'border-[#D4AF37] bg-orange-50 text-orange-900' : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200'
                              }`}
                            >
                              <span className="text-base md:text-lg">💳</span> Transfer
                            </button>
                            <button
                              onClick={() => setFormData({ ...formData, paymentMethod: 'QRIS' })}
                              className={`p-3 rounded-xl border-2 text-[11px] md:text-sm font-bold transition-all flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 ${
                                formData.paymentMethod === 'QRIS' ? 'border-[#D4AF37] bg-orange-50 text-orange-900' : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200'
                              }`}
                            >
                              <span className="text-base md:text-lg">📱</span> QRIS
                            </button>
                          </div>

                          {/* --- TAMPILAN DINAMIS PEMBAYARAN --- */}
                          <div className="mt-4">
                            {/* INFO ID PESANAN (Kecuali COD) */}
                            {formData.paymentMethod !== 'COD' && (
                              <div className="bg-blue-50 border border-blue-100 p-3 rounded-xl mb-3 flex gap-2 items-start animate-in fade-in slide-in-from-top-2">
                                <span className="text-lg">🆔</span>
                                <div className="text-xs text-blue-800 leading-relaxed">
                                  <span className="font-bold">PENTING:</span> Saat transfer, pastikan ID Pesanan <b>{orderId}</b> dicantumkan di berita acara atau chat WA agar admin cepat memproses.
                                </div>
                              </div>
                            )}

                            {/* TAMPILAN QRIS */}
                            {formData.paymentMethod === 'QRIS' && (
                              <div className="bg-white border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-300">
                                <p className="text-sm text-gray-500 font-medium mb-3">Scan QRIS ini untuk bayar:</p>
                                <div className="relative w-48 h-48 bg-gray-100 rounded-xl overflow-hidden mb-3">
                                  {/* GANTI DENGAN GAMBAR QRIS ASLI */}
                                  <Image src="/images/qris-toko.jpeg" alt="QRIS Toko" fill className="object-cover" />
                                </div>
                                <div className="bg-orange-50 px-4 py-2 rounded-xl border border-orange-100">
                                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Total Bayar</p>
                                  <p className="text-xl font-extrabold text-[#E11D48]">{formatRupiah(totalPrice())}</p>
                                </div>
                              </div>
                            )}

                            {/* TAMPILAN TRANSFER */}
                            {formData.paymentMethod === 'Transfer Manual' && (
                              <div className="bg-white border border-gray-200 rounded-2xl p-4 animate-in fade-in slide-in-from-top-2 duration-300 shadow-sm">
                                <div className="flex justify-between items-center mb-1">
                                  <p className="text-xs font-bold text-gray-500 uppercase">Bank {BANK_INFO.bank}</p>
                                  <button onClick={() => copyToClipboard(BANK_INFO.number)} className="text-[10px] text-blue-600 font-bold hover:underline cursor-pointer">
                                    SALIN
                                  </button>
                                </div>
                                <p className="text-xl font-mono font-bold text-gray-900 tracking-wider mb-1">{BANK_INFO.number}</p>
                                <p className="text-xs text-gray-500 mb-4">a.n {BANK_INFO.name}</p>

                                <div className="bg-gray-50 p-3 rounded-xl text-center">
                                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">Total Transfer</p>
                                  <div className="flex justify-center items-center gap-2">
                                    <p className="text-xl font-extrabold text-[#E11D48]">{formatRupiah(totalPrice())}</p>
                                    <button onClick={() => copyToClipboard(totalPrice().toString())} className="text-xs bg-white border border-gray-200 px-2 py-1 rounded shadow-sm hover:bg-gray-50">
                                      Salin
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* TAMPILAN COD */}
                            {formData.paymentMethod === 'COD' && (
                              <p className="text-xs text-orange-600 bg-orange-50 p-3 rounded-xl flex items-start gap-2 animate-in fade-in duration-300">
                                <span>ℹ️</span> Pembayaran dilakukan tunai saat kurir/ojek sampai di lokasi Anda.
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer Button */}
            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-gray-100 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] shrink-0 z-20">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-500 text-sm font-medium">Total Bayar</span>
                  <span className="text-2xl font-extrabold text-gray-900 tracking-tight">{formatRupiah(totalPrice())}</span>
                </div>
                <button onClick={handleCheckout} className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-4 rounded-2xl shadow-xl shadow-green-200 active:scale-[0.98] transition-all flex justify-center items-center gap-2">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  {/* TEXT TOMBOL BERUBAH */}
                  {formData.paymentMethod === 'COD' ? 'Pesan via WhatsApp' : 'Kirim Bukti Bayar'}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
