
export const shopConfig = {
  // Ganti ke 'false' jika Ayah shift malam/libur, atau kuota habis
  isOpen: true, 
  
  // Pesan yang muncul jika toko tutup
  closedMessage: "Maaf, hari ini kuota penuh atau kami sedang libur. Coba lagi besok ya!",
  
  // Batas kuota harian (hanya untuk info tampilan, bukan hard limit sistem)
  dailyQuota: 50,
  
  // Jam operasional (Opsional, buat info di banner)
  workingHours: "Buka saat Shift Pagi (06.00 - Habis)"
};