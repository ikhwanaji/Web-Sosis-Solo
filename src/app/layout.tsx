import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google"; // Pastikan font ini sudah diimport
import "./globals.css";
import { Toaster } from "sonner"; // <--- Import Sonner

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sosis Solo Mama Shiva",
  description: "Cita rasa otentik sosis solo isi ayam ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={jakarta.className}>
        {children}
        <Toaster position="top-center" richColors /> 
      </body>
    </html>
  );
}